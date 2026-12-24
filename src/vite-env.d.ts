/// <reference types="vite/client" />

// Gene - Dec, 24, 2026: type inquiry email and phone env vars read by siteConfig
interface ImportMetaEnv {
  readonly VITE_INQUIRY_EMAIL_TO?: string
  readonly VITE_INQUIRY_EMAIL_CC?: string
  readonly VITE_PRIMARY_PHONE?: string
  readonly VITE_SECONDARY_PHONE?: string
  readonly VITE_WHATSAPP_NUMBER?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
