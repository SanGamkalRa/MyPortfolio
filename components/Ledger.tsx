"use client";

import { useEffect, useRef, useState } from "react";
import { ledger } from "@/lib/content";

/** Splits "300+" into 300 and "+" so the number can be counted up. */
function parse(value: string) {
  const match = value.match(/^(\d+)(.*)$/);
  if (!match) return { target: 0, suffix: value };
  return { target: Number(match[1]), suffix: match[2] };
}

export default function Ledger() {
  const ref = useRef<HTMLDListElement>(null);
  const [run, setRun] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRun(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRun(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <dl className="ledger" ref={ref}>
      {ledger.map((stat, i) => (
        <div className="ledger__item" key={stat.label}>
          <dt className="ledger__value">
            <Counter value={stat.value} run={run} delay={i * 140} />
          </dt>
          <dd className="ledger__label">{stat.label}</dd>
        </div>
      ))}
    </dl>
  );
}

function Counter({
  value,
  run,
  delay,
}: {
  value: string;
  run: boolean;
  delay: number;
}) {
  const { target, suffix } = parse(value);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!run) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(target);
      return;
    }

    let frame = 0;
    let start = 0;
    const duration = 1100;

    const timer = window.setTimeout(() => {
      const step = (now: number) => {
        if (!start) start = now;
        const t = Math.min((now - start) / duration, 1);
        // ease-out so it slows as it lands
        setShown(Math.round(target * (1 - Math.pow(1 - t, 3))));
        if (t < 1) frame = window.requestAnimationFrame(step);
      };
      frame = window.requestAnimationFrame(step);
    }, delay);

    return () => {
      window.clearTimeout(timer);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [run, target, delay]);

  return (
    <>
      {shown}
      {suffix}
    </>
  );
}