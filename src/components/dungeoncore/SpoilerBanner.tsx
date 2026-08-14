/** SpoilerBanner — structural-spoiler warning strip. */
export function SpoilerBanner({ text }: { text: string }) {
  return (
    <div className="spoiler">
      <span className="x" aria-hidden="true">
        ◆
      </span>
      {text}
    </div>
  );
}
