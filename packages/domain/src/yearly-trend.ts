export type YearlyValue = { year: number; value: number | null };
export type YearlyTrend = { direction: "up" | "down"; years: number };

// 최근 연도부터 거슬러 올라가며 같은 방향으로 몇 년 연속 변했는지 판단
export function yearlyTrend(points: YearlyValue[]): YearlyTrend | null {
  const sorted = [...points].sort((a, b) => b.year - a.year);
  let direction: "up" | "down" | null = null;
  let years = 0;

  for (let i = 0; i + 1 < sorted.length; i += 1) {
    const current = sorted[i];
    const previous = sorted[i + 1];
    if (!current || !previous) break;
    if (current.value === null || previous.value === null) break;
    if (current.year - previous.year !== 1) break;
    if (current.value === previous.value) break;

    const step = current.value > previous.value ? "up" : "down";
    if (direction !== null && step !== direction) break;
    direction = step;
    years += 1;
  }

  return direction === null ? null : { direction, years };
}
