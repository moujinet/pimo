import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_timeline")({
  staticData: {
    wideLayout: true,
  },
  component: TimelineRouteLayout,
});

function TimelineRouteLayout() {
  return <div className="py-6">Hello "/_timeline"!</div>;
}
