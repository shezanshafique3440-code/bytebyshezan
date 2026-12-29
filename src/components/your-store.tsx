"use client";

import { type FormEvent, useMemo, useRef, useState } from "react";
import { exampleQuestions, exampleText } from "@/lib/your-text/example";
import { markWords, maxTextLength, searchText } from "@/lib/your-text/search";
import type { Passage } from "@/lib/your-text/split";
import { useEarlyInput } from "@/lib/use-early-input";
import { CopyButton } from "./copy-button";
import { Field } from "./field";

type Exchange = {
  id: number;
  question: string;
  score: number;
  /** Null when no passage is good enough. */
  best: { passage: Passage; keys: string[] } | null;
};

const maxQuestionLength = 300;
const count = (n: number) => new Intl.NumberFormat("en-US").format(n);

/** Everything here stays in this component's memory. It has no network or storage calls. */
export function YourStore() {
  const [text, setText] = useState("");
  const [question, setQuestion] = useState("");
  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const [missing, setMissing] = useState<"text" | "question" | null>(null);
  const nextId = useRef(0);
  useEarlyInput({ "your-text": setText, "your-question": setQuestion });

  const tooLong = text.length > maxTextLength;
  const search = useMemo(() => (tooLong ? null : searchText(text)), [text, tooLong]);
  const passages = search?.passages.length ?? 0;
  const gaps = [
    ...new Set(exchanges.filter(({ best }) => best === null).map(({ question }) => question)),
  ];

  let textError: string | undefined;
  if (tooLong) {
    textError = `Your text is ${count(text.length)} characters. Shorten it to ${count(maxTextLength)} or fewer.`;
  } else if (missing === "text") textError = "Paste some text first, or load the example.";

  function ask(asked: string) {
    if (!search || passages === 0) {
      setMissing("text");
      document.getElementById("your-text")?.focus();
      return;
    }
    if (!asked) {
      setMissing("question");
      document.getElementById("your-question")?.focus();
      return;
    }
    const id = nextId.current++;
    setExchanges((all) => [...all, { id, question: asked, ...search.ask(asked) }]);
    setMissing(null);
    setQuestion("");
  }

  function replaceText(next: string) {
    setText(next);
    setExchanges([]);
    setQuestion("");
    setMissing(null);
  }

  return (
    // No field has a name, so nothing typed here can end up in the address bar.
    <div className="demo">
      <form className="fields" noValidate autoComplete="off" onSubmit={(event) => event.preventDefault()}>
        <h2>1. Add your text</h2>
        <p className="notice">
          Your text and questions stay in this browser tab. Nothing is sent, saved or
          logged, and it’s all gone when you close or reload the page. Please don’t paste
          private data, such as customer details.
        </p>
        <Field
          id="your-text"
          label="Your policy or FAQ"
          hint={`Up to ${count(maxTextLength)} characters. Headings help the search.`}
          error={textError}
        >
          {(control) => (
            <textarea
              {...control}
              rows={14}
              spellCheck={false}
              value={text}
              onChange={(event) => {
                setText(event.target.value);
                setMissing(null);
              }}
            />
          )}
        </Field>
        <div className="actions">
          <button type="button" className="button button-plain" onClick={() => replaceText(exampleText)}>
            Load an example
          </button>
          <button
            type="button"
            className="button button-plain"
            onClick={() => {
              replaceText("");
              document.getElementById("your-text")?.focus();
            }}
          >
            Clear everything
          </button>
          <p className="meta" role="status">
            {passages > 0 && `Ready. ${passages === 1 ? "1 passage" : `${passages} passages`} to search.`}
          </p>
        </div>
      </form>

      <div>
        <div className="chat chat-first">
          <h2>2. Ask what a customer would ask</h2>
          {text === exampleText && (
            <ul className="chat-examples" aria-label="Questions for the example">
              {exampleQuestions.map((example) => (
                <li key={example}>
                  <button type="button" onClick={() => ask(example)}>
                    {example}
                  </button>
                </li>
              ))}
            </ul>
          )}
          <div className="chat-log" role="log" aria-label="Questions and answers">
            {exchanges.map(({ id, question, score, best }) => (
              <div key={id} className="exchange">
                <p className="chat-question">
                  <span className="visually-hidden">You asked: </span>
                  {question}
                </p>
                <div className="chat-answer">
                  {best ? (
                    <>
                      {best.passage.heading && (
                        <p className="chat-heading">
                          <Marked text={best.passage.heading} keys={best.keys} />
                        </p>
                      )}
                      <p className="chat-passage">
                        <Marked text={best.passage.text} keys={best.keys} />
                      </p>
                      <p className="meta">
                        The best passage in your text, word for word. Match score{" "}
                        {Math.round(score * 100)}%.
                      </p>
                    </>
                  ) : (
                    <p>
                      I couldn’t find that in your text. A customer asking this would need a
                      person, or a clearer page.
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
          <form
            className="chat-form"
            noValidate
            autoComplete="off"
            onSubmit={(event: FormEvent) => {
              event.preventDefault();
              ask(question.trim());
            }}
          >
            <Field
              id="your-question"
              label="Your question"
              error={missing === "question" ? "Type a question first." : undefined}
            >
              {(control) => (
                <input
                  {...control}
                  type="text"
                  maxLength={maxQuestionLength}
                  value={question}
                  enterKeyHint="search"
                  onChange={(event) => {
                    setQuestion(event.target.value);
                    setMissing(null);
                  }}
                />
              )}
            </Field>
            <button type="submit" className="button">
              Ask
            </button>
          </form>
        </div>

        {gaps.length > 0 && (
          <section className="gaps" aria-labelledby="gaps-title">
            <h2 id="gaps-title">Gaps in your content</h2>
            <p>
              Your text didn’t seem to answer these. Check each one yourself first: this demo
              matches words, so it can miss an answer that’s worded differently.
            </p>
            <ul>
              {gaps.map((gap) => (
                <li key={gap}>{gap}</li>
              ))}
            </ul>
            <div className="actions">
              <CopyButton
                className="button button-plain"
                label="Copy list"
                text={gaps.map((gap) => `- ${gap}`).join("\n")}
              />
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

function Marked({ text, keys }: { text: string; keys: string[] }) {
  return markWords(text, keys).map((part, index) =>
    part.marked ? <mark key={index}>{part.text}</mark> : part.text,
  );
}
