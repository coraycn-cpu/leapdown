import Link from "next/link";
import { Fragment } from "react";

const INTERNAL_LINK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;

/** Renders `[label](/path)` in content strings as internal links; other text is untouched. */
export function InlineLinks({ text }: { text: string }) {
  const nodes: React.ReactNode[] = [];
  let cursor = 0;

  for (const match of text.matchAll(INTERNAL_LINK)) {
    const [raw, label, href] = match;
    nodes.push(
      <Fragment key={match.index}>
        {text.slice(cursor, match.index)}
        <Link href={href} className="text-[color:var(--ad-teal)] hover:underline">
          {label}
        </Link>
      </Fragment>,
    );
    cursor = match.index + raw.length;
  }

  return (
    <>
      {nodes}
      {text.slice(cursor)}
    </>
  );
}
