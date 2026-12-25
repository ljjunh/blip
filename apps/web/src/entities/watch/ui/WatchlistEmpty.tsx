import { StateMessage } from "@blip/ui";
import { watchText } from "../model/watch-text";

type WatchlistEmptyProps = {
  inApp: boolean;
};

export function WatchlistEmpty({ inApp }: WatchlistEmptyProps) {
  const text = watchText(inApp);

  return (
    <StateMessage
      title={text.emptyTitle}
      description={text.emptyDescription}
    />
  );
}
