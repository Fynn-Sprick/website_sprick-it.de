"use client"

import type React from "react"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"
import { searchBlogPosts } from "@/app/actions/search"
import { useToast } from "@/hooks/use-toast"

interface BlogSearchProps {
  onSearchResults: (results: any[]) => void
}

export function BlogSearch({ onSearchResults }: BlogSearchProps) {
  const [query, setQuery] = useState("")
  const [isSearching, setIsSearching] = useState(false)
  const { toast } = useToast()

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!query.trim()) {
      return
    }

    setIsSearching(true)

    try {
      const result = await searchBlogPosts(query)

      if (result.success) {
        onSearchResults(result.posts)
        if (result.posts.length === 0) {
          toast({
            title: "Keine Ergebnisse",
            description: `Keine Beiträge gefunden für "${query}"`,
          })
        }
      } else {
        toast({
          title: "Fehler",
          description: result.message || "Fehler bei der Suche",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Fehler",
        description: "Es ist ein unerwarteter Fehler aufgetreten. Bitte versuchen Sie es später erneut.",
        variant: "destructive",
      })
    } finally {
      setIsSearching(false)
    }
  }

  return (
    <form onSubmit={handleSearch} className="flex w-full max-w-sm items-center space-x-2 mb-8">
      <Input
        type="search"
        placeholder="Blog durchsuchen..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex-grow"
      />
      <Button type="submit" disabled={isSearching}>
        {isSearching ? "Suche..." : <Search className="h-4 w-4" />}
      </Button>
    </form>
  )
}
