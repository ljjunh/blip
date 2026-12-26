"use client";

import { ErrorState } from "@/shared/ui/ErrorState";
import "@/_app/styles/global.css";

type GlobalErrorProps = {
  error: unknown;
  retry: () => void;
};

export function GlobalError({ retry }: GlobalErrorProps) {
  return (
    <html lang="ko">
      <body className="bg-grey text-primary break-keep">
        <title>Blip</title>
        <main className="mx-auto max-w-140 px-4 pt-16 pb-6">
          <ErrorState retry={retry} />
        </main>
      </body>
    </html>
  );
}
