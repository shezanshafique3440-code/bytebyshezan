import assert from "node:assert/strict";
import { test } from "node:test";
import { exampleQuestions, exampleText } from "./example.ts";
import { markWords, maxTextLength, searchText } from "./search.ts";
import { splitText } from "./split.ts";
import { testTexts } from "./test-texts.ts";

test("there are 5 texts with 6 questions each, 2 of them without an answer", () => {
  assert.equal(testTexts.length, 5);
  for (const { text, questions } of testTexts) {
    assert.equal(questions.length, 6);
    assert.equal(questions.filter(({ answer }) => answer === null).length, 2);
    for (const { answer } of questions) assert.ok(answer === null || text.includes(answer));
  }
});

for (const { name, text, questions } of testTexts) {
  const { ask } = searchText(text);
  for (const { question, answer, missed } of questions) {
    test(`${name}: ${question}${missed ? " (known miss)" : ""}`, () => {
      const { best } = ask(question);
      if (answer === null || missed) assert.equal(best, null);
      else assert.ok(best?.passage.text.includes(answer), best?.passage.text ?? "nothing found");
    });
  }
}

test("one shared word isn't enough to answer", () => {
  const [bakery, clinic, software, hotel, shop] = testTexts.map(({ text }) => searchText(text));
  const traps = [
    [searchText(exampleText), "Is there a loyalty card?"],
    [bakery, "Who owns the shop?"],
    [clinic, "Is the doctor a woman?"],
    [software, "Do you have a team in Berlin?"],
    [hotel, "Is there a gym for guests?"],
    [shop, "Do you sell gift boxes?"],
  ] as const;
  for (const [text, question] of traps) assert.equal(text.ask(question).best, null, question);
});

test("text is split at every common kind of heading", () => {
  const headings = (text: string) => splitText(text).map(({ heading }) => heading);
  assert.deepEqual(headings("# One\nText here.\n\n## Two ##\nMore text."), ["One", "Two"]);
  assert.deepEqual(headings("RETURNS\n- Within 28 days"), ["RETURNS"]);
  assert.deepEqual(headings("Opening hours\n\nFrom 9am to 5pm."), ["Opening hours"]);
  assert.deepEqual(headings("Opening hours\nFrom 9am to 5pm."), ["Opening hours"]);
  assert.deepEqual(headings("Q: Is it free?\nA: Yes."), ["Is it free?"]);
  assert.deepEqual(headings("Returns:\r\nWithin 28 days."), ["Returns"]);
  assert.deepEqual(headings("Just one sentence."), [""]);
});

test("long paragraphs are cut between sentences and nothing is lost", () => {
  const sentence = "This sentence is here to make the paragraph long. ";
  const parts = splitText(sentence.repeat(40));
  assert.ok(parts.length > 1 && parts.every(({ text }) => text.length <= 600 && text.endsWith(".")));
  assert.equal(parts.map(({ text }) => text).join(" "), sentence.repeat(40).trim());
});

test("empty and odd input is safe", () => {
  for (const text of ["", "   \n\n ", "?", "#", "😀", "<b>hi</b>", "a".repeat(maxTextLength)]) {
    assert.equal(searchText(text).ask("Do you deliver?").best, null);
  }
  assert.equal(searchText("We deliver.").ask("").best, null);
});

test("matching words are marked and the text is unchanged", () => {
  const { best } = searchText("Delivery costs $6. We don’t deliver on Mondays.").ask("What does delivery cost?");
  const parts = markWords(best!.passage.text, best!.keys);
  assert.equal(parts.map(({ text }) => text).join(""), best!.passage.text);
  const marked = parts.filter(({ marked }) => marked).map(({ text }) => text);
  assert.ok(marked.includes("Delivery") && marked.includes("costs") && !marked.includes("Mondays"), marked.join());
});

test("the example has answers and one gap", () => {
  const { ask } = searchText(exampleText);
  assert.deepEqual(exampleQuestions.map((question) => ask(question).best !== null), [true, true, false]);
});
