"use client"

import { useEffect } from "react"
import Script from "next/script"
import { useCookieConsent } from "./cookie-consent-provider"

// Google Tag Manager ID
const GTM_ID = "GTM-TVRL1JS2QS"

export function GoogleTagManager() {
    const { consent, isLoading } = useCookieConsent()

    // Consent Mode v2 Konfiguration
    useEffect(() => {
        if (typeof window !== "undefined" && !isLoading) {
            // Default-Einstellungen für Consent Mode
            window.gtag =
                window.gtag ||
                (() => {
                    ;(window.dataLayer = window.dataLayer || []).push(arguments)
                })

            window.dataLayer = window.dataLayer || []

            // Consent Mode v2 initialisieren
            window.gtag("consent", "default", {
                ad_storage: "denied",
                analytics_storage: "denied",
                functionality_storage: "denied",
                personalization_storage: "denied",
                security_storage: "granted",
                wait_for_update: 500,
            })

            // Wenn Consent-Einstellungen geladen sind, aktualisieren
            if (consent) {
                window.gtag("consent", "update", {
                    ad_storage: consent.marketing ? "granted" : "denied",
                    analytics_storage: consent.analytics ? "granted" : "denied",
                    functionality_storage: consent.functional ? "granted" : "denied",
                    personalization_storage: consent.marketing ? "granted" : "denied",
                    security_storage: "granted",
                })
            }
        }
    }, [consent, isLoading])

    return (
        <>
            {/* Google Tag Manager - Script im Head */}
            <Script
                id="gtm-script"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                    __html: `
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${GTM_ID}');
          `,
                }}
            />

            {/* Google Tag Manager - NoScript Fallback */}
            <noscript>
                <iframe
                    src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
                    height="0"
                    width="0"
                    style={{ display: "none", visibility: "hidden" }}
                />
            </noscript>
        </>
    )
}
