"use client"

import { useState } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { FiMenu, FiX } from "react-icons/fi"
import { ROUTES } from "@/constants/routes"

const navItems = [
  { label: "Services", path: "/#services" },
  { label: "Case studies", path: ROUTES.caseStudies },
  { label: "Products", path: "/#products" },
  { label: "About", path: ROUTES.about },
  { label: "Pricing", path: ROUTES.pricing },
]

export default function Navbar() {
  const [isOpen, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 top-0 z-50 bg-paper"
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          setOpen(false)
          document.getElementById("menu-trigger")?.focus()
        }
      }}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center gap-3 px-5 sm:px-8 lg:gap-10">
        <Link
          href={ROUTES.home}
          aria-label="Mykola Rudnev home"
          className="mr-auto flex items-center gap-3 text-lg font-extrabold tracking-tight"
          onClick={() => setOpen(false)}
        >
          <svg width="51" height="32" viewBox="0 0 51 32" fill="currentColor" aria-hidden>
            <path d="M0 31V1h7l7 12 7-12h6v30h-7V14l-6 10-7-10v17Z" />
            <path className="text-accent" d="M30 1h10a10 10 0 0 1 4 19l7 11h-8l-9-16h6a3.5 3.5 0 1 0 0-7H30Z" />
          </svg>
          <span className="hidden sm:block">Mykola Rudnev</span>
        </Link>
        <div
          id="main-menu"
          className={(isOpen ? "flex" : "hidden") + " absolute inset-x-0 top-20 flex-col gap-1 bg-paper px-5 pb-6 font-semibold lg:static lg:flex lg:flex-row lg:gap-8 lg:p-0"}
        >
          {navItems.map(({ label, path }) => (
            <Link
              key={path}
              href={path}
              aria-current={pathname === path ? "page" : undefined}
              onClick={() => setOpen(false)}
              className="py-3 hover:text-accent aria-[current=page]:text-accent"
            >
              {label}
            </Link>
          ))}
        </div>
        <Link
          href={ROUTES.contact}
          onClick={() => setOpen(false)}
          className="bg-ink px-5 py-3 font-bold text-paper transition-colors hover:bg-accent"
        >
          Contact
        </Link>
        <button
          id="menu-trigger"
          type="button"
          className="p-3 lg:hidden"
          onClick={() => setOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="main-menu"
        >
          {isOpen ? <FiX size={23} /> : <FiMenu size={23} />}
        </button>
      </div>
    </nav>
  )
}
