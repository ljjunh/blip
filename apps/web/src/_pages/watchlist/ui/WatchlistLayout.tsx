import type { ReactNode } from "react";
import { Navigator } from "@blip/ui";

export function WatchlistLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navigator title="관심" />
      {children}
    </>
  );
}
