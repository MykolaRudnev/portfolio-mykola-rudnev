"use client"

import GlassCard from "@/components/ui/GlassCard"
import { ProjectHighlightList } from "@/components/ui/ProjectHighlightList"
import { ROUTES } from "@/constants/routes"
import { workExperiences } from "@/constants"
import {
  MAGENTO_PROJECT_HIGHLIGHTS,
  REACT_PROJECT_HIGHLIGHTS,
  SHOPIFY_PROJECT_HIGHLIGHTS,
} from "@/constants/audience-highlights"
import { PAGE_CONTENT_CLASS } from "@/components/ui/page-container"
import { PrefetchLink } from "@/components/ui/PrefetchLink"

const STACK_BADGES = ["React", "Next.js", "TypeScript", "Magento 2", "Hyvä", "Shopify", "Core Web Vitals"]

const PROOF_ITEMS = [
  "European B2B manufacturer: Adobe Commerce headless → Magento Open Source + Hyvä — Lighthouse 99–100 on catalog pages",
  "Duehint: live B2B SaaS — automated invoice follow-ups and payment reminders (built end-to-end)",
  "Claspwell: founder-built Magento 2 / Hyvä AI assistant — Postgres catalog sync, Next.js site, API, widget, Magento module",
  "Shopify custom themes (Glasy, Pixel25, Warmsome and more) plus 16+ Magento stores and React / Next.js products",
]

const CAREER_TIMELINE_ITEMS = workExperiences.slice(0, 4)

export function HomeBelowFold() {
  return (
    <>
      <ProjectExperienceSection />
      <TrustStrip />
      <ProofSection />
      <AvailabilitySection />
      <CareerTimelineSection />
    </>
  )
}

function ProjectExperienceSection() {
  return (
    <section className="px-6 py-14 border-t border-rule">
      <div className={PAGE_CONTENT_CLASS}>
        <h2 className="text-2xl font-bold text-center mb-2">Project experience — both tracks</h2>
        <p className="text-ink-2 text-center text-sm max-w-2xl mx-auto mb-10">
          I work across many production codebases, not just one or two flagship projects. Below is a sample from
          recent years — the full portfolio is on{" "}
          <PrefetchLink
            href={ROUTES.caseStudies}
            className="text-accent underline underline-offset-4 hover:text-accent"
          >
            case studies
          </PrefetchLink>
          .
        </p>
        <GlassCard className="p-8 md:p-10">
          <div className="grid lg:grid-cols-3 gap-10 lg:gap-8">
            <ProjectHighlightList
              title="Magento 2 / Hyvä"
              subtitle={`${MAGENTO_PROJECT_HIGHLIGHTS.length}+ examples from CV & delivery history`}
              items={MAGENTO_PROJECT_HIGHLIGHTS}
              accentClass="text-accent"
            />
            <ProjectHighlightList
              title="React / Next.js / Gatsby"
              subtitle={`${REACT_PROJECT_HIGHLIGHTS.length}+ product & platform projects`}
              items={REACT_PROJECT_HIGHLIGHTS}
              accentClass="text-accent"
            />
            <ProjectHighlightList
              title="Shopify / Liquid"
              subtitle={`${SHOPIFY_PROJECT_HIGHLIGHTS.length} custom themes`}
              items={SHOPIFY_PROJECT_HIGHLIGHTS}
              accentClass="text-accent"
            />
          </div>
        </GlassCard>
      </div>
    </section>
  )
}

function TrustStrip() {
  return (
    <section className="px-6 py-10 border-y border-rule">
      <div className="max-w-5xl mx-auto">
        <p className="text-center text-sm text-ink-2 mb-5 uppercase tracking-widest">Core stack</p>
        <div className="flex flex-wrap justify-center gap-2">
          {STACK_BADGES.map((badge) => (
            <span
              key={badge}
              className="px-4 py-2 rounded-full bg-paper-2 border border-rule text-sm text-ink-2"
            >
              {badge}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProofSection() {
  return (
    <section className="px-6 py-14">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-8 text-center">Why teams work with me</h2>
        <ul className="space-y-4">
          {PROOF_ITEMS.map((item) => (
            <li key={item} className="flex gap-3 text-ink-2">
              <span className="text-accent shrink-0">✓</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function AvailabilitySection() {
  return (
    <section className="px-6 py-8">
      <GlassCard className="max-w-3xl mx-auto p-8">
        <h2 className="text-xl font-bold mb-4 text-accent">Current availability</h2>
        <ul className="space-y-2 text-ink-2">
          <li>• Direct Magento 2 / Hyvä support (audit, sprint, ongoing)</li>
          <li>• B2B front-end roles — React / Next.js, remote EU</li>
          <li>• Short performance & frontend audit sprints</li>
        </ul>
      </GlassCard>
    </section>
  )
}

function CareerTimelineSection() {
  return (
    <section className="px-6 py-16 border-t border-rule">
      <div className="max-w-3xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <h2 className="text-2xl font-bold mb-2">Career path</h2>
            <p className="text-ink-2 text-sm leading-relaxed">
              Recent roles — responsibilities and project detail on the front-end page.
            </p>
          </div>
          <PrefetchLink
            href={ROUTES.frontendDeveloper}
            className="text-sm text-accent underline underline-offset-4 hover:text-accent shrink-0 transition-colors"
          >
            Full experience →
          </PrefetchLink>
        </div>

        <ol className="list-none m-0 p-0">
          {CAREER_TIMELINE_ITEMS.map((exp, index) => (
            <CareerTimelineItem
              key={`${exp.company}-${exp.period}`}
              experience={exp}
              isCurrent={index === 0}
              isLast={index === CAREER_TIMELINE_ITEMS.length - 1}
            />
          ))}
        </ol>
      </div>
    </section>
  )
}

interface CareerTimelineItemProps {
  experience: (typeof workExperiences)[number]
  isCurrent: boolean
  isLast: boolean
}

function CareerTimelineItem({ experience, isCurrent, isLast }: CareerTimelineItemProps) {
  return (
    <li className="flex gap-5 items-stretch">
      <div className="flex w-12 shrink-0 flex-col items-center pt-0.5">
        <div
          className={`relative z-10 flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl border bg-sheet ${
            isCurrent ? "border-accent/40 " : "border-rule"
          }`}
        >
          <img
            src={experience.logo}
            alt={`${experience.company} logo`}
            width={48}
            height={48}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain p-1.5"
            onError={(e) => {
              e.currentTarget.src = `https://picsum.photos/seed/${experience.company.replace(/\s/g, "")}/96/96`
            }}
          />
          {isCurrent && (
            <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-accent ring-2 ring-paper" />
          )}
        </div>
        {!isLast && (
          <span
            className="my-2 w-px min-h-8 flex-1 bg-rule"
            aria-hidden
          />
        )}
      </div>

      <article className={`min-w-0 flex-1 ${isLast ? "pb-0" : "pb-10"}`}>
        <h3 className="font-semibold text-ink leading-snug">{experience.position}</h3>
        <p className="mt-0.5 text-sm font-medium text-accent">{experience.company}</p>
        <p className="mt-2 inline-flex items-center rounded-full border border-rule bg-paper-2 px-2.5 py-0.5 text-xs text-ink-2">
          {experience.period}
        </p>
      </article>
    </li>
  )
}
