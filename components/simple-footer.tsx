import Link from "next/link"
import { SocialMediaLinks } from "./social-media-links"

export function SimpleFooter() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900">
      <div className="container px-4 md:px-6 py-8 mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <span className="font-bold">Sprick IT</span>
          </div>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            <Link href="/impressum" className="text-sm hover:text-blue-600">
              Impressum
            </Link>
            <Link href="/datenschutz" className="text-sm hover:text-blue-600">
              Datenschutz
            </Link>
            <Link href="/agb" className="text-sm hover:text-blue-600">
              AGB
            </Link>
            <Link href="/social-media" className="text-sm hover:text-blue-600">
              Social Media
            </Link>
          </div>
          <div className="mt-4 md:mt-0">
            <SocialMediaLinks className="flex space-x-4" iconSize={20} />
          </div>
        </div>
        <div className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
          © {new Date().getFullYear()} Sprick IT. Alle Rechte vorbehalten.
        </div>
      </div>
    </footer>
  )
}
