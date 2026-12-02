"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [done, setDone] = useState(false);

  return (
    <button
      type="button"
      className="btn btn--line"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setDone(true);
          setTimeout(() => setDone(false), 1800);
        } catch {
          /* clipboard blocked: the mailto link still works */
        }
      }}
    >
      {done ? "Copied" : "Copy email"}
    </button>
  );
}
