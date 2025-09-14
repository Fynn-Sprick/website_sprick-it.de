import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Instagram, X } from "lucide-react"
import Link from "next/link"

interface StaticSocialFeedProps {
  platform: "instagram" | "x" | "tiktok"
  username: string
  className?: string
}

export function StaticSocialFeed({ platform, username, className = "" }: StaticSocialFeedProps) {
  const getPlatformInfo = () => {
    switch (platform) {
      case "instagram":
        return {
          name: "Instagram",
          icon: <Instagram size={24} />,
          url: `https://www.instagram.com/${username}`,
          color: "from-purple-500 to-pink-500",
          description: "Folgen Sie uns auf Instagram für visuelle Einblicke in unsere Arbeit und Unternehmenskultur.",
        }
      case "x":
        return {
          name: "X (Twitter)",
          icon: <X size={24} />,
          url: `https://x.com/${username}`,
          color: "from-gray-800 to-black",
          description:
            "Folgen Sie uns auf X für aktuelle Nachrichten und schnelle Updates zu unseren Dienstleistungen.",
        }
      case "tiktok":
        return {
          name: "TikTok",
          icon: (
            <svg
              width={24}
              height={24}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 12a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />
              <path d="M15 8a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
              <path d="M15 8v8a4 4 0 0 1-4 4" />
              <line x1="15" y1="4" x2="15" y2="12" />
            </svg>
          ),
          url: `https://www.tiktok.com/@${username}`,
          color: "from-black to-gray-900",
          description: "Folgen Sie uns auf TikTok für unterhaltsame und informative Videos rund um IT und Technologie.",
        }
      default:
        return {
          name: "Social Media",
          icon: null,
          url: "#",
          color: "from-gray-500 to-gray-600",
          description: "Folgen Sie uns auf Social Media für die neuesten Updates.",
        }
    }
  }

  const { name, icon, url, color, description } = getPlatformInfo()

  return (
    <Card className={`overflow-hidden h-full ${className}`}>
      <CardHeader className={`bg-gradient-to-r ${color} text-white`}>
        <CardTitle className="flex items-center gap-2">
          {icon}
          {name}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 flex flex-col items-center justify-center h-[calc(100%-4rem)]">
        <div className="text-center mb-6">
          <h3 className="text-xl font-bold mb-2">@{username}</h3>
          <p className="text-gray-500 mb-6">{description}</p>
        </div>
        <Button asChild size="lg">
          <Link href={url} target="_blank" rel="noopener noreferrer">
            Zum Profil
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}
