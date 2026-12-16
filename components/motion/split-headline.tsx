/**
 * Word-by-word masked rise for hero headlines. Pure CSS (see .word in
 * globals.css), so it is a Server Component, plays before hydration and
 * keeps the h1 text fully readable to crawlers and screen readers.
 */
export function SplitHeadline({
  text,
  startIndex = 0,
}: {
  text: string;
  startIndex?: number;
}) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <>
      {words.map((word, i) => (
        <span key={`${word}-${i}`}>
          <span className="word">
            <span style={{ "--i": startIndex + i } as React.CSSProperties}>
              {word}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}
