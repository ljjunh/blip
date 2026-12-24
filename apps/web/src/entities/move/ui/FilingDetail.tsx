import Link from "next/link";
import { Card, DataRow, LinkRow, TONE_CLASS } from "@blip/ui";
import {
  FILING_DETAIL_NOTE,
  filingDetailText,
} from "../model/filing-detail-text";
import type { CompanyFiling } from "../model/move";

type FilingDetailProps = {
  filing: CompanyFiling;
};

export function FilingDetail({ filing }: FilingDetailProps) {
  const text = filingDetailText(filing);

  return (
    <div className="flex flex-col gap-3">
      <header className="flex flex-col gap-1 px-1 pb-2">
        <p className="text-t7 font-medium text-secondary">{text.eyebrow}</p>
        <h1 className="text-t2 font-bold wrap-anywhere whitespace-pre-line">
          {text.title}
        </h1>
      </header>
      <Card>
        <p className="text-t5 text-secondary">{text.keyNumber.lead}</p>
        <p className="text-t1 font-bold tabular-nums">{text.keyNumber.main}</p>
        {text.keyNumber.sub && (
          <p
            className={`text-t6 font-medium ${TONE_CLASS[text.keyNumber.tone]}`}
          >
            {text.keyNumber.sub}
          </p>
        )}
      </Card>
      <Card>
        <DataRow label="지금 가진 주식" value={text.shares} />
        <DataRow
          label="달라진 주식"
          value={text.sharesChange.value}
          valueSub={text.sharesChange.sub ?? undefined}
          valueSubTone={text.sharesChange.tone}
        />
        <div className="flex flex-col gap-1 py-3">
          <p className="text-t5 text-secondary">신고한 이유</p>
          <p className="text-t6 wrap-anywhere whitespace-pre-line">
            {text.reason}
          </p>
        </div>
        <p className="pt-2 text-t7 text-tertiary">{FILING_DETAIL_NOTE}</p>
      </Card>
      <Card>
        <Link href={`/stocks/${filing.stockCode}`} className="block">
          <LinkRow>{text.stockLinkLabel}</LinkRow>
        </Link>
        <a
          href={text.dartUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
        >
          <LinkRow description="Blip 밖의 화면이 열려요" external>
            금융감독원에서 공시 원문 보기
          </LinkRow>
        </a>
      </Card>
    </div>
  );
}
