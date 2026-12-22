# Blip

종목 이름을 치면 그 회사를 초보도 한 화면에서 이해하도록 정리해주는 서비스.
금융감독원 DART 공시가 원천이다. 매매와 실시간 주가는 다루지 않는다.

## 구조

pnpm 작업 공간과 Turborepo를 쓰는 모노레포다.

| 위치              | 역할                                              |
| ----------------- | ------------------------------------------------- |
| `apps/collector`  | DART에서 데이터를 받아 DB에 넣는 Node 스크립트    |
| `apps/web`        | 화면 전부. Next.js                                |
| `packages/config` | 공용 TypeScript, ESLint 설정                      |
| `packages/domain` | 화면과 DB를 모르는 순수 계산과 판정 규칙          |
| `packages/api`    | DB 접근. DB 구조에서 생성한 타입이 여기에 있다    |
| `packages/ui`     | 공용 컴포넌트와 색·크기 token                     |
| `packages/bridge` | web과 mobile이 주고받는 메시지의 type             |
| `supabase/`       | DB 구조의 원본. migration SQL과 Supabase CLI 설정 |
| `apps/mobile`     | web을 WebView로 띄우는 앱 셸. Expo                |

앱이나 패키지를 추가하면 이 표에도 추가한다.

## 수정한 뒤 반드시 실행

루트에서 세 가지를 모두 통과시킨다. 해당 스크립트가 없는 프로젝트는 Turborepo가 건너뛴다.

```bash
pnpm lint
pnpm typecheck
pnpm test
```

한 프로젝트만 빨리 확인할 때는 `pnpm --filter <프로젝트 이름> <스크립트>`를 쓴다.

## web 구조

`apps/web/app`은 Next.js의 routing 폴더다. 주소를 정하고 `src`의 화면을 연결하는 일만 한다.
코드는 `apps/web/src`에 Feature-Sliced Design으로 둔다.

| layer      | 담는 것                                           |
| ---------- | ------------------------------------------------- |
| `_app`     | 앱 전체에 한 번만 있는 것 (전역 스타일, Provider) |
| `_pages`   | 화면 하나                                         |
| `features` | 사용자가 하는 행동. DB에 쓰는 일은 여기           |
| `entities` | 서비스가 다루는 대상. DB에서 읽는 일은 여기       |
| `shared`   | 서비스 내용과 무관한 것                           |

- import는 위에서 아래로만 한다. `_app -> _pages -> features -> entities -> shared`
- 같은 layer의 다른 slice를 import하지 않는다.
- slice 밖에서는 그 slice의 `index.ts`에서 export한 것만 import한다.
- slice 안에서는 필요한 파일을 상대 경로로 직접 import한다. 같은 slice의 `index.ts`를 import하지 않는다.
- `ui/index.ts`, `model/index.ts` 같은 segment의 `index.ts`를 만들지 않는다. 순환 의존의 원인이 된다.
- `_app`, `_pages`의 밑줄은 Next.js가 `app`, `pages` 폴더를 routing으로 인식하는 것을 피하기 위한 것이다.
- 읽기와 쓰기를 layer로 나눈다. `entities`는 읽기만 하는 Server Component이고 `onClick`, `useState`, `router`를 쓰지 않는다. 사용자가 무언가를 바꾸는 것은 전부 `features`에 둔다.
- `entities/<대상>/` 안의 segment는 `action`(조회 함수 `get-*.ts`), `model`(ViewModel 타입, 문구, 판정), `ui`다.
- 조회 함수는 DB row를 그대로 돌려주지 않고 `model`의 ViewModel(camelCase)로 바꿔 돌려준다.DB column 이름은 `action` 밖에서 쓰지 않는다.
- `features/<기능>/<의도>/` 안에는 `action`(Server Action), `model`(client 상태), `ui.tsx`(Client Component)를 둔다.
- 상세 화면으로 가는 단순한 링크는 `entities`에 둘 수 있다.
- 넣을 코드가 생길 때 layer 폴더를 만든다.
- `shared`에는 slice가 없다. 파일을 직접 import한다. (`@/shared/api/db`)
- DB를 읽는 파일의 첫 줄에 `import "server-only"를 적는다. Client Component가 import하면 build가 실패한다.
- DB를 읽는 함수에는 `"use cache"`와 `cacheLife`, `cacheTag`를 적는다. 사람마다 다른 데이터는 cache 하지 않고 `<Suspense>`로 감싼다.
- 화면 컴포넌트는 성공한 경우만 그린다. 기다리는 동안은 `loading.tsx`, 찾는 것이 없을 때는 `notFound()`와 `not-found.tsx`가 맡는다.
- props의 타입은 `type`으로 선언하고 이름은 `컴포넌트이름Props`로 한다.

## web 스타일

Tailwind CSS를 쓴다. 값의 원본은 피그마의 변수이고 `packages/ui/src/styles`에 옮겨 둔다.

- 색은 `colors.css`의 의미 색만 쓴다. (`bg-base`, `text-primary`, `border-default`, `text-brand`) Tailwind의 기본 색은 없앴다.
- 글자 크기는 `text-t1`~`text-t7`, `text-st1`~`text-st13`만 쓴다.
- 모서리는 `rounded-sm`(8) `md`(12) `lg`(16) `xl`(20) `2xl`(28) `full`만 쓴다.
- 간격은 피그마에 있는 값만 쓴다. `1`(4) `2`(8) `3`(12) `4`(16) `5`(20) `6`(24) `8`(32) `10`(40)
- `text-[13px]`, `bg-[#fff]`처럼 `[ ]`로 값을 직접 넣지 않는다. 피그마에 없는 값이 필요하면 피그마에 먼저 추가한다.
- 글자 크기를 직접 적지 않는다. toekn에 "기기의 더 큰 텍스트 설정에 따라 커지되 상한을 넘지 않는다"는 규칙이 들어 있다.
- 글꼴은 Pretendard다. 굵기는 `font-light`(300) `normal`(400) `medium`(500) `semibold`(600) `bold`(700)만 쓴다.

## DB

원본은 `supabase/migrations/`의 SQL 파일이다. DB와 타입은 여기서 파생된다.

- 구조를 바꿀 때는 dashboard에서 고치지 않고 migration을 추가한다. 이미 적용한 migration 파일은 고치지 않는다.
- migration을 추가하면 타입을 다시 생성해 같은 커밋에 넣는다.
- `packages/api/src/database.types.ts`는 생성된 파일이다. 손으로 고치지 않는다.
- 원격 DB를 다루는 명령에는 `--remote`를 붙인다. 없으면 로컬 DB를 대상으로 한다.
- 새 테이블에는 RLS를 켜고 `service_role`에만 권한을 준다. DB에는 서버 코드만 접근한다.

```bash
pnpm supabase migration new <이름>
pnpm supabase db push --remote --dry-run
pnpm supabase db push --remote
pnpm --filter @blip/api gen:types
```

## 지켜야 할 것

- 투자를 권하는 문구를 쓰지 않는다. 사실만 전달한다. ("사세요", "유망", "추천" 금지)
- 날짜 계산은 `packages/domain` 안에서만 한다. 공시 날짜는 한국 시간 기준이다.
- `.env`의 값을 출력하거나 커밋하지 않는다.
- 패키지 설치는 pnpm으로만 한다. 루트에 설치할 때는 `-w`를 붙인다.
- 테스트 파일은 대상 파일 옆에 `이름.test.ts`로 둔다.
- 커밋 메시지는 `종류: 한글 요약` 형식으로 쓴다. (feat, fix, chore, docs, test, refactor, ci)
