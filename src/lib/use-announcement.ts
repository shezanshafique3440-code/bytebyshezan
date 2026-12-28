import { useEffect, useState } from "react";

/**
 * Text for a screen reader status message. It follows `text` after a pause, so typing
 * isn't interrupted at every digit, and stays silent until `start` is called.
 */
export function useAnnouncement(text: string): [string, () => void] {
  const [started, setStarted] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    if (!started) return;
    const timer = setTimeout(() => setAnnouncement(text), 900);
    return () => clearTimeout(timer);
  }, [text, started]);

  return [announcement, () => setStarted(true)];
}
