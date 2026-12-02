import { PageHeader } from "@/components/ui/PageHeader"
import { CtaButton } from "@/components/ui/CtaButton"
import GlassCard from "@/components/ui/GlassCard"
import { FaqSection } from "@/components/seo/FaqSection"
import { PAGE_CONTENT_CLASS } from "@/components/ui/page-container"
import { BOOKING_URL, ROUTES } from "@/constants/routes"
import { ABOUT_FAQ } from "@/constants/faq"

export function AboutPage() {
  return (
    <>
      <PageHeader
        title="Who is Mykola Rudnev?"
        subtitle="Lead Full Stack Developer — React • Next.js • TypeScript • Magento 2 / Hyvä • Shopify • Node.js. Remote B2B, EU."
      >
        <div className="flex flex-wrap justify-center gap-4">
          <CtaButton href={BOOKING_URL} event="cta_book_call">
            Hire Mykola Rudnev
          </CtaButton>
          <CtaButton to={ROUTES.frontendDeveloper} variant="secondary">
            Front-end hire page
          </CtaButton>
          <CtaButton to={ROUTES.magentoSupport} variant="secondary">
            Magento / Hyvä support
          </CtaButton>
        </div>
      </PageHeader>

      <section className={`pb-8 ${PAGE_CONTENT_CLASS}`}>
        <GlassCard className="p-8 md:p-10 space-y-5 text-ink-2 leading-relaxed">
          <p>
            <strong className="text-ink">Mykola Rudnev</strong> is a Lead Full Stack Developer
            based in Lublin, Poland. He works remotely with English- and Polish-speaking product
            teams and Magento store owners across the EU.
          </p>
          <p>
            If you need to <strong className="text-ink">hire a lead full stack developer</strong>{" "}
            who already ships production code — React, Next.js, TypeScript, Magento 2 / Hyvä, Shopify
            Liquid — this is the profile. Recent work: the HUBER SE Hyvä storefront (catalog
            Lighthouse 99–100), Duehint (live B2B SaaS for invoice reminders), and Claspwell, a Magento-native AI sales assistant he built as founder.
          </p>
          <p>
            Engagement is direct B2B: screening call for hiring managers, or a short store brief for
            Magento / Hyvä support. No agency account layers.
          </p>
        </GlassCard>
      </section>

      <FaqSection items={ABOUT_FAQ} />
    </>
  )
}
