/**
 * SectionHead — view header (tag / title / sub).
 * Title uses the glitch effect unless `glitch` is false.
 */
export function SectionHead({
  tag,
  title,
  sub,
  glitch = true,
}: {
  tag: string;
  title: string;
  sub?: string;
  glitch?: boolean;
}) {
  return (
    <div className="sectionhead">
      <div className="sectionhead__tag">{tag}</div>
      {title &&
        (glitch ? (
          <h1 className="sectionhead__title glitch" data-t={title}>
            {title}
          </h1>
        ) : (
          <h1 className="sectionhead__title">{title}</h1>
        ))}
      {sub && <p className="sectionhead__sub">{sub}</p>}
    </div>
  );
}
