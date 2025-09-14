"use client"

import { useCookieConsent as useConsentContext } from "@/components/cookie-consent-provider"

export function useCookieConsent() {
  return useConsentContext()
}
