declare namespace NodeJS {
    interface ProcessEnv {
        // SMTP-Konfiguration
        SMTP_HOST: string
        SMTP_PORT: string
        SMTP_USER: string
        SMTP_PASSWORD: string
        SMTP_SECURE: string

        // E-Mail-Konfiguration
        MAIL_FROM: string
        MAIL_TO: string
        MAIL_ARCHIVE?: string

        // Öffentliche Umgebungsvariablen
        NEXT_PUBLIC_SMTP_HOST: string
        NEXT_PUBLIC_SMTP_PORT: string
        NEXT_PUBLIC_SMTP_SECURE: string
        NEXT_PUBLIC_MAIL_FROM: string
        NEXT_PUBLIC_MAIL_TO: string

        // Vercel-Umgebungsvariablen
        VERCEL_ENV?: string
        NODE_ENV: string
    }
}
