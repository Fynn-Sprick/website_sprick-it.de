import type React from "react"
import { Inter } from "next/font/google"
import "./globals.css"
import { SimpleHeader } from "@/components/simple-header"
import { SimpleFooter } from "@/components/simple-footer"
import { SimpleThemeProvider } from "@/components/simple-theme-provider"
import { SimpleCookieBanner } from "@/components/simple-cookie-banner"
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
      <head>
        {/* Google tag (gtag.js) - direkt im head-Bereich */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-TVRL1JS2QS"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-TVRL1JS2QS');
          `,
          }}
        />
      </head>
      <body className={inter.className}>
        <SimpleThemeProvider defaultTheme="light">
          <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
            <SimpleHeader />
            <Suspense>
              <main className="flex-1">{children}</main>
            </Suspense>
            <SimpleFooter />
            <SimpleCookieBanner />
          </div>
        </SimpleThemeProvider>
      </body>
    </html>
  )
}
