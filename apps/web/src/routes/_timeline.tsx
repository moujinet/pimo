import { createFileRoute } from "@tanstack/react-router";
import { Compose } from "~/components/compose/compose";
import { MemoList } from "~/components/memo/memo-list";

export const Route = createFileRoute("/_timeline")({
  staticData: {
    wideLayout: true,
  },
  component: TimelineRouteLayout,
});

function TimelineRouteLayout() {
  return (
    <div className="flex flex-col gap-8 p-6">
      <Compose />
      <MemoList />
    </div>
  );
}
