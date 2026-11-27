import { useCountUp } from "~/lib/useCountUp";

export function StatCard({ label, value }: { label: string; value: number }) {
  const shown = useCountUp(value);
  return (
    <div className="stat">
      <span className="stat-value">{shown}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}
