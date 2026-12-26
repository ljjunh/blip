import { Suspense } from "react";
import Link from "next/link";
import { Card, DataRow, LinkRow } from "@blip/ui";
import { NotificationSettings } from "@/features/notification/index.client";
import { readAppVersion } from "@/shared/api/in-app";

// 회사 site에 있는 Blip의 문서들
const PRIVACY_URL = "https://dimplelabs.app/blip/privacy/";
const SUPPORT_URL = "https://dimplelabs.app/blip/";

const GROUP_CLASS = "flex flex-col gap-2";
const LABEL_CLASS = "px-1 text-t6 font-semibold";

export function SettingsPage() {
  return (
    <main className="mx-auto flex max-w-140 flex-col gap-5 px-4 pt-2 pb-8">
      {/* 앱에서 열렸는지는 요청이 와야 안다. 그 전에는 비워 두고 한꺼번에 그린다 */}
      <Suspense fallback={null}>
        <SettingsContent />
      </Suspense>
    </main>
  );
}

async function SettingsContent() {
  // 앱의 웹뷰가 아니면 null. 알림과 버전은 앱에서만 뜻이 있다
  const appVersion = await readAppVersion();

  return (
    <>
      {appVersion && (
        <section className={GROUP_CLASS}>
          <h2 className={LABEL_CLASS}>알림</h2>
          <NotificationSettings />
        </section>
      )}
      <section className={GROUP_CLASS}>
        <h2 className={LABEL_CLASS}>Blip 알아보기</h2>
        <Card>
          <Link href="/about/data" className="block">
            <LinkRow>정보는 어디서 가져오나요</LinkRow>
          </Link>
          <ExternalLink href={PRIVACY_URL}>개인정보 처리방침</ExternalLink>
          <ExternalLink href={SUPPORT_URL}>문의하기</ExternalLink>
          {appVersion && <DataRow label="버전" value={appVersion} />}
        </Card>
      </section>
    </>
  );
}

function ExternalLink({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="block">
      <LinkRow external>{children}</LinkRow>
    </a>
  );
}
