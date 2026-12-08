/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/react" />

interface ImportMetaEnv {
  readonly VITE_GRAPHQL_URL: string
  readonly VITE_APP_NAME: string
  readonly VITE_APP_VERSION: string
  readonly VITE_ENV: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

/** Build version shown in the UI, e.g. "v0.1.0 · abc1234". Injected by Vite `define`. */
declare const __APP_VERSION__: string

/** Id of the latest entry in public/release-notes.json at build time. Injected by Vite `define`. */
declare const __RELEASE_NOTES_ID__: number
