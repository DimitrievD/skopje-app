/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: "http://localhost:8000/api" 
  readonly VITE_GOOGLE_MAPS_API_KEY: "AIzaSyDGW74gCq758eftwHRScdpL-kyqy6kWFDQ"
  readonly VITE_APP_VERSION: "1.0.0"
  readonly DEV: Boolean.TRUE
  readonly PROD: Boolean.FALSE
  // more env variables...
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
