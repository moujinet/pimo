import { TimeAgo } from "~/components/common/time-ago";
import { MemoIndicator } from "../memo-indicator";
import { MemoCardActions } from "./actions";

export function MemoCardHeader() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <MemoIndicator type="memo" />
        <TimeAgo date={new Date()} className="text-sm text-muted-foreground" />
      </div>
      <MemoCardActions />
    </div>
  );
}
