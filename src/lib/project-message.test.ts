import assert from "node:assert/strict";
import { test } from "node:test";
import { buildProjectMessage } from "./project-message.ts";

test("empty fields are left out and the rest keep their order", () => {
  const message = buildProjectMessage("Shezan", {
    service: "AI automation",
    business: " ",
    problem: " Sorting emails\ntakes too long ",
    tools: "",
    deadline: "",
    budget: "Not sure",
  });
  assert.equal(
    message,
    "Hi Shezan,\n\nI’d like to talk about a project.\n\nService:\nAI automation\n\nThe problem:\nSorting emails\ntakes too long\n\nBudget range:\nNot sure",
  );
});
