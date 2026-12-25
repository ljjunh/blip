import { MOVES_NOTE } from "../model/moves-text";
import { FilingListSkeleton } from "./FilingListSkeleton";

export function MoveDayListSkeleton() {
  return <FilingListSkeleton note={MOVES_NOTE} rows={5} />;
}
