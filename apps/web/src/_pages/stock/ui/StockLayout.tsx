import type { ReactNode } from "react";
import { Navigator } from "@blip/ui";
import { BackButton } from "@/shared/ui/BackButton";

export function StockLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navigator leading={<BackButton />} />
      {children}
    </>
  );
}
