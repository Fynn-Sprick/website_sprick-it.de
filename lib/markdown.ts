import { remark } from "remark"
import html from "remark-html"
import remarkGfm from "remark-gfm"

// Wir entfernen remark-prism, da es Node.js-Module verwendet, die im Browser nicht verfügbar sind
// Stattdessen werden wir eine einfachere Lösung verwenden oder die Syntax-Hervorhebung auf der Client-Seite durchführen

export async function markdownToHtml(markdown: string) {
  const result = await remark()
    .use(remarkGfm) // GitHub Flavored Markdown
    .use(html, { sanitize: false }) // HTML-Konvertierung
    .process(markdown)

  return result.toString()
}
