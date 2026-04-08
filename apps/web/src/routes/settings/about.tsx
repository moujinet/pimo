import { RiGithubFill } from "@remixicon/react";
import { createFileRoute } from "@tanstack/react-router";
import {
  LucideBookOpen,
  LucideChevronRight,
  LucideGitPullRequest,
  LucideExternalLink,
  LucideInfo,
} from "lucide-react";
import { Logo } from "~/components/common/logo";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "~/components/ui/item";
import { APP_BASE_NAME, APP_COMMIT_SHORT, APP_COMMIT_TIME, APP_VERSION } from "~/contracts/app";
import { usePageTitle } from "~/hooks/use-page-title";

export const Route = createFileRoute("/settings/about")({
  head: () => ({
    meta: [{ title: usePageTitle("About") }],
  }),

  component: AboutRouteView,
});

function AboutRouteView() {
  return (
    <div className="flex flex-col divide-y divide-accent">
      <div className="flex flex-col py-4 gap-4">
        <div className="flex flex-col items-center justify-center gap-3">
          <div className="flex items-center justify-center rounded-xl border size-16">
            <Logo />
          </div>
          <h2 className="font-brand text-2xl">{APP_BASE_NAME}</h2>
        </div>

        <ItemGroup>
          <Item size="sm">
            <ItemContent>
              <ItemTitle>Version</ItemTitle>
            </ItemContent>
            <ItemActions>
              <span className="text-muted-foreground">
                v{APP_VERSION} ({APP_COMMIT_SHORT})
              </span>
            </ItemActions>
          </Item>
          <Item size="sm">
            <ItemContent>
              <ItemTitle>Built</ItemTitle>
            </ItemContent>
            <ItemActions>
              <span className="text-muted-foreground">
                {new Date(APP_COMMIT_TIME).toUTCString()}
              </span>
            </ItemActions>
          </Item>
        </ItemGroup>
      </div>

      <ItemGroup className="py-4">
        <Item size="sm">
          <ItemMedia variant="icon">
            <LucideInfo />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Introduction</ItemTitle>
          </ItemContent>
          <ItemActions className="text-muted-foreground">
            <LucideChevronRight size={16} />
          </ItemActions>
        </Item>
        <Item size="sm">
          <ItemMedia variant="icon">
            <LucideBookOpen />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Document</ItemTitle>
          </ItemContent>
          <ItemActions className="text-muted-foreground">
            <LucideExternalLink size={16} />
          </ItemActions>
        </Item>
        <Item size="sm">
          <ItemMedia variant="icon">
            <LucideGitPullRequest />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Contributing</ItemTitle>
          </ItemContent>
          <ItemActions className="text-muted-foreground">
            <LucideExternalLink size={16} />
          </ItemActions>
        </Item>
        <Item size="sm">
          <ItemMedia variant="icon">
            <RiGithubFill />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Github</ItemTitle>
          </ItemContent>
          <ItemActions className="text-muted-foreground">
            <LucideExternalLink size={16} />
          </ItemActions>
        </Item>
      </ItemGroup>
    </div>
  );
}
