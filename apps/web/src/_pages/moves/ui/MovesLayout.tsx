import type { ReactNode } from "react";
import { Navigator } from "@blip/ui";
import { MOVES_TITLE } from "@/entities/move";
import { BackButton } from "@/shared/ui/BackButton";

export function MovesLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navigator leading={<BackButton />} title={MOVES_TITLE} />
      {children}
    </>
  );
}
