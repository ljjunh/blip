import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { BridgeListener } from "@/_app/bridge/BridgeListener";
import "@/_app/styles/global.css";

export const metadata: Metadata = {
  title: {
    default: "Blip",
    template: "%s | Blip",
  },
  description: "종목 이름을 치면 그 회사를 한 화면으로 정리해 줍니다.",
  // 공유 그림과 아이콘의 주소를 절대 주소로 만들 때 쓰는 기준
  metadataBase: new URL("https://blip.dimplelabs.app"),
  // title과 description은 적지 않는다. 화면마다의 값을 그대로 따라간다
  openGraph: {
    siteName: "Blip",
    locale: "ko_KR",
    type: "website",
  },
};

export const viewport: Viewport = {
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body className="bg-grey text-primary break-keep pb-[env(safe-area-inset-bottom)]">
        {children}
        <BridgeListener />
      </body>
    </html>
  );
}
