"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface XFeedProps {
  username: string
  className?: string
}

export function XFeed({ username, className = "" }: XFeedProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Sicherheitsüberprüfung
    if (!containerRef.current) return

    // Container leeren
    containerRef.current.innerHTML = ""

    // Erstelle ein a-Element für die Twitter Timeline
    const anchor = document.createElement("a")
    anchor.className = "twitter-timeline"
    anchor.href = `https://twitter.com/${username}`
    anchor.setAttribute("data-height", "600")
    anchor.setAttribute("data-theme", "light")
    anchor.setAttribute("data-chrome", "noheader nofooter noborders transparent")
    anchor.textContent = `Tweets von @${username}`

    // Füge das Anchor zum Container hinzu
    containerRef.current.appendChild(anchor)

    // Lade das Twitter Widget JS
    const script = document.createElement("script")
    script.src = "https://platform.twitter.com/widgets.js"
    script.charset = "utf-8"
    script.async = true

    // Füge das Skript zum Body hinzu
    document.body.appendChild(script)

    return () => {
      // Cleanup
      if (document.body.contains(script)) {
        document.body.removeChild(script)
      }
    }
  }, [username])

  return (
    <Card className={`overflow-hidden h-full ${className}`}>
      <CardHeader className="bg-black text-white">
        <CardTitle className="flex items-center gap-2">
          <X size={24} />X (Twitter)
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0 h-[600px] overflow-auto">
        <div ref={containerRef} className="w-full h-full flex flex-col items-center justify-center">
          <p className="text-gray-500 mb-4">X-Feed wird geladen...</p>
          <Button asChild variant="outline">
            <Link href={`https://x.com/${username}`} target="_blank" rel="noopener noreferrer">
              Besuchen Sie unser X-Profil
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
