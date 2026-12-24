import { z } from "zod"

export const plLeadSchema = z.object({
  name: z.string().trim().min(2, "Podaj imię").max(100, "Skróć do 100 znaków"),
  email: z.email("Podaj poprawny adres e-mail").max(200, "Skróć do 200 znaków"),
  message: z.string().trim().min(10, "Napisz choć jedno zdanie o sklepie").max(3000, "Skróć do 3000 znaków"),
  /** What the visitor entered in the calculator */
  calculator: z.string().max(500).optional(),
  /** Honeypot, hidden from people */
  website: z.string().max(200).optional(),
})

export type PlLead = z.infer<typeof plLeadSchema>
