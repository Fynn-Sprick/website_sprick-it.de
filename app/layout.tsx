import type React from "react"
import { Inter } from "next/font/google"
import "./globals.css"
import { SimpleHeader } from "@/components/simple-header"
import { SimpleFooter } from "@/components/simple-footer"
import { SimpleThemeProvider } from "@/components/simple-theme-provider"
import { SimpleCookieBanner } from "@/components/simple-cookie-banner"
import { CookieConsentProvider } from "@/components/cookie-consent-provider"
import { GoogleTagManager } from "@/components/google-tag-manager"
import { Suspense } from "react"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "Sprick IT | Innovative IT-Dienstleistungen",
  description:
      "Sprick IT bietet innovative IT-Dienstleistungen für Unternehmen jeder Größe. Entdecken Sie unsere maßgeschneiderten Lösungen für Ihre digitale Transformation.",
  icons: {
    icon: "/favicon.ico",
  },
}

export default function RootLayout({
                                     children,
                                   }: {
  children: React.ReactNode
}) {
  return (
      <html lang="de" suppressHydrationWarning>
      <head>{/* Diese leere head-Komponente ist notwendig, damit Next.js die Metadaten korrekt einfügt */}</head>
      <body className={inter.className}>
      <CookieConsentProvider>
        <SimpleThemeProvider defaultTheme="light">
          <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
            <GoogleTagManager />
            <SimpleHeader />
            <Suspense fallback={<div>Laden...</div>}>
              <main className="flex-1">{children}</main>
            </Suspense>
            <SimpleFooter />
            <SimpleCookieBanner />
          </div>
        </SimpleThemeProvider>
      </CookieConsentProvider>
      </body>
      </html>
  )
}
