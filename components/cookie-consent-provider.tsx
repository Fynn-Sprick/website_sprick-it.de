"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { CookieConsent } from "@/types/cookie-consent"
import { getCookieConsent } from "@/app/actions/cookie-consent"

interface CookieConsentContextType {
  consent: CookieConsent | null
  isLoading: boolean
  canUseAnalytics: boolean
  canUseMarketing: boolean
  canUseFunctional: boolean
  updateConsent: (newConsent: CookieConsent) => void
}

const defaultContextValue: CookieConsentContextType = {
  consent: null,
  isLoading: true,
  canUseAnalytics: false,
  canUseMarketing: false,
  canUseFunctional: false,
  updateConsent: () => {},
}

const CookieConsentContext = createContext<CookieConsentContextType>(defaultContextValue)

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<CookieConsent | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadConsent = async () => {
      try {
        const storedConsent = await getCookieConsent()
        setConsent(storedConsent)
      } catch (error) {
        console.error("Fehler beim Laden der Cookie-Einstellungen:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadConsent()
  }, [])

  const updateConsent = (newConsent: CookieConsent) => {
    setConsent(newConsent)

    // Google Consent Mode aktualisieren
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("consent", "update", {
        ad_storage: newConsent.marketing ? "granted" : "denied",
        analytics_storage: newConsent.analytics ? "granted" : "denied",
        functionality_storage: newConsent.functional ? "granted" : "denied",
        personalization_storage: newConsent.marketing ? "granted" : "denied",
        security_storage: "granted",
      })
    }
  }

  const canUseAnalytics = !!consent?.analytics
  const canUseMarketing = !!consent?.marketing
  const canUseFunctional = !!consent?.functional

  return (
      <CookieConsentContext.Provider
          value={{
            consent,
            isLoading,
            canUseAnalytics,
            canUseMarketing,
            canUseFunctional,
            updateConsent,
          }}
      >
        {children}
      </CookieConsentContext.Provider>
  )
}

export function useCookieConsent() {
  return useContext(CookieConsentContext)
}
