import { describe, it, expect } from "vitest"
import { fireEvent, render, screen, within } from "@testing-library/react"
import { AudienceRouter } from "@/views/AudienceRouter"
import { ROUTES } from "@/constants/routes"

describe("Portfolio homepage", () => {
  it("shows relevant expertise and personal work without sales navigation", () => {
    render(<AudienceRouter />)

    expect(screen.getByText("Mykola Rudnev")).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "Technical SEO" })).toBeInTheDocument()
    expect(screen.queryByRole("link", { name: /pricing|quote|book a call/i })).toBeNull()
    expect(screen.getByRole("link", { name: "See all projects" })).toHaveAttribute("href", ROUTES.caseStudies)
    expect(screen.getByRole("link", { name: "How I built Duehint" })).toHaveAttribute("href", ROUTES.caseStudyDetail("duehint-b2b-saas"))
    expect(screen.getByRole("heading", { name: "ImportCheck" })).toBeInTheDocument()
  })

  it("manually switches between HUBER SE, Claspwell, HRK and Sleepfall with working case links", () => {
    render(<AudienceRouter />)
    const work = within(screen.getByRole("region", { name: "Selected work" }))
    expect(work.getByRole("heading", { name: "HUBER SE" })).toBeInTheDocument()
    fireEvent.click(work.getByRole("button", { name: "Next project" }))
    expect(work.getByRole("button", { name: "Claspwell" })).toHaveAttribute("aria-pressed", "true")
    expect(work.getByRole("link", { name: "Read the Claspwell case study" })).toHaveAttribute("href", ROUTES.caseStudyDetail("claspwell-magento-ai"))
    fireEvent.click(work.getByRole("button", { name: "HRK" }))
    expect(work.getByRole("link", { name: "Read the HRK case study" })).toHaveAttribute("href", ROUTES.caseStudyDetail("hrk-seo-growth"))
    fireEvent.click(work.getByRole("button", { name: "Next project" }))
    expect(work.getByRole("link", { name: "Read the Sleepfall case study" })).toHaveAttribute("href", ROUTES.caseStudyDetail("sleepfall-android-game"))
    fireEvent.click(work.getByRole("button", { name: "Next project" }))
    expect(work.getByRole("heading", { name: "HUBER SE" })).toBeInTheDocument()
  })
})
