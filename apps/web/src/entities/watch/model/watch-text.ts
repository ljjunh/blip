type WatchText = {
  // 버튼: 꺼져 있을 때, 켜져 있을 때
  turnOn: string;
  on: string;
  // 버튼을 눌렀는데 실패했을 때
  turnOnFailed: string;
  turnOffFailed: string;
  // 관심 화면: 담은 것이 없을 때의 안내, 목록 아래의 안내
  emptyTitle: string;
  emptyDescription: string;
  note: string;
};

const IN_APP: WatchText = {
  turnOn: "큰손이 움직이면 알림 받기",
  on: "알림 받는 중",
  turnOnFailed: "알림을 켜지 못했어요. 다시 눌러 주세요.",
  turnOffFailed: "알림을 끄지 못했어요. 다시 눌러 주세요.",
  emptyTitle: "큰손이 움직이면 알려 드릴\n종목을 담아 보세요",
  emptyDescription: "종목 화면에서 '알림 받기'를 누르면 여기에 모여요.",
  note: "알림을 그만 받으려면 종목 화면에서 '알림 받는 중'을 눌러요.",
};

const IN_BROWSER: WatchText = {
  turnOn: "관심 종목에 담기",
  on: "관심 종목에 담음",
  turnOnFailed: "담지 못했어요. 다시 눌러 주세요.",
  turnOffFailed: "빼지 못했어요. 다시 눌러 주세요.",
  emptyTitle: "관심 종목을 담아 두면\n큰손 공시를 모아 볼 수 있어요",
  emptyDescription:
    "종목 화면에서 '관심 종목에 담기'를 누르면 여기에 모여요.",
  note: "관심 종목에서 빼려면 종목 화면에서 '관심 종목에 담음'을 눌러요.",
};

// 앱에서는 알림을 약속하고, 브라우저에서는 담아 두는 것까지만 말한다. 브라우저로는 알림이 갈 수 없다
export function watchText(inApp: boolean): WatchText {
  return inApp ? IN_APP : IN_BROWSER;
}
