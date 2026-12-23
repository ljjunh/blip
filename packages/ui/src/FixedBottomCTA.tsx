import type { ReactNode } from "react";

type FixedBottomCTAProps = {
  children: ReactNode;
};

export function FixedBottomCTA({ children }: FixedBottomCTAProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 bg-grey">
      <div className="mx-auto max-w-140 px-4 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
        {children}
      </div>
    </div>
  );
}
