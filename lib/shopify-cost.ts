/** Source: https://www.shopify.com/pl/pricing */
export const PRICES_CHECKED = "24.12.2026"
export const BLIK_RATE = 1.3
export const ORDER_FEE = 1.2

export const PLANS = [
  { name: "Basic", monthly: 109, yearly: 79, card: 1.95, p24: 1.6, external: 2 },
  { name: "Grow", monthly: 319, yearly: 239, card: 1.8, p24: 1.45, external: 1 },
  { name: "Advanced", monthly: 1630, yearly: 1220, card: 1.65, p24: 1.3, external: 0.6 },
] as const

export type Plan = (typeof PLANS)[number]

export interface CostInput {
  /** Monthly sales in zł */
  turnover: number
  /** Average order in zł */
  basket: number
  paysYearly: boolean
  usesShopifyPayments: boolean
  /** Share of sales paid with BLIK, 0-100. The rest counts as standard cards. */
  blikShare: number
  /** The merchant's own gateway contract, in % */
  gatewayRate: number
  /** Monthly cost of apps in zł */
  apps: number
  /** One-time theme cost in zł */
  theme: number
}

const subscription = (plan: Plan, paysYearly: boolean) => (paysYearly ? plan.yearly : plan.monthly)

function paymentRate(plan: Plan, { usesShopifyPayments, blikShare, gatewayRate }: CostInput) {
  if (!usesShopifyPayments) return gatewayRate
  return (blikShare * BLIK_RATE + (100 - blikShare) * plan.card) / 100
}

/** First-year cost. Lines are rounded first, so the total always equals what the receipt shows. */
export function getYearCost(plan: Plan, input: CostInput) {
  const yearlySales = input.turnover * 12
  const orders = input.basket > 0 ? yearlySales / input.basket : 0
  const lines = {
    subscription: subscription(plan, input.paysYearly) * 12,
    payments: Math.round(
      (yearlySales * paymentRate(plan, input)) / 100 + (input.usesShopifyPayments ? orders * ORDER_FEE : 0)
    ),
    external: input.usesShopifyPayments ? 0 : Math.round((yearlySales * plan.external) / 100),
    apps: Math.round(input.apps * 12),
    theme: Math.round(input.theme),
  }
  return { plan, ...lines, total: Object.values(lines).reduce((sum, line) => sum + line, 0) }
}

export function getCheapest(input: CostInput) {
  return PLANS.map((plan) => getYearCost(plan, input)).reduce((best, cost) => (cost.total < best.total ? cost : best))
}

/** Monthly sales above which `to` costs less than `from`, or null when it never does. */
export function getBreakEven(from: Plan, to: Plan, input: CostInput) {
  const rate = (plan: Plan) => paymentRate(plan, input) + (input.usesShopifyPayments ? 0 : plan.external)
  const saving = rate(from) - rate(to)
  if (saving <= 0) return null
  return Math.round(((subscription(to, input.paysYearly) - subscription(from, input.paysYearly)) / saving) * 100)
}

export const formatZl = (value: number) =>
  `${new Intl.NumberFormat("pl-PL", { maximumFractionDigits: 0, useGrouping: "always" } as Intl.NumberFormatOptions).format(value)} zł`

export const formatRate = (value: number) => `${String(value).replace(".", ",")}%`
