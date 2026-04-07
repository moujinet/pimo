/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly APP_VERSION: string;
  readonly APP_COMMIT: string;
  readonly APP_COMMIT_SHORT: string;
  readonly APP_COMMIT_TIME: string;
}

declare global {
  interface Window {}
}
