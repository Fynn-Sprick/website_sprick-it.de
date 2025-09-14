import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Instagram, X } from "lucide-react"
import { socialMediaUsernames } from "@/config/social-media"

interface StaticSocialFeedsProps {
  layout?: "tabs" | "grid"
  className?: string
}

export function StaticSocialFeeds({ layout = "tabs", className = "" }: StaticSocialFeedsProps) {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 ${className}`}>
      {/* Instagram Card */}
      <Card className="overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
          <CardTitle className="flex items-center gap-2">
            <Instagram size={24} />
            Instagram
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <h3 className="font-bold mb-2">Folgen Sie uns auf Instagram</h3>
          <p className="text-sm text-gray-500 mb-4">
            Entdecken Sie unsere neuesten Projekte, Einblicke hinter die Kulissen und mehr auf unserem Instagram-Kanal.
          </p>
        </CardContent>
        <CardFooter>
          <Button asChild variant="outline" className="w-full">
            <Link
              href={`https://www.instagram.com/${socialMediaUsernames.instagram}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              @{socialMediaUsernames.instagram} folgen
            </Link>
          </Button>
        </CardFooter>
      </Card>

      {/* X (Twitter) Card */}
      <Card className="overflow-hidden">
        <CardHeader className="bg-black text-white">
          <CardTitle className="flex items-center gap-2">
            <X size={24} />X (Twitter)
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <h3 className="font-bold mb-2">Folgen Sie uns auf X</h3>
          <p className="text-sm text-gray-500 mb-4">
            Bleiben Sie auf dem Laufenden mit unseren neuesten Updates, Branchennachrichten und mehr auf X (ehemals
            Twitter).
          </p>
        </CardContent>
        <CardFooter>
          <Button asChild variant="outline" className="w-full">
            <Link href={`https://twitter.com/${socialMediaUsernames.x}`} target="_blank" rel="noopener noreferrer">
              @{socialMediaUsernames.x} folgen
            </Link>
          </Button>
        </CardFooter>
      </Card>

      {/* TikTok Card */}
      <Card className="overflow-hidden">
        <CardHeader className="bg-black text-white">
          <CardTitle className="flex items-center gap-2">
            <div className="relative w-6 h-6">
              <Image src="/images/tiktok-logo.png" alt="TikTok" fill style={{ objectFit: "contain" }} priority />
            </div>
            TikTok
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <h3 className="font-bold mb-2">Folgen Sie uns auf TikTok</h3>
          <p className="text-sm text-gray-500 mb-4">
            Entdecken Sie unterhaltsame und informative Videos über IT-Lösungen und Technologietrends auf unserem
            TikTok-Kanal.
          </p>
        </CardContent>
        <CardFooter>
          <Button asChild variant="outline" className="w-full">
            <Link
              href={`https://www.tiktok.com/@${socialMediaUsernames.tiktok}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              @{socialMediaUsernames.tiktok} folgen
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
