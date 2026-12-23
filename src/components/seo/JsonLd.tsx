/** Structured data for search engines. */
export function JsonLd({ data }: { data: object[] }) {
  return data.map((item, i) => (
    <script
      key={i}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, '\\u003c') }}
    />
  ));
}
