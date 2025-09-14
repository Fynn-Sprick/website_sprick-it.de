interface EmailOptions {
    to: string
    subject: string
    html: string
    from?: string
}

export async function mockSendEmail(options: EmailOptions): Promise<void> {
    const { to, subject, html, from = process.env.MAIL_FROM } = options

    // Überprüfe, ob die erforderlichen Felder vorhanden sind
    if (!to || !subject || !html) {
        throw new Error("Fehlende erforderliche E-Mail-Felder")
    }

    // Simuliere eine erfolgreiche E-Mail-Sendung
    console.log("MOCK: E-Mail würde gesendet werden:")
    console.log("MOCK: Von:", from)
    console.log("MOCK: An:", to)
    console.log("MOCK: Betreff:", subject)
    console.log("MOCK: Inhalt:", html.substring(0, 100) + "...")

    // Simuliere eine Verzögerung wie bei einer echten E-Mail-Sendung
    await new Promise((resolve) => setTimeout(resolve, 500))

    return Promise.resolve()
}
