"use client"

import { useEffect, useState } from "react"
import Script from "next/script"
import { useCookieConsent } from "@/components/cookie-consent-provider"

// Google Analytics Measurement ID
const GA_MEASUREMENT_ID = "G-TVRL1JS2QS"

export function GoogleAnalytics() {
  const { canUseAnalytics, isLoading } = useCookieConsent()
  const [isScriptLoaded, setIsScriptLoaded] = useState(false)

  useEffect(() => {
    // Seiten-Navigation verfolgen
    const handleRouteChange = (url: string) => {
      if (isScriptLoaded && canUseAnalytics && window.gtag) {
        window.gtag("config", GA_MEASUREMENT_ID, {
          page_path: url,
        })
      }
    }

    // Event-Listener für Seitennavigation hinzufügen
    window.addEventListener("popstate", () => handleRouteChange(window.location.pathname))

    return () => {
      window.removeEventListener("popstate", () => handleRouteChange(window.location.pathname))
    }
  }, [canUseAnalytics, isScriptLoaded])

  const handleScriptLoad = () => {
    setIsScriptLoaded(true)
  }

  // Wenn der Benutzer keine Analytics-Cookies akzeptiert hat oder die Einstellungen noch geladen werden, laden wir das Script nicht
  if (isLoading || !canUseAnalytics) {
    return null
  }

  return (
    <>
      {/* Google tag (gtag.js) */}
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
        onLoad={handleScriptLoad}
      />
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
