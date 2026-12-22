import Link from "next/link"
import { FiArrowRight } from "react-icons/fi"
import { SelectedWork } from "@/components/SelectedWork"
import { ROUTES } from "@/constants/routes"

const expertise = [
  { title: "Page speed", detail: "Finding what holds back product pages: scripts, images and server requests. Measuring the same templates after a fix." },
  { title: "Technical SEO", detail: "Indexing, product metadata, canonical URLs and hreflang for multilingual stores." },
  { title: "Storefronts and checkout", detail: "Hyvä and Shopify themes, checkout fields, cart behavior and accessible forms." },
  { title: "Custom software", detail: "React and Next.js apps, APIs and tools used behind the storefront." },
]

const products = [
  {
    name: "Duehint", slug: "duehint-b2b-saas",
    detail: "An invoice reminder app. I built the schedule, email workflow, dashboard and controls for stopping reminders.",
  },
  {
    name: "Claspwell", slug: "claspwell-magento-ai",
    detail: "A Magento catalog assistant I built from the product sync up to the storefront widget.",
  },
  {
    name: "Sleepfall", slug: "sleepfall-android-game",
    detail: "An Android game about falling through dreams. I direct the rules, the paper art and the testing on real phones.",
  },
  {
    name: "ImportCheck",
    detail: "A CSV validation project I built to flag potential duplicates and missing fields before an import.",
  },
]

const column = "mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:py-24"
const heading = "text-4xl leading-[1.05] font-extrabold tracking-[-0.04em] sm:text-5xl lg:text-6xl"

export function HomeBelowFold() {
  return (
    <>
      <SelectedWork />
      <section id="expertise" className="bg-sheet">
        <div className={column + " grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16"}>
          <div>
            <h2 className={heading}>Expertise</h2>
            <p className="mt-5 max-w-sm text-lg leading-relaxed text-ink-2">
              My work spans what shoppers see and the systems behind it.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-12">
            {expertise.map(({ title, detail }) => (
              <div key={title}>
                <h3 className="text-2xl">{title}</h3>
                <p className="mt-3 leading-relaxed text-ink-2">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="products" className={column}>
        <h2 className={heading}>Products I’ve built</h2>
        <div className="mt-10 grid gap-10 lg:mt-16 lg:gap-14">
          {products.map(({ name, detail, slug }) => (
            <article key={name} id={name.toLowerCase()} className="grid items-start gap-3 md:grid-cols-[1fr_1.7fr_0.85fr] md:gap-8">
              <h3 className="text-3xl lg:text-4xl">{name}</h3>
              <p className="max-w-xl text-lg leading-relaxed text-ink-2">{detail}</p>
              {slug && (
                <Link className="flex min-h-11 items-center gap-2 font-bold text-accent hover:underline underline-offset-4 md:justify-self-end" href={ROUTES.caseStudyDetail(slug)}>
                  How I built {name} <FiArrowRight aria-hidden />
                </Link>
              )}
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
