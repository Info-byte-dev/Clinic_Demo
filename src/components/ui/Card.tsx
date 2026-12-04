import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverLift?: boolean;
}

export function Card({
  children,
  className = "",
  hoverLift = false,
}: CardProps) {
  return (
    <div
      className={`rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] shadow-[0_6px_24px_rgba(22,43,58,0.04)] ${
        hoverLift
          ? "transition-transform duration-200 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(22,43,58,0.08)]"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
