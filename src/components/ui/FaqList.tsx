import type { Faq } from '@/content/faqs';

/** Text in [brackets] is highlighted, because it still needs confirming. */
function Answer({ text }: { text: string }) {
  return text
    .split(/(\[[^\]]*\])/)
    .filter(Boolean)
    .map((part, i) =>
      part.startsWith('[') ? (
        <span key={i} className="ph">
          {part}
        </span>
      ) : (
        part
      ),
    );
}

type FaqListProps = {
  items: Faq[];
  /** Home page version: one long column, and [brackets] are not highlighted. */
  plain?: boolean;
};

export function FaqList({ items, plain = false }: FaqListProps) {
  return (
    <div className="qas">
      {items.map(({ q, a }, i) => (
        <details key={q} className="qa" data-r="up" style={{ '--i': plain ? i : i % 2 }}>
          <summary>
            <em>{String(i + 1).padStart(2, '0')}</em>
            <span>{q}</span>
            <i aria-hidden="true" />
          </summary>
          <p>{plain ? a : <Answer text={a} />}</p>
        </details>
      ))}
    </div>
  );
}
