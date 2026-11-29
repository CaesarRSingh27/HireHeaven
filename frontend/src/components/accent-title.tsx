type AccentTitleProps = {
  text: string;
};

/** Highlights the closing word of page titles in HireHeaven's theme-aware accent. */
export default function AccentTitle({ text }: AccentTitleProps) {
  const title = text.trim().replace(/\s+/g, " ");
  const lastSpace = title.lastIndexOf(" ");

  if (lastSpace < 0) {
    return <em className="page-title-highlight">{title}</em>;
  }

  return (
    <>
      {title.slice(0, lastSpace)}{" "}
      <em className="page-title-highlight">{title.slice(lastSpace + 1)}</em>
    </>
  );
}
