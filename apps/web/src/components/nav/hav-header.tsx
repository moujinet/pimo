import { Link } from "@tanstack/react-router";
import { LucideArrowLeft } from "lucide-react";
import { APP_BASE_NAME, APP_STAGE_LABEL } from "~/contracts/app";
import { Logo } from "../common/logo";
import { Tooltip } from "../common/tooltip";

export function NavHeader() {
  return (
    <div className="flex items-center justify-between">
      <Link className="flex items-end gap-3 select-none" to="/">
        <Logo />
        <h1 className="font-brand font-medium text-2xl opacity-80">
          {APP_BASE_NAME}
          <sup className="text-xs font-serif italic opacity-40 ml-1 -top-2">{APP_STAGE_LABEL}</sup>
        </h1>
      </Link>

      {/* TODO: Approve loading state, when loading the go back button should be hidden. */}
      <Tooltip
        content="Go Back"
        className="flex items-center text-primary p-1.5 rounded-full transition-colors hover:bg-accent/70 active:bg-accent"
      >
        <LucideArrowLeft size={18} />
      </Tooltip>
    </div>
  );
}
