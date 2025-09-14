import { type NextRequest, NextResponse } from "next/server"
import { writeFile } from "fs/promises"
import path from "path"
import { v4 as uuidv4 } from "uuid"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File

    if (!file) {
      return NextResponse.json({ error: "Keine Datei hochgeladen" }, { status: 400 })
    }

    // Überprüfe den Dateityp
    const allowedTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"]
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "Ungültiger Dateityp. Erlaubt sind nur JPEG, PNG, GIF und WebP." },
        { status: 400 },
      )
    }

    // Überprüfe die Dateigröße (max. 5MB)
    const maxSize = 5 * 1024 * 1024 // 5MB
    if (file.size > maxSize) {
      return NextResponse.json({ error: "Die Datei ist zu groß. Maximale Größe: 5MB." }, { status: 400 })
    }

    // Generiere einen eindeutigen Dateinamen
    const fileExtension = path.extname(file.name)
    const fileName = `${uuidv4()}${fileExtension}`

    // Erstelle den Pfad zum Speichern der Datei
    const uploadDir = path.join(process.cwd(), "public", "uploads", "blog")
    const filePath = path.join(uploadDir, fileName)

    // Konvertiere die Datei in einen Buffer
    const buffer = Buffer.from(await file.arrayBuffer())

    // Speichere die Datei
    await writeFile(filePath, buffer)

    // Gib den Pfad zur gespeicherten Datei zurück
    return NextResponse.json({
      success: true,
      filePath: `/uploads/blog/${fileName}`,
    })
  } catch (error) {
    console.error("Fehler beim Hochladen der Datei:", error)
    return NextResponse.json({ error: "Fehler beim Hochladen der Datei" }, { status: 500 })
  }
}
