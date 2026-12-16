import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { AudienceRouter } from "@/views/AudienceRouter"
import { ROUTES } from "@/constants/routes"

describe("Portfolio homepage", () => {
  it("keeps hiring and support paths alongside services and proof", () => {
    render(<AudienceRouter />)

    expect(screen.getByText("Mykola Rudnev")).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "Technical SEO" })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: /React and Next.js/ })).toHaveAttribute("href", ROUTES.frontendDeveloper)
    expect(screen.getByRole("link", { name: /Magento 2/ })).toHaveAttribute("href", ROUTES.magentoSupport)
    expect(screen.getByRole("link", { name: /Read the case study/ })).toHaveAttribute(
      "href", ROUTES.caseStudyDetail("huber-se-hyva-migration")
    )
  })

  it("provides direct product anchors and no temporary hosted links", () => {
    const { container } = render(<AudienceRouter />)
    expect(screen.getByRole("link", { name: "ImportCheck" })).toHaveAttribute("href", "#importcheck")
    expect(screen.getByRole("link", { name: "Visit Duehint" })).toHaveAttribute("href", "https://duehint.com/")
    expect(screen.getByRole("link", { name: "Visit Claspwell" })).toHaveAttribute("href", "https://www.claspwell.com/")
    expect(screen.getByRole("link", { name: "Request a sample" })).toHaveAttribute("href", "/contact#contact-form")
    expect(container.querySelector('a[href*="chatgpt"]')).toBeNull()
  })
})
