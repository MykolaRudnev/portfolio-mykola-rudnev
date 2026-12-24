"use client"

import { usePathname } from "next/navigation"

interface SiteChromeProps {
  header: React.ReactNode
  footer: React.ReactNode
  children: React.ReactNode
}

/** Pages under /pl bring their own Polish header and footer. */
export function SiteChrome({ header, footer, children }: SiteChromeProps) {
  if (usePathname().startsWith("/pl/")) return children

  return (
    <>
      {header}
      <main id="main-content" className="relative z-10 flex flex-col">
        {children}
      </main>
      {footer}
    </>
  )
}
