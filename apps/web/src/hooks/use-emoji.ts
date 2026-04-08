import { useRef } from "react";

export function useEmoji() {
  const ref = useRef<HTMLTextAreaElement | null>(null);
  const cursorRef = useRef({ start: 0, end: 0 });

  const saveCursor = () => {
    const el = ref.current;
    if (!el) return;

    cursorRef.current = {
      start: el.selectionStart,
      end: el.selectionEnd,
    };
  };

  const insertEmoji = (emoji: string, value: string, setValue: (v: string) => void) => {
    const el = ref.current;
    if (!el) return;

    const { start, end } = cursorRef.current;
    const next = value.slice(0, start) + emoji + value.slice(end);

    setValue(next);

    requestAnimationFrame(() => {
      const cursor = start + emoji.length;

      el.focus();
      el.selectionStart = cursor;
      el.selectionEnd = cursor;
    });
  };

  return {
    ref,
    saveCursor,
    insertEmoji,
  };
}
