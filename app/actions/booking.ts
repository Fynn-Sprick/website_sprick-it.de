"use server"

import { createBooking } from "@/lib/db/models/booking"
import { sendEmail } from "@/lib/email-service"

export async function bookAppointment(formData: FormData) {
  try {
    // Extrahiere Daten aus dem Formular
    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const phone = formData.get("phone") as string
    const date = formData.get("date") as string
    const time = formData.get("time") as string
    const service = formData.get("service") as string
    const message = formData.get("message") as string

    // Validiere die Eingaben
    if (!name || !email || !date || !time || !service) {
      return {
        success: false,
        message: "Bitte füllen Sie alle Pflichtfelder aus.",
      }
    }

    // Erstelle eine eindeutige Referenznummer für diese Anfrage
    const referenceNumber = `TRM-${Date.now()}-${Math.floor(Math.random() * 1000)}`

    // In Datenbank speichern
    try {
      await createBooking({
        name,
        email,
        phone: phone || undefined,
        service,
        date,
        time,
        message: message || undefined,
        status: "pending",
        referenceNumber,
      })
    } catch (dbError) {
      console.error("Fehler beim Speichern in der Datenbank:", dbError)
      // Wir fahren trotzdem fort, um die E-Mail zu senden
    }

    // Formatiere das Datum für die Anzeige
    const formattedDate = new Date(date).toLocaleDateString("de-DE", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })

    // HTML-Inhalt für die E-Mail
    const htmlContent = `
      <h1>Neue Terminanfrage</h1>
      <p><strong>Referenznummer:</strong> ${referenceNumber}</p>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>E-Mail:</strong> ${email}</p>
      <p><strong>Telefon:</strong> ${phone || "Nicht angegeben"}</p>
      <p><strong>Gewünschtes Datum:</strong> ${formattedDate}</p>
      <p><strong>Gewünschte Uhrzeit:</strong> ${time} Uhr</p>
      <p><strong>Dienstleistung:</strong> ${service}</p>
      <p><strong>Nachricht:</strong> ${message || "Keine Nachricht"}</p>
      <hr>
      <p><small>Diese E-Mail wurde über das Terminformular auf nexora-it.eu gesendet.</small></p>
    `

    // HTML-Inhalt für die Bestätigungs-E-Mail
    const confirmationHtmlContent = `
      <!DOCTYPE html>
      <html lang="de">
      <head>
        <meta charset="UTF-8">
        <style>
          body {
            background-color: #f5f5f5;
            font-family: Arial, sans-serif;
            padding: 20px;
          }
          .email-container {
            background-color: #ffffff;
            max-width: 600px;
            margin: 0 auto;
            padding: 30px;
            text-align: center;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          }
          .logo {
              max-width: 180px;
              height: auto;
          }
          h1 {
            color: #333333;
          }
          p, li {
            color: #555555;
            font-size: 16px;
            line-height: 1.5;
          }
          ul {
            list-style: none;
            padding: 0;
            margin: 20px 0;
          }
          li {
            margin-bottom: 10px;
          }
          hr {
            border: none;
            border-top: 1px solid #dddddd;
            margin: 30px 0;
          }
          small {
            color: #999999;
            font-size: 12px;
          }
        </style>
      </head>
      <body>
        <div class="email-container">
          <img src="https://nexora-it.eu/logo.png" alt="Nexora IT Solutions Logo" class="logo">
          <h1>Vielen Dank für Ihre Terminanfrage</h1>
          <p>Sehr geehrte(r) <strong>${name}</strong>,</p>
          <p>wir haben Ihre Terminanfrage mit der Referenznummer <strong>${referenceNumber}</strong> für den <strong>${formattedDate}</strong> um <strong>${time}</strong> Uhr erhalten.</p>
          <p>Ein Mitglied unseres Teams wird sich in Kürze mit Ihnen in Verbindung setzen, um den Termin zu bestätigen.</p>
          <p>Hier ist eine Zusammenfassung Ihrer Anfrage:</p>
          <ul>
            <li><strong>Dienstleistung:</strong> ${service}</li>
            <li><strong>Datum:</strong> ${formattedDate}</li>
            <li><strong>Uhrzeit:</strong> ${time} Uhr</li>
          </ul>
          <p>Mit freundlichen Grüßen,<br><strong>Ihr Nexora IT Solutions Team</strong></p>
          <hr>
          <p><small>Dies ist eine automatisch generierte E-Mail. Bitte antworten Sie nicht auf diese E-Mail.</small></p>
        </div>
      </body>
      </html>
    `

    // E-Mail an das Unternehmen senden
    await sendEmail({
      to: process.env.MAIL_TO || "",
      subject: `Neue Terminanfrage von ${name} (${referenceNumber})`,
      html: htmlContent,
      // Optional: BCC an eine Archiv-E-Mail-Adresse
      bcc: process.env.MAIL_ARCHIVE,
    })

    // Bestätigungs-E-Mail an den Kunden senden
    await sendEmail({
      to: email,
      subject: `Ihre Terminanfrage bei Nexora IT Solutions (${referenceNumber})`,
      html: confirmationHtmlContent,
    })

    return {
      success: true,
      message: "Ihre Terminanfrage wurde erfolgreich gesendet. Wir werden uns in Kürze bei Ihnen melden.",
      referenceNumber,
    }
  } catch (error) {
    console.error("Fehler beim Senden der Terminanfrage:", error)
    return {
      success: false,
      message:
          "Es ist ein Fehler aufgetreten. Bitte versuchen Sie es später erneut oder kontaktieren Sie uns direkt per E-Mail.",
      error: process.env.NODE_ENV === "development" ? String(error) : undefined,
    }
  }
}
