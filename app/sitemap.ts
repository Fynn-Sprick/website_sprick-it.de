import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://sprick-it.de"
    const currentDate = new Date()

    // Nur wichtige Seiten in die Sitemap aufnehmen
    return [
        {
            url: baseUrl,
            lastModified: currentDate,
            changeFrequency: "weekly",
            priority: 1.0,
        },
        {
            url: `${baseUrl}/dienstleistungen`,
            lastModified: currentDate,
            changeFrequency: "monthly",
            priority: 0.9,
        },
        {
            url: `${baseUrl}/preise`,
            lastModified: currentDate,
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: `${baseUrl}/social-media`,
            lastModified: currentDate,
            changeFrequency: "monthly",
            priority: 0.5,
        },
    ]
}
