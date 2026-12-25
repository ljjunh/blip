import type { ReactNode } from "react";
import { Skeleton } from "@blip/ui";
import { watchText } from "../model/watch-text";

type WatchlistProps = {
  // 아직 모르면 비워 둔다. 그 자리에 skeleton을 그린다
  count?: number;
  // 앱에서 열렸는지. 아직 모르면 비워 둔다. 그동안은 아래 안내를 그리지 않는다
  inApp?: boolean;
  // 종목 줄들. 줄의 내용은 page가 채운다
  children: ReactNode;
};

export function Watchlist({ count, inApp, children }: WatchlistProps) {
  return (
    <div className="flex flex-col gap-5">
      <section className="flex flex-col gap-2">
        {count === undefined ? (
          <div className="px-1">
            <Skeleton className="h-5.75 w-11" />
          </div>
        ) : (
          <h2 className="px-1 text-t6 font-semibold">종목 {count}</h2>
        )}
        {children}
      </section>
      {inApp !== undefined && (
        <p className="px-1 text-t7 text-tertiary">{watchText(inApp).note}</p>
      )}
    </div>
  );
}
