import "server-only";
import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { CACHE_TAG } from "@/shared/api/cache-tag";

// 수집이 끝난 뒤 GitHub Actions가 부른다. cache를 전부 만료시켜 다음 요청부터 새 데이터를 읽게 한다
export function POST(request: Request): Response {
  const secret = process.env.REVALIDATE_SECRET;
  const authorization = request.headers.get("authorization");

  if (
    !secret ||
    !authorization ||
    !matches(authorization, `Bearer ${secret}`)
  ) {
    return new Response(null, { status: 401 });
  }

  for (const tag of Object.values(CACHE_TAG)) {
    revalidateTag(tag, { expire: 0 });
  }
  return new Response(null, { status: 204 });
}

// 걸리는 시간으로 secret을 추측하지 못하게, 길이가 같으면 끝까지 비교한다
function matches(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}
