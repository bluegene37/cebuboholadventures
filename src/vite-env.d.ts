/// <reference types="vite/client" />

// Gene - Dec, 24, 2026: type inquiry email and phone env vars read by siteConfig
interface ImportMetaEnv {
  readonly VITE_INQUIRY_EMAIL_TO?: string
  readonly VITE_INQUIRY_EMAIL_CC?: string
  readonly VITE_PRIMARY_PHONE?: string
  readonly VITE_SECONDARY_PHONE?: string
  readonly VITE_WHATSAPP_NUMBER?: string
  // Gene - Dec, 24, 2026: optional FormSubmit endpoint or activation token
  readonly VITE_FORMSUBMIT_ENDPOINT?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

// Gene - Dec, 24, 2026: build-time app version and release timestamp injected by Vite
declare const __APP_VERSION__: string
declare const __APP_RELEASED_AT__: string
