// The roofline draws itself once on load (stroke-dashoffset, pure CSS)
export function BrandMark() {
  return (
    <div className="brand">
      <svg viewBox="0 0 40 40" width="28" height="28" aria-hidden>
        <path className="brand-line" pathLength="1" d="M5 20 20 7l15 13M10 17v16h20V17M17 33V24h6v9" />
      </svg>
      <span>Estate Tracker</span>
    </div>
  );
}
