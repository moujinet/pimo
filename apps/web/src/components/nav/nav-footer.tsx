import { Link } from "@tanstack/react-router";
import { Fragment } from "react";
import { APP_COMMIT_TIME, APP_VERSION } from "~/contracts";
import { TimeAgo } from "../time-ago";
import { NavFooterColorMode } from "./footer/color-mode";
import { NavFooterLanguage } from "./footer/language";
import { NavFooterMagicKeys } from "./footer/magic-keys";

export function NavFooter() {
  const footLinks = [
    { title: "About", to: "/" },
    { title: "Contributing", to: "/" },
    { title: "Github", to: "https://github.com/moujinet/pimo", target: "_blank" },
  ];

  const len = footLinks.length;

  console.log(APP_COMMIT_TIME, new Date(APP_COMMIT_TIME));

  return (
    <footer className="flex flex-col gap-4 text-muted-foreground">
      <div className="flex gap-6">
        <NavFooterColorMode />
        <NavFooterMagicKeys />
        <NavFooterLanguage />
      </div>
      <div className="flex flex-col gap-2 text-xs">
        <p>
          Built{" "}
          {APP_COMMIT_TIME === "unknown" ? "now" : <TimeAgo date={new Date(APP_COMMIT_TIME)} />}{" "}
          &#183;{" "}
          <a
            href={"https://github.com/moujinet/pimo/releases/tag/v" + APP_VERSION}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-3 decoration-dotted hover:underline hover:text-foreground"
          >
            v{APP_VERSION}
          </a>
        </p>
        <ul className="flex gap-2">
          {footLinks.map((link, index) => {
            return (
              <Fragment key={link.title}>
                <li>
                  <Link
                    to={link.to}
                    aria-label={link.title}
                    target={link.target}
                    rel="noopener noreferrer"
                    className="hover:text-foreground"
                  >
                    {link.title}
                  </Link>
                </li>
                {index < len - 1 && <li>&#183;</li>}
              </Fragment>
            );
          })}
        </ul>
      </div>
    </footer>
  );
}
