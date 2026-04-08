import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/graph")({
  component: GraphRouteLayout,
});

function GraphRouteLayout() {
  return <div>Hello "/graph"!</div>;
}
