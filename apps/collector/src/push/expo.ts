const PUSH_URL = "https://exp.host/--/api/v2/push/send";

// Expo가 한 번에 받는 최대 건수
const BATCH_SIZE = 100;

export type PushMessage = {
  // Expo push token
  to: string;
  title: string;
  body: string;
  // 알림을 눌렀을 때 앱이 열 화면
  data: { path: string };
};

type PushTicket = {
  status: "ok" | "error";
  details?: { error?: string };
};

type PushResult = {
  accepted: number;
  // 거절된 이유(Expo의 오류 이름)마다 몇 건인지
  rejected: Map<string, number>;
};

// Expo의 push 서비스에 알림을 넘긴다. 접수됐다는 것이지 기기에 도착했다는 뜻은 아니다
export async function sendPushMessages(
  messages: PushMessage[]
): Promise<PushResult> {
  const result: PushResult = { accepted: 0, rejected: new Map() };

  for (let start = 0; start < messages.length; start += BATCH_SIZE) {
    const batch = messages.slice(start, start + BATCH_SIZE).map((message) => ({
      ...message,
      sound: "default",
      // 앱이 만들어 둔 Android 알림 channel
      channelId: "default",
    }));

    const response = await fetch(PUSH_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(batch),
    });
    if (!response.ok) {
      throw new Error(`Expo push 요청 실패 (HTTP ${response.status})`);
    }

    const body = (await response.json()) as { data?: PushTicket[] };
    for (const ticket of body.data ?? []) {
      if (ticket.status === "ok") {
        result.accepted += 1;
      } else {
        // 오류 문장에는 token이 들어 있을 수 있어 이름만 센다
        const reason = ticket.details?.error ?? "Unknown";
        result.rejected.set(reason, (result.rejected.get(reason) ?? 0) + 1);
      }
    }
  }

  return result;
}
