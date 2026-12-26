import type { ReactNode } from "react";
import { Navigator } from "@blip/ui";

export function SettingsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navigator title="설정" />
      {children}
    </>
  );
}
