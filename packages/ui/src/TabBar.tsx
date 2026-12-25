import type { ReactNode } from "react";

type TabBarProps = {
  children: ReactNode;
};

export function TabBar({ children }: TabBarProps) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-10 bg-base">
      <div className="mx-auto flex max-w-140 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] *:flex-1">
        {children}
      </div>
    </nav>
  );
}

type TabBarItemProps = {
  icon: ReactNode;
  label: string;
  selected?: boolean;
};

export function TabBarItem({ icon, label, selected = false }: TabBarItemProps) {
  return (
    <span className="flex flex-col items-center gap-1">
      <span className={selected ? "text-icon-primary" : "text-icon-secondary"}>
        {icon}
      </span>
      <span
        className={`text-st13 ${
          selected ? "font-semibold text-primary" : "font-medium text-tertiary"
        }`}
      >
        {label}
      </span>
    </span>
  );
}
