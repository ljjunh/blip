import type { ReactNode } from "react";
import { Navigator } from "@blip/ui";
import { BackButton } from "@/shared/ui/BackButton";

export function StockAlertLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navigator leading={<BackButton icon="close" />} />
      {children}
    </>
  );
}
