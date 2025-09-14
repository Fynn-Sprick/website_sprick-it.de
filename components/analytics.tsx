"use client"

import { useEffect } from "react"
import Script from "next/script"
import { useCookieConsent } from "./cookie-consent-provider"

// Google Analytics Measurement ID
const GA_MEASUREMENT_ID = "G-TVRL1JS2QS"

export function Analytics() {
  const { canUseAnalytics, isLoading } = useCookieConsent()

  useEffect(() => {
    if (isLoading || !canUseAnalytics) return

    // Google Analytics Daten-Layer initialisieren
    window.dataLayer = window.dataLayer || []
    function gtag(...args: any[]) {
      window.dataLayer.push(args)
    }
    gtag("js", new Date())
    gtag("config", GA_MEASUREMENT_ID, {
      page_path: window.location.pathname,
    })
  }, [canUseAnalytics, isLoading])

  if (isLoading || !canUseAnalytics) return null

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
        `}
      </Script>
    </>
  )
}
