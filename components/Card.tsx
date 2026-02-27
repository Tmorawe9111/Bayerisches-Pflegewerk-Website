import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className = "" }: Props) {
  return (
    <div
      className={`rounded-[var(--radius)] bg-surface shadow-[var(--shadow)]/40 border border-border/60 p-6 sm:p-7 ${className}`}
    >
      {children}
    </div>
  );
}

