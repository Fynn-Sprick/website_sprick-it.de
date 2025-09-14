import { exec } from "child_process"
import { promisify } from "util"
import path from "path"
import fs from "fs/promises"

const execAsync = promisify(exec)

const BACKUP_DIR = path.join(process.cwd(), "backups")

async function createBackup(type: string, description: string) {
  try {
    // Stelle sicher, dass das Backup-Verzeichnis existiert
    await fs.mkdir(BACKUP_DIR, { recursive: true })

    const timestamp = new Date().toISOString().replace(/[:.]/g, "-")
    const backupFilename = `backup-${type}-${timestamp}.db`
    const backupPath = path.join(BACKUP_DIR, backupFilename)

    // Führe den SQLite-Befehl zum Erstellen eines Backups aus
    const dbPath = path.join(process.cwd(), ".vercel", "output", "functions", "fn.func", "lib", "db", "database.sqlite")
    const command = `sqlite3 ${dbPath} ".backup '${backupPath}'"`

    await execAsync(command)

    return {
      filename: backupFilename,
      path: backupPath,
      timestamp,
      type,
      description,
    }
  } catch (error: any) {
    console.error("Fehler beim Erstellen des Backups:", error)
    throw new Error(`Backup konnte nicht erstellt werden: ${error.message}`)
  }
}

async function cleanupOldBackups(maxBackups: number): Promise<number> {
  try {
    const files = await fs.readdir(BACKUP_DIR)

    // Filtere die Backup-Dateien
    const backupFiles = files.filter((file) => file.startsWith("backup-"))

    // Sortiere die Dateien nach Änderungsdatum (älteste zuerst)
    const sortedFiles = backupFiles.sort(
      (a, b) =>
        fs.stat(path.join(BACKUP_DIR, a)).then((statA) => statA.mtime.getTime()) -
        fs.stat(path.join(BACKUP_DIR, b)).then((statB) => statB.mtime.getTime()),
    )

    // Lösche die ältesten Backups, wenn die maximale Anzahl überschritten wird
    const filesToDelete = sortedFiles.slice(0, Math.max(0, sortedFiles.length - maxBackups))
    let deletedCount = 0

    for (const file of filesToDelete) {
      const filePath = path.join(BACKUP_DIR, file)
      await fs.unlink(filePath)
      deletedCount++
    }

    return deletedCount
  } catch (error: any) {
    console.error("Fehler beim Bereinigen alter Backups:", error)
    throw new Error(`Fehler beim Bereinigen alter Backups: ${error.message}`)
  }
}

export { createBackup, cleanupOldBackups }
