"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"

export function GoogleAnalyticsToggle() {
  const [isEnabled, setIsEnabled] = useState(false)

  useEffect(() => {
    // Überprüfen, ob Google Analytics bereits aktiviert ist
    const hasGoogleAnalytics = document.querySelector('script[src*="googletagmanager.com/gtag/js"]') !== null
    setIsEnabled(hasGoogleAnalytics)
  }, [])

  const handleToggle = () => {
    if (isEnabled) {
      // Google Analytics deaktivieren
      const scripts = document.querySelectorAll('script[src*="googletagmanager.com/gtag/js"], script#google-analytics')
      scripts.forEach((script) => script.remove())

      // Cookie löschen
      document.cookie = "_ga=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;"
      document.cookie = "_ga_TVRL1JS2QS=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;"
      document.cookie = "_gid=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;"
      document.cookie = "_gat=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;"

      setIsEnabled(false)
    } else {
      // Google Analytics aktivieren
      const scriptTag = document.createElement("script")
      scriptTag.async = true
      scriptTag.src = "https://www.googletagmanager.com/gtag/js?id=G-TVRL1JS2QS"
      document.head.appendChild(scriptTag)

      const inlineScript = document.createElement("script")
      inlineScript.id = "google-analytics"
      inlineScript.innerHTML = `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-TVRL1JS2QS');
      `
      document.head.appendChild(inlineScript)

      setIsEnabled(true)
    }
  }

  return (
    <div className="flex items-center justify-between p-4 border rounded-lg mb-6">
      <div>
        <h3 className="font-medium">Google Analytics</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {isEnabled
            ? "Google Analytics ist aktiviert. Ihre Nutzungsdaten werden erfasst."
            : "Google Analytics ist deaktiviert. Ihre Nutzungsdaten werden nicht erfasst."}
        </p>
      </div>
      <div className="flex items-center space-x-2">
        <Switch id="google-analytics-toggle" checked={isEnabled} onCheckedChange={handleToggle} />
        <Button variant={isEnabled ? "destructive" : "default"} onClick={handleToggle}>
          {isEnabled ? "Deaktivieren" : "Aktivieren"}
        </Button>
      </div>
    </div>
  )
}
