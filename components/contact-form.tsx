"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Send } from "lucide-react"
import { SimpleAnimatedButton } from "./simple-animated-button"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/use-toast"
import { submitContactForm } from "@/app/actions/contact"

// Validierungsschema für das Kontaktformular
const formSchema = z.object({
  firstName: z.string().min(2, { message: "Vorname muss mindestens 2 Zeichen lang sein" }),
  lastName: z.string().min(2, { message: "Nachname muss mindestens 2 Zeichen lang sein" }),
  email: z.string().email({ message: "Bitte geben Sie eine gültige E-Mail-Adresse ein" }),
  phone: z.string().optional(),
  subject: z.string().min(3, { message: "Betreff muss mindestens 3 Zeichen lang sein" }),
  message: z.string().min(10, { message: "Nachricht muss mindestens 10 Zeichen lang sein" }),
})

type FormValues = z.infer<typeof formSchema>

interface ContactFormProps {
  defaultSubject?: string
  defaultMessage?: string
}

export function ContactForm({ defaultSubject = "", defaultMessage = "" }: ContactFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [serverErrors, setServerErrors] = useState<Record<string, string[]> | null>(null)

  // Initialisiere das Formular mit react-hook-form
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      subject: defaultSubject,
      message: defaultMessage,
    },
  })

  // Funktion zum Absenden des Formulars
  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true)
    setServerErrors(null)

    try {
      // Erstelle FormData für die Server Action
      const formData = new FormData()
      formData.append("firstName", data.firstName)
      formData.append("lastName", data.lastName)
      formData.append("email", data.email)
      formData.append("phone", data.phone || "")
      formData.append("subject", data.subject)
      formData.append("message", data.message)

      // Sende das Formular an die Server Action
      const result = await submitContactForm(formData)

      if (result.success) {
        setIsSuccess(true)
        toast({
          title: "Nachricht gesendet",
          description: result.message,
        })

        // Formular zurücksetzen
        form.reset()
      } else {
        setServerErrors(result.errors || null)
        toast({
          title: "Fehler",
          description: result.message,
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Fehler beim Absenden des Formulars:", error)
      toast({
        title: "Fehler",
        description: "Beim Absenden Ihrer Nachricht ist ein Fehler aufgetreten. Bitte versuchen Sie es später erneut.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="firstName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Vorname *</FormLabel>
                <FormControl>
                  <Input placeholder="Max" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="lastName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nachname *</FormLabel>
                <FormControl>
                  <Input placeholder="Mustermann" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>E-Mail *</FormLabel>
              <FormControl>
                <Input type="email" placeholder="max.mustermann@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Telefon</FormLabel>
              <FormControl>
                <Input type="tel" placeholder="+49 123 456789" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="subject"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Betreff *</FormLabel>
              <FormControl>
                <Input placeholder="Anfrage zu IT-Dienstleistungen" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nachricht *</FormLabel>
              <FormControl>
                <Textarea placeholder="Ihre Nachricht an uns..." className="min-h-[150px]" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end">
          <SimpleAnimatedButton type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <>Wird gesendet...</>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" /> Nachricht senden
              </>
            )}
          </SimpleAnimatedButton>
        </div>

        {isSuccess && (
          <div className="p-4 bg-green-50 text-green-700 rounded-md">
            Vielen Dank für Ihre Nachricht! Wir werden uns so schnell wie möglich bei Ihnen melden.
          </div>
        )}

        {serverErrors && Object.keys(serverErrors).length > 0 && (
          <div className="p-4 bg-red-50 text-red-700 rounded-md">
            <p className="font-semibold">Bitte korrigieren Sie die folgenden Fehler:</p>
            <ul className="list-disc pl-5 mt-2">
              {Object.entries(serverErrors).map(([field, errors]) =>
                errors.map((error, index) => <li key={`${field}-${index}`}>{error}</li>),
              )}
            </ul>
          </div>
        )}
      </form>
    </Form>
  )
}
