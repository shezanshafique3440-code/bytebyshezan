import assert from "node:assert/strict";
import { test } from "node:test";
import {
  breakEvenMonths,
  describeGain,
  formatMoney,
  formatNumber,
  monthlyResult,
  parseAmount,
} from "./chatbot-cost.ts";

const example = { conversations: 200, percentage: 60, minutes: 4, hourlyValue: 20, toolPrice: 50 };

test("200 conversations at 60% and 4 minutes save 8 hours", () => {
  assert.equal(monthlyResult(example).hours, 8);
});

test("gain is the value of the time minus the tool price", () => {
  assert.equal(monthlyResult(example).timeValue, 160);
  assert.equal(monthlyResult(example).gain, 110);
  assert.equal(monthlyResult({ ...example, toolPrice: 200 }).gain, -40);
});

test("a $2,400 build against $300 and $40 breaks even in about 9.2 months", () => {
  const months = breakEvenMonths({ buildQuote: 2400, readyMadePrice: 300, customRunningCost: 40 });
  assert.equal(formatNumber(months!), "9.2");
});

test("custom never breaks even when it saves nothing each month", () => {
  for (const customRunningCost of [300, 350]) {
    assert.equal(breakEvenMonths({ buildQuote: 2400, readyMadePrice: 300, customRunningCost }), null);
  }
});

test("typed numbers are read, and anything else is refused", () => {
  for (const [raw, value] of [["$2,400", 2400], [" 60% ", 60], ["4.5", 4.5], [".5", 0.5], ["0", 0]] as const) {
    assert.equal(parseAmount(raw).value, value, raw);
  }
  for (const raw of ["", "  ", "-5", "abc", "1,5", "1e9", "4 5", "Infinity", "NaN"]) {
    assert.ok(parseAmount(raw).error, raw);
  }
  assert.ok(parseAmount("101", 100).error);
  assert.equal(parseAmount("100", 100).value, 100);
});

test("money shows cents only when there are some", () => {
  assert.equal(formatMoney(2400), "$2,400");
  assert.equal(formatMoney(12.5), "$12.50");
  assert.equal(formatMoney(-40), "$40");
});

test("a result is named as a gain, a loss or neither", () => {
  assert.deepEqual(describeGain(110), { label: "Monthly gain", text: "$110" });
  assert.deepEqual(describeGain(-40), { label: "Monthly loss", text: "$40" });
  assert.equal(describeGain(0.001).text, "Breaks even");
});
