"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { FormField } from "@/components/forms/FormField"
import { FormStatusMessage } from "@/components/forms/FormStatusMessage"
import { trackEvent } from "@/lib/analytics"
import { submitContactForm } from "@/lib/contact-api"
import { plLeadSchema, type PlLead } from "@/lib/pl-lead"
import { SELLER } from "@/constants/pl-seller"

const inputClass = "w-full px-4 py-3"

interface LeadFormProps {
  calculator: string
  privacy: React.ReactNode
}

export function LeadForm({ calculator, privacy }: LeadFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PlLead>({ resolver: zodResolver(plLeadSchema) })

  async function onSubmit(data: PlLead) {
    setStatus("loading")
    const { ok } = await submitContactForm({ formType: "pl_shopify", ...data, calculator }).catch(() => ({ ok: false }))
    setStatus(ok ? "success" : "error")
    if (!ok) return
    trackEvent("form_submit_pl_shopify")
    reset()
  }

  return (
    <section id="zapytanie" className="bg-sheet py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="max-w-[14ch] text-4xl leading-[1.05] sm:text-5xl">Napisz, co ma robić Twój sklep</h2>
          <p className="mt-6 max-w-[46ch] text-lg text-ink-2">
            Odpiszę z pytaniami albo z wyceną. Do wiadomości dołączę liczby z kalkulatora, żeby nie pytać o nie drugi raz.
          </p>
          <p className="mt-6 text-ink-2">
            Wolisz zwykły e-mail?{" "}
            <a href={`mailto:${SELLER.email}`} className="font-bold text-accent hover:underline">
              {SELLER.email}
            </a>
          </p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
          <FormField label="Imię" error={errors.name?.message}>
            {(field) => <input {...register("name")} {...field} autoComplete="given-name" className={inputClass} />}
          </FormField>
          <FormField label="E-mail" error={errors.email?.message}>
            {(field) => <input type="email" {...register("email")} {...field} autoComplete="email" className={inputClass} />}
          </FormField>
          <FormField label="Co sprzedajesz i czego potrzebujesz?" error={errors.message?.message}>
            {(field) => <textarea {...register("message")} {...field} rows={5} className={inputClass} />}
          </FormField>
          <div hidden>
            <label>
              Zostaw puste
              <input {...register("website")} tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <button
            type="submit"
            disabled={status === "loading"}
            aria-busy={status === "loading"}
            className="self-start bg-accent px-8 py-4 font-bold text-paper transition-colors hover:bg-ink disabled:opacity-60"
          >
            {status === "loading" ? "Wysyłam…" : "Wyślij zapytanie"}
          </button>
          <FormStatusMessage
            status={status}
            message={
              status === "success"
                ? "Dziękuję, wiadomość dotarła."
                : `Wiadomość nie wyszła. Napisz proszę na ${SELLER.email}.`
            }
          />
          {privacy}
        </form>
      </div>
    </section>
  )
}
