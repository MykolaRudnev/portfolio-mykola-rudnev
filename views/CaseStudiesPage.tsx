import Image from "next/image"
import Link from "next/link"
import { FiArrowRight } from "react-icons/fi"
import { PageHeader } from "@/components/ui/PageHeader"
import { detailedCaseStudies } from "@/constants/case-studies"
import { selectedWork } from "@/constants/selected-work"
import { ROUTES } from "@/constants/routes"
import { projects } from "@/constants"
import { ProjectsGridLazy } from "@/components/projects/ProjectsGridLazy"

const featured = new Set(selectedWork.map(({ slug }) => slug))
const archivedProjects = projects.filter(({ name }) => name !== "Claspwell" && name !== "Duehint")

export function CaseStudiesPage() {
  return (
    <>
      <PageHeader
        title="Projects & case studies"
        subtitle="Storefronts, product applications and platform migrations. Here’s what I built and what changed."
      />
      <section className="mx-auto w-full max-w-7xl px-5 pb-14 sm:px-8" aria-labelledby="featured-heading">
        <h2 id="featured-heading" className="mb-6 text-3xl font-bold">Featured case studies</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {selectedWork.map(({ slug, image, name, summary }) => (
            <article key={slug} className="grid content-start gap-4">
              <Link href={ROUTES.caseStudyDetail(slug)} aria-label={"Read the " + name + " case study"} className="relative block aspect-[2/1] bg-paper-2">
                <Image src={image} alt={name + " screenshot"} fill sizes="(min-width:768px) 32vw, 94vw" className="object-cover object-top" />
              </Link>
              <h3 className="text-2xl">
                <Link href={ROUTES.caseStudyDetail(slug)} className="inline-flex min-h-11 items-center gap-2 hover:text-accent">
                  {name} <FiArrowRight aria-hidden />
                </Link>
              </h3>
              <p className="leading-relaxed text-ink-2">{summary}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-sheet" aria-labelledby="other-heading">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
          <h2 id="other-heading" className="mb-7 text-3xl font-bold">More case studies</h2>
          <ul className="grid gap-x-10 gap-y-3 md:grid-cols-2">
            {detailedCaseStudies.filter(({ slug }) => !featured.has(slug)).map(({ slug, client, projectType }) => (
              <li key={slug}>
                <Link href={ROUTES.caseStudyDetail(slug)} className="group flex min-h-12 items-baseline gap-2 py-2 hover:text-accent">
                  <span><strong>{client}</strong> <span className="text-ink-2">· {projectType}</span></span>
                  <FiArrowRight className="shrink-0 group-hover:text-accent" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ProjectsGridLazy projects={archivedProjects} title="Project archive" showFilters initialCount={6} />
    </>
  )
}
