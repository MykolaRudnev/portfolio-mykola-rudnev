import Link from "next/link"
import { FiArrowRight } from "react-icons/fi"
import { Storefront } from "@/components/Storefront"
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
            My work includes storefront redesigns, faster product pages, technical SEO and checkout on Magento and Shopify.
          </p>
          <Link href="#work" className="mt-8 inline-flex min-h-12 items-center gap-2 bg-accent px-6 py-3.5 font-bold text-white hover:bg-ink">
            See my work <FiArrowRight aria-hidden />
          </Link>
        </div>
        <Storefront />
      </section>
      <HomeBelowFold />
    </>
  )
}
