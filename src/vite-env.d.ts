/// <reference types="vite/client" />

/** Full commit SHA of this build (vite.config.ts), shown in the footer. */
declare const __BUILD_SHA__: string;

interface ImportMetaEnv {
  /** URL of the deployed Ask-my-CV worker (worker/). Unset: the chat widget is hidden. */
  readonly VITE_ASK_CV_URL?: string;
}
