import Link from "next/link"
import Image from "next/image"
import { Instagram, X } from "lucide-react"
import { socialMediaPlatforms } from "@/config/social-media"

interface SocialMediaLinksProps {
  className?: string
  showLabels?: boolean
  iconSize?: number
  platforms?: string[]
}

export function SocialMediaLinks({
  className = "",
  showLabels = false,
  iconSize = 20,
  platforms = ["instagram", "x", "tiktok"],
}: SocialMediaLinksProps) {
  // Filtere die Plattformen basierend auf dem platforms-Parameter
  const filteredPlatforms = socialMediaPlatforms.filter((platform) => platforms.includes(platform.icon.toLowerCase()))

  const getIcon = (iconName: string, size: number = iconSize) => {
    switch (iconName.toLowerCase()) {
      case "instagram":
        return <Instagram size={size} />
      case "x":
      case "twitter":
        return <X size={size} />
      case "tiktok":
        return (
          <div className="relative" style={{ width: `${size}px`, height: `${size}px` }}>
            <Image
              src="/images/tiktok-logo.png"
              alt="TikTok"
              fill
              sizes={`${size}px`}
              style={{ objectFit: "contain" }}
              priority
            />
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {filteredPlatforms.map((platform) => (
        <Link
          key={platform.name}
          href={platform.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:text-primary transition-colors"
          aria-label={`Besuchen Sie uns auf ${platform.name}`}
        >
          {getIcon(platform.icon)}
          {showLabels && <span>{platform.name}</span>}
        </Link>
      ))}
    </div>
  )
}
