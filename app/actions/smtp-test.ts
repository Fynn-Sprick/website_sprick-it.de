"use server"

import nodemailer from "nodemailer"
import { mockSendEmail } from "@/lib/mock-email-service"

export async function testSMTP() {
    try {
        // Überprüfe, ob wir in der Vercel-Vorschauumgebung sind
        const isPreview = process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development"

        if (isPreview) {
            console.log("SMTP-Test in Vorschauumgebung - verwende Mock-Service")

            // Überprüfe, ob die Umgebungsvariablen vorhanden sind
            const configStatus = {
                SMTP_HOST: !!process.env.SMTP_HOST,
                SMTP_PORT: !!process.env.SMTP_PORT,
                SMTP_USER: !!process.env.SMTP_USER,
                SMTP_PASSWORD: !!process.env.SMTP_PASSWORD,
                MAIL_FROM: !!process.env.MAIL_FROM,
                MAIL_TO: !!process.env.MAIL_TO,
            }

            // Sende eine Mock-E-Mail
            await mockSendEmail({
                to: process.env.MAIL_TO || "test@example.com",
                subject: "SMTP-Test von Nexora IT Solutions (Mock)",
                html: `
          <h1>SMTP-Test (Mock)</h1>
          <p>Dies ist eine simulierte Test-E-Mail in der Vorschauumgebung.</p>
          <p>In der Produktionsumgebung würde eine echte E-Mail gesendet werden.</p>
          <p>Konfigurationsdetails:</p>
          <ul>
            <li><strong>SMTP-Host:</strong> ${process.env.SMTP_HOST || "nicht verfügbar"}</li>
            <li><strong>SMTP-Port:</strong> ${process.env.SMTP_PORT || "nicht verfügbar"}</li>
            <li><strong>SMTP-Secure:</strong> ${process.env.SMTP_SECURE || "nicht verfügbar"}</li>
            <li><strong>Absender:</strong> ${process.env.MAIL_FROM || "nicht verfügbar"}</li>
            <li><strong>Empfänger:</strong> ${process.env.MAIL_TO || "nicht verfügbar"}</li>
            <li><strong>Zeitstempel:</strong> ${new Date().toISOString()}</li>
          </ul>
        `,
            })

            return {
                success: true,
                message: "SMTP-Test in Vorschauumgebung erfolgreich simuliert.",
                details: {
                    environment: "preview",
                    configStatus,
                    note: "In der Produktionsumgebung würde eine echte E-Mail gesendet werden.",
                },
            }
        }

        // In der Produktionsumgebung führen wir einen echten SMTP-Test durch
        console.log("SMTP-Test in Produktionsumgebung - verwende echten SMTP-Server")

        // Überprüfe, ob die SMTP-Konfiguration vorhanden ist
        if (!process.env.SMTP_HOST || !process.env.SMTP_PORT || !process.env.SMTP_USER || !process.env.SMTP_PASSWORD) {
            return {
                success: false,
                message: "Fehlende SMTP-Konfiguration",
                details: {
                    SMTP_HOST: !!process.env.SMTP_HOST,
                    SMTP_PORT: !!process.env.SMTP_PORT,
                    SMTP_USER: !!process.env.SMTP_USER,
                    SMTP_PASSWORD: !!process.env.SMTP_PASSWORD,
                },
            }
        }

        // Erstelle den Transporter
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: Number.parseInt(process.env.SMTP_PORT || "465"),
            secure: process.env.SMTP_SECURE === "true",
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASSWORD,
            },
            tls: {
                // In der Produktion sollte dies auf true gesetzt werden
                rejectUnauthorized: true,
            },
        })

        // Überprüfe die Verbindung
        console.log("Überprüfe SMTP-Verbindung...")
        await transporter.verify()
        console.log("SMTP-Verbindung erfolgreich hergestellt")

        // Sende eine Test-E-Mail
        console.log("Sende Test-E-Mail...")
        const info = await transporter.sendMail({
            from: process.env.MAIL_FROM,
            to: process.env.MAIL_TO,
            subject: "SMTP-Test von Nexora IT Solutions",
            html: `
        <h1>SMTP-Test</h1>
        <p>Dies ist eine Test-E-Mail, um die SMTP-Konfiguration zu überprüfen.</p>
        <p>Wenn Sie diese E-Mail erhalten, funktioniert die SMTP-Konfiguration korrekt.</p>
        <p>Konfigurationsdetails:</p>
        <ul>
          <li><strong>SMTP-Host:</strong> ${process.env.SMTP_HOST}</li>
          <li><strong>SMTP-Port:</strong> ${process.env.SMTP_PORT}</li>
          <li><strong>SMTP-Secure:</strong> ${process.env.SMTP_SECURE}</li>
          <li><strong>Absender:</strong> ${process.env.MAIL_FROM}</li>
          <li><strong>Empfänger:</strong> ${process.env.MAIL_TO}</li>
          <li><strong>Zeitstempel:</strong> ${new Date().toISOString()}</li>
        </ul>
      `,
        })

        console.log("Test-E-Mail erfolgreich gesendet:", info.messageId)

        return {
            success: true,
            message: "SMTP-Test erfolgreich. Eine Test-E-Mail wurde gesendet.",
            details: {
                messageId: info.messageId,
                response: info.response,
                envelope: info.envelope,
            },
        }
    } catch (error) {
        console.error("Fehler beim SMTP-Test:", error)
        return {
            success: false,
            message: `SMTP-Test fehlgeschlagen: ${String(error)}`,
            details: {
                error: String(error),
                stack: (error as Error).stack,
            },
        }
    }
}
