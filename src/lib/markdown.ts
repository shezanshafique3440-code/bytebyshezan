import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";
import { type Token, type Tokens, Parser, Renderer, marked } from "marked";
import { bundledLanguages, codeToHtml } from "shiki";

export type Heading = { id: string; text: string; depth: number };

/** Text under one heading. The introduction has an empty id and heading. */
export type Section = { id: string; heading: string; text: string };

/** Ids the page layout already uses, so a heading can't take them. */
const layoutIds = ["main", "site-nav", "toc-title", "related-title", "hire-title", "in-short-title", "share-title", "author-title"];

const escapeHtml = (text: string) =>
  text.replace(/[&<>"]/g, (character) => `&#${character.charCodeAt(0)};`);

function toText(tokens: Token[]): string {
  return tokens
    .map((token): string => {
      switch (token.type) {
        case "html":
        case "space":
          return " ";
        // The caption is on the page, so it can be searched. The alt text isn't visible.
        case "image":
          return ` ${(token as Tokens.Image).title ?? ""} `;
        case "br":
          return " ";
        case "list":
          return (token as Tokens.List).items
            .map((item) => toText(item.tokens))
            .join(" ");
        case "table": {
          const { header, rows } = token as Tokens.Table;
          return [header, ...rows]
            .flat()
            .map((cell) => toText(cell.tokens))
            .join(" ");
        }
        default: {
          const text =
            "tokens" in token && token.tokens
              ? toText(token.tokens)
              : "text" in token
                ? String(token.text)
                : "";
          return ["paragraph", "code", "blockquote", "heading"].includes(token.type)
            ? `${text} `
            : text;
        }
      }
    })
    .join("");
}

const tidy = (text: string) => text.replace(/\s+/g, " ").trim();

function createIds() {
  const used = new Set(layoutIds);
  return (text: string) => {
    const base =
      text
        .toLowerCase()
        .replace(/['’]/g, "")
        .replace(/[^\p{L}\p{N}]+/gu, "-")
        .replace(/^-|-$/g, "") || "section";
    let id = base;
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    return id;
  };
}

async function renderCode({ text, lang }: Tokens.Code): Promise<string> {
  const language = lang?.trim().split(/\s+/)[0] ?? "";
  const pre = await codeToHtml(text, {
    lang: language in bundledLanguages ? language : "text",
    themes: {
      light: "github-light-high-contrast",
      dark: "github-dark-high-contrast",
    },
    defaultColor: "light-dark()",
  });
  return `<div class="code-block" data-language="${escapeHtml(language || "text")}"><div class="code-bar"><span>${escapeHtml(language || "text")}</span><button type="button" data-copy-code>Copy code</button></div>${pre}</div>`;
}

/**
 * An image on a line of its own, with an optional caption:
 * ![Description for people who can't see it](/images/guides/name.png "Caption")
 */
function renderFigure({ href, text, title }: Tokens.Image): string {
  const alt = text.trim();
  if (!alt) throw new Error(`the image "${href}" needs a description in its square brackets`);
  const file = path.join(process.cwd(), "public", href);
  if (!href.startsWith("/images/") || !fs.existsSync(file)) {
    throw new Error(`the image "${href}" must be a file in public/images/`);
  }

  const data = fs.readFileSync(file);
  // SVG diagrams go into the page itself, so they follow dark mode and use its fonts.
  const media = href.endsWith(".svg")
    ? data
        .toString("utf8")
        .replace(/^[\s\S]*?<svg/, `<svg role="img" aria-label="${escapeHtml(alt)}"`)
        .trim()
    : (() => {
        const { width, height } = imageSize(data);
        return `<img src="${escapeHtml(href)}" alt="${escapeHtml(alt)}" width="${width}" height="${height}" loading="lazy" decoding="async">`;
      })();
  const caption = title ? `<figcaption>${escapeHtml(title)}</figcaption>` : "";
  return `<figure>${media}${caption}</figure>\n`;
}

class GuideRenderer extends Renderer {
  constructor(
    private ids: Map<Token, string>,
    private codeBlocks: Map<Token, string>,
  ) {
    super();
  }

  heading(token: Tokens.Heading) {
    const id = this.ids.get(token);
    const attribute = id ? ` id="${escapeHtml(id)}"` : "";
    return `<h${token.depth}${attribute}>${this.parser.parseInline(token.tokens)}</h${token.depth}>\n`;
  }

  code(token: Tokens.Code) {
    return this.codeBlocks.get(token) ?? super.code(token);
  }

  paragraph(token: Tokens.Paragraph) {
    const [first, ...rest] = token.tokens;
    return first?.type === "image" && rest.length === 0
      ? renderFigure(first as Tokens.Image)
      : super.paragraph(token);
  }

  // Reached only by an image inside a sentence, which has no room for a caption.
  image({ href }: Tokens.Image): string {
    throw new Error(`the image "${href}" must be on a line of its own`);
  }

  table(token: Tokens.Table) {
    // Named by its columns, so screen readers can tell one table from another.
    const columns = token.header.map((cell) => tidy(toText(cell.tokens))).join(", ");
    return `<div class="table-scroll" role="region" aria-label="Table: ${escapeHtml(columns)}" tabindex="0">${super.table(token)}</div>`;
  }
}

export async function renderMarkdown(content: string) {
  const tokens = marked.lexer(content);
  const createId = createIds();
  const ids = new Map<Token, string>();
  const headings: Heading[] = [];
  const parts: { id: string; heading: string; tokens: Token[] }[] = [
    { id: "", heading: "", tokens: [] },
  ];

  for (const token of tokens) {
    if (token.type === "heading" && (token.depth === 2 || token.depth === 3)) {
      const text = tidy(toText([token]));
      const id = createId(text);
      ids.set(token, id);
      headings.push({ id, text, depth: token.depth });
      parts.push({ id, heading: text, tokens: [] });
    } else {
      parts[parts.length - 1].tokens.push(token);
    }
  }

  const codeTokens: Tokens.Code[] = [];
  marked.walkTokens(tokens, (token) => {
    if (token.type === "code") codeTokens.push(token as Tokens.Code);
  });
  const codeBlocks = new Map<Token, string>(
    await Promise.all(
      codeTokens.map(async (token) => [token, await renderCode(token)] as const),
    ),
  );

  return {
    html: Parser.parse(tokens, { renderer: new GuideRenderer(ids, codeBlocks) }),
    headings,
    sections: parts.map(
      ({ id, heading, tokens }): Section => ({ id, heading, text: tidy(toText(tokens)) }),
    ),
  };
}
