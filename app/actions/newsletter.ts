"use server"

import nodemailer from "nodemailer"
import { createSubscriber, getSubscriberByEmail } from "@/lib/db/models/newsletter"

export async function subscribeToNewsletter(formData: FormData) {
  try {
    const email = formData.get("email") as string
    const name = (formData.get("name") as string) || undefined

    if (!email) {
      return {
        success: false,
        message: "E-Mail-Adresse ist erforderlich.",
      }
    }

    // Prüfen, ob die E-Mail-Adresse bereits existiert
    const existingSubscriber = await getSubscriberByEmail(email)
    if (existingSubscriber) {
      return {
        success: false,
        message: "Diese E-Mail-Adresse ist bereits für den Newsletter angemeldet.",
      }
    }

    // Neuen Abonnenten erstellen
    await createSubscriber({ email, name })

    // E-Mail-Konfiguration
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number.parseInt(process.env.SMTP_PORT || "465"),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    })

    // Bestätigungs-E-Mail an den Abonnenten senden
    await transporter.sendMail({
      from: process.env.MAIL_FROM,
      to: email,
      subject: "Newsletter-Anmeldung bei Nexora IT Solutions",
      html: `
        <h1>Vielen Dank für Ihre Newsletter-Anmeldung</h1>
        <p>Sehr geehrte(r) ${name || "Interessent"},</p>
        <p>vielen Dank für Ihre Anmeldung zum Newsletter von Nexora IT Solutions.</p>
        <p>Sie werden in Zukunft regelmäßig über Neuigkeiten, Angebote und Tipps rund um unsere IT-Dienstleistungen informiert.</p>
        <p>Mit freundlichen Grüßen,<br>Ihr Nexora IT Solutions Team</p>
      `,
    })

    // Benachrichtigung an das Unternehmen senden
    await transporter.sendMail({
      from: process.env.MAIL_FROM,
      to: process.env.MAIL_TO,
      subject: "Neue Newsletter-Anmeldung",
      html: `
        <h1>Neue Newsletter-Anmeldung</h1>
        <p><strong>E-Mail:</strong> ${email}</p>
        <p><strong>Name:</strong> ${name || "Nicht angegeben"}</p>
      `,
    })

    return {
      success: true,
      message: "Vielen Dank für Ihre Anmeldung zum Newsletter!",
    }
  } catch (error) {
    console.error("Fehler bei der Newsletter-Anmeldung:", error)
    return {
      success: false,
      message: "Es ist ein Fehler aufgetreten. Bitte versuchen Sie es später erneut.",
    }
  }
}
