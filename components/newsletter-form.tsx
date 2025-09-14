"use client"

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import { newsletterSchema, type NewsletterFormValues } from "@/lib/validations"
import { subscribeToNewsletter } from "@/app/actions/newsletter"

export function NewsletterForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const form = useForm<NewsletterFormValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: {
      email: "",
    },
  })

  async function onSubmit(data: NewsletterFormValues) {
    setIsSubmitting(true)

    try {
      const formData = new FormData()
      formData.append("email", data.email)

      const result = await subscribeToNewsletter(formData)

      if (result.success) {
        toast({
          title: "Erfolgreich angemeldet!",
          description: result.message,
        })
        form.reset()
      } else {
        toast({
          title: "Fehler",
          description: result.message,
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Fehler",
        description: "Es ist ein unerwarteter Fehler aufgetreten. Bitte versuchen Sie es später erneut.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col sm:flex-row gap-2">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem className="flex-grow">
              <FormControl>
                <Input
                  type="email"
                  placeholder="Ihre E-Mail-Adresse"
                  {...field}
                  className="flex-grow"
                  aria-label="E-Mail-Adresse für Newsletter"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isSubmitting} className="whitespace-nowrap">
          {isSubmitting ? "Wird angemeldet..." : "Anmelden"}
        </Button>
      </form>
    </Form>
  )
}
