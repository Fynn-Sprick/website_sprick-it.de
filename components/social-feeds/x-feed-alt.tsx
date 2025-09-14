"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface XFeedAltProps {
  username: string
  className?: string
}

export function XFeedAlt({ username, className = "" }: XFeedAltProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Sicherheitsüberprüfung
    if (!containerRef.current) return

    // Container leeren
    containerRef.current.innerHTML = ""

    // HTML für den X-Feed direkt einfügen
    containerRef.current.innerHTML = `
      <div style="width: 100%; height: 100%; overflow: auto; display: flex; flex-direction: column; align-items: center; padding: 16px;">
        <a href="https://twitter.com/${username}" target="_blank" rel="noopener noreferrer" 
           style="display: block; margin-bottom: 16px; font-size: 18px; font-weight: bold; color: #000;">
          @${username} auf X (Twitter)
        </a>
        
        <div style="width: 100%; max-width: 550px; margin-bottom: 16px;">
          <a class="twitter-timeline" data-height="500" data-theme="light" href="https://twitter.com/${username}?ref_src=twsrc%5Etfw">
            Tweets von @${username}
          </a>
        </div>
        
        <a href="https://twitter.com/${username}" target="_blank" rel="noopener noreferrer"
           style="display: inline-flex; align-items: center; justify-content: center; border-radius: 0.375rem; 
           font-size: 0.875rem; font-weight: 500; height: 2.5rem; padding-left: 1rem; padding-right: 1rem; 
           border: 1px solid rgba(0, 0, 0, 0.1); background-color: white; color: black; 
           text-decoration: none; transition: all 0.2s;">
          Alle Tweets ansehen
        </a>
      </div>
    `

    // Twitter Widget JS laden
    const script = document.createElement("script")
    script.src = "https://platform.twitter.com/widgets.js"
    script.charset = "utf-8"
    script.async = true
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
