import type { ComponentPropsWithRef } from "react";

type SearchFieldProps = Omit<
  ComponentPropsWithRef<"input">,
  "className" | "type" | "value"
> & {
  value: string;
  onClear: () => void;
};

export function SearchField({ value, onClear, ...rest }: SearchFieldProps) {
  return (
    <div className="flex items-center gap-2 rounded-lg bg-layered px-4 py-3">
      <svg
        aria-hidden
        viewBox="0 0 20 20"
        className="size-5 shrink-0 text-icon-secondary"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      >
        <circle cx="9" cy="9" r="5.5" />
        <path d="m13.2 13.2 3.3 3.3" />
      </svg>
      <input
        type="text"
        inputMode="search"
        enterKeyHint="search"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        value={value}
        className="min-w-0 flex-1 bg-transparent text-t5 caret-brand outline-none placeholder:text-tertiary"
        {...rest}
      />
      {value !== "" && (
        <button
          type="button"
          aria-label="검색어 지우기"
          onClick={onClear}
          className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full bg-floated text-secondary"
        >
          <svg
            aria-hidden
            viewBox="0 0 14 14"
            className="size-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="m4 4 6 6M10 4l-6 6" />
          </svg>
        </button>
      )}
    </div>
  );
}
