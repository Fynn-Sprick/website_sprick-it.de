"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { InstagramFeed } from "./instagram-feed"
import { XFeedAlt } from "./x-feed-alt"
import { TikTokFeedAlt } from "./tiktok-feed-alt"
import { socialMediaUsernames } from "@/config/social-media"

interface SocialMediaFeedsProps {
  instagramUsername?: string
  xUsername?: string
  tiktokUsername?: string
  layout?: "tabs" | "grid"
  className?: string
}

export function SocialMediaFeeds({
  instagramUsername = socialMediaUsernames.instagram,
  xUsername = socialMediaUsernames.x,
  tiktokUsername = socialMediaUsernames.tiktok,
  layout = "tabs",
  className = "",
}: SocialMediaFeedsProps) {
  const [activeTab, setActiveTab] = useState("instagram")

  if (layout === "grid") {
    return (
      <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 ${className}`}>
        <div className="h-[650px]">
          <InstagramFeed username={instagramUsername} className="h-full" />
        </div>
        <div className="h-[650px]">
          <XFeedAlt username={xUsername} className="h-full" />
        </div>
        <div className="h-[650px]">
          <TikTokFeedAlt username={tiktokUsername} className="h-full" />
        </div>
      </div>
    )
  }

  return (
    <Tabs defaultValue="instagram" className={className} onValueChange={setActiveTab}>
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="instagram">Instagram</TabsTrigger>
        <TabsTrigger value="x">X (Twitter)</TabsTrigger>
        <TabsTrigger value="tiktok">TikTok</TabsTrigger>
      </TabsList>
      <TabsContent value="instagram" className={activeTab === "instagram" ? "block h-[650px]" : "hidden"}>
        <InstagramFeed username={instagramUsername} className="h-full" />
      </TabsContent>
      <TabsContent value="x" className={activeTab === "x" ? "block h-[650px]" : "hidden"}>
        <XFeedAlt username={xUsername} className="h-full" />
      </TabsContent>
      <TabsContent value="tiktok" className={activeTab === "tiktok" ? "block h-[650px]" : "hidden"}>
        <TikTokFeedAlt username={tiktokUsername} className="h-full" />
      </TabsContent>
    </Tabs>
  )
}
