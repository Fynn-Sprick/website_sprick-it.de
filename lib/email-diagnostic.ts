import dns from "dns"
import nodemailer from "nodemailer"

interface DiagnosisResult {
    success: boolean
    environmentVariables: {
        SMTP_HOST: { exists: boolean; value: string }
        SMTP_PORT: { exists: boolean; value: string }
        SMTP_USER: { exists: boolean; value: string }
        SMTP_PASSWORD: { exists: boolean; value: string }
        SMTP_SECURE: { exists: boolean; value: string }
        MAIL_FROM: { exists: boolean; value: string }
        MAIL_TO: { exists: boolean; value: string }
    }
    dnsLookup?: {
        success: boolean
        records?: dns.MxRecord[]
        error?: string
    }
    smtpConnection?: {
        success: boolean
        info?: any
        error?: string
    }
    message: string
}

export async function diagnoseEmailConfig(): Promise<DiagnosisResult> {
    const result: DiagnosisResult = {
        success: false,
        environmentVariables: {
            SMTP_HOST: { exists: false, value: "" },
            SMTP_PORT: { exists: false, value: "" },
            SMTP_USER: { exists: false, value: "" },
            SMTP_PASSWORD: { exists: false, value: "" },
            SMTP_SECURE: { exists: false, value: "" },
            MAIL_FROM: { exists: false, value: "" },
            MAIL_TO: { exists: false, value: "" },
        },
        message: "",
    }

    // Überprüfe Umgebungsvariablen
    const requiredVars = [
        "SMTP_HOST",
        "SMTP_PORT",
        "SMTP_USER",
        "SMTP_PASSWORD",
        "SMTP_SECURE",
        "MAIL_FROM",
        "MAIL_TO",
    ] as const

    let allVarsExist = true

    for (const varName of requiredVars) {
        const value = process.env[varName] || ""
        result.environmentVariables[varName] = {
            exists: !!value,
            value: varName === "SMTP_PASSWORD" ? (value ? "********" : "") : value,
        }

        if (!value) {
            allVarsExist = false
        }
    }

    if (!allVarsExist) {
        result.message = "Einige erforderliche Umgebungsvariablen fehlen."
        return result
    }

    // DNS-Lookup für SMTP-Host
    try {
        const host = process.env.SMTP_HOST || ""
        const domain = host.split(".").slice(-2).join(".")

        result.dnsLookup = { success: false }

        const mxRecords = await new Promise<dns.MxRecord[]>((resolve, reject) => {
            dns.resolveMx(domain, (err, addresses) => {
                if (err) reject(err)
                else resolve(addresses)
            })
        })

        result.dnsLookup = {
            success: true,
            records: mxRecords,
        }
    } catch (error) {
        result.dnsLookup = {
            success: false,
            error: String(error),
        }
    }

    // SMTP-Verbindungstest
    try {
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: Number.parseInt(process.env.SMTP_PORT || "465"),
            secure: process.env.SMTP_SECURE === "true",
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASSWORD,
            },
        })

        result.smtpConnection = { success: false }

        const verifyResult = await transporter.verify()
        result.smtpConnection = {
            success: true,
            info: verifyResult,
        }

        result.success = true
        result.message = "E-Mail-Konfiguration ist gültig."
    } catch (error) {
        result.smtpConnection = {
            success: false,
            error: String(error),
        }
        result.message = `SMTP-Verbindungsfehler: ${String(error)}`
    }

    return result
}
