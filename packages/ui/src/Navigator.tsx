import type { ReactNode } from "react";

type NavigatorProps = {
  leading?: ReactNode;
  title?: string;
};

export function Navigator({ leading, title }: NavigatorProps) {
  return (
    <header className="sticky top-0 z-10 bg-grey pt-[env(safe-area-inset-top)]">
      <div
        className={`mx-auto flex h-13 max-w-140 items-center gap-3 ${
          leading ? "px-4" : "px-5"
        }`}
      >
        {leading}
        {title && (
          <h1
            className={`min-w-0 truncate ${
              leading ? "text-t5 font-semibold" : "text-t4 font-bold"
            }`}
          >
            {title}
          </h1>
        )}
      </div>
    </header>
  );
}
