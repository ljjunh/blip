import type { ReactNode } from "react";

type WatchlistProps = {
  count: number;
  children: ReactNode;
};

export function Watchlist({ count, children }: WatchlistProps) {
  return (
    <div className="flex flex-col gap-5">
      <section className="flex flex-col gap-2">
        <h2 className="px-1 text-t6 font-semibold">종목 {count}</h2>
        {children}
      </section>
      <p className="px-1 text-t7 text-tertiary">
        알림을 그만 받으려면 종목 화면에서 &apos;알림 받는 중&apos;을 눌러요.
      </p>
    </div>
  );
}
