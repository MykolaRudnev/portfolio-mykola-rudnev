import { Suspense } from "react"
import { PageHeader } from "@/components/ui/PageHeader"
import GlassCard from "@/components/ui/GlassCard"
import { ContactForm } from "@/components/forms/ContactForm"
import { PAGE_CONTENT_CLASS } from "@/components/ui/page-container"
import { Providers } from "@/app/providers"
import { SectionSkeleton } from "@/components/ui/PageSkeleton"
import { FaEnvelope, FaPhoneAlt, FaLinkedin, FaCalendarAlt } from "react-icons/fa"
import { BOOKING_URL } from "@/constants/routes"

const CONTACT_FORM_ID = "contact-form"

export function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact"
        subtitle="Tell me what you need, from a page speed audit to a new storefront. Please leave customer data and credentials out of your message."
      />

      <section className={`pb-24 ${PAGE_CONTENT_CLASS}`}>
        <div
          id={CONTACT_FORM_ID}
          className="scroll-mt-6 grid lg:grid-cols-5 gap-10 lg:gap-12 items-start"
        >
          <div className="lg:col-span-3">
            <h2 className="text-2xl font-bold mb-2">Send a message</h2>
            <p className="text-ink-2 text-sm mb-6">
              Fields marked “optional” can be left blank.
            </p>
            <GlassCard className="p-4 sm:p-8 lg:p-10">
              <Providers>
                <Suspense fallback={<SectionSkeleton />}>
                  <ContactForm size="large" />
                </Suspense>
              </Providers>
            </GlassCard>
          </div>

          <aside className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-xl font-bold mb-3">Direct contact</h2>
              <p className="text-ink-2 text-sm leading-relaxed mb-6">
                Prefer email or a call? You can also reach me here — but for project briefs and hiring,
                the form helps me respond faster with the right context.
              </p>
              <ContactLinks />
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}

function ContactLinks() {
  return (
    <ul className="flex flex-col gap-4 text-ink-2">
      <li>
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 p-4 rounded-xl bg-ink text-paper hover:bg-ink/85 transition-colors"
        >
          <FaCalendarAlt className="shrink-0" />
          <span className="text-sm">Book a 30-min call</span>
        </a>
      </li>
      <li>
        <a
          href="mailto:rudnevmykola@gmail.com"
          className="flex items-center gap-3 p-4 rounded-xl bg-paper-2 border border-rule hover:border-accent hover:text-accent transition-colors"
        >
          <FaEnvelope className="text-accent shrink-0" />
          <span className="text-sm break-all">rudnevmykola@gmail.com</span>
        </a>
      </li>
      <li>
        <a
          href="tel:+48790240418"
          className="flex items-center gap-3 p-4 rounded-xl bg-paper-2 border border-rule hover:border-accent hover:text-accent transition-colors"
        >
          <FaPhoneAlt className="text-accent shrink-0" />
          <span className="text-sm">+48 790 240 418</span>
        </a>
      </li>
      <li>
        <a
          href="https://www.linkedin.com/in/mykola-rudnev/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 p-4 rounded-xl bg-paper-2 border border-rule hover:border-accent hover:text-accent transition-colors"
        >
          <FaLinkedin className="text-accent shrink-0" />
          <span className="text-sm">LinkedIn profile</span>
        </a>
      </li>
    </ul>
  )
}
