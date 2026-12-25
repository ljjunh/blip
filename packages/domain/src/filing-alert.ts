import type { FilingEntry } from "./move";

// 알림 한 건. rceptNo는 공시가 하나일 때만 있다(누르면 그 공시로 간다)
export type FilingAlert = {
  title: string;
  body: string;
  rceptNo: string | null;
};

// 공시 한 건에서 지분이 어떻게 됐는지를 적는 말. 화면과 알림이 같은 말을 쓴다
export function changeLabel(
  entry: Pick<FilingEntry, "kind" | "ratioChange">
): string {
  const change = `${entry.ratioChange.toFixed(2)}%p`;
  switch (entry.kind) {
    case "entered":
      return "새로 들어옴";
    case "increased":
      return `${change} 늘림`;
    case "decreased":
      return `${change} 줄임`;
    case "exited":
      return "5% 아래로 줄임";
    case "unchanged":
      return "변화 없음";
  }
}

// "지분 10.86%"
export function ratioLabel(ratio: number): string {
  return `지분 ${ratio.toFixed(2)}%`;
}

/*
 * 한 회사에 새로 올라온 공시들을 알림 하나로 만든다.
 * 지분이 그대로인 공시(담보 계약 변경 등)는 알리지 않는다. 알릴 것이 없으면 null.
 */
export function filingAlert(
  companyName: string,
  entries: FilingEntry[]
): FilingAlert | null {
  const moved = entries.filter((entry) => entry.kind !== "unchanged");
  const [first] = moved;
  if (!first) {
    return null;
  }

  if (moved.length === 1) {
    return {
      title: companyName,
      body: `${first.name} · ${changeLabel(first)} · ${ratioLabel(first.ratio)}`,
      rceptNo: first.rceptNo,
    };
  }

  // 같은 곳이 하루에 두 번 공시해도 한 곳으로 센다
  const reporters = new Set(moved.map((entry) => entry.name)).size;
  return {
    title: companyName,
    body:
      reporters === 1
        ? `${first.name} · 공시 ${moved.length}건이 올라왔어요`
        : `큰손 ${reporters}곳이 지분을 바꿨어요`,
    rceptNo: null,
  };
}
