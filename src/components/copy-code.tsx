"use client";

import { type MouseEvent, type ReactNode, useState } from "react";

/** Makes the "Copy code" buttons in rendered Markdown work. */
export function CopyCode({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState("");

  async function onClick(event: MouseEvent<HTMLDivElement>) {
    const button = (event.target as Element).closest("[data-copy-code]");
    const code = button?.closest(".code-block")?.querySelector("pre");
    if (!button || !code) return;

    let label = "Copied";
    try {
      await navigator.clipboard.writeText(code.textContent ?? "");
      setMessage("Code copied");
    } catch {
      // Clipboard access can be blocked. Selecting the code lets the reader copy it.
      window.getSelection()?.selectAllChildren(code);
      label = "Code selected";
      setMessage("Couldn’t copy. The code is selected, so you can copy it yourself.");
    }
    button.textContent = label;
    setTimeout(() => {
      button.textContent = "Copy code";
      setMessage("");
    }, 2000);
  }

  return (
    <div onClick={onClick}>
      {children}
      <p role="status" className="visually-hidden">
        {message}
      </p>
    </div>
  );
}
