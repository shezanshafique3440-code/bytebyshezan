"use client";

import { useState } from "react";

type Props = {
  label: string;
  /** What to copy. Leave it out to copy the address of the page. */
  text?: string;
  /** Return false to stop the copy, for example when a form isn't complete. */
  canCopy?: () => boolean;
  /** Selected when the browser blocks copying, so the reader can copy it themselves. */
  fallbackId?: string;
  className?: string;
};

export function CopyButton({ label, text, canCopy, fallbackId, className }: Props) {
  const [message, setMessage] = useState("");

  async function copy() {
    if (canCopy && !canCopy()) return;
    try {
      await navigator.clipboard.writeText(
        text ?? window.location.origin + window.location.pathname,
      );
      setMessage("Copied");
    } catch {
      const field = fallbackId ? document.getElementById(fallbackId) : null;
      if (field instanceof HTMLTextAreaElement) {
        field.focus();
        field.select();
        setMessage("Couldn’t copy. The text is selected, so you can copy it yourself.");
      } else {
        setMessage("Couldn’t copy. Copy it from the address bar instead.");
      }
    }
    setTimeout(() => setMessage(""), 4000);
  }

  return (
    <>
      <button type="button" className={className} onClick={copy}>
        {label}
      </button>
      <span role="status" className="copy-status">
        {message}
      </span>
    </>
  );
}
