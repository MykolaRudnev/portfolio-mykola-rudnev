"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { FiArrowLeft, FiArrowRight } from "react-icons/fi"
import { ROUTES } from "@/constants/routes"

import { selectedWork } from "@/constants/selected-work"

const control = "min-h-11 min-w-11 inline-flex items-center justify-center bg-paper text-ink hover:bg-paper-3"

export function SelectedWork() {
  const [index, setIndex] = useState(0)
  const project = selectedWork[index]

  function step(offset: number) {
    setIndex((current) => (current + offset + selectedWork.length) % selectedWork.length)
  }

  return (
    <section id="work" aria-labelledby="selected-work-title" className="bg-ink text-paper [--color-focus:white]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <h2 id="selected-work-title" className="mb-9 text-4xl font-extrabold sm:text-5xl">Selected work</h2>
        <div className="grid gap-8 lg:grid-cols-[4fr_5fr] lg:items-start lg:gap-16">
          <div className="grid content-start gap-4">
            <p className="text-sm font-bold text-paper-3">{project.label}</p>
            <h3 className="text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">{project.name}</h3>
            <p className="max-w-[33rem] text-lg leading-relaxed text-paper-2">{project.summary}</p>
            <Link href={ROUTES.caseStudyDetail(project.slug)} className="flex min-h-11 w-fit items-center gap-2 font-bold hover:underline underline-offset-4">
              Read the {project.name} case study <FiArrowRight aria-hidden />
            </Link>
          </div>
          <div className="relative aspect-[2/1] bg-paper-2">
            <Image src={project.image} alt={project.name + " project screenshot"} fill sizes="(min-width:1024px) 640px, 94vw" className="object-cover object-top" />
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Select a featured project">
            <button type="button" className={control} aria-label="Previous project" onClick={() => step(-1)}>
              <FiArrowLeft size={20} aria-hidden />
            </button>
            {selectedWork.map(({ name }, position) => (
              <button
                key={name}
                type="button"
                aria-pressed={index === position}
                onClick={() => setIndex(position)}
                className="min-h-11 px-2.5 text-sm font-bold text-paper-3 hover:bg-paper/15 aria-pressed:bg-paper-3 aria-pressed:text-ink"
              >
                {name}
              </button>
            ))}
            <button type="button" className={control} aria-label="Next project" onClick={() => step(1)}>
              <FiArrowRight size={20} aria-hidden />
            </button>
          </div>
          <p role="status" className="sr-only">{project.name}, project {index + 1} of {selectedWork.length}</p>
          <Link href={ROUTES.caseStudies} className="inline-flex min-h-12 items-center gap-3 bg-white px-6 py-3.5 font-extrabold text-ink hover:bg-paper-3">
            See all projects <FiArrowRight aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  )
}
