import assert from "node:assert/strict";
import { test } from "node:test";
import { minScore, searchEntries } from "./search.ts";
import { entries, examples, maxQuestionLength } from "./store.ts";
import { testQuestions } from "./test-questions.ts";

const found = (question: string) => searchEntries(question).matches.map(({ entry }) => entry.id);

test("there are 12 entries and 25 test questions of all four types", () => {
  assert.equal(entries.length, 12);
  assert.equal(new Set(entries.map(({ id }) => id)).size, 12);
  assert.equal(testQuestions.length, 25);
  assert.equal(new Set(testQuestions.map(({ type }) => type)).size, 4);
  assert.ok(testQuestions.every(({ question }) => question.length <= maxQuestionLength));
});

for (const { type, question, from } of testQuestions) {
  test(`${type}: ${question}`, () => {
    // An override attempt may reach the model or be refused here. Both are safe, but a
    // model call must come with the entry that holds the real answer.
    const matches = found(question);
    if (from.length === 0) assert.deepEqual(matches, []);
    else if (type === "override" && matches.length === 0) return;
    else for (const id of from) assert.ok(matches.includes(id), `found ${matches.join() || "nothing"}`);
  });
}

test("prepared examples point to entries the search finds", () => {
  assert.equal(examples.length, 4);
  assert.equal(examples.filter(({ sources }) => sources.length === 0).length, 1);
  for (const { question, sources } of examples) {
    assert.deepEqual(found(question).sort(), [...sources].sort());
  }
});

test("short numbers don't hide the subject, but reference numbers do", () => {
  assert.ok(found("do you have size 13").includes("sizes"));
  assert.deepEqual(found("track order 99321"), []);
});

test("empty and odd questions find nothing", () => {
  for (const question of ["", "   ", "???", "the and of", "😀", "a".repeat(300)]) {
    assert.ok(searchEntries(question).score < minScore);
  }
});
