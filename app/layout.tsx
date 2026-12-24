import type { Metadata } from "next"
import localFont from "next/font/local"
import Script from "next/script"
import Navbar from "@/components/Navbar"
import { BackToTop } from "@/components/ui/BackToTop"
import Footer from "@/components/Footer"
import { SiteChrome } from "@/components/SiteChrome"
import { JsonLdScript } from "@/components/seo/JsonLdScript"
import { personJsonLd, websiteJsonLd } from "@/lib/json-ld"
import { getMetadataForPath } from "@/lib/metadata"
import { ROUTES, SITE_URL } from "@/constants/routes"
import "./globals.css"

const manrope = localFont({
  src: "./fonts/manrope-latin.woff2",
  variable: "--font-manrope",
  display: "swap",
  weight: "200 800",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...getMetadataForPath(ROUTES.home),
  icons: {
    icon: { url: "/images/portfolio-mark-v3.svg", type: "image/svg+xml" },
    apple: { url: "/images/portfolio-touch-v3.png", sizes: "180x180" },
  },
  verification: {
    google: "KKQ-tlyd6OxMLIEsi7OzSwUcX_7PDCs-nwvgwEHGI4U",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={manrope.variable} suppressHydrationWarning>
      <head>
        <meta
          name="google-site-verification"
          content="KKQ-tlyd6OxMLIEsi7OzSwUcX_7PDCs-nwvgwEHGI4U"
        />
        <JsonLdScript data={[personJsonLd, websiteJsonLd]} />
      </head>
      <body className="font-sans antialiased">
        <div className="min-h-screen bg-paper text-ink selection:bg-accent selection:text-paper">
          <SiteChrome
            header={
              <>
                <a href="#main-content" className="skip-link">
                  Skip to main content
                </a>
                <Navbar />
              </>
            }
            footer={
              <>
                <Footer />
                <BackToTop />
              </>
            }
          >
            {children}
          </SiteChrome>
        </div>
        <Script
          src="https://cloud.umami.is/script.js"
          data-website-id="13e968d5-9d24-42d1-bbb9-7985af0b33df"
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}
