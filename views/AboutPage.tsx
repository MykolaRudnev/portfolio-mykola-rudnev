import Link from "next/link"
import { FiArrowRight, FiDownload } from "react-icons/fi"
import { PageHeader } from "@/components/ui/PageHeader"
import { PAGE_CONTENT_CLASS } from "@/components/ui/page-container"
import { ROUTES } from "@/constants/routes"

export function AboutPage() {
  return (
    <>
      <PageHeader title="About Mykola Rudnev" subtitle="Full-stack developer based in Lublin, Poland." />
      <section className={PAGE_CONTENT_CLASS + " grid gap-10 pb-24 md:grid-cols-[2fr_1fr]"}>
        <div className="max-w-3xl space-y-6 text-lg leading-relaxed text-ink-2">
          <p>I started in commercial web development in 2020. My work spans Magento and Hyvä storefronts, Shopify themes, and React and Next.js applications.</p>
          <p>At HUBER SE I led the frontend redesign and migration from Adobe Commerce headless to Magento Open Source and Hyvä. At HRK I worked on Gatsby templates for job listings, load times and technical SEO.</p>
          <p>I also build my own products to explore the parts of a project beyond the storefront, like connecting a catalog to search or scheduling invoice follow-ups.</p>
          <Link href={ROUTES.caseStudies} className="inline-flex min-h-11 items-center gap-2 font-bold text-accent hover:underline">
            See the projects <FiArrowRight aria-hidden />
          </Link>
        </div>
        <aside className="space-y-5 self-start bg-sheet p-7">
          <h2 className="text-2xl">Background</h2>
          <p className="leading-relaxed text-ink-2">React, Next.js, TypeScript, Magento 2, Hyvä and Shopify.</p>
          <a href="/CV-Front-end__Developer_Mykola_Rudnev.pdf" className="inline-flex min-h-11 items-center gap-2 font-bold text-accent hover:underline">
            View my CV (PDF) <FiDownload aria-hidden />
          </a>
        </aside>
      </section>
    </>
  )
}
