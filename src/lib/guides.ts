import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { cache } from "react";
import { type Heading, type Section, renderMarkdown } from "./markdown";
import { type Topic, topics } from "./topics";

export type Guide = {
  slug: string;
  title: string;
  description: string;
  /** YYYY-MM-DD */
  date: string;
  /** YYYY-MM-DD */
  updated: string;
  topic: Topic;
  featured: boolean;
  draft: boolean;
  /** Three points for the "In short" box. */
  inShort?: string[];
  /** Links the guide to the chatbot cost calculator. */
  calculator: boolean;
  minutes: number;
  html: string;
  headings: Heading[];
  sections: Section[];
};

const directory = path.join(process.cwd(), "content/guides");
const showDrafts = process.env.NODE_ENV !== "production";

function isRealDate(value: string) {
  const date = new Date(`${value}T00:00:00Z`);
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    !Number.isNaN(date.getTime()) &&
    date.toISOString().startsWith(value)
  );
}

/** Returns the guide's details, or adds everything wrong with them to `problems`. */
function readFrontmatter(data: Record<string, unknown>, problems: string[]) {
  function read<T>(field: string, valid: (value: unknown) => value is T, rule: string) {
    const value = data[field];
    if (value === undefined || value === null || value === "") {
      problems.push(`"${field}" is missing`);
    } else if (!valid(value)) {
      problems.push(`"${field}" ${rule}`);
    }
    return value as T;
  }
  const isText = (value: unknown): value is string =>
    typeof value === "string" && value.trim() !== "";
  const isDate = (value: unknown): value is string =>
    typeof value === "string" && isRealDate(value);
  const isBoolean = (value: unknown): value is boolean => typeof value === "boolean";
  const isTopic = (value: unknown): value is Topic["name"] =>
    topics.some(({ name }) => name === value);

  const dateRule = 'must be a real date in quotes, like "2026-01-31"';
  const fields = {
    title: read("title", isText, "must be text in quotes"),
    description: read("description", isText, "must be text in quotes"),
    date: read("date", isDate, dateRule),
    updated: read("updated", isDate, dateRule),
    topic: read(
      "topic",
      isTopic,
      `is ${JSON.stringify(data.topic)}, but must be one of: ${topics.map(({ name }) => name).join(", ")}`,
    ),
    featured: read("featured", isBoolean, "must be true or false, without quotes"),
    draft: read("draft", isBoolean, "must be true or false, without quotes"),
  };

  const { inShort, calculator } = data;
  const isThreePoints = Array.isArray(inShort) && inShort.length === 3 && inShort.every(isText);
  if (inShort !== undefined && !isThreePoints) {
    problems.push('"inShort" is optional, but must be a list of exactly 3 points in quotes');
  }
  if (calculator !== undefined && !isBoolean(calculator)) {
    problems.push('"calculator" is optional, but must be true or false, without quotes');
  }

  if (isDate(fields.date) && isDate(fields.updated) && fields.updated < fields.date) {
    problems.push('"updated" is earlier than "date"');
  }
  return {
    ...fields,
    inShort: isThreePoints ? (inShort as string[]) : undefined,
    calculator: calculator === true,
  };
}

/** Guides that may be shown, newest first. Drafts are included only in development. */
export const getGuides = cache(async (): Promise<Guide[]> => {
  const files = fs.existsSync(directory)
    ? fs.readdirSync(directory).filter((file) => file.endsWith(".md"))
    : [];

  // Every file is checked, drafts included, so one build reports every mistake.
  const errors: string[] = [];
  const valid = files.flatMap((file) => {
    const problems: string[] = [];
    const slug = file.replace(/\.md$/, "");
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
      problems.push("the filename must use only lowercase letters, numbers and hyphens");
    }
    try {
      const { data, content } = matter(
        fs.readFileSync(path.join(directory, file), "utf8"),
        {}, // Passing options turns off gray-matter's cache, which hides repeat YAML errors.
      );
      const fields = readFrontmatter(data, problems);
      if (problems.length === 0) return [{ slug, content, ...fields }];
    } catch (error) {
      problems.push(`the frontmatter can't be read: ${(error as Error).message}`);
    }
    errors.push(...problems.map((problem) => `  content/guides/${file}: ${problem}`));
    return [];
  });
  if (errors.length > 0) {
    throw new Error(`Fix these guides and build again:\n${errors.join("\n")}`);
  }

  const guides = await Promise.all(
    valid
      .filter(({ draft }) => showDrafts || !draft)
      .map(async ({ content, topic, ...rest }) => ({
        ...rest,
        topic: topics.find(({ name }) => name === topic)!,
        minutes: Math.max(1, Math.round(content.trim().split(/\s+/).length / 220)),
        ...(await renderMarkdown(content).catch((error: Error) => {
          throw new Error(`content/guides/${rest.slug}.md: ${error.message}`);
        })),
      })),
  );
  return guides.sort(
    (a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title),
  );
});

/** The guides published just before and after this one. */
export function getNeighbours(guide: Guide, guides: Guide[]) {
  const index = guides.findIndex(({ slug }) => slug === guide.slug);
  return { previous: guides.at(index + 1), next: index > 0 ? guides[index - 1] : undefined };
}

/** Guides on the same topic first, then the newest from other topics. */
export function getRelated(guide: Guide, guides: Guide[], limit = 3): Guide[] {
  const others = guides.filter(({ slug }) => slug !== guide.slug);
  return [
    ...others.filter(({ topic }) => topic === guide.topic),
    ...others.filter(({ topic }) => topic !== guide.topic),
  ].slice(0, limit);
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(date));
}
