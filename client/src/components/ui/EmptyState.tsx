import type { ReactNode } from "react";

export function EmptyState({ title, text, action }: { title: string; text: string; action?: ReactNode }) {
  return (
    <div className="empty">
      <svg viewBox="0 0 64 64" width="56" height="56" aria-hidden className="empty-icon">
        <path d="M8 30 32 10l24 20v22H8z" pathLength="1" />
        <path d="M26 52V38h12v14" pathLength="1" />
      </svg>
      <h3>{title}</h3>
      <p>{text}</p>
      {action}
    </div>
  );
}
