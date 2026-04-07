import { QueryClient } from "@tanstack/react-query";
import {
  createRootRouteWithContext,
  HeadContent,
  Outlet,
  useMatches,
} from "@tanstack/react-router";
import { Command } from "~/components/command/command";
import { Heatmap } from "~/components/heatmap/heatmap";
import { NavHeader } from "~/components/nav/hav-header";
import { NavFooter } from "~/components/nav/nav-footer";
import { NavSide } from "~/components/nav/nav-side";
import { NavSidePanel } from "~/components/nav/side/panel";
import { StatisticValue } from "~/components/statistic/statistic-value";
import { ThemeProvider } from "~/components/theme-provider";
import { UserLogin } from "~/components/user/user-login";
import { usePageTitle } from "~/hooks/use-page-title";

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient;
}>()({
  head: () => ({
    meta: [{ title: usePageTitle() }],
  }),
  component: RootRouteLayout,
  errorComponent: RootRouteErrorView,
});

function RootRouteLayout() {
  const isWideLayout = useMatches({
    select: (matches) => {
      return matches.some((m) => m.staticData?.wideLayout === true);
    },
  });

  return (
    <>
      <HeadContent />
      <ThemeProvider>
        <div className="h-full">
          <div className="flex w-full mx-auto lg:max-w-7xl">
            <NavSidePanel>
              <NavHeader />
              <NavStatistic />
              <NavSide />
              <UserLogin />
            </NavSidePanel>
            <main
              data-wide-layout={isWideLayout}
              className="relative min-h-screen min-w-1/2 data-wide-layout:grow"
            >
              <Outlet />
            </main>
            <ActivitySidebar isWideLayout={isWideLayout} />
          </div>
        </div>
      </ThemeProvider>
    </>
  );
}

function RootRouteErrorView() {
  return (
    <div>
      <div>Error</div>
    </div>
  );
}

function NavStatistic() {
  const values = [
    { label: "memos", value: "9,999" },
    { label: "tags", value: "999" },
    { label: "collects", value: "99" },
  ];

  const data = [
    { date: "2026-04-01", count: 9 },
    { date: "2026-04-02", count: 1 },
    { date: "2026-04-03", count: 3 },
    { date: "2026-03-03", count: 3 },
    { date: "2026-03-23", count: 3 },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-end justify-between">
        {values.map((stat) => (
          <StatisticValue key={stat.label} label={stat.label} value={stat.value} />
        ))}
      </div>
      <Heatmap data={data} startDate={new Date("2026-03-01")} endDate={new Date("2026-04-30")} />
    </div>
  );
}

function ActivitySidebar({ isWideLayout }: { isWideLayout: boolean }) {
  if (!isWideLayout) return null;

  return (
    <NavSidePanel>
      <Command />
      <div className="grow"></div>
      <NavFooter />
    </NavSidePanel>
  );
}
