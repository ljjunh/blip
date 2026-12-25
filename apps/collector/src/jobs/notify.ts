import { listNewOwnershipFilings, listPushTargets } from "@blip/api";
import type { DbClient } from "@blip/api";
import { filingAlert, filingHistory, isReportType } from "@blip/domain";
import { sendPushMessages } from "../push/expo";
import type { PushMessage } from "../push/expo";

// 접수일이 이보다 오래된 공시는 알리지 않는다. 새로 상장된 회사는 2년 치가 한꺼번에 처음 들어온다
const RECENT_DAYS = 7;

type NewFiling = Awaited<ReturnType<typeof listNewOwnershipFilings>>[number];

// since(시각) 이후에 새로 들어온 공시를, 그 회사의 알림을 켠 기기에 알린다
export async function notifyWatchers(
  db: DbClient,
  since: string
): Promise<void> {
  const filings = await listNewOwnershipFilings(
    db,
    since,
    daysAgo(RECENT_DAYS)
  );

  const byCorp = new Map<string, NewFiling[]>();
  for (const filing of filings) {
    byCorp.set(filing.corp_code, [
      ...(byCorp.get(filing.corp_code) ?? []),
      filing,
    ]);
  }
  console.log(`새 공시 ${filings.length}건 (회사 ${byCorp.size}곳)`);

  // 회사마다 알림 한 건. 기기가 여러 대여도 내용은 같다
  const alerts = new Map<string, Omit<PushMessage, "to">>();
  for (const [corpCode, rows] of byCorp) {
    const alert = toAlert(rows);
    if (alert) {
      alerts.set(corpCode, alert);
    }
  }

  const targets = await listPushTargets(db, [...alerts.keys()]);
  const messages = targets.flatMap((target) => {
    const alert = alerts.get(target.corp_code);
    const token = target.devices.push_token;
    return alert && token ? [{ to: token, ...alert }] : [];
  });

  if (process.env.PUSH_DRY_RUN) {
    console.log(`알림 ${messages.length}건 (보내지 않음)`);
    return;
  }

  const { accepted, rejected } = await sendPushMessages(messages);
  console.log(`알림 ${accepted}건 보냄`);
  for (const [reason, count] of rejected) {
    console.error(`  거절 ${count}건: ${reason}`);
  }
}

function toAlert(rows: NewFiling[]): Omit<PushMessage, "to"> | null {
  const [first] = rows;
  if (!first) {
    return null;
  }
  const company = first.companies;

  const entries = filingHistory(
    rows.flatMap((row) =>
      isReportType(row.report_type)
        ? [
            {
              rceptNo: row.rcept_no,
              reporterName: row.reporter_name,
              receivedOn: row.received_on,
              ratio: row.ratio,
              ratioChange: row.ratio_change,
              reportType: row.report_type,
            },
          ]
        : []
    )
  );

  const alert = filingAlert(company.name, entries);
  if (!alert) {
    return null;
  }
  return {
    title: alert.title,
    body: alert.body,
    data: {
      // 공시가 하나면 그 공시로, 여러 건이면 그 종목의 공시 목록으로
      path: alert.rceptNo
        ? `/filings/${alert.rceptNo}`
        : `/stocks/${company.stock_code}/filings`,
    },
  };
}

// 오늘에서 n일 전의 날짜(YYYY-MM-DD)
function daysAgo(days: number): string {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() - days);
  return date.toISOString().slice(0, 10);
}
