import { StaticSocialFeeds } from "./social-feeds/static-social-feeds"

export function HomeSocialFeed() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50 dark:bg-gray-900">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Folgen Sie uns</h2>
          <p className="max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
            Bleiben Sie mit uns auf dem Laufenden und erhalten Sie die neuesten Updates, Einblicke und Angebote.
          </p>
        </div>

        <StaticSocialFeeds layout="grid" />
      </div>
    </section>
  )
}
