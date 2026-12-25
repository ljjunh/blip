import type { ReactNode } from "react";

type FixedBottomCTAProps = {
  children: ReactNode;
  // 주된 버튼 아래에 두는 덜 중요한 선택. 보통 TextButton
  secondary?: ReactNode;
};

export function FixedBottomCTA({ children, secondary }: FixedBottomCTAProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 bg-grey">
      <div
        className={`mx-auto flex max-w-140 flex-col items-center px-4 ${
          secondary
            ? "pt-3 pb-[calc(1.25rem+env(safe-area-inset-bottom))]"
            : "pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))]"
        }`}
      >
        <div className="w-full">{children}</div>
        {secondary}
      </div>
    </div>
  );
}
