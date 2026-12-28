"use client";

import Link from "@/components/link";
import { useSearchParams } from "next/navigation";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import {
  type SearchEntry,
  getSearchWords,
  minQueryLength,
  searchGuides,
  wordPattern,
} from "@/lib/search";

const count = (n: number, noun: string) => `${n} ${noun}${n === 1 ? "" : "s"}`;

function Highlighted({ text, words }: { text: string; words: string[] }) {
  // Splitting on a pattern with one group puts each match at an odd position.
  return text
    .split(wordPattern(words))
    .map((part, index) => (index % 2 === 1 ? <mark key={index}>{part}</mark> : part));
}

/** Holds the form's space while it loads, so the footer doesn't jump. */
export function SearchPlaceholder() {
  return (
    <div className="search" style={{ visibility: "hidden" }} aria-hidden="true">
      <label>Words to look for</label>
      <input disabled />
      <p role="status" className="meta" />
      <ul className="guide-list" />
    </div>
  );
}

export function Search() {
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [entries, setEntries] = useState<SearchEntry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const searched = useDeferredValue(query.trim());

  useEffect(() => {
    const controller = new AbortController();
    fetch("/search-index.json", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Search index returned ${response.status}`);
        return response.json();
      })
      .then(setEntries)
      .catch((error) => {
        if (!controller.signal.aborted) {
          console.error(error);
          setFailed(true);
        }
      });
    return () => controller.abort();
  }, []);

  // Keeps the address shareable, and restores the search when the reader comes back.
  useEffect(() => {
    const timer = setTimeout(() => {
      const search = searched ? `?q=${encodeURIComponent(searched)}` : "";
      if (window.location.search !== search) {
        window.history.replaceState(null, "", window.location.pathname + search);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [searched]);

  const ready = searched.length >= minQueryLength;
  const words = useMemo(() => getSearchWords(searched), [searched]);
  const results = useMemo(
    () => (entries && ready ? searchGuides(entries, searched) : []),
    [entries, ready, searched],
  );
  const passages = results.reduce((total, result) => total + result.passages.length, 0);

  let status = "";
  if (failed) status = "Search couldn’t load. Check your connection and reload the page.";
  else if (searched && !entries) status = "Loading guides…";
  else if (entries?.length === 0) status = "There are no published guides to search yet.";
  else if (searched && !ready) status = `Type at least ${minQueryLength} characters.`;
  else if (searched && results.length === 0) status = `No guides match “${searched}”.`;
  else if (searched)
    status = `${count(passages, "matching passage")} in ${count(results.length, "guide")}`;

  const noMatch = ready && results.length === 0 && !!entries?.length;

  return (
    <div className="search">
      <form role="search" onSubmit={(event) => event.preventDefault()}>
        <label htmlFor="search-input">Words to look for</label>
        <input
          id="search-input"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          autoComplete="off"
          enterKeyHint="search"
        />
      </form>
      <p role="status" className={noMatch ? "search-none" : "meta"}>
        {status}
      </p>
      {noMatch && (
        <p>
          Check the spelling or try fewer words. You can also{" "}
          <Link href="/guides/">browse all guides</Link>.
        </p>
      )}
      <ul className="guide-list">
        {results.map((result) => (
          <li key={result.slug}>
            <h2>
              <Link href={`/guides/${result.slug}/`}>
                <Highlighted text={result.title} words={words} />
              </Link>
            </h2>
            <p className="meta">{result.topic}</p>
            <ul className="passages">
              {result.passages.map(({ id, heading, text }) => (
                <li key={id}>
                  <h3>
                    <Link href={`/guides/${result.slug}/${id ? `#${id}` : ""}`}>
                      <Highlighted text={heading || "Introduction"} words={words} />
                    </Link>
                  </h3>
                  <p>
                    <Highlighted text={text} words={words} />
                  </p>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
