/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: "http://localhost:8000/api" 
  readonly VITE_APP_VERSION: "1.0.0"
  readonly DEV: Boolean.TRUE
  readonly PROD: Boolean.FALSE
  // more env variables...
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
