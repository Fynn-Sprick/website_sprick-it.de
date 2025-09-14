"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, CalendarIcon, Clock } from "lucide-react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { SimpleAnimatedSection } from "@/components/simple-animated-section"
import { SimpleAnimatedText } from "@/components/simple-animated-text"
import { SimpleAnimatedButton } from "@/components/simple-animated-button"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { bookingFormSchema, type BookingFormValues } from "@/lib/validations"
import { bookAppointment } from "../actions/booking"

export default function TerminPage() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      date: "",
      time: "",
      service: "",
      message: "",
    },
  })

  async function onSubmit(data: BookingFormValues) {
    setIsSubmitting(true)

    try {
      const formData = new FormData()
      Object.entries(data).forEach(([key, value]) => {
        formData.append(key, value)
      })

      const result = await bookAppointment(formData)

      if (result.success) {
        toast({
          title: "Termin angefragt",
          description: "Vielen Dank für Ihre Terminanfrage. Wir werden uns so schnell wie möglich bei Ihnen melden.",
        })
        form.reset()
      } else {
        toast({
          title: "Fehler",
          description: result.message || "Es ist ein Fehler aufgetreten. Bitte versuchen Sie es später erneut.",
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
    <div className="flex flex-col min-h-[calc(100vh-64px)]">
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Kontakt</h1>
                <p className="max-w-[600px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed mx-auto">
                  Vereinbaren Sie einen Termin mit unserem Team für eine persönliche Beratung zu Ihren IT-Anforderungen.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 text-black">
          <div className="container px-4 md:px-6 mx-auto">
            <SimpleAnimatedSection direction="up">
              <div className="flex flex-col items-center justify-center space-y-4 text-center">
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    <SimpleAnimatedText text="Kontaktinformationen" />
                  </h2>
                    <div className="space-y-2">
                      <p>
                        <strong>Telefon:</strong> 0160-94481929
                      </p>
                      <p>
                        <strong>E-Mail:</strong> termin@sprick-it.de
                      </p>
                    </div>
                </div>
              </div>
            </SimpleAnimatedSection>
          </div>
        </section>



        <section className="w-full py-12 md:py-24 lg:py-32 bg-primary text-white">
          <div className="container px-4 md:px-6 mx-auto">
            <SimpleAnimatedSection direction="up">
              <div className="flex flex-col items-center justify-center space-y-4 text-center">
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    <SimpleAnimatedText text="Bereit für passgenaue IT-Lösungen?" />
                  </h2>
                  <p className="max-w-[600px] md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed mx-auto">
                    Kontaktieren Sie uns noch heute und erfahren Sie, wie wir Ihre IT-Herausforderungen lösen können.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <SimpleAnimatedButton size="lg" className="bg-white text-primary hover:bg-white/90" asChild>
                    <Link href="/termin">
                      Kontakt aufnehmen <ArrowRight className="h-4 w-4 ml-2" />
                    </Link>
                  </SimpleAnimatedButton>
                  <SimpleAnimatedButton
                    size="lg"
                    className="bg-transparent border-2 border-white text-white hover:bg-white/10 transition-colors"
                    asChild
                  >
                    <Link href="/dienstleistungen">Mehr erfahren</Link>
                  </SimpleAnimatedButton>
                </div>
              </div>
            </SimpleAnimatedSection>
          </div>
        </section>
      </main>
    </div>
  )
}
