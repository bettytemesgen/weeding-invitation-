"use client";

import { useState, useEffect } from "react";

const WORDS = ["Uniquely Yours", "Modern & Elegant", "Simple & Instant"];

export default function HeroTypingText() {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    if (subIndex === WORDS[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => {
        setReverse(true);
      }, 2000);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % WORDS.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 40 : 90);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse]);

  return (
    <span className="text-[#B49A4E] font-italiana font-normal underline decoration-[#B49A4E]/40 underline-offset-4 sm:underline-offset-8">
      {WORDS[index].substring(0, subIndex)}
      <span className="inline-block w-0.5 h-[0.85em] bg-[#B49A4E] ml-1 animate-pulse align-baseline" />
    </span>
  );
}
