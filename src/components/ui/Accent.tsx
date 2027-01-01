/** Renders CMS text where *starred words* become <em> (styled by the surrounding heading). */
export default function Accent({ text, className }: { text: string; className?: string }) {
  return (
    <>
      {text.split(/\*(.+?)\*/g).map((part, i) =>
        i % 2 ? (
          <em key={i} className={className}>
            {part}
          </em>
        ) : (
          part
        )
      )}
    </>
  );
}
