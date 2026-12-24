import localFont from "next/font/local"
import Image from "next/image"
import { ShopifyCennik } from "@/components/pl/ShopifyCennik"
import { SELLER } from "@/constants/pl-seller"
import { ROUTES } from "@/constants/routes"
import { BLIK_RATE, ORDER_FEE, PLANS, PRICES_CHECKED, formatRate, formatZl, getBreakEven } from "@/lib/shopify-cost"
import styles from "./ShopifyCennikPage.module.css"

const manropeExt = localFont({
  src: "../app/fonts/manrope-latin-ext.woff2",
  variable: "--font-manrope-ext",
  display: "swap",
  weight: "200 800",
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0100-02BA, U+1E00-1E9F, U+20A0-20AB, U+20AD-20C4" }],
})

const [basic, grow] = PLANS
const example = { turnover: 0, basket: 0, apps: 0, theme: 0, gatewayRate: 0, blikShare: 50, paysYearly: true }
const growWithGateway = getBreakEven(basic, grow, { ...example, usesShopifyPayments: false })!
const growWithPayments = getBreakEven(basic, grow, { ...example, usesShopifyPayments: true })!

const inThousands = (value: number) => formatZl(Math.round(value / 1000) * 1000)

const orderFee = `${ORDER_FEE.toFixed(2).replace(".", ",")} zł`

const RATE_ROWS: [string, (plan: (typeof PLANS)[number]) => string][] = [
  ["Abonament, płatny raz w roku", (plan) => `${formatZl(plan.yearly)} / mies.`],
  ["Abonament, płatny co miesiąc", (plan) => `${formatZl(plan.monthly)} / mies.`],
  ["BLIK", () => `${formatRate(BLIK_RATE)} + ${orderFee}`],
  ["Przelewy24 w Shopify Payments", (plan) => `${formatRate(plan.p24)} + ${orderFee}`],
  ["Zwykłe karty", (plan) => `${formatRate(plan.card)} + ${orderFee}`],
  ["Dopłata przy innej bramce", (plan) => formatRate(plan.external)],
]

const link = "font-bold text-accent underline-offset-4 hover:underline"
const wrap = "mx-auto max-w-7xl px-5 sm:px-8"

export function ShopifyCennikPage() {
  return (
    <div lang="pl" className={`${manropeExt.variable} ${styles.page}`}>
      {/* shortcut: the shared root layout says lang="en"; use separate root layouts once there is a second Polish page */}
      <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.lang="pl"' }} />
      <a href="#tresc" className="skip-link">
        Przejdź do treści
      </a>
      <header className={`${wrap} flex h-20 items-center justify-between gap-4`}>
        {/* Plain links: a full page load brings back the English layout and lang */}
        <a href={ROUTES.home} hrefLang="en" className="text-lg font-extrabold tracking-tight">
          Mykola Rudnev
        </a>
        <a href="#zapytanie" className="bg-ink px-5 py-3 font-bold text-paper transition-colors hover:bg-accent">
          Zapytaj o sklep
        </a>
      </header>

      <main id="tresc">
        <ShopifyCennik intro={<Intro />} privacy={<Privacy />}>
          <Rates />
          <Hidden />
          <Work />
        </ShopifyCennik>
      </main>

      <footer className={`${wrap} flex flex-wrap justify-between gap-x-12 gap-y-4 py-12 text-sm text-ink-2`}>
        <p>
          {SELLER.name}, NIP {SELLER.taxId}, {SELLER.address}
        </p>
        <p>Strona nie jest powiązana z firmą Shopify.</p>
      </footer>
    </div>
  )
}

function Intro() {
  return (
    <>
      <h1 className="max-w-[13ch] text-[clamp(2.6rem,5.4vw,4.9rem)] leading-[0.98]">
        Shopify cennik: policz cały rok
      </h1>
      <p className="mt-6 max-w-[48ch] text-lg text-ink-2">
        Abonament zaczyna się od {formatZl(basic.yearly)} miesięcznie. Do tego dochodzą prowizje od każdej sprzedaży, a one
        szybko robią się większe niż sam plan.
      </p>
    </>
  )
}

function Rates() {
  return (
    <section className={`${wrap} py-20 lg:py-28`}>
      <h2 className="max-w-[18ch] text-4xl leading-[1.05] sm:text-5xl">Stawki trzech planów obok siebie</h2>
      <div className="mt-12 overflow-x-auto" tabIndex={0} role="region" aria-label="Tabela stawek Shopify">
        <table className="w-full min-w-[42rem] text-left tabular-nums">
          <thead>
            <tr>
              <td className="p-4" />
              {PLANS.map(({ name }) => (
                <th key={name} scope="col" className="p-4 text-xl font-extrabold">
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {RATE_ROWS.map(([label, getRate]) => (
              <tr key={label} className="odd:bg-sheet">
                <th scope="row" className="p-4 font-semibold">
                  {label}
                </th>
                {PLANS.map((plan) => (
                  <td key={plan.name} className="p-4">
                    {getRate(plan)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-6 max-w-[70ch] text-sm text-ink-2">
        Źródło:{" "}
        <a href="https://www.shopify.com/pl/pricing" className={link}>
          cennik Shopify dla Polski
        </a>
        , stan na {PRICES_CHECKED}. Karty American Express i karty zagraniczne kosztują więcej. Plan Plus zaczyna się od 2100 €
        miesięcznie i nie ma go w kalkulatorze. Kalkulator nie odejmuje kredytów subskrypcyjnych (zwrot 1% lub 0,5% od
        sprzedaży) ani promocji na start.
      </p>
    </section>
  )
}

function Hidden() {
  return (
    <section className="bg-ink text-paper">
      <div className={`${wrap} grid gap-x-16 gap-y-14 py-20 lg:grid-cols-[2fr_3fr] lg:py-28`}>
        <h2 className="max-w-[12ch] text-4xl leading-[1.05] sm:text-5xl">Czego nie widać w cenie planu</h2>
        <div className="space-y-12">
          <div>
            <h3 className="text-2xl">Inna bramka kosztuje dwa razy</h3>
            <p className="mt-3 max-w-[60ch] text-lg text-paper-3">
              Przy PayU, Tpay czy innej zewnętrznej bramce płacisz jej prowizję, a do tego opłatę dla Shopify: {formatRate(basic.external)} w
              planie Basic i {formatRate(grow.external)} w Grow. Dlatego Grow, płacony raz w roku, wychodzi taniej niż Basic już
              od około {inThousands(growWithGateway)} sprzedaży miesięcznie. Z Shopify Payments i połową sprzedaży w BLIK
              ta granica jest dopiero przy około {inThousands(growWithPayments)}.
            </p>
          </div>
          <div>
            <h3 className="text-2xl">Przelewy24 nie dla każdej firmy</h3>
            <p className="mt-3 max-w-[60ch] text-lg text-paper-3">
              Shopify podaje, że Przelewy24 w Shopify Payments nie włączy jednoosobowa działalność ani sklep
              dropshippingowy. Strona o BLIK takiego wyłączenia nie wymienia. Sprawdź obie:{" "}
              <a
                href="https://help.shopify.com/en/manual/payments/shopify-payments/local-payment-methods/przelewy24"
                className="font-bold text-paper underline underline-offset-4"
              >
                Przelewy24
              </a>{" "}
              i{" "}
              <a
                href="https://help.shopify.com/en/manual/payments/shopify-payments/local-payment-methods/blik"
                className="font-bold text-paper underline underline-offset-4"
              >
                BLIK
              </a>
              .
            </p>
          </div>
          <div>
            <h3 className="text-2xl">Motyw i aplikacje płacisz osobno</h3>
            <p className="mt-3 max-w-[60ch] text-lg text-paper-3">
              Są darmowe motywy. Wśród najnowszych płatnych w Theme Store ceny były od 110 do 500 dolarów, jednorazowo.
              Aplikacje mają własne abonamenty, więc zanim jakąś dodasz, sprawdź, czy motyw nie ma już tej funkcji.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Work() {
  return (
    <section className={`${wrap} grid items-center gap-x-16 gap-y-12 py-20 lg:grid-cols-[3fr_2fr] lg:py-28`}>
      {/* Zoomed to the top so the cookie banner in the screenshot stays out of frame */}
      <div className="relative aspect-[2.15] overflow-hidden">
        <Image
          src="/images/projects/shopify/glasy.jpg"
          alt="Strona główna sklepu z okularami glasy.pl"
          fill
          sizes="(min-width: 1024px) 80vw, 135vw"
          className="origin-top scale-[1.35] object-cover object-top"
        />
      </div>
      <div>
        <h2 className="text-4xl leading-[1.05] sm:text-5xl">A samo wdrożenie?</h2>
        <p className="mt-6 max-w-[52ch] text-lg text-ink-2">
          Jestem programistą z Lublina i buduję sklepy na Shopify. Dla glasy.pl napisałem motyw od zera. Dla Warmsome
          dokończyłem sklep, który ktoś inny zaczął.
        </p>
        <p className="mt-4 max-w-[52ch] text-lg text-ink-2">
          Cena zależy od trzech rzeczy: czy bierzesz gotowy motyw, czy własny; czy przenosisz produkty ze starego sklepu; z
          czym sklep ma się łączyć. Napisz mi o nich, a dostaniesz konkretną kwotę.
        </p>
        <p className="mt-6">
          <a href={ROUTES.caseStudyDetail("glasy-shopify-storefront")} hrefLang="en" className={link}>
            Zobacz projekt glasy.pl (po angielsku)
          </a>
        </p>
      </div>
    </section>
  )
}

function Privacy() {
  return (
    <details className="text-sm text-ink-2">
      <summary className="font-semibold">Co się stanie z Twoimi danymi</summary>
      <div className="mt-3 space-y-2">
        <p>
          Administratorem danych jest {SELLER.name}, NIP {SELLER.taxId}, {SELLER.address}, {SELLER.email}.
        </p>
        <p>
          Używam ich tylko po to, żeby odpowiedzieć na zapytanie i przygotować wycenę (art. 6 ust. 1 lit. b RODO). Podanie
          danych jest dobrowolne, ale bez adresu e-mail nie odpiszę.
        </p>
        <p>
          Wiadomość przechodzi przez usługi Vercel, Resend i Gmail, których dostawcy mają siedziby w USA. Jeśli nie zaczniemy
          współpracy, usunę ją po 6 miesiącach.
        </p>
        <p>
          Możesz poprosić o dostęp do danych, ich poprawienie, usunięcie, ograniczenie przetwarzania lub przeniesienie.
          Możesz też złożyć skargę do Prezesa UODO.
        </p>
      </div>
    </details>
  )
}
