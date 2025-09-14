export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, "") // Entferne Sonderzeichen
    .replace(/\s+/g, "-") // Ersetze Leerzeichen durch Bindestriche
    .replace(/--+/g, "-") // Ersetze mehrere Bindestriche durch einen
    .trim() // Entferne Leerzeichen am Anfang und Ende
}
