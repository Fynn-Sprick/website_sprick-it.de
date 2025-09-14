import { z } from "zod"

// Gemeinsame Validierungsschemas
export const emailSchema = z
  .string()
  .min(1, { message: "E-Mail ist erforderlich" })
  .email({ message: "Ungültige E-Mail-Adresse" })

export const nameSchema = z
  .string()
  .min(2, { message: "Name muss mindestens 2 Zeichen lang sein" })
  .max(100, { message: "Name darf maximal 100 Zeichen lang sein" })

export const phoneSchema = z
  .string()
  .regex(/^(\+[0-9]{1,3})?[0-9\s\-()]{5,}$/, {
    message: "Ungültige Telefonnummer",
  })
  .optional()
  .or(z.literal(""))

export const messageSchema = z
  .string()
  .max(1000, { message: "Nachricht darf maximal 1000 Zeichen lang sein" })
  .optional()
  .or(z.literal(""))

// Kontaktformular Schema
export const contactFormSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  message: z.string().min(10, { message: "Nachricht muss mindestens 10 Zeichen lang sein" }),
})

export type ContactFormValues = z.infer<typeof contactFormSchema>

// Erweitertes Kontaktformular Schema für das Frontend
export const extendedContactFormSchema = z.object({
  firstName: z.string().min(2, { message: "Vorname muss mindestens 2 Zeichen lang sein" }),
  lastName: z.string().min(2, { message: "Nachname muss mindestens 2 Zeichen lang sein" }),
  email: emailSchema,
  phone: phoneSchema,
  subject: z.string().min(3, { message: "Betreff muss mindestens 3 Zeichen lang sein" }),
  message: z.string().min(10, { message: "Nachricht muss mindestens 10 Zeichen lang sein" }),
})

export type ExtendedContactFormValues = z.infer<typeof extendedContactFormSchema>

// Terminformular Schema
export const bookingFormSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  phone: phoneSchema,
  date: z.string().min(1, { message: "Datum ist erforderlich" }),
  time: z.string().min(1, { message: "Uhrzeit ist erforderlich" }),
  service: z.string().min(1, { message: "Dienstleistung ist erforderlich" }),
  message: messageSchema,
})

export type BookingFormValues = z.infer<typeof bookingFormSchema>

// Newsletter Schema
export const newsletterSchema = z.object({
  email: emailSchema,
})

export type NewsletterFormValues = z.infer<typeof newsletterSchema>
