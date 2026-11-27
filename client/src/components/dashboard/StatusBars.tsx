import { STATUS_OPTIONS } from "~/constants";
import type { PropertyStatus } from "~/types";

// Bars grow from 0 with a CSS keyframe; width is just a custom property.
export function StatusBars({ counts }: { counts: Partial<Record<PropertyStatus, number>> }) {
  const max = Math.max(1, ...STATUS_OPTIONS.map((s) => counts[s.value] ?? 0));
  return (
    <div className="bars">
      {STATUS_OPTIONS.map((s, i) => {
        const n = counts[s.value] ?? 0;
        return (
          <div className="bar-row" key={s.value}>
            <span>{s.label}</span>
            <div className="bar-track">
              <div className={`bar bar-${s.value}`} style={{ ["--w" as string]: `${(n / max) * 100}%`, ["--i" as string]: i }} />
            </div>
            <b>{n}</b>
          </div>
        );
      })}
    </div>
  );
}
