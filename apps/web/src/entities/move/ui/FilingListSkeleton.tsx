import { Card, ListRowSkeleton, Skeleton } from "@blip/ui";
import { FILINGS_NOTE } from "../model/filing-text";

const CHIP_WIDTHS = ["w-18", "w-28", "w-22"];
const ROWS = 3;

export function FilingListSkeleton() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3">
        <div className="flex gap-2">
          {CHIP_WIDTHS.map((width) => (
            <Skeleton key={width} className={`h-9.75 ${width}`} round />
          ))}
        </div>
        <p className="px-1 text-t7 text-tertiary">{FILINGS_NOTE}</p>
      </div>
      <div className="flex flex-col gap-2">
        <div className="px-1">
          <Skeleton className="h-5.75 w-21" />
        </div>
        <Card>
          {Array.from({ length: ROWS }, (_, index) => (
            <ListRowSkeleton key={index} value />
          ))}
        </Card>
      </div>
    </div>
  );
}
