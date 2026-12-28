"use client";

import { useEffect, useState } from "react";
import {
  breakEvenMonths,
  formatMoney,
  formatNumber,
  monthlyResult,
  parseAmount,
} from "@/lib/chatbot-cost";
import { Field } from "./field";

const examples = {
  conversations: "200",
  percentage: "60",
  minutes: "4",
  hourlyValue: "20",
  toolPrice: "50",
  readyMadePrice: "",
  customRunningCost: "",
  buildQuote: "",
};

type Name = keyof typeof examples;
type Question = { name: Name; label: string; hint?: string; max?: number };

const monthly: Question[] = [
  { name: "conversations", label: "Conversations per month" },
  {
    name: "percentage",
    label: "Percentage the bot could handle (%)",
    hint: "Only the ones it could finish without you.",
    max: 100,
  },
  { name: "minutes", label: "Minutes per conversation" },
  {
    name: "hourlyValue",
    label: "Value of one hour ($)",
    hint: "What an hour of your time, or your team’s, is worth.",
  },
  { name: "toolPrice", label: "Monthly tool price ($)" },
];

const comparison: Question[] = [
  { name: "readyMadePrice", label: "Ready-made monthly price ($)" },
  {
    name: "customRunningCost",
    label: "Custom monthly running cost ($)",
    hint: "Hosting and AI usage, for example.",
  },
  { name: "buildQuote", label: "Custom build quote ($)", hint: "Paid once." },
];

/** "$110 gain", with the word carrying the meaning instead of a colour. */
function describeGain(gain: number) {
  const cents = Math.round(gain * 100);
  if (cents === 0) return { label: "Monthly gain or loss", text: "Breaks even" };
  return cents > 0
    ? { label: "Monthly gain", text: formatMoney(gain) }
    : { label: "Monthly loss", text: formatMoney(gain) };
}

function describeBreakEven(months: number | null) {
  if (months === null) {
    return "Custom will not pay for itself on cost, because it doesn’t cost less to run each month.";
  }
  if (months === 0) return "Custom pays for itself straight away, because there is no build cost.";
  if (months < 1) return "Custom pays for itself in less than a month.";
  const rounded = formatNumber(months);
  return `Custom pays for itself after about ${rounded} ${rounded === "1" ? "month" : "months"}.`;
}

export function ChatbotCalculator() {
  const [values, setValues] = useState(examples);
  const [touched, setTouched] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  const parse = ({ name, max }: Question) => parseAmount(values[name], max);
  const amount = (name: Name) => parseAmount(values[name]).value ?? 0;

  const monthlyReady = monthly.every((question) => parse(question).error === undefined);
  const result = monthlyResult({
    conversations: amount("conversations"),
    percentage: amount("percentage"),
    minutes: amount("minutes"),
    hourlyValue: amount("hourlyValue"),
    toolPrice: amount("toolPrice"),
  });
  const gain = describeGain(result.gain);

  const comparisonReady = comparison.every((question) => parse(question).error === undefined);
  const breakEven = comparisonReady
    ? describeBreakEven(
        breakEvenMonths({
          buildQuote: amount("buildQuote"),
          readyMadePrice: amount("readyMadePrice"),
          customRunningCost: amount("customRunningCost"),
        }),
      )
    : "Fill in all three amounts to see when a custom build would pay for itself.";

  const summary = [
    monthlyReady
      ? `Estimate: ${formatNumber(result.hours)} hours saved, worth ${formatMoney(result.timeValue)}. ${gain.label}: ${gain.text}.`
      : "Some numbers need fixing before there is an estimate.",
    comparisonReady ? breakEven : "",
  ].join(" ");

  // The visible results change at once. Screen readers hear them after a pause, so
  // typing isn't interrupted at every digit.
  useEffect(() => {
    if (!touched) return;
    const timer = setTimeout(() => setAnnouncement(summary), 900);
    return () => clearTimeout(timer);
  }, [summary, touched]);

  const renderQuestion = (question: Question, optional = false) => {
    const { name, label, hint } = question;
    const blankIsFine = optional && values[name].trim() === "";
    return (
      <Field
        key={name}
        id={`calc-${name}`}
        label={label}
        hint={hint}
        error={blankIsFine ? undefined : parse(question).error}
      >
        {(control) => (
          // Text with a number keypad, because type="number" hides invalid typing.
          <input
            {...control}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={values[name]}
            onChange={(event) => {
              setValues({ ...values, [name]: event.target.value });
              setTouched(true);
            }}
          />
        )}
      </Field>
    );
  };

  return (
    // The fields have no names, so nothing could reach the address bar even if the
    // form were submitted.
    <form className="calculator" noValidate onSubmit={(event) => event.preventDefault()}>
      <section className="calculator-part" aria-labelledby="monthly-title">
        <div className="fields">
          <h2 id="monthly-title">Is a chatbot worth it each month?</h2>
          <p>
            <span className="highlight">These are example numbers.</span> Replace them with
            your own.
          </p>
          {monthly.map((question) => renderQuestion(question))}
        </div>
        <div className="results">
          <h3>Your estimate</h3>
          {monthlyReady ? (
            <dl>
              <div>
                <dt>Hours saved each month</dt>
                <dd>{formatNumber(result.hours)}</dd>
              </div>
              <div>
                <dt>Value of that time</dt>
                <dd>{formatMoney(result.timeValue)}</dd>
              </div>
              <div>
                <dt>{gain.label}</dt>
                <dd>{gain.text}</dd>
              </div>
            </dl>
          ) : (
            <p>Fix the numbers marked in the form to see an estimate.</p>
          )}
          <p className="meta">
            This is an estimate, not a promise. It’s only as good as the numbers you enter.
          </p>
        </div>
      </section>

      <section className="calculator-part" aria-labelledby="comparison-title">
        <div className="fields">
          <h2 id="comparison-title">Ready-made or custom?</h2>
          <p>Optional. Compare a monthly subscription with paying once for a custom build.</p>
          {comparison.map((question) => renderQuestion(question, true))}
        </div>
        <div className="results">
          <h3>Break-even point</h3>
          <p className={comparisonReady ? "results-answer" : undefined}>{breakEven}</p>
          <p className="meta">
            This estimate compares cost only. It ignores repairs, changes and how well each
            option works.
          </p>
        </div>
      </section>

      <p role="status" className="visually-hidden">
        {announcement}
      </p>
    </form>
  );
}
