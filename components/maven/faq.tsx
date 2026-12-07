import { Plus } from 'lucide-react'
import { SectionHeading } from './section-heading'

const QUESTIONS = [
  {
    q: 'Do I need separate agreements with each carrier?',
    a: 'No. Maven operates as your distribution partner, so you activate under our carrier relationships and start selling all six carriers from day one.',
  },
  {
    q: 'How fast are commissions paid?',
    a: 'Commissions post to your dashboard as soon as the carrier confirms an activation. Payouts are issued weekly by direct deposit.',
  },
  {
    q: 'Can I bring my existing inventory?',
    a: 'Yes. You can import serialized devices and SIMs by CSV or through the API, and Maven will track them alongside new orders.',
  },
  {
    q: 'Does Maven work with my point-of-sale system?',
    a: 'Growth and Enterprise plans include integrations with common POS and accounting tools. Enterprise customers can also use our REST API and webhooks.',
  },
  {
    q: 'How long does onboarding take?',
    a: 'Most dealers are approved and activating lines within a few business days after submitting their application and store details.',
  },
]

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-b border-border">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:py-28 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading id="faq-title" eyebrow="FAQ" title="Questions from dealers." />
        <div data-reveal className="flex flex-col divide-y divide-border border-y border-border">
          {QUESTIONS.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left text-base font-medium [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus
                  className="size-4 shrink-0 transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="pt-3 leading-relaxed text-muted-foreground">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
