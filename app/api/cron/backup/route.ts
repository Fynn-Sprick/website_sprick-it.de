import { NextResponse } from "next/server"
import { createBackup, cleanupOldBackups } from "@/lib/backup-service"

// Diese Route wird von einem Cron-Job aufgerufen, um automatische Backups zu erstellen
export async function GET() {
  try {
    // Erstelle ein automatisches Backup
    const backup = await createBackup("auto", "Automatisches tägliches Backup")

    // Behalte nur die letzten 7 automatischen Backups
    const deletedCount = await cleanupOldBackups(7)

    return NextResponse.json({
      success: true,
      backup,
      cleanedUp: deletedCount,
    })
  } catch (error) {
    console.error("Error in automatic backup:", error)
    return NextResponse.json({ error: "Failed to create automatic backup" }, { status: 500 })
  }
}
