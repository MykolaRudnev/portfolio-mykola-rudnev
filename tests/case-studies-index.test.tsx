import { describe, it, expect } from "vitest"
import { render, screen, within } from "@testing-library/react"
import { CaseStudiesPage } from "@/views/CaseStudiesPage"
import { detailedCaseStudies } from "@/constants/case-studies"
import { ROUTES } from "@/constants/routes"

describe("Case Studies index", () => {
  it("shows a link to every published case exactly once in the case studies section", () => {
    render(<CaseStudiesPage />)
    const cases = within(screen.getByRole("region", { name: /all 18 case studies/i }))
    const paths = cases.getAllByRole("link").map((link) => link.getAttribute("href"))
    expect(paths.sort()).toEqual(detailedCaseStudies.map(({ slug }) => ROUTES.caseStudyDetail(slug)).sort())
  })
})
