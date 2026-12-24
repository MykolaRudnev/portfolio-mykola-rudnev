import type { Metadata } from "next"
import { ShopifyCennikPage } from "@/views/ShopifyCennikPage"
import { buildPageMetadata } from "@/lib/metadata"
import { ROUTES } from "@/constants/routes"

export const dynamic = "force-static"

const base = buildPageMetadata({
  title: "Shopify cennik: policz roczny koszt sklepu | Kalkulator",
  description:
    "Ile kosztuje sklep na Shopify w Polsce: abonament, prowizje BLIK i kart, opłata za zewnętrzną bramkę. Kalkulator porównuje plany Basic, Grow i Advanced.",
  path: ROUTES.plShopifyPricing,
})

export const metadata: Metadata = {
  ...base,
  keywords: null,
  openGraph: { ...base.openGraph, locale: "pl_PL" },
}

export default function ShopifyCennikRoute() {
  return <ShopifyCennikPage />
}
