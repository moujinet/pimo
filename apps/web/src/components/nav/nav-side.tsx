import {
  LucideChartLine,
  LucideFeather,
  LucideGitBranch,
  LucideHash,
  LucideImagePlay,
  LucideLink,
  LucideNewspaper,
  LucideSend,
  LucideSettings,
} from "lucide-react";
import { NavSideGroup } from "./side/group";
import { NavSideItem } from "./side/item";

export function NavSide() {
  return (
    <nav className="flex flex-col grow gap-1.5">
      <NavSideGroup
        title={<NavSideItem label="Timeline" icon={<LucideSend size={16} />} className="grow" />}
      >
        <NavSideItem label="Memos" icon={<LucideFeather size={16} />} className="nav-side-item" />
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
        <NavSideItem label="Repos" icon={<LucideGitBranch size={16} />} className="nav-side-item" />
        <NavSideItem label="Links" icon={<LucideLink size={16} />} className="nav-side-item" />
      </NavSideGroup>
      <div className="shrink" />
      <NavSideItem label="Hashtags" icon={<LucideHash size={16} />} />
      <NavSideItem label="Insights" icon={<LucideChartLine size={16} />} />
      <div className="shrink" />
      <NavSideItem label="Settings" icon={<LucideSettings size={16} />} to="/settings" />
    </nav>
  );
}
