/** ProgressRing — circular reading-progress indicator (sidebar header). */
export function ProgressRing({ pct }: { pct: number }) {
  const r = 16;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - Math.max(0, Math.min(1, pct)));
  return (
    <div
      className="progress-ring"
      role="img"
      aria-label={`Reading progress: ${Math.round(pct * 100)} percent of chapters marked as read`}
      title={`${Math.round(pct * 100)}% of chapters marked as read`}
    >
      <svg width="40" height="40" viewBox="0 0 40 40">
        <circle className="progress-ring__track" cx="20" cy="20" r={r} />
        <circle
          className="progress-ring__fill"
          cx="20"
          cy="20"
          r={r}
          strokeDasharray={circ}
          strokeDashoffset={offset}
        />
      </svg>
      <span className="progress-ring__pct">{Math.round(pct * 100)}</span>
    </div>
  );
}
