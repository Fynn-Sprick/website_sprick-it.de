export type CookieCategory = "essential" | "functional" | "analytics" | "marketing"

export interface CookieConsent {
  essential: boolean // Immer true, da essentiell
  functional: boolean
  analytics: boolean
  marketing: boolean
  timestamp: number
}

export interface CookieInfo {
  name: string
  provider: string
  purpose: string
  expiry: string
  type: string
  category: CookieCategory
}
