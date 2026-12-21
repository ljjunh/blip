import type { Shareholder } from "./shareholder";

type ShareholderRow = {
  name: string;
  reportedAt: string;
  ratio: string;
};

const MAX_ROWS = 5;

export function shareholderHeadline(shareholders: Shareholder[]): string {
  return shareholders.length === 0
    ? "5% 넘게 신고한 곳이 없어요"
    : `5% 넘게 신고한 곳이 ${shareholders.length}곳이에요`;
}

export function shareholderRows(shareholders: Shareholder[]): ShareholderRow[] {
  return shareholders.slice(0, MAX_ROWS).map((shareholder) => ({
    name: shareholder.name,
    reportedAt: formatReportedAt(shareholder.receivedOn),
    ratio: `${shareholder.ratio.toFixed(2)}%`,
  }));
}

export function shareholderNote(shareholders: Shareholder[]): string {
  const lines: string[] = [];
  if (shareholders.length > MAX_ROWS) {
    lines.push(`비율이 큰 ${MAX_ROWS}곳만 보여 드려요.`);
  }
  lines.push("최근 2년 동안 신고한 곳만 보여 드려요.");
  // 한 곳뿐이면 겹칠 상대가 없다
  if (shareholders.length > 1) {
    lines.push("관계된 주주의 몫을 합쳐 신고해서 더하면 100%를 넘기도 해요.");
  }
  return lines.join("\n");
}

// "2026-08-05" → "2026년 8월 신고"
function formatReportedAt(receivedOn: string): string {
  const year = receivedOn.slice(0, 4);
  const month = Number(receivedOn.slice(5, 7));
  return `${year}년 ${month}월 신고`;
}
