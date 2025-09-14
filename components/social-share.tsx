"use client"

import { Button } from "@/components/ui/button"
import { Facebook, Twitter, Linkedin, LinkIcon } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface SocialShareProps {
  title: string
  url: string
}

export function SocialShare({ title, url }: SocialShareProps) {
  const { toast } = useToast()

  const encodedTitle = encodeURIComponent(title)
  const encodedUrl = encodeURIComponent(url)

  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    twitter: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
  }

  const handleShare = (platform: string) => {
    window.open(shareLinks[platform], "_blank", "width=600,height=400")
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(url).then(
      () => {
        toast({
          title: "Link kopiert!",
          description: "Der Link wurde in die Zwischenablage kopiert.",
        })
      },
      () => {
        toast({
          title: "Fehler",
          description: "Der Link konnte nicht kopiert werden.",
          variant: "destructive",
        })
      },
    )
  }

  return (
    <div className="flex items-center space-x-2">
      <span className="text-sm text-gray-500 mr-2">Teilen:</span>
      <Button
        variant="outline"
        size="icon"
        className="rounded-full h-8 w-8"
        onClick={() => handleShare("facebook")}
        aria-label="Auf Facebook teilen"
      >
        <Facebook className="h-4 w-4" />
      </Button>
      <Button
        variant="outline"
        size="icon"
        className="rounded-full h-8 w-8"
        onClick={() => handleShare("twitter")}
        aria-label="Auf Twitter teilen"
      >
        <Twitter className="h-4 w-4" />
      </Button>
      <Button
        variant="outline"
        size="icon"
        className="rounded-full h-8 w-8"
        onClick={() => handleShare("linkedin")}
        aria-label="Auf LinkedIn teilen"
      >
        <Linkedin className="h-4 w-4" />
      </Button>
      <Button
        variant="outline"
        size="icon"
        className="rounded-full h-8 w-8"
        onClick={copyToClipboard}
        aria-label="Link kopieren"
      >
        <LinkIcon className="h-4 w-4" />
      </Button>
    </div>
  )
}
