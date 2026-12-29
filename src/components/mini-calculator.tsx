"use client";

import { useState } from "react";
import {
  describeGain,
  exampleValues,
  formatMoney,
  formatNumber,
  monthlyResult,
  parseAmount,
} from "@/lib/chatbot-cost";
import { calculatorPath } from "@/lib/paths";
import { useAnnouncement } from "@/lib/use-announcement";
import { useEarlyInput } from "@/lib/use-early-input";
import { Field } from "./field";
import Link from "./link";

const questions = [
  { name: "conversations", label: "Conversations a month" },
  { name: "minutes", label: "Minutes each" },
  { name: "hourlyValue", label: "Value of one hour ($)" },
] as const;

const percentage = Number(exampleValues.percentage);
const toolPrice = Number(exampleValues.toolPrice);

/** The homepage version. It fixes two of the full calculator's numbers and says so. */
export function MiniCalculator() {
  const [values, setValues] = useState({
    conversations: exampleValues.conversations,
    minutes: exampleValues.minutes,
    hourlyValue: exampleValues.hourlyValue,
  });

  const save = (name: keyof typeof values) => (value: string) =>
    setValues((all) => ({ ...all, [name]: value }));
  useEarlyInput(Object.fromEntries(questions.map(({ name }) => [`mini-${name}`, save(name)])));

  const amounts = {
    conversations: parseAmount(values.conversations),
    minutes: parseAmount(values.minutes),
    hourlyValue: parseAmount(values.hourlyValue),
  };
  const ready = Object.values(amounts).every(({ error }) => error === undefined);
  const { hours, timeValue, gain } = monthlyResult({
    conversations: amounts.conversations.value ?? 0,
    minutes: amounts.minutes.value ?? 0,
    hourlyValue: amounts.hourlyValue.value ?? 0,
    percentage,
    toolPrice,
  });
  const result = describeGain(gain);
  const detail = ready
    ? `${formatNumber(hours)} ${hours === 1 ? "hour" : "hours"} saved, worth ${formatMoney(timeValue)}`
    : "Fix the marked number to see an estimate";

  const [announcement, startAnnouncing] = useAnnouncement(
    ready ? `${result.label}: ${result.text}. ${detail}.` : detail,
  );

  return (
    <form className="mini" noValidate onSubmit={(event) => event.preventDefault()}>
      <div className="mini-fields">
        {questions.map(({ name, label }) => (
          <Field key={name} id={`mini-${name}`} label={label} error={amounts[name].error}>
            {(control) => (
              <input
                {...control}
                type="text"
                inputMode="decimal"
                autoComplete="off"
                value={values[name]}
                onChange={(event) => {
                  setValues({ ...values, [name]: event.target.value });
                  startAnnouncing();
                }}
              />
            )}
          </Field>
        ))}
      </div>
      <div className="mini-result">
        <div>
          <p className="mini-label">{ready ? result.label : "Monthly gain or loss"}</p>
          <p className="mini-number" data-long={result.text.length > 7 || undefined}>
            {ready ? result.text : "–"}
          </p>
        </div>
        <div>
          <p className="mini-detail">{detail}</p>
          <p className="meta">
            These are example numbers. This estimate assumes the bot handles {percentage}%
            of conversations and costs {formatMoney(toolPrice)} a month.
          </p>
          <p className="moment-link">
            <Link href={calculatorPath}>Open the full chatbot cost calculator</Link>
          </p>
        </div>
      </div>
      <p role="status" className="visually-hidden">
        {announcement}
      </p>
    </form>
  );
}
