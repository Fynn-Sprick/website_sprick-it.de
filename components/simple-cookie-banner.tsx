"use client"

import { useState, useEffect } from "react"

export function SimpleCookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Prüfen, ob der Benutzer bereits zugestimmt hat
    const consent = localStorage.getItem("cookie-consent")
    if (!consent) {
      setVisible(true)
    }
  }, [])

  const acceptAll = () => {
    localStorage.setItem("cookie-consent", "all")
    setVisible(false)
  }

  const acceptEssential = () => {
    localStorage.setItem("cookie-consent", "essential")
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-4 shadow-lg z-50">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="mb-4 md:mb-0 md:mr-4">
            <p className="text-gray-700 dark:text-gray-300">
              Wir verwenden Cookies, um Ihnen die bestmögliche Erfahrung auf unserer Website zu bieten.
            </p>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={acceptEssential}
              className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded hover:bg-gray-300 dark:hover:bg-gray-600"
            >
              Nur essenzielle Cookies
            </button>
            <button onClick={acceptAll} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
              Alle akzeptieren
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
