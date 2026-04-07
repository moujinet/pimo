import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import {
  LucideUserRound,
  LucideInfo,
  LucidePlug,
  LucideSettings2,
  LucideGlobe,
  LucideWorkflow,
  LucideFlaskConical,
} from "lucide-react";
import { SettingsNavItem, SettingsNavItemProps } from "~/components/settings/settings-nav-item";

export const Route = createFileRoute("/settings")({
  staticData: {
    wideLayout: false,
  },
  beforeLoad: ({ location }) => {
    if (location.pathname === "/settings") {
      throw redirect({ to: "/settings/general", replace: true });
    }
  },
  component: SettingsRouteLayout,
});

function SettingsRouteLayout() {
  // TODO: check user is logged
  const isLogged = true;

  const sections: SettingsNavItemProps[] = [
    { title: "General", to: "/settings/general", icon: <LucideSettings2 size={16} /> },
    { title: "Preferences", to: "/", icon: <LucideGlobe size={16} />, disabled: !isLogged },
    { title: "Integrations", to: "/", icon: <LucidePlug size={16} />, disabled: !isLogged },
    { title: "Models", to: "/", icon: <LucideWorkflow size={16} />, disabled: !isLogged },
    { title: "Beta", to: "/", icon: <LucideFlaskConical size={16} />, disabled: !isLogged },
    { title: "Account", to: "/", icon: <LucideUserRound size={16} />, disabled: !isLogged },
    { title: "About", to: "/settings/about", icon: <LucideInfo size={16} /> },
  ];

  return (
    <div className="flex min-h-full">
      <div className="w-1/3 border-r">
        <nav className="py-4 pr-4">
          {sections.map((section) => (
            <SettingsNavItem key={section.title} {...section} />
          ))}
        </nav>
      </div>
      <div className="w-2/3">
        <div className="p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
