import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className = "" }: CardProps) {
  return (
    <section className={`rounded-xl bg-layered px-5 py-6 ${className}`}>
      {children}
    </section>
  );
}
