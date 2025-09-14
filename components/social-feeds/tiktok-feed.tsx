"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface TikTokFeedProps {
  username: string
  className?: string
}

export function TikTokFeed({ username, className = "" }: TikTokFeedProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Sicherheitsüberprüfung
    if (!containerRef.current) return

    // Container leeren
    containerRef.current.innerHTML = ""

    // Erstelle ein blockquote-Element für TikTok
    const blockquote = document.createElement("blockquote")
    blockquote.className = "tiktok-embed"
    blockquote.setAttribute("cite", `https://www.tiktok.com/@${username}`)
    blockquote.setAttribute("data-unique-id", username)
    blockquote.setAttribute("data-embed-type", "creator")
    blockquote.style.maxWidth = "780px"
    blockquote.style.minWidth = "288px"

    // Erstelle die Section
    const section = document.createElement("section")
    const link = document.createElement("a")
    link.href = `https://www.tiktok.com/@${username}?refer=creator_embed`
    link.target = "_blank"
    link.textContent = `@${username}`
    section.appendChild(link)

    // Füge die Section zum Blockquote hinzu
    blockquote.appendChild(section)

    // Füge das Blockquote zum Container hinzu
    containerRef.current.appendChild(blockquote)

    // Lade das TikTok-Skript
    const script = document.createElement("script")
    script.src = "https://www.tiktok.com/embed.js"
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
          <div className="relative w-6 h-6">
            <Image src="/images/tiktok-logo.png" alt="TikTok" fill style={{ objectFit: "contain" }} priority />
          </div>
          TikTok
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0 h-[600px] overflow-hidden">
        <div ref={containerRef} className="w-full h-full flex flex-col items-center justify-center">
          <p className="text-gray-500 mb-4">TikTok-Feed wird geladen...</p>
          <Button asChild variant="outline">
            <Link href={`https://www.tiktok.com/@${username}`} target="_blank" rel="noopener noreferrer">
              Besuchen Sie unser TikTok-Profil
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
