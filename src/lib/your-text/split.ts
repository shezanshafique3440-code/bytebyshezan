/** One part of the visitor's text, small enough to show as an answer. */
export type Passage = { heading: string; text: string };

const longPassage = 600;

/** "## Returns", "RETURNS", "Returns:", "Q: Can I return it?" or a short line on its own. */
function readHeading(line: string, next: string | undefined, leads: boolean): string | null {
  const markdown = /^#{1,6}\s+(.+?)\s*#*$/.exec(line);
  if (markdown) return markdown[1];
  const asked = /^Q(?:uestion)?\s*[:.]\s*(.+)$/i.exec(line);
  if (asked) return asked[1];
  if (/^([-*•]|\d+[.)])\s/.test(line) || line.length > 80) return null;
  if (/^[^a-z]*\p{Lu}[^a-z]*$/u.test(line) && /\p{Lu}{2}/u.test(line)) return line;
  if (/:$/.test(line) && next) return line.slice(0, -1);
  if (/\?$/.test(line) && next) return line;
  const isShort = line.split(/\s+/).length <= 8 && !/[.!,;]$/.test(line);
  return leads && isShort ? line : null;
}

/** Cuts a long paragraph between sentences. */
function cut(text: string): string[] {
  if (text.length <= longPassage) return [text];
  const parts: string[] = [];
  let part = "";
  for (const sentence of text.split(/(?<=[.!?])\s+|\n/)) {
    if (part && part.length + sentence.length > longPassage) {
      parts.push(part);
      part = "";
    }
    part = part ? `${part} ${sentence}` : sentence;
  }
  return part ? [...parts, part] : parts;
}

/** Splits text at its headings and blank lines. Each passage keeps its heading. */
export function splitText(text: string): Passage[] {
  const blocks = text
    .replace(/\r\n?/g, "\n")
    .split(/\n\s*\n/)
    .map((block) => block.split("\n").map((line) => line.trim()).filter(Boolean))
    .filter((lines) => lines.length > 0);

  const passages: Passage[] = [];
  let heading = "";
  blocks.forEach((lines, blockIndex) => {
    let body: string[] = [];
    const finish = () => {
      const text = body.join("\n");
      if (text) passages.push(...cut(text).map((part) => ({ heading, text: part })));
      body = [];
    };
    lines.forEach((line, index) => {
      const next = lines[index + 1] ?? blocks[blockIndex + 1]?.[0];
      // A short line leads if it stands alone above a block, or right above a sentence.
      const leads =
        lines.length === 1
          ? next !== undefined
          : index === 0 && (/[.!?]$/.test(next) || /^[-*•]\s/.test(next));
      const found = readHeading(line, next, leads);
      if (found === null) {
        body.push(line.replace(/^A(?:nswer)?\s*[:.]\s+/i, ""));
        return;
      }
      finish();
      heading = found;
    });
    finish();
  });
  return passages;
}
