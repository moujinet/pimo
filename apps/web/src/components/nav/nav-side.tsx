import {
  LucideChartLine,
  LucideGitBranch,
  LucideImagePlay,
  LucideNewspaper,
  LucidePaperclip,
  LucideSend,
  LucideSettings,
  LucideWaypoints,
} from "lucide-react";
import { NavSideGroup } from "./side/group";
import { NavSideItem } from "./side/item";

export function NavSide() {
  return (
    <nav className="flex flex-col grow gap-1.5">
      <NavSideGroup
        title={
          <NavSideItem label="Timeline" icon={<LucideSend size={16} />} className="grow" to="/" />
        }
      >
        <NavSideItem
          label="Codebase"
          icon={<LucideGitBranch size={16} />}
          className="nav-side-item"
        />
        <NavSideItem
          label="Articles"
          icon={<LucideNewspaper size={16} />}
          className="nav-side-item"
        />
        <NavSideItem
          label="Medias"
          icon={<LucideImagePlay size={16} />}
          className="nav-side-item"
        />
        <NavSideItem
          label="Attachments"
          icon={<LucidePaperclip size={16} />}
          className="nav-side-item"
        />
      </NavSideGroup>
      <div className="shrink" />
      <NavSideItem label="Graph" icon={<LucideWaypoints size={16} />} to="/graph" />
      <NavSideItem label="Insights" icon={<LucideChartLine size={16} />} to="/insights" />
      <div className="shrink" />
      <NavSideItem label="Settings" icon={<LucideSettings size={16} />} to="/settings" />
    </nav>
  );
}
