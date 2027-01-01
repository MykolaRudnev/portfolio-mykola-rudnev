import { describe, it, expect } from "vitest"
import { ALL_ROUTES, LEGACY_REDIRECTS, PAGE_SEO, ROUTES, getPageSeo } from "../constants/routes"
import { detailedCaseStudies, getCaseStudyBySlug } from "../constants/case-studies"

describe("routing constants", () => {
  it("indexes only personal portfolio pages", () => {
    expect(ALL_ROUTES).toEqual(["/", "/about", "/case-studies", "/contact"])
    expect(LEGACY_REDIRECTS).toContainEqual([ROUTES.pricing, ROUTES.contact])
    expect(LEGACY_REDIRECTS).toContainEqual([ROUTES.magentoSupport, "/#expertise"])
    expect(LEGACY_REDIRECTS).toContainEqual([
      "/case-studies/pixel25-shopify-garage",
      "/case-studies/gad24-shopify-garage",
    ])
  })

  it("has unique SEO meta per static page", () => {
    const titles = PAGE_SEO.map((page) => page.title)
    expect(new Set(titles).size).toBe(titles.length)
  })

  it("uses English locale for all static pages", () => {
    for (const route of ALL_ROUTES) {
      expect(getPageSeo(route)?.lang).toBe("en")
    }
  })
})

describe("case studies", () => {
  it("includes eighteen published case studies with required sections", () => {
    expect(detailedCaseStudies).toHaveLength(18)
    for (const study of detailedCaseStudies) {
      expect(study.slug).toBeTruthy()
      expect(study.startingPoint.length).toBeGreaterThan(20)
      expect(study.whatIDid.length).toBeGreaterThan(0)
      expect(study.metrics.length).toBeGreaterThan(0)
      expect(study.myRole.length).toBeGreaterThan(10)
    }
  })

  it("resolves case study by slug", () => {
    expect(getCaseStudyBySlug("hrk-seo-growth")?.client).toBe("HRK")
    expect(getCaseStudyBySlug("huber-se-hyva-migration")?.client).toBe("HUBER SE")
    expect(getCaseStudyBySlug("duehint-b2b-saas")?.client).toBe("Duehint")
    expect(getCaseStudyBySlug("claspwell-magento-ai")?.client).toBe("Claspwell")
    expect(getCaseStudyBySlug("unknown")).toBeUndefined()
  })

  it("builds detail URLs from slug", () => {
    expect(ROUTES.caseStudyDetail("hrk-seo-growth")).toBe("/case-studies/hrk-seo-growth")
  })
})
