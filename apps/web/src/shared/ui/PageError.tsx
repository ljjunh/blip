"use client";

import { ErrorState } from "./ErrorState";

type PageErrorProps = {
  error: unknown;
  retry: () => void;
};

export function PageError({ retry }: PageErrorProps) {
  return (
    <main className="mx-auto max-w-140 px-4 pt-2 pb-6">
      <ErrorState retry={retry} />
    </main>
  );
}
