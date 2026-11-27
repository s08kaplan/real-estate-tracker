import type { ReactNode } from "react";

type Props = { label: string; error?: string; hint?: string; children: ReactNode; className?: string };

// Label + control + error. `key` on the error makes it re-trigger the shake animation.
export function Field({ label, error, hint, children, className = "" }: Props) {
  return (
    <label className={`field ${className}`}>
      <span className="field-label">{label}</span>
      {children}
      {error ? (
        <span key={error} className="field-error" role="alert">
          {error}
        </span>
      ) : (
        hint && <span className="field-hint">{hint}</span>
      )}
    </label>
  );
}
