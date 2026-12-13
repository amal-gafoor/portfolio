// Same look as the home page "Question:" heading: grey label, then the bold title.
export function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <h2 className="heading mb-8 text-2xl leading-tight md:mb-12 md:text-4xl">
      <span className="text-muted-foreground">{kicker}: </span>
      {title}
    </h2>
  );
}
