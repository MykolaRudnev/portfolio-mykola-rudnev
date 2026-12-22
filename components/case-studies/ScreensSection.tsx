import type { CSSProperties } from "react"
import Image from "next/image"
import type { CaseStudyScreen } from "@/constants/case-studies"

interface ScreensSectionProps {
  name: string
  screens: CaseStudyScreen[]
}

/** Phone screens on a dark band. Each one hangs a step lower than the last; on phones the row scrolls sideways. */
export function ScreensSection({ name, screens }: ScreensSectionProps) {
  return (
    <section
      aria-label={`${name} screens`}
      tabIndex={0}
      className="no-scrollbar snap-x snap-mandatory overflow-x-auto bg-ink text-paper [--color-focus:white] focus-visible:-outline-offset-4 md:overflow-x-visible"
    >
      <ol className="mx-auto flex w-max gap-4 px-[14vw] py-12 md:grid md:w-full md:max-w-7xl md:grid-cols-5 md:gap-5 md:px-8 md:py-16 lg:gap-7">
        {screens.map(({ src, alt, title, caption }, index) => (
          <li
            key={src}
            style={{ "--step": index } as CSSProperties}
            className="screen-drop w-[72vw] max-w-80 shrink-0 snap-center md:mt-[calc(var(--step)*2.75rem)] md:w-auto"
          >
            <Image
              src={src}
              alt={alt}
              width={720}
              height={1280}
              sizes="(min-width:1280px) 220px, (min-width:768px) 18vw, 72vw"
              className="h-auto w-full"
            />
            <h2 className="mt-4 text-lg leading-tight lg:text-xl">{title}</h2>
            <p className="mt-1 text-sm text-paper-3">{caption}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
