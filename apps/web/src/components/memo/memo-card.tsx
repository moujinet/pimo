import { MemoCardCollects } from "./card/collects";
import { MemoCardContent } from "./card/content";
import { MemoCardHeader } from "./card/header";
import { MemoCardTags } from "./card/tags";

export function MemoCard() {
  return (
    <div className="flex flex-col gap-4">
      <MemoCardHeader />
      <MemoCardContent />
      <MemoCardTags />
      <MemoCardCollects />
    </div>
  );
}
