import Link from "next/link"
import { NewsletterForm } from "./newsletter-form"
import { SocialMediaLinks } from "./social-media-links"

export function SiteFooter() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900">
      <div className="container px-4 md:px-6 py-12 mx-auto">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Sprick IT</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Ihr Partner für innovative IT-Lösungen und Dienstleistungen.
            </p>
            <SocialMediaLinks className="flex space-x-4 mt-4" iconSize={20} />
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Dienstleistungen</h3>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li>
                <Link href="/dienstleistungen#it-beratung" className="hover:text-primary">
                  IT-Beratung
                </Link>
              </li>
              <li>
                <Link href="/dienstleistungen#it-infrastruktur" className="hover:text-primary">
                  IT-Infrastruktur
                </Link>
              </li>
              <li>
                <Link href="/dienstleistungen#cloud-services" className="hover:text-primary">
                  Cloud Services
                </Link>
              </li>
              <li>
                <Link href="/dienstleistungen#it-sicherheit" className="hover:text-primary">
                  IT-Sicherheit
                </Link>
              </li>
              <li>
                <Link href="/dienstleistungen#software-entwicklung" className="hover:text-primary">
                  Software-Entwicklung
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Unternehmen</h3>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li>
                <Link href="/ueber-uns" className="hover:text-primary">
                  Über uns
                </Link>
              </li>
              <li>
                <Link href="/referenzen" className="hover:text-primary">
                  Referenzen
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-primary">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/karriere" className="hover:text-primary">
                  Karriere
                </Link>
              </li>
              <li>
                <Link href="/kontakt" className="hover:text-primary">
                  Kontakt
                </Link>
              </li>
              <li>
                <Link href="/social-media" className="hover:text-primary">
                  Social Media
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Newsletter</h3>
            <p className="text-sm">Bleiben Sie auf dem Laufenden mit unseren neuesten Angeboten und Artikeln.</p>
            <NewsletterForm />
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Rechtliches</h3>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li>
                <Link href="/impressum" className="hover:text-primary">
                  Impressum
                </Link>
              </li>
              <li>
                <Link href="/datenschutz" className="hover:text-primary">
                  Datenschutz
                </Link>
              </li>
              <li>
                <Link href="/agb" className="hover:text-primary">
                  AGB
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row justify-between items-center mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            © {new Date().getFullYear()} Sprick IT. Alle Rechte vorbehalten.
          </p>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <SocialMediaLinks className="flex space-x-4" iconSize={20} />
          </div>
        </div>
      </div>
    </footer>
  )
}
