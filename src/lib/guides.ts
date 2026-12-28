import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

export const audiences = ["business", "developers"] as const;
export type Audience = (typeof audiences)[number];

export type Guide = {
  slug: string;
  title: string;
  description: string;
  /** YYYY-MM-DD */
  date: string;
  audience: Audience;
  minutes: number;
  html: string;
};

const directory = path.join(process.cwd(), "content/guides");

function readGuide(file: string): Guide {
  const { data, content } = matter(
    fs.readFileSync(path.join(directory, file), "utf8"),
  );

  for (const field of ["title", "description", "date"]) {
    if (typeof data[field] !== "string" || data[field] === "") {
      throw new Error(`content/guides/${file}: "${field}" must be quoted text`);
    }
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date)) {
    throw new Error(`content/guides/${file}: "date" must be "YYYY-MM-DD"`);
  }
  if (!audiences.includes(data.audience)) {
    throw new Error(
      `content/guides/${file}: "audience" must be one of ${audiences.join(", ")}`,
    );
  }

  return {
    slug: file.replace(/\.md$/, ""),
    title: data.title,
    description: data.description,
    date: data.date,
    audience: data.audience,
    minutes: Math.max(1, Math.round(content.trim().split(/\s+/).length / 220)),
    html: marked.parse(content, { async: false }),
  };
}

/** All guides, newest first. */
export function getGuides(): Guide[] {
  return fs
    .readdirSync(directory)
    .filter((file) => file.endsWith(".md"))
    .map(readGuide)
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(date));
}
