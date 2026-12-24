import type { ReactNode } from "react";
import { Navigator } from "@blip/ui";
import { BackButton } from "./BackButton";

export function BackLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navigator leading={<BackButton />} />
      {children}
    </>
  );
}
