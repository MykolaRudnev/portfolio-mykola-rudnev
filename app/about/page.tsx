import type { Metadata } from "next"
import { AboutPage } from "@/views/AboutPage"
import { JsonLdScript } from "@/components/seo/JsonLdScript"
import { profilePageJsonLd } from "@/lib/json-ld"
import { getMetadataForPath } from "@/lib/metadata"
import { ROUTES } from "@/constants/routes"

export const dynamic = "force-static"

export const metadata: Metadata = getMetadataForPath(ROUTES.about)

export default function AboutRoute() {
  return (
    <>
      <JsonLdScript data={profilePageJsonLd()} />
      <AboutPage />
    </>
  )
}
