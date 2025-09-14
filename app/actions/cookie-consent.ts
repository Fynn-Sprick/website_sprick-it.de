"use server"

import { cookies } from "next/headers"
import type { CookieConsent } from "@/types/cookie-consent"

const COOKIE_NAME = "cookie_consent"
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365 // 1 Jahr

export async function getCookieConsent(): Promise<CookieConsent | null> {
  const cookieStore = cookies()
  const consentCookie = cookieStore.get(COOKIE_NAME)

  if (!consentCookie) {
    return null
  }

  try {
    return JSON.parse(consentCookie.value) as CookieConsent
  } catch (error) {
    console.error("Fehler beim Parsen der Cookie-Einstellungen:", error)
    return null
  }
}

export async function setCookieConsent(consent: CookieConsent): Promise<void> {
  const cookieStore = cookies()

  // Essentielle Cookies sind immer aktiviert
  const finalConsent: CookieConsent = {
    ...consent,
    essential: true,
    timestamp: Date.now(),
  }

  cookieStore.set({
    name: COOKIE_NAME,
    value: JSON.stringify(finalConsent),
    maxAge: COOKIE_MAX_AGE,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  })
}

export async function acceptAllCookies(): Promise<void> {
  await setCookieConsent({
    essential: true,
    functional: true,
    analytics: true,
    marketing: true,
    timestamp: Date.now(),
  })
}

export async function rejectNonEssentialCookies(): Promise<void> {
  await setCookieConsent({
    essential: true,
    functional: false,
    analytics: false,
    marketing: false,
    timestamp: Date.now(),
  })
}
