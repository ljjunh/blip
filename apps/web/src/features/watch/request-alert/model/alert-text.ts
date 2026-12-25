export function alertTitle(companyName: string): string {
  return `${companyName}에서 큰손이 움직이면\n알려 드릴게요`;
}

// 실제로 가는 알림과 같은 모양의 예시. 제목은 회사 이름, 내용은 "보고자 · 변화 · 지분"
export function alertExample(companyName: string) {
  return {
    title: companyName,
    body: "국민연금공단 · 1.03%p 줄임 · 지분 10.86%",
  };
}
