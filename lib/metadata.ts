import type { Metadata } from "next"
import { SITE_URL, PAGE_SEO, ROUTES } from "@/constants/routes"
import { getCaseStudyBySlug } from "@/constants/case-studies"

const PORTFOLIO_IMAGE = {
  url: `${SITE_URL}/images/portfolio-preview-blue-v3.png`,
  width: 1200,
  height: 630,
  alt: "Mykola Rudnev, e-commerce and full-stack development. Blue storefront illustration.",
}

export function buildPageMetadata({
  title,
  description,
  path,
}: {
  title: string
  description: string
  path: string
}): Metadata {
  const url = path === ROUTES.home ? SITE_URL : `${SITE_URL}${path}`

  return {
    title,
    description,
    authors: [{ name: "Mykola Rudnev", url: SITE_URL }],
    creator: "Mykola Rudnev",
    keywords: [
      "Mykola Rudnev",
      "Mykola Rudniev",
      "Lead Full Stack Developer",
      "React",
      "Next.js",
      "TypeScript",
      "Magento 2 Hyvä developer",
      "Hyvä theme developer",
      "Shopify",
      "Core Web Vitals",
      "remote B2B EU",
      "Claspwell",
      "Duehint",
      "HUBER SE",
    ],
    verification: {
      google: "KKQ-tlyd6OxMLIEsi7OzSwUcX_7PDCs-nwvgwEHGI4U",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    alternates: {
      canonical: url,
      types: {
        "text/plain": `${SITE_URL}/llms.txt`,
      },
    },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: "Mykola Rudnev Portfolio",
      locale: "en_US",
      images: [PORTFOLIO_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [PORTFOLIO_IMAGE],
    },
  }
}

export function getMetadataForPath(path: string): Metadata {
  const meta = PAGE_SEO.find((page) => page.path === path)
  if (!meta) return buildPageMetadata({
    title: "Mykola Rudnev | Lead Full Stack Developer",
    description: "Lead Full Stack Developer — React, Next.js, TypeScript, Magento 2 / Hyvä, Shopify, Node.js.",
    path,
  })
  return buildPageMetadata(meta)
}

export function getCaseStudyMetadata(slug: string): Metadata | null {
  const study = getCaseStudyBySlug(slug)
  if (!study) return null
  return buildPageMetadata({
    title: study.seoTitle,
    description: study.seoDescription,
    path: ROUTES.caseStudyDetail(slug),
  })
}
