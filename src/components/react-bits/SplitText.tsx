import type { CSSProperties } from "react";

/*
 * Adapted from React Bits "SplitText" (https://reactbits.dev, © David Haz,
 * MIT + Commons Clause): splitType="words", mask, effect="rise", trigger="load".
 *
 * The GSAP runtime is replaced by the CSS keyframes in globals.css, so this is a
 * Server Component: the text is in the HTML and paints without waiting for JS.
 */
interface SplitTextProps {
  lines: readonly string[];
  /** Milliseconds between words */
  stagger?: number;
}

export default function SplitText({ lines, stagger = 70 }: SplitTextProps) {
  const words = lines.map((line) => line.split(" "));

  return words.map((line, l) => {
    const offset = words.slice(0, l).flat().length;
    return (
      <span key={l} className="block">
        {line.map((word, w) => (
          <span key={w}>
            <span className="split-mask">
              <span
                className="split-word"
                style={{ "--delay": `${(offset + w) * stagger}ms` } as CSSProperties}
              >
                {word}
              </span>
            </span>{" "}
          </span>
        ))}
      </span>
    );
  });
}
