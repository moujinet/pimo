import { APP_DISPLAY_NAME } from "~/contracts/app";

export function usePageTitle(title?: string): string {
  return title ? title + " - " + APP_DISPLAY_NAME : APP_DISPLAY_NAME;
}
