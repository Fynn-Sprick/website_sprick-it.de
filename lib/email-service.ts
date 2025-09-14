import nodemailer from "nodemailer"
import { mockSendEmail } from "./mock-email-service"

interface EmailOptions {
    to: string
    subject: string
    html: string
    from?: string
    cc?: string
    bcc?: string
    attachments?: any[]
}

/**
 * Sendet eine E-Mail über SMTP oder verwendet einen Mock-Service in der Vorschauumgebung
 * @param options E-Mail-Optionen
 * @returns Promise<void>
 */
export async function sendEmail(options: EmailOptions): Promise<void> {
    const { to, subject, html, from = process.env.MAIL_FROM || "", cc, bcc, attachments } = options

    // Überprüfe, ob die erforderlichen Felder vorhanden sind
    if (!to || !subject || !html) {
        console.error("Fehlende erforderliche E-Mail-Felder", { to, subject, htmlLength: html?.length })
        throw new Error("Fehlende erforderliche E-Mail-Felder")
    }

    // Überprüfe, ob wir in der Vercel-Vorschauumgebung sind
    const isPreview = process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development"

    if (isPreview) {
        // In der Vorschauumgebung verwenden wir den Mock-Service
        console.log("Verwende Mock-E-Mail-Service in der Vorschauumgebung")
        return mockSendEmail(options)
    }

    // In der Produktionsumgebung verwenden wir den echten E-Mail-Service
    console.log("Verwende echten E-Mail-Service in der Produktionsumgebung")

    // Hole die SMTP-Konfiguration mit Fallback-Werten
    const smtpHost = process.env.SMTP_HOST || ""
    const smtpPort = process.env.SMTP_PORT || "465"
    const smtpUser = process.env.SMTP_USER || ""
    const smtpPassword = process.env.SMTP_PASSWORD || ""
    const smtpSecure = process.env.SMTP_SECURE === "true"

    // Überprüfe, ob die SMTP-Konfiguration vorhanden ist
    if (!smtpHost || !smtpPort || !smtpUser || !smtpPassword) {
        console.error("Fehlende SMTP-Konfiguration in der Produktionsumgebung", {
            host: !!smtpHost,
            port: !!smtpPort,
            user: !!smtpUser,
            pass: !!smtpPassword,
        })
        throw new Error("Fehlende SMTP-Konfiguration in der Produktionsumgebung")
    }

    // Protokolliere die SMTP-Konfiguration (ohne Passwort)
    console.log("SMTP-Konfiguration:", {
        host: smtpHost,
        port: smtpPort,
        secure: smtpSecure,
        user: smtpUser,
    })

    // Erstelle den Transporter mit optimierten Einstellungen für die Produktion
    const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: Number.parseInt(smtpPort),
        secure: smtpSecure,
        auth: {
            user: smtpUser,
            pass: smtpPassword,
        },
        tls: {
            // Deaktiviere die Zertifikatsüberprüfung, falls es Probleme gibt
            rejectUnauthorized: false,
        },
        // Deaktiviere den Verbindungs-Pool für einfachere Fehlerdiagnose
        pool: false,
        // Deaktiviere Wiederholungsversuche für einfachere Fehlerdiagnose
        maxTries: 1,
        // Aktiviere Debug-Modus für detaillierte Protokollierung
        debug: true,
        logger: true,
    })

    // Sende die E-Mail
    try {
        console.log("Sende E-Mail an:", to)
        const info = await transporter.sendMail({
            from: from,
            to: to,
            cc: cc,
            bcc: bcc,
            subject: subject,
            html: html,
            attachments: attachments,
        })

        console.log("E-Mail erfolgreich gesendet:", info.messageId)
        return Promise.resolve()
    } catch (error) {
        console.error("Fehler beim Senden der E-Mail:", error)
        throw error
    }
}
