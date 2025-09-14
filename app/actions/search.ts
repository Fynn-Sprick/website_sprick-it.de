"use server"

import { getClient } from "@/lib/contentful"

export async function searchBlogPosts(query: string) {
  try {
    const client = getClient()

    // Suche nach Blog-Posts, die den Suchbegriff im Titel oder Inhalt enthalten
    const response = await client.getEntries({
      content_type: "blogPost",
      "fields.title[match]": query,
      order: "-sys.createdAt",
      locale: "de-DE",
    })

    // Suche nach Blog-Posts, die den Suchbegriff im Inhalt enthalten
    const contentResponse = await client.getEntries({
      content_type: "blogPost",
      "fields.content[match]": query,
      order: "-sys.createdAt",
      locale: "de-DE",
    })

    // Kombiniere die Ergebnisse und entferne Duplikate
    const allEntries = [...response.items, ...contentResponse.items]
    const uniqueEntries = Array.from(new Map(allEntries.map((item) => [item.sys.id, item])).values())

    return {
      success: true,
      posts: uniqueEntries,
    }
  } catch (error) {
    console.error("Fehler bei der Blog-Suche:", error)
    return {
      success: false,
      posts: [],
      message: "Es ist ein Fehler bei der Suche aufgetreten. Bitte versuchen Sie es später erneut.",
    }
  }
}
