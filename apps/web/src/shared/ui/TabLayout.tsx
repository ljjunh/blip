import type { ReactNode } from "react";
import { TabNavigation } from "./TabNavigation";

export function TabLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {/* TabBar가 내용을 가리지 않게 그 높이만큼 아래를 비운다 */}
      <div className="pb-15">{children}</div>
      <TabNavigation />
    </>
  );
}
