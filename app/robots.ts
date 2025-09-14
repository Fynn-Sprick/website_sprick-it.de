import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            disallow: ["/kontakt/", "/termin/", "/impressum/", "/agb/", "/datenschutz/"],
        },
        sitemap: "https://sprick-it.de/sitemap.xml",
    }
}
