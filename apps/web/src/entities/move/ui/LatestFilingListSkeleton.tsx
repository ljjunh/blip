import { Card, ListRowSkeleton } from "@blip/ui";

const ROWS = 3;

export function LatestFilingListSkeleton() {
  return (
    <Card>
      {Array.from({ length: ROWS }, (_, index) => (
        <ListRowSkeleton key={index} value />
      ))}
    </Card>
  );
}
