import { setTimeout as sleep } from "node:timers/promises";
import type { ListedCorp } from "../dart/corp-codes";

const REQUEST_INTERVAL = 100;
const MAX_CONSECUTIVE_FAILURES = 10;

// 회사마다 handle을 차례대로 실행. 한 회사가 실패해도 다음으로 넘어가고 실패한 회사 수를 돌려줌
export async function forEachCorp(
  corps: ListedCorp[],
  handle: (corp: ListedCorp) => Promise<void>
): Promise<number> {
  const failures: string[] = [];
  let consecutiveFailures = 0;

  for (const [index, corp] of corps.entries()) {
    try {
      await handle(corp);
      consecutiveFailures = 0;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      failures.push(`${corp.name} (${corp.corpCode}): ${message}`);
      consecutiveFailures += 1;
      if (consecutiveFailures >= MAX_CONSECUTIVE_FAILURES) {
        console.error(
          `${MAX_CONSECUTIVE_FAILURES}곳이 연속으로 실패해 멈춥니다.`
        );
        break;
      }
    }

    if ((index + 1) % 200 === 0) {
      console.log(`${index + 1} / ${corps.length} 진행`);
    }
    await sleep(REQUEST_INTERVAL);
  }

  console.log(`실패 ${failures.length}곳`);
  for (const failure of failures) {
    console.error(`  ${failure}`);
  }
  return failures.length;
}
