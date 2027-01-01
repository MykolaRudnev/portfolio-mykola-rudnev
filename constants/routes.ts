export const SITE_URL = "https://www.mrudnev.com"
export const BOOKING_URL = "https://cal.com/mykola-rudnev/30min"

export const ROUTES = {
  home: "/",
  about: "/about",
  frontendDeveloper: "/frontend-developer",
  magentoSupport: "/magento-hyva-support",
  pricing: "/pricing",
  emergencySupport: "/emergency-support",
  caseStudies: "/case-studies",
  caseStudyDetail: (slug: string) => `/case-studies/${slug}`,
  contact: "/contact",
  plShopifyPricing: "/pl/shopify-cennik",
} as const

export const ALL_ROUTES = [ROUTES.home, ROUTES.about, ROUTES.caseStudies, ROUTES.contact] as const

export const LEGACY_REDIRECTS = [
  [ROUTES.frontendDeveloper, ROUTES.about],
  [ROUTES.magentoSupport, "/#expertise"],
  [ROUTES.emergencySupport, ROUTES.contact],
  [ROUTES.pricing, ROUTES.contact],
  ["/case-studies/pixel25-shopify-garage", ROUTES.caseStudyDetail("gad24-shopify-garage")],
] as const

export interface PageSeoMeta {
  path: string
  title: string
  description: string
  lang: "en"
}

export const PAGE_SEO: PageSeoMeta[] = [
  {
    path: ROUTES.home,
    title: "Mykola Rudnev | E-commerce & Full Stack Developer",
    description:
      "Selected work by Mykola Rudnev: Magento and Shopify storefronts, technical SEO, React apps and independent products.",
    lang: "en",
  },
  {
    path: ROUTES.about,
    title: "Who is Mykola Rudnev? | Lead Full Stack Developer",
    description:
      "Mykola Rudnev is a Lead Full Stack Developer in Lublin, Poland. His work spans React, Next.js, TypeScript, Magento 2 / Hyvä, Shopify and Node.js.",
    lang: "en",
  },
  {
    path: ROUTES.caseStudies,
    title: "Case Studies & Projects | Mykola Rudnev",
    description:
      "Magento 2, Hyvä, Shopify, React and Next.js projects with measurable outcomes — HUBER SE Hyvä, Duehint, Claspwell, Glasy, HRK and more.",
    lang: "en",
  },
  {
    path: ROUTES.contact,
    title: "Contact | Mykola Rudnev",
    description:
      "Get in touch with Mykola Rudnev about his work, projects or experience.",
    lang: "en",
  },
]

export function getPageSeo(pathname: string): PageSeoMeta | undefined {
  if (pathname.startsWith("/case-studies/") && pathname !== ROUTES.caseStudies)
    return undefined
  return PAGE_SEO.find((page) => page.path === pathname)
}
