import type { Tone } from "@blip/ui";
import type { CompanyFiling, FilingDetail } from "./move";
import { formatFiledOn } from "./move-text";

type Kind = FilingDetail["kind"];

type KeyNumber = {
  lead: string;
  main: string;
  sub: string | null;
  tone: Tone;
};

const TITLE: Record<Kind, string> = {
  entered: "지분을 새로 신고했어요",
  increased: "지분을 늘렸어요",
  decreased: "지분을 줄였어요",
  exited: "지분을 5% 아래로 줄였어요",
  unchanged: "지분은 그대로예요",
};

export const FILING_DETAIL_NOTE =
  "실제로 사고판 날은 공시일보다 며칠 앞일 수 있어요. 신고 기한이 5영업일이에요.";

// 화면에 쓸 글자를 한꺼번에 만든다
export function filingDetailText(filing: CompanyFiling) {
  return {
    eyebrow: `${formatFiledOn(filing.receivedOn)} · ${filing.companyName}`,
    title: `${filing.name}\n${TITLE[filing.kind]}`,
    keyNumber: keyNumber(filing),
    shares: `${formatCount(filing.shares)}주`,
    sharesChange: sharesChange(filing.sharesChange),
    reason: filing.reason ?? "신고서에 적혀 있지 않아요",
    stockLinkLabel: `${filing.companyName} 한 장 보기`,
    dartUrl: `https://dart.fss.or.kr/dsaf001/main.do?rcpNo=${filing.rceptNo}`,
  };
}

function keyNumber(filing: FilingDetail): KeyNumber {
  const ratio = percent(filing.ratio);
  const change = `${filing.ratioChange.toFixed(2)}%p`;

  switch (filing.kind) {
    case "entered":
      return {
        lead: "처음 신고한 지분은",
        main: `${ratio}예요`,
        sub: null,
        tone: "up",
      };
    case "increased":
      return {
        lead: `지분 ${percent(filing.previousRatio)}에서`,
        main: `${ratio}가 됐어요`,
        sub: `${change} 늘렸어요`,
        tone: "up",
      };
    case "decreased":
    case "exited":
      return {
        lead: `지분 ${percent(filing.previousRatio)}에서`,
        main: `${ratio}가 됐어요`,
        sub: `${change} 줄였어요`,
        tone: "down",
      };
    case "unchanged":
      return {
        lead: "지분은 그대로",
        main: `${ratio}예요`,
        sub: "주식 수나 계약 내용만 바뀐 공시예요",
        tone: "neutral",
      };
  }
}

function sharesChange(change: number): {
  value: string;
  sub: string | null;
  tone: Tone;
} {
  if (change === 0) {
    return { value: "변화 없음", sub: null, tone: "neutral" };
  }
  return {
    value: `${formatCount(Math.abs(change))}주`,
    sub: change > 0 ? "늘었어요" : "줄었어요",
    tone: change > 0 ? "up" : "down",
  };
}

function percent(ratio: number): string {
  return `${ratio.toFixed(2)}%`;
}

// 1172771 → "1,172,771"
function formatCount(count: number): string {
  return count.toLocaleString("ko-KR");
}
