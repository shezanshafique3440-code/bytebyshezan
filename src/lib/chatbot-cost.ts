/** The maths behind the chatbot cost calculator. Tested in chatbot-cost.test.ts. */

export const calculatorPath = "/tools/chatbot-cost-calculator/";

/** Starting numbers for both calculators, always labelled as examples. */
export const exampleValues = {
  conversations: "200",
  percentage: "60",
  minutes: "4",
  hourlyValue: "20",
  toolPrice: "50",
};

export type Parsed = { value: number; error?: undefined } | { value?: undefined; error: string };

/** Reads what someone typed, allowing "$2,400", "60%" and spaces around it. */
export function parseAmount(raw: string, max = 1_000_000_000): Parsed {
  const text = raw.trim().replace(/^\$\s*/, "").replace(/\s*%$/, "");
  if (text === "") return { error: "Enter a number." };
  if (/^-/.test(text)) return { error: "Enter zero or more." };
  // Commas count only as thousands separators, so "1,5" is an error, not 15.
  const isNumber = /^(\d+|\d{1,3}(,\d{3})+)(\.\d+)?$|^\.\d+$/.test(text);
  if (!isNumber) return { error: "Use only a number, such as 25 or 2,400." };
  const value = Number(text.replaceAll(",", ""));
  if (value > max) return { error: `Enter ${formatNumber(max)} or less.` };
  return { value };
}

export function monthlyResult(input: {
  conversations: number;
  percentage: number;
  minutes: number;
  hourlyValue: number;
  toolPrice: number;
}) {
  const hours =
    (input.conversations * (input.percentage / 100) * input.minutes) / 60;
  const timeValue = hours * input.hourlyValue;
  return { hours, timeValue, gain: timeValue - input.toolPrice };
}

/** Months until a custom build has paid for itself, or null if it never does. */
export function breakEvenMonths(input: {
  buildQuote: number;
  readyMadePrice: number;
  customRunningCost: number;
}): number | null {
  const saving = input.readyMadePrice - input.customRunningCost;
  return saving > 0 ? input.buildQuote / saving : null;
}

/** Up to one decimal place. */
export const formatNumber = (value: number) =>
  new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 }).format(value);

/** Whole dollars where possible, otherwise dollars and cents. */
export function formatMoney(value: number): string {
  const cents = Math.round(Math.abs(value) * 100);
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(cents / 100);
}

/** "$110 gain", with the word carrying the meaning instead of a colour. */
export function describeGain(gain: number) {
  const cents = Math.round(gain * 100);
  if (cents === 0) return { label: "Monthly gain or loss", text: "Breaks even" };
  return cents > 0
    ? { label: "Monthly gain", text: formatMoney(gain) }
    : { label: "Monthly loss", text: formatMoney(gain) };
}
