import { describe, it, expect } from "vitest"
import fs from "node:fs"
import path from "node:path"
import { projects, workExperiences } from "@/constants"
import { detailedCaseStudies } from "@/constants/case-studies"
import {
  GENERIC_PROJECT_THUMBNAIL,
  HUBER_SE_LOGO,
  HUBER_SE_PROJECT_THUMB,
  LEGACY_FULLPAGE_CAPTURE_PATH,
} from "@/constants/portfolio-images"

function publicImageExists(src: string): boolean {
  const rel = src.replace(/^\//, "")
  return fs.existsSync(path.join(process.cwd(), "public", rel))
}

describe("portfolio image references", () => {
  it("does not use the misnamed full-page capture for logos or project cards", () => {
    for (const job of workExperiences) {
      expect(job.logo).not.toBe(LEGACY_FULLPAGE_CAPTURE_PATH)
    }
    for (const project of projects) {
      expect(project.image).not.toBe(LEGACY_FULLPAGE_CAPTURE_PATH)
    }
  })

  it("resolves every work experience logo to an existing public file", () => {
    for (const job of workExperiences) {
      expect(publicImageExists(job.logo), `${job.company} logo ${job.logo}`).toBe(true)
    }
  })

  it("resolves every project image to an existing public file", () => {
    for (const project of projects) {
      expect(publicImageExists(project.image), `${project.name} image ${project.image}`).toBe(true)
    }
  })

  it("maps HUBER SE role and project to intended assets (not HouseTipster)", () => {
    const huberJob = workExperiences.find((j) => j.company === "HUBER SE")
    const huberProject = projects.find((p) => p.name === "HUBER SE")
    const housetipster = projects.find((p) => p.name === "Housetipster")

    expect(huberJob?.logo).toBe(HUBER_SE_LOGO)
    expect(huberProject?.image).toBe(HUBER_SE_PROJECT_THUMB)
    expect(huberJob?.logo).not.toBe(housetipster?.image)
    expect(huberJob?.logo).not.toBe(LEGACY_FULLPAGE_CAPTURE_PATH)
  })

  it("assigns Duehint the generic thumbnail, not the legacy full-page capture", () => {
    const duehint = projects.find((p) => p.name === "Duehint")
    expect(duehint?.image).toBe(GENERIC_PROJECT_THUMBNAIL)
  })

  it("resolves case study visual proof assets when present", () => {
    for (const study of detailedCaseStudies) {
      for (const proof of study.visualProof ?? []) {
        if (proof.afterSrc) expect(publicImageExists(proof.afterSrc), proof.afterSrc).toBe(true)
        if (proof.beforeSrc) expect(publicImageExists(proof.beforeSrc), proof.beforeSrc).toBe(true)
      }
    }
  })

  it("keeps project thumbnail paths unique per distinctive storefront captures", () => {
    const byImage = new Map<string, string[]>()
    for (const project of projects) {
      const list = byImage.get(project.image) ?? []
      list.push(project.name)
      byImage.set(project.image, list)
    }
    const housetipsterImage = projects.find((p) => p.name === "Housetipster")?.image
    expect(housetipsterImage).toBeTruthy()
    const sharedWithHousetipster = byImage.get(housetipsterImage!) ?? []
    expect(sharedWithHousetipster).toEqual(["Housetipster"])
  })
})