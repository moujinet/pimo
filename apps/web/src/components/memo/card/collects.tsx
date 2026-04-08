import { ArticleBadge } from "~/components/article/article-badge";
import { AttachmentBadge } from "~/components/attachment/attachment-badge";
import { CodebaseBadge } from "~/components/codebase/codebase-badge";
import { MediaBadge } from "~/components/media/media-badge";

export function MemoCardCollects() {
  return (
    <div className="flex items-center gap-2">
      <ArticleBadge />
      <CodebaseBadge />
      <AttachmentBadge />
      <MediaBadge />
    </div>
  );
}
