import { describe, it, expect } from "vitest"
import { getMetadataForPath, getCaseStudyMetadata } from "@/lib/metadata"
import { ROUTES } from "@/constants/routes"
import { detailedCaseStudies } from "@/constants/case-studies"

describe("metadata", () => {
  it("includes the Google Search Console verification token", () => {
    expect(getMetadataForPath(ROUTES.home).verification).toEqual({
      google: "KKQ-tlyd6OxMLIEsi7OzSwUcX_7PDCs-nwvgwEHGI4U",
    })
  })

  it("returns metadata for all primary routes", () => {
    for (const path of [
      ROUTES.home,
      ROUTES.about,
      ROUTES.caseStudies,
      ROUTES.contact,
    ]) {
      const meta = getMetadataForPath(path)
      expect(meta.title).toBeTruthy()
      expect(meta.description).toBeTruthy()
    }
  })

  it("returns metadata for each case study slug", () => {
    for (const study of detailedCaseStudies) {
      const meta = getCaseStudyMetadata(study.slug)
      expect(meta?.title).toContain(study.client)
    }
  })
})

describe("portfolio link previews", () => {
  it.each([
    ROUTES.home,
    ROUTES.about,
    ROUTES.caseStudies,
    ROUTES.contact,
  ])("shares the blue image with dimensions and alt text on %s", (path) => {
    const expected = {
      url: "https://www.mrudnev.com/images/portfolio-preview-blue-v3.png",
      width: 1200,
      height: 630,
      alt: expect.stringMatching(/Mykola Rudnev.*blue storefront/i),
    }
    const meta = getMetadataForPath(path)
    expect(meta.openGraph?.images).toEqual([expected])
    expect(meta.twitter?.images).toEqual([expected])
  })
})
