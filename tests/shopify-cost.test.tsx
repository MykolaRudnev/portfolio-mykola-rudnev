import { describe, it, expect } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { PLANS, formatZl, getBreakEven, getCheapest, getYearCost, type CostInput } from "@/lib/shopify-cost"
import { plLeadSchema } from "@/lib/pl-lead"
import { ShopifyCennik } from "@/components/pl/ShopifyCennik"

const [basic, grow, advanced] = PLANS
const input: CostInput = {
  turnover: 20000,
  basket: 150,
  paysYearly: true,
  usesShopifyPayments: true,
  blikShare: 50,
  gatewayRate: 1.5,
  apps: 0,
  theme: 0,
}

describe("Shopify yearly cost", () => {
  it("adds subscription, percentage and per-order fees", () => {
    // 79*12 = 948; 240000 * 1.625% = 3900; 1600 orders * 1.20 = 1920
    expect(getYearCost(basic, input)).toMatchObject({ subscription: 948, payments: 5820, external: 0, total: 6768 })
  })

  it("charges the external gateway fee on top of the gateway rate", () => {
    // 240000 * 1.5% = 3600; 240000 * 2% = 4800
    expect(getYearCost(basic, { ...input, usesShopifyPayments: false })).toMatchObject({ payments: 3600, external: 4800, total: 9348 })
  })

  it("survives an empty basket field", () => {
    expect(getYearCost(basic, { ...input, basket: 0 }).total).toBe(4848)
  })

  it("finds the turnover where the bigger plan becomes cheaper", () => {
    const external = { ...input, usesShopifyPayments: false }
    expect(getBreakEven(basic, grow, external)).toBe(16000)
    expect(getCheapest({ ...external, turnover: 15900 }).plan.name).toBe("Basic")
    expect(getCheapest({ ...external, turnover: 16100 }).plan.name).toBe("Grow")
    expect(getBreakEven(grow, advanced, { ...input, blikShare: 100 })).toBeNull()
  })
})

describe("calculator", () => {
  it("recalculates when the visitor types and tolerates an empty field", () => {
    render(<ShopifyCennik intro={null} privacy={null}>{null}</ShopifyCennik>)
    const total = screen.getByRole("status", { name: "Razem" })
    expect(total).toHaveTextContent(formatZl(6768).replace(/\s/g, " "))
    fireEvent.click(screen.getByLabelText("Inna bramka"))
    expect(total).toHaveTextContent(formatZl(getCheapest({ ...input, usesShopifyPayments: false }).total).replace(/\s/g, " "))
    fireEvent.change(screen.getByLabelText(/Sprzedaż w miesiącu/), { target: { value: "" } })
    expect(total).toHaveTextContent("948 zł")
  })
})

describe("Polish lead form", () => {
  it("rejects a broken e-mail and an empty message", () => {
    expect(plLeadSchema.safeParse({ name: "Anna", email: "anna@", message: "Potrzebuję sklepu" }).success).toBe(false)
    expect(plLeadSchema.safeParse({ name: "Anna", email: "anna@example.com", message: "" }).success).toBe(false)
    expect(plLeadSchema.safeParse({ name: "Anna", email: "anna@example.com", message: "Potrzebuję sklepu" }).success).toBe(true)
  })
})
