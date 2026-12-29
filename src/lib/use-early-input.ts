import { useEffect, useRef } from "react";

/**
 * Picks up what someone typed before the page's scripts were ready. The browser keeps
 * their text in the field, but React starts from the original value and would ignore it.
 *
 * `fields` maps each field's id to the function that saves its value.
 */
export function useEarlyInput(fields: Record<string, (value: string) => void>) {
  const first = useRef(fields);
  useEffect(() => {
    for (const [id, save] of Object.entries(first.current)) {
      const field = document.getElementById(id);
      if (field instanceof HTMLSelectElement) {
        if (field.value !== "") save(field.value);
      } else if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
        if (field.value !== field.defaultValue) save(field.value);
      }
    }
  }, []);
}
