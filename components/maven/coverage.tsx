import { Check } from 'lucide-react'
import { SectionHeading } from './section-heading'
import { CoverageGlobe } from './coverage-globe'

const POINTS = [
  'Dealers supported in all 50 states',
  'Regional fulfillment hubs for next-day delivery',
  'Carrier-direct provisioning, no third-party portals',
]

export function Coverage() {
  return (
    <section
      id="coverage"
      aria-labelledby="coverage-title"
      className="relative overflow-hidden border-b border-border"
    >
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div data-speed="-0.4" className="bg-grid absolute -inset-y-40 inset-x-0" />
      </div>
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:py-28 lg:grid-cols-2">
        <div className="flex flex-col gap-8">
          <SectionHeading
            id="coverage-title"
            eyebrow="Coverage"
            title="Nationwide reach, built for local stores."
            description="Whether you run one storefront or a hundred, Maven routes activations and shipments through the hub closest to you."
          />
          <ul data-reveal className="flex flex-col gap-3">
            {POINTS.map((p) => (
              <li key={p} className="flex items-start gap-3 leading-relaxed">
                <Check className="mt-1 size-4 shrink-0" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal className="mx-auto w-full max-w-md lg:max-w-lg">
          <div data-speed="0.2">
            <CoverageGlobe />
          </div>
        </div>
      </div>
    </section>
  )
}
