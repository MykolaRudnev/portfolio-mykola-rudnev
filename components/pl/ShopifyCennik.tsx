"use client"

import { useState } from "react"
import { getCheapest, getYearCost, formatRate, formatZl, BLIK_RATE, ORDER_FEE, PLANS, type CostInput } from "@/lib/shopify-cost"
import { LeadForm } from "./LeadForm"
import styles from "@/views/ShopifyCennikPage.module.css"

const EXAMPLE = { turnover: "20000", basket: "150", blikShare: "50", gatewayRate: "1.5", apps: "0", theme: "0" }

type Field = keyof typeof EXAMPLE

const toNumber = (value: string, max = 100_000_000) => Math.min(Math.max(Number(value.replace(",", ".")) || 0, 0), max)

interface ShopifyCennikProps {
  intro: React.ReactNode
  /** Server-rendered sections between the calculator and the form */
  children: React.ReactNode
  privacy: React.ReactNode
}

export function ShopifyCennik({ intro, children, privacy }: ShopifyCennikProps) {
  const [values, setValues] = useState(EXAMPLE)
  const [paysYearly, setPaysYearly] = useState(true)
  const [usesShopifyPayments, setUsesShopifyPayments] = useState(true)

  const input: CostInput = {
    turnover: toNumber(values.turnover),
    basket: toNumber(values.basket),
    blikShare: toNumber(values.blikShare, 100),
    gatewayRate: toNumber(values.gatewayRate, 100),
    apps: toNumber(values.apps),
    theme: toNumber(values.theme),
    paysYearly,
    usesShopifyPayments,
  }
  const cost = getCheapest(input)
  const { plan } = cost

  function field(name: Field, label: string, unit: string, hint?: string) {
    return (
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-semibold">{label}</span>
        <span className="flex items-center gap-3">
          <input
            type="number"
            inputMode="decimal"
            min={0}
            step="any"
            value={values[name]}
            onChange={(event) => setValues({ ...values, [name]: event.target.value })}
            className="w-full min-w-0 px-4 py-3 text-lg font-bold tabular-nums"
          />
          <span className="w-6 shrink-0 text-ink-2">{unit}</span>
        </span>
        {hint && <span className="text-sm text-ink-2">{hint}</span>}
      </label>
    )
  }

  const lines = [
    [`Abonament ${plan.name}, 12 miesięcy`, cost.subscription],
    usesShopifyPayments
      ? [`BLIK ${formatRate(BLIK_RATE)} i karty ${formatRate(plan.card)}, plus ${ORDER_FEE.toFixed(2).replace(".", ",")} zł od zamówienia`, cost.payments]
      : [`Twoja bramka, ${formatRate(input.gatewayRate)}`, cost.payments],
    [`Opłata Shopify za zewnętrzną bramkę, ${formatRate(plan.external)}`, cost.external],
    ["Aplikacje, 12 miesięcy", cost.apps],
    ["Motyw, jednorazowo", cost.theme],
  ] as [string, number][]

  const summary = [
    `sprzedaż ${formatZl(input.turnover)}/mies.`,
    `koszyk ${formatZl(input.basket)}`,
    usesShopifyPayments ? `Shopify Payments, BLIK ${input.blikShare}%` : `zewnętrzna bramka ${input.gatewayRate}%`,
    paysYearly ? "płatność roczna" : "płatność miesięczna",
    `plan ${plan.name}`,
    `rok: ${formatZl(cost.total)}`,
  ].join(", ")

  return (
    <>
      <section className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,43rem)_minmax(0,37rem)_minmax(0,1fr)]">
        <div className="px-5 pb-14 pt-10 sm:px-8 lg:col-start-2 lg:pr-16 lg:pt-16">
          {intro}
          <div className="mt-10 grid gap-x-6 gap-y-7 sm:grid-cols-2">
            {field("turnover", "Sprzedaż w miesiącu", "zł")}
            {field("basket", "Średnie zamówienie", "zł")}
            <Choice
              legend="Płatności w sklepie"
              options={["Shopify Payments", "Inna bramka"]}
              isFirst={usesShopifyPayments}
              onChange={setUsesShopifyPayments}
            />
            <Choice legend="Abonament płacony" options={["Raz w roku", "Co miesiąc"]} isFirst={paysYearly} onChange={setPaysYearly} />
            {usesShopifyPayments
              ? field("blikShare", "Udział BLIK w sprzedaży", "%", "Resztę liczę jak zwykłe karty z Polski.")
              : field("gatewayRate", "Prowizja Twojej bramki", "%", "Wpisz stawkę ze swojej umowy.")}
            {field("apps", "Aplikacje w miesiącu", "zł")}
            {field("theme", "Motyw, jednorazowo", "zł", "Darmowy motyw to 0 zł.")}
            <p className="self-center text-sm text-ink-2">Liczby na start to przykład. Wpisz swoje, rachunek przeliczy się od razu.</p>
          </div>
        </div>

        <div className="bg-accent px-5 pb-16 sm:px-12 lg:col-span-2 lg:grid lg:grid-cols-subgrid lg:px-0">
          <div className={`${styles.slot} mx-auto max-w-md lg:sticky lg:top-0 lg:mx-8 lg:max-w-none lg:self-start xl:ml-20`}>
            <div className={`${styles.receipt} bg-paper px-6 pt-10 sm:px-8`}>
              <h2 className="text-lg">Rachunek za pierwszy rok</h2>
              <p className="mt-1 text-sm text-ink-2">Najtańszy plan przy tych liczbach: {plan.name}</p>
              <dl className="mt-8 space-y-4">
                {lines
                  .filter(([, amount], index) => index < 2 || amount > 0)
                  .map(([label, amount]) => (
                    <div key={label} className="flex justify-between gap-6">
                      <dt className="text-ink-2">{label}</dt>
                      <dd className="shrink-0 font-bold">{formatZl(amount)}</dd>
                    </div>
                  ))}
              </dl>
              <p className="mt-10 text-sm font-semibold" id="razem">Razem</p>
              <output
                aria-labelledby="razem"
                className="block text-[clamp(2.75rem,7vw,4.25rem)] font-extrabold leading-none tracking-[-0.05em]"
              >
                {formatZl(cost.total)}
              </output>
              <p className="mt-3 text-sm text-ink-2">
                Średnio {formatZl(Math.round(cost.total / 12))} miesięcznie. Bez kosztu wdrożenia i bez doliczania VAT.
              </p>
            </div>
            <dl className="mt-8 grid grid-cols-3 gap-4 text-paper">
              {PLANS.map((other) => (
                <div key={other.name}>
                  <dt className="text-sm">{other.name}</dt>
                  <dd className="font-bold tabular-nums">{formatZl(getYearCost(other, input).total)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {children}

      <LeadForm calculator={summary} privacy={privacy} />
    </>
  )
}

interface ChoiceProps {
  legend: string
  options: [string, string]
  isFirst: boolean
  onChange: (isFirst: boolean) => void
}

function Choice({ legend, options, isFirst, onChange }: ChoiceProps) {
  return (
    <fieldset>
      <legend className="mb-1.5 text-sm font-semibold">{legend}</legend>
      <div className="grid grid-cols-2">
        {options.map((option, index) => (
          <label
            key={option}
            className="flex min-h-13 cursor-pointer items-center justify-center bg-paper-2 px-2 py-2 text-center text-sm font-bold has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-focus"
          >
            <input
              type="radio"
              name={legend}
              className="sr-only"
              checked={isFirst === (index === 0)}
              onChange={() => onChange(index === 0)}
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
