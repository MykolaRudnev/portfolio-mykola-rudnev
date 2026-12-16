import { FiArrowUpRight } from "react-icons/fi"
import { PageHeader } from "@/components/ui/PageHeader"
import { PAGE_CONTENT_CLASS } from "@/components/ui/page-container"

export function ContactPage() {
  return (
    <>
      <PageHeader title="Contact" subtitle="Get in touch about my work, my projects or hiring." />
      <section id="contact-form" className={PAGE_CONTENT_CLASS + " pb-24"}>
        <div className="mx-auto grid max-w-3xl gap-6 bg-sheet p-6 sm:grid-cols-2 sm:p-9">
          <div>
            <h2 className="mb-2 text-2xl">Email</h2>
            <a href="mailto:rudnevmykola@gmail.com" className="inline-flex min-h-11 items-center break-all font-bold text-accent hover:underline">
              rudnevmykola@gmail.com
            </a>
          </div>
          <div>
            <h2 className="mb-2 text-2xl">Profiles</h2>
            <a href="https://www.linkedin.com/in/mykola-rudnev/" className="mr-5 inline-flex min-h-11 items-center gap-1 font-bold text-accent hover:underline">
              LinkedIn <FiArrowUpRight aria-hidden />
            </a>
            <a href="https://github.com/MykolaRudnev" className="inline-flex min-h-11 items-center gap-1 font-bold text-accent hover:underline">
              GitHub <FiArrowUpRight aria-hidden />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
