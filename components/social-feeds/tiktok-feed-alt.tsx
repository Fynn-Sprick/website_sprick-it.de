"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface TikTokFeedAltProps {
  username: string
  className?: string
}

export function TikTokFeedAlt({ username, className = "" }: TikTokFeedAltProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Sicherheitsüberprüfung
    if (!containerRef.current) return

    // Container leeren
    containerRef.current.innerHTML = ""

    // HTML für den TikTok-Feed direkt einfügen
    containerRef.current.innerHTML = `
      <div style="width: 100%; height: 100%; overflow: auto; display: flex; flex-direction: column; align-items: center; padding: 16px;">
        <a href="https://www.tiktok.com/@${username}" target="_blank" rel="noopener noreferrer" 
           style="display: block; margin-bottom: 16px; font-size: 18px; font-weight: bold; color: #000;">
          @${username} auf TikTok
        </a>
        
        <div style="width: 100%; max-width: 340px; margin-bottom: 16px;">
          <blockquote class="tiktok-embed" cite="https://www.tiktok.com/@${username}" 
            data-unique-id="${username}" data-embed-type="creator" style="max-width: 780px; min-width: 288px;">
            <section>
              <a target="_blank" href="https://www.tiktok.com/@${username}?refer=creator_embed">@${username}</a>
            </section>
          </blockquote>
        </div>
        
        <a href="https://www.tiktok.com/@${username}" target="_blank" rel="noopener noreferrer"
           style="display: inline-flex; align-items: center; justify-content: center; border-radius: 0.375rem; 
           font-size: 0.875rem; font-weight: 500; height: 2.5rem; padding-left: 1rem; padding-right: 1rem; 
           border: 1px solid rgba(0, 0, 0, 0.1); background-color: white; color: black; 
           text-decoration: none; transition: all 0.2s;">
          Alle Videos ansehen
        </a>
      </div>
    `

    // TikTok Embed Script laden
    const script = document.createElement("script")
    script.src = "https://www.tiktok.com/embed.js"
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
