import { StaticSocialFeeds } from "@/components/social-feeds/static-social-feeds"
import { AnimatedSection } from "@/components/animated-section"
import { AnimatedText } from "@/components/animated-text"

export const metadata = {
  title: "Social Media | Sprick IT",
  description: "Folgen Sie Sprick IT auf Instagram, X und TikTok und bleiben Sie auf dem Laufenden.",
}

export default function SocialMediaPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="container px-4 md:px-6 mx-auto">
          <AnimatedSection direction="up">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-gray-100 px-3 py-1 text-sm dark:bg-gray-800">
                  Social Media
                </div>
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  <AnimatedText text="Folgen Sie uns auf Social Media" />
                </h1>
                <p className="max-w-[600px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400 mx-auto">
                  Bleiben Sie mit Sprick IT verbunden und erhalten Sie die neuesten Updates, Einblicke und
                  Angebote.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50 dark:bg-gray-900">
        <div className="container px-4 md:px-6 mx-auto">
          <AnimatedSection direction="up">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <h2 className="text-3xl font-bold">
                <AnimatedText text="Unsere Social-Media-Kanäle" />
              </h2>
              <p className="max-w-[600px] text-gray-500 dark:text-gray-400">
                Folgen Sie uns auf unseren Social-Media-Kanälen und bleiben Sie mit uns in Verbindung.
              </p>
            </div>
          </AnimatedSection>

          <StaticSocialFeeds layout="grid" />
        </div>
      </section>

      <section className="w-full py-12 md:py-24 bg-white dark:bg-gray-800">
        <div className="container px-4 md:px-6 mx-auto">
          <AnimatedSection direction="up">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <h2 className="text-3xl font-bold">Warum uns folgen?</h2>
              <p className="max-w-[600px] text-gray-500 dark:text-gray-400">
                Auf unseren Social-Media-Kanälen erhalten Sie regelmäßig:
              </p>
              <ul className="grid gap-3 text-left max-w-[600px] mx-auto mt-4">
                <li className="flex items-center gap-2">
                  <div className="h-5 w-5 text-primary shrink-0">✓</div>
                  <span>Aktuelle IT-Trends und Technologie-News</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-5 w-5 text-primary shrink-0">✓</div>
                  <span>Einblicke in unsere Projekte und Erfolgsgeschichten</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-5 w-5 text-primary shrink-0">✓</div>
                  <span>Tipps und Tricks für Ihre IT-Infrastruktur</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-5 w-5 text-primary shrink-0">✓</div>
                  <span>Informationen zu Veranstaltungen und Webinaren</span>
                </li>
              </ul>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 bg-primary text-white">
        <div className="container px-4 md:px-6 mx-auto">
          <AnimatedSection direction="up">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  <AnimatedText text="Lassen Sie uns in Kontakt bleiben" />
                </h2>
                <p className="max-w-[600px] md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed mx-auto">
                  Folgen Sie uns auf Social Media und bleiben Sie über die neuesten Entwicklungen in der IT-Welt
                  informiert.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
