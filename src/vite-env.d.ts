/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** URL of the deployed Ask-my-CV worker (worker/). Unset: the chat widget is hidden. */
  readonly VITE_ASK_CV_URL?: string;
}
