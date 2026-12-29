"use client";

import { type FormEvent, useRef, useState } from "react";
import {
  type DemoReply,
  entries,
  examples,
  fixedReply,
  maxQuestionLength,
} from "@/lib/demo/store";
import { useEarlyInput } from "@/lib/use-early-input";
import { Field } from "./field";

type Exchange = {
  id: number;
  question: string;
  /** Example replies were written in advance and don't call the server. */
  prepared: boolean;
  /** Missing while the answer is on its way. */
  reply?: DemoReply;
};

const failed: DemoReply = {
  kind: "problem",
  message:
    "That didn’t come through. Check your connection and try again. The example questions still work.",
};

async function askServer(question: string): Promise<DemoReply> {
  try {
    const response = await fetch("/api/demo-chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    });
    const reply: DemoReply = await response.json();
    return ["entry", "answer", "not-found", "problem"].includes(reply.kind) ? reply : failed;
  } catch {
    return failed;
  }
}

function prepare({ answer, sources }: (typeof examples)[number]): DemoReply {
  return sources.length > 0
    ? { kind: "answer", answer, sources, score: 1 }
    : { kind: "not-found", answer: fixedReply, score: 0, modelCalled: false };
}

function describeSteps({ prepared, reply }: Exchange): string {
  if (!reply || reply.kind === "problem") return "";
  if (prepared) {
    return reply.kind === "answer"
      ? "Example reply, written in advance to show how a full chatbot would sound."
      : "Example reply. The store’s entries don’t cover this question.";
  }
  const score = `Match score ${Math.round(reply.score * 100)}%.`;
  if (reply.kind === "entry") {
    return `${score} This demo is showing the store’s own text. A full chatbot would write the reply in its own words.`;
  }
  if (reply.kind === "answer") return `${score} An AI model wrote this from the matching entries.`;
  return reply.modelCalled
    ? `${score} An AI model checked the matching entries and found no answer.`
    : `${score} Too low to answer from the store’s entries.`;
}

/** What to print, and which entries it came from. */
function readReply(reply: DemoReply): { text: string; sources: string[] } {
  switch (reply.kind) {
    case "entry":
      return {
        text: entries.find(({ id }) => id === reply.source)?.text ?? "",
        sources: [reply.source],
      };
    case "answer":
      return { text: reply.answer, sources: reply.sources };
    case "not-found":
      return { text: reply.answer, sources: [] };
    case "problem":
      return { text: reply.message, sources: [] };
  }
}

export function DemoChat() {
  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const [question, setQuestion] = useState("");
  const [error, setError] = useState<string>();
  const [waiting, setWaiting] = useState(false);
  const nextId = useRef(0);
  useEarlyInput({ "demo-question": setQuestion });

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (waiting) return;
    const text = question.trim();
    if (!text) {
      setError("Type a question first.");
      document.getElementById("demo-question")?.focus();
      return;
    }
    const id = nextId.current++;
    setExchanges((all) => [...all, { id, question: text, prepared: false }]);
    setQuestion("");
    setError(undefined);
    setWaiting(true);
    const reply = await askServer(text);
    setExchanges((all) => all.map((one) => (one.id === id ? { ...one, reply } : one)));
    setWaiting(false);
    // Nothing is lost if it failed: the question goes back in the box to try again.
    if (reply.kind === "problem") setQuestion((typed) => typed || text);
  }

  function showExample(example: (typeof examples)[number]) {
    const id = nextId.current++;
    setExchanges((all) => [
      ...all,
      { id, question: example.question, prepared: true, reply: prepare(example) },
    ]);
  }

  return (
    <div className="chat">
      <h2>Ask the store</h2>
      <p id="examples-label">Try an example:</p>
      <ul className="chat-examples" aria-labelledby="examples-label">
        {examples.map((example) => (
          <li key={example.question}>
            <button type="button" onClick={() => showExample(example)}>
              {example.question}
            </button>
          </li>
        ))}
      </ul>

      <div className="chat-log" role="log" aria-label="Questions and answers">
        {exchanges.map((exchange) => {
          const { id, question, reply } = exchange;
          const shown = reply && readReply(reply);
          return (
            <div key={id} className="exchange">
              <p className="chat-question">
                <span className="visually-hidden">You asked: </span>
                {question}
              </p>
              {reply && shown ? (
                <div className="chat-answer" data-kind={reply.kind}>
                  <p>{shown.text}</p>
                  {shown.sources.length > 0 && (
                    <p className="chat-sources">
                      {shown.sources.length === 1 ? "Source: " : "Sources: "}
                      {entries
                        .filter((entry) => shown.sources.includes(entry.id))
                        .map((entry, index) => (
                          <span key={entry.id}>
                            {index > 0 && " and "}
                            <a href={`#entry-${entry.id}`}>{entry.title}</a>
                          </span>
                        ))}
                    </p>
                  )}
                  {reply.kind !== "problem" && <p className="meta">{describeSteps(exchange)}</p>}
                </div>
              ) : (
                <p className="chat-answer">Checking the store’s entries…</p>
              )}
            </div>
          );
        })}
      </div>

      {/* The field has no name, so a stray submit can't put the question in the address. */}
      <form className="chat-form" noValidate autoComplete="off" onSubmit={submit}>
        <Field
          id="demo-question"
          label="Your question"
          hint={`Up to ${maxQuestionLength} characters. ${maxQuestionLength - question.length} left.`}
          error={error}
        >
          {(control) => (
            <input
              {...control}
              type="text"
              value={question}
              maxLength={maxQuestionLength}
              enterKeyHint="send"
              onChange={(event) => {
                setQuestion(event.target.value);
                setError(undefined);
              }}
            />
          )}
        </Field>
        <button type="submit" className="button" aria-disabled={waiting || undefined}>
          {waiting ? "Checking…" : "Ask"}
        </button>
      </form>
    </div>
  );
}
