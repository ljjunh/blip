# Blip

종목 이름을 치면 그 회사를 초보도 한 화면에서 이해하도록 정리해주는 서비스.
금융감독원 DART 공시가 원천이다. 매매와 실시간 주가는 다루지 않는다.

## 구조

pnpm 작업 공간과 Turborepo를 쓰는 모노레포다.

| 위치              | 역할                                     |
| ----------------- | ---------------------------------------- |
| `packages/config` | 공용 TypeScript, ESLint 설정             |
| `packages/domain` | 화면과 DB를 모르는 순수 계산과 판정 규칙 |

앱(`apps/*`)은 아직 없다. 만들 때 이 표에 추가한다.

## 수정한 뒤 반드시 실행

고친 프로젝트에서 세 가지를 모두 통과시킨다.

```bash
pnpm --filter <프로젝트 이름> lint
pnpm --filter <프로젝트 이름> typecheck
pnpm --filter <프로젝트 이름> test
```

여러 프로젝트를 고쳤으면 뿌리에서 `pnpm lint && pnpm typecheck && pnpm test`를 실행한다.

## 지켜야 할 것

- 투자를 권하는 문구를 쓰지 않는다. 사실만 전달한다. ("사세요", "유망", "추천" 금지)
- 날짜 계산은 `packages/domain` 안에서만 한다. 공시 날짜는 한국 시간 기준이다.
- `.env`의 값을 출력하거나 커밋하지 않는다.
- 패키지 설치는 pnpm으로만 한다. 뿌리에 설치할 때는 `-w`를 붙인다.
- 테스트 파일은 대상 파일 옆에 `이름.test.ts`로 둔다.
- 커밋 메시지는 `종류: 한글 요약` 형식으로 쓴다. (feat, fix, chore, docs, test, refactor, ci)
