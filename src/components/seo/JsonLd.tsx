/** Renders schema.org structured data. Server component; skips empty entries. */
export default function JsonLd({ data }: { data: unknown | unknown[] }) {
  const list = (Array.isArray(data) ? data : [data]).filter(Boolean);
  if (!list.length) return null;
  // Escape "<" so content can never close the script tag.
  const json = JSON.stringify(list.length === 1 ? list[0] : list).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
