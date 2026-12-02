"use client";

import { useEffect, useState } from "react";

export default function Typewriter({ words }: { words: string[] }) {
  const [text, setText] = useState(words[0]);
  const key = words.join("|");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let wi = 0;
    let ci = words[0].length;
    let deleting = true;
    let t: ReturnType<typeof setTimeout>;

    const step = () => {
      if (deleting) {
        ci--;
        setText(words[wi].slice(0, ci));
        if (ci === 0) {
          deleting = false;
          wi = (wi + 1) % words.length;
          t = setTimeout(step, 250);
          return;
        }
        t = setTimeout(step, 32);
      } else {
        ci++;
        setText(words[wi].slice(0, ci));
        if (ci === words[wi].length) {
          deleting = true;
          t = setTimeout(step, 1900);
          return;
        }
        t = setTimeout(step, 60);
      }
    };

    t = setTimeout(step, 1900);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return (
    <span className="type" aria-label={words.join(", ")}>
      <span aria-hidden="true">{text}</span>
      <span className="type__caret" aria-hidden="true" />
    </span>
  );
}
