import { Card } from "@blip/ui";

const SECTIONS = [
  {
    title: "금융감독원 전자공시의 자료예요",
    body: "회사와 주주가 금융감독원 전자공시(DART)에 직접 신고한 내용이에요. 숫자는 공시에 적힌 그대로이고, '늘림', '줄임' 같은 말은 그 숫자를 Blip이 풀어 쓴 것이에요.",
  },
  {
    title: "매일 저녁에 새로 받아 와요",
    body: "지분 공시는 매일 저녁에, 회사·재무·배당 정보는 매주 받아 와요. 실시간이 아니에요.",
  },
  {
    title: "이런 것은 볼 수 없어요",
    body: "· 주가\n· 5%보다 적게 가진 주주의 움직임\n· 2년보다 오래된 지분 공시\n\n지분 공시는 실제로 사고판 날보다 최대 5영업일 늦게 올라와요.",
  },
  {
    title: "투자를 권하지 않아요",
    body: "Blip은 공시에 적힌 사실만 정리해요. 어떤 종목을 사거나 팔라고 권하지 않아요. 투자 판단과 그 결과는 이용자에게 있어요.",
  },
  {
    title: "내용이 다르다면 알려 주세요",
    body: "공시 화면의 '금융감독원에서 공시 원문 보기'로 원문과 비교할 수 있어요. 다른 곳을 발견하면 설정의 '문의하기'로 알려 주세요.",
  },
];

export function DataSourcePage() {
  return (
    <main className="mx-auto flex max-w-140 flex-col gap-3 px-4 pt-2 pb-8">
      <h1 className="px-1 pb-2 text-t2 font-bold whitespace-pre-line">
        {"정보는 어디서\n가져오나요"}
      </h1>
      {SECTIONS.map((section) => (
        <Card key={section.title}>
          <h2 className="text-t5 font-semibold">{section.title}</h2>
          <p className="pt-2 text-t6 whitespace-pre-line text-secondary">
            {section.body}
          </p>
        </Card>
      ))}
    </main>
  );
}
