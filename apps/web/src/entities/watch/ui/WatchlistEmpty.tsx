import { StateMessage } from "@blip/ui";

export function WatchlistEmpty() {
  return (
    <StateMessage
      title={"큰손이 움직이면 알려 드릴\n종목을 담아 보세요"}
      description="종목 화면에서 '알림 받기'를 누르면 여기에 모여요."
    />
  );
}
