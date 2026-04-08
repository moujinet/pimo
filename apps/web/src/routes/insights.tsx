import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/insights")({
  component: InsightsRouteLayout,
});

function InsightsRouteLayout() {
  return <div>Hello "/insights"!</div>;
}
