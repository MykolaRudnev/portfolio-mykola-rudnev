import Image from "next/image"
import Link from "next/link"
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi"
import { CtaButton } from "@/components/ui/CtaButton"
import { BOOKING_URL, ROUTES } from "@/constants/routes"
import { getCaseStudyBySlug } from "@/constants/case-studies"

const services = [
  {
    title: "Page speed",
    detail: "I trace slow product pages to the scripts, images or server requests holding them up, then retest the same pages after the fix.",
  },
  {
    title: "Technical SEO",
    detail: "I fix indexing rules, canonical links and hreflang tags so each market points to the right product page.",
  },
  {
    title: "Checkout fixes",
    detail: "I follow the path from variant selection to payment and fix issues like stale cart totals, hidden actions and form errors on mobile.",
  },
  {
    title: "Custom software",
    detail: "I build React and Next.js apps, connect APIs and automate work like checking a CSV before a CRM import.",
  },
]

const products = [
  {
    name: "Duehint",
    description: "Sends scheduled invoice reminders for freelancers and small agencies. Mark an invoice paid to stop the follow-ups.",
    href: getCaseStudyBySlug("duehint-b2b-saas")?.liveUrl,
  },
  {
    name: "Claspwell",
    description: "Answers shoppers’ questions using the products and attributes in a Magento store’s catalog.",
    href: getCaseStudyBySlug("claspwell-magento-ai")?.liveUrl,
  },
  {
    name: "ImportCheck",
    description: "Flags potential duplicates and missing fields in a CSV before a HubSpot import.",
    href: null,
  },
]

const column = "mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:py-24"
const heading = "text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-[-0.04em]"
const link = "inline-flex items-center gap-2 py-2 font-bold hover:underline underline-offset-4"

export function HomeBelowFold() {
  return (
    <>
      <section id="services" className="bg-sheet">
        <div className={column + " grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16"}>
          <div>
            <h2 className={heading}>Services</h2>
            <p className="mt-5 max-w-sm text-lg leading-relaxed text-ink-2">
              I work directly with store owners and product teams. You can start with one page or bring me in for a full rebuild.
            </p>
            <Link href={ROUTES.pricing} className={link + " mt-3 text-accent"}>
              Ways to work together <FiArrowRight aria-hidden />
            </Link>
          </div>
          <div>
            <div className="grid gap-8 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-12">
              {services.map(({ title, detail }) => (
                <div key={title}>
                  <h3 className="text-2xl">{title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-ink-2">{detail}</p>
                </div>
              ))}
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              <CtaButton to={ROUTES.magentoSupport} event="cta_magento_support">
                Magento 2 / Hyvä support
              </CtaButton>
              <CtaButton to={ROUTES.frontendDeveloper} event="cta_frontend_hire" variant="secondary">
                React and Next.js work
              </CtaButton>
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="bg-ink text-paper [--color-focus:white]">
        <div className={column + " grid items-center gap-10 lg:grid-cols-[4fr_5fr] lg:gap-20"}>
          <div>
            <h2 className={heading}>HUBER SE</h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-paper-2">
              I rebuilt the storefront, checkout and content templates on Magento Open Source
              with Hyvä. In August 2026, Lighthouse scored the category page 99/100 and the
              product page 100/100 for performance.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-7 gap-y-2">
              <Link className={link} href={ROUTES.caseStudyDetail("huber-se-hyva-migration")}>
                Read the case study <FiArrowRight aria-hidden />
              </Link>
              <Link className={link + " text-paper-3"} href={ROUTES.caseStudies}>
                All case studies
              </Link>
            </div>
          </div>
          <Image
            src="/images/case-studies/huber-se/homepage.jpg"
            width={1600}
            height={740}
            sizes="(min-width: 1024px) 620px, 94vw"
            alt="HUBER SE’s rebuilt industrial equipment storefront"
          />
        </div>
      </section>

      <section id="products" className={column}>
        <h2 className={heading}>Products I’ve built</h2>
        <div className="mt-10 grid gap-10 lg:mt-16 lg:gap-14">
          {products.map(({ name, description, href }) => (
            <article
              key={name}
              id={name.toLowerCase()}
              className="grid items-start gap-3 md:grid-cols-[1fr_1.7fr_0.85fr] md:gap-8"
            >
              <h3 className="text-3xl lg:text-4xl">
                <a href={"#" + name.toLowerCase()} className="hover:text-accent">{name}</a>
              </h3>
              <p className="max-w-xl text-lg leading-relaxed text-ink-2">{description}</p>
              {href ? (
                <a className={link + " text-accent md:justify-self-end"} href={href}>
                  Visit {name} <FiArrowUpRight aria-hidden />
                </a>
              ) : (
                <Link className={link + " text-accent md:justify-self-end"} href={ROUTES.contact + "#contact-form"}>
                  Request a sample <FiArrowRight aria-hidden />
                </Link>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="bg-accent text-paper [--color-focus:white]">
        <div className={column + " flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center"}>
          <div>
            <h2 className={heading}>What’s slowing you down?</h2>
            <p className="mt-4 text-lg">Send a public URL and tell me what you expected to happen.</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link className="bg-white px-6 py-3.5 font-bold text-ink hover:bg-paper-2" href={ROUTES.contact + "#contact-form"}>
              Send a brief
            </Link>
            <CtaButton href={BOOKING_URL} event="cta_book_call" className="px-0! hover:bg-transparent! hover:underline">
              Book a call <FiArrowUpRight aria-hidden />
            </CtaButton>
          </div>
        </div>
      </section>
    </>
  )
}
