import Link from "next/link"
import { FiArrowRight } from "react-icons/fi"
import { Storefront } from "@/components/Storefront"
import { CtaButton } from "@/components/ui/CtaButton"
import { ROUTES } from "@/constants/routes"
import { HomeBelowFold } from "@/views/HomeBelowFold"

export function AudienceRouter() {
  return (
    <>
      <section className="mx-auto grid w-full max-w-7xl items-center gap-8 px-5 pt-28 pb-12 sm:px-8 sm:pt-36 md:grid-cols-[1.05fr_1fr] md:gap-0 lg:pt-28 lg:pb-20">
        <div>
          <h1 className="text-[clamp(2.6rem,11.3vw,5.25rem)] leading-[1.04] font-extrabold tracking-[-0.04em] md:text-[clamp(3rem,6.2vw,5.25rem)]">
            I build stores<br />
            and the tools<br />
            <span className="text-accent">behind them.</span>
          </h1>
          <p className="mt-7 max-w-[31rem] text-lg leading-relaxed text-ink-2 sm:text-xl">
            I’m <strong className="text-ink">Mykola Rudnev</strong>, a full-stack developer in Poland.
            I speed up Magento and Shopify stores, fix indexing issues and simplify checkout.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <CtaButton to={ROUTES.contact + "#contact-form"} event="cta_send_brief">
              Discuss a project <FiArrowRight aria-hidden />
            </CtaButton>
            <Link href="#work" className="py-3 font-bold hover:text-accent">
              See my work
            </Link>
          </div>
        </div>
        <Storefront />
      </section>
      <HomeBelowFold />
    </>
  )
}
