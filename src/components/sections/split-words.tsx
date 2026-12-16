import { Fragment } from "react";

/**
 * Splits a headline into masked words that rise in sequence on load. Line breaks are
 * passed as "\n". Screen readers get the plain sentence via aria-label on the parent.
 */
export function SplitWords({ text, offset = 0 }: { text: string; offset?: number }) {
  let index = offset;
  return (
    <span className="split-words">
      {text.split("\n").map((line, lineIndex) => (
        <Fragment key={lineIndex}>
          {lineIndex > 0 && <br />}
          {line.split(" ").map((word, wordIndex) => (
            <Fragment key={`${lineIndex}-${wordIndex}`}>
              {wordIndex > 0 && " "}
              <span className="word" aria-hidden="true">
                <span style={{ ["--i" as string]: index++ }}>{word}</span>
              </span>
            </Fragment>
          ))}
        </Fragment>
      ))}
    </span>
  );
}
