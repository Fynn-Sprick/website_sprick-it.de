"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface InstagramFeedProps {
  username: string
  className?: string
}

export function InstagramFeed({ username, className = "" }: InstagramFeedProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Sicherheitsüberprüfung
    if (!containerRef.current) return

    try {
      // Einfacher Ansatz: Direkter Link zum Instagram-Profil in einem iframe
      const iframe = document.createElement("iframe")
      iframe.src = `https://www.instagram.com/${username}/embed`
      iframe.width = "100%"
      iframe.height = "100%"
      iframe.style.border = "none"

      // Container leeren und iframe hinzufügen
      containerRef.current.innerHTML = ""
      containerRef.current.appendChild(iframe)
    } catch (error) {
      console.error("Error setting up Instagram embed:", error)

      // Fallback bei Fehler
      if (containerRef.current) {
        containerRef.current.innerHTML = `
          <div class="w-full h-full flex flex-col items-center justify-center">
            <p class="text-gray-500 mb-4">Der Instagram-Feed konnte nicht geladen werden.</p>
            <a href="https://www.instagram.com/${username}" target="_blank" rel="noopener noreferrer" 
               class="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background 
               transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring 
               focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input 
               bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2">
              Besuchen Sie unser Instagram-Profil
            </a>
          </div>
        `
      }
    }

    return () => {
      // Cleanup
      if (containerRef.current) {
        containerRef.current.innerHTML = ""
      }
    }
  }, [username])

  return (
    <Card className={`overflow-hidden h-full ${className}`}>
      <CardHeader className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
        <CardTitle className="flex items-center gap-2">
          <Instagram size={24} />
          Instagram
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0 h-[600px] overflow-auto">
        <div ref={containerRef} className="w-full h-full flex flex-col items-center justify-center">
          <p className="text-gray-500 mb-4">Instagram-Feed wird geladen...</p>
          <Button asChild variant="outline">
            <Link href={`https://www.instagram.com/${username}`} target="_blank" rel="noopener noreferrer">
              Besuchen Sie unser Instagram-Profil
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
