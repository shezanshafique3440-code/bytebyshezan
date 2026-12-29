import assert from "node:assert/strict";
import { test } from "node:test";
import { searchText } from "../your-text/search.ts";
import { searchEntries } from "../demo/search.ts";

/** The rest of an ordinary shop page, so the delivery text has to be picked out. */
const page = (delivery: string) =>
  `Delivery\n${delivery}\n\nReturns\nSend items back within 30 days.\n\nPayment\nWe take cards and PayPal.\n\nSizes\nOur shirts come up small.`;
const answers = (delivery: string, question: string) =>
  searchText(page(delivery)).ask(question).best?.passage.heading === "Delivery";

test("a country matches text about worldwide or international delivery", () => {
  for (const delivery of [
    "We ship worldwide. Orders take 5 to 10 days.",
    "We offer international delivery for $15.",
    "We deliver to every country except Russia.",
    "We post parcels all over the world.",
    "Delivery is free at home. We also send orders overseas.",
  ]) {
    for (const question of [
      "Do you deliver to Germany?",
      "do you ship to the USA",
      "Can you send this to New Zealand?",
    ]) {
      assert.ok(answers(delivery, question), `${question} <- ${delivery}`);
    }
  }
  assert.ok(answers("We ship worldwide. Orders take 5 to 10 days.", "How long does delivery to Japan take?"));
});

test("a country doesn't match text that limits delivery to other places", () => {
  for (const delivery of [
    "We ship to the UK and Ireland only. Standard delivery takes 2 to 4 days and costs $4.",
    "We only deliver within Canada. Delivery costs $4.",
    "We deliver within 5 miles for $6.",
    "Delivery costs $4 and takes 3 days.",
    "We offer international delivery to France and Spain only.",
  ]) {
    for (const question of [
      "Do you deliver to Germany?",
      "How much is delivery to Germany?",
      "How long does standard delivery to Brazil take?",
    ]) {
      assert.ok(!answers(delivery, question), `${question} <- ${delivery}`);
    }
  }
});

test("a country the text names still matches, whatever it is called", () => {
  const delivery = "We ship to the UK, Ireland and the United States only.";
  for (const place of ["Ireland", "the United Kingdom", "England", "America", "the US", "the U.S."]) {
    assert.ok(answers(delivery, `Do you ship to ${place}?`), place);
  }
  assert.ok(answers("We deliver worldwide but not to Cuba.", "Do you deliver to Cuba?"));
  assert.ok(answers("We don't deliver outside Kenya.", "Do you deliver to Kenya?"));
});

test("country names in other questions change nothing", () => {
  const { ask } = searchText("Menu\nOur turkey sandwich costs $6.\n\nHours\nOpen from 9am to 5pm.\n\nParking\nPark behind the shop.");
  assert.equal(ask("How much is the turkey sandwich?").best?.passage.heading, "Menu");
  assert.ok(searchText(page("Send it to us within 7 days.")).ask("How do I send it to us?").best);
});

test("the shoe store still can't answer delivery to a country", () => {
  assert.deepEqual(searchEntries("Do you deliver to Germany?").matches, []);
  assert.deepEqual(searchEntries("How much is express delivery to France?").matches, []);
  assert.ok(searchEntries("How much is express delivery?").matches.length > 0);
});
