import { ArrowRight } from 'lucide-react'
import { EcosystemDiagram } from './ecosystem-diagram'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-border">
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div data-speed="-0.6" className="bg-grid absolute -inset-y-40 inset-x-0" />
      </div>
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:py-24 lg:grid-cols-2">
        <div data-speed="-0.25" className="flex flex-col items-start gap-6">
          <span
            data-hero
            className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 font-mono text-xs uppercase tracking-widest text-muted-foreground"
          >
            <span className="bg-signal size-1.5 rounded-full" aria-hidden="true" />
            Wireless distribution platform
          </span>
          <h1
            data-hero
            className="text-balance text-4xl font-semibold leading-tight tracking-tight md:text-6xl"
          >
            Every carrier. <span className="text-signal">One dealer platform.</span>
          </h1>
          <p data-hero className="max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
            Maven Telecom connects your stores to AT&amp;T, T-Mobile, Verizon, Cricket, Metro and
            Boost. Activate lines, move inventory and track commissions from a single core.
          </p>
          <div data-hero className="flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground shadow-[0_0_40px_-8px_var(--signal)] transition-opacity hover:opacity-90"
            >
              Become a dealer
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#platform"
              className="inline-flex h-11 items-center rounded-md border border-border px-5 text-sm font-medium transition-colors hover:bg-accent"
            >
              Explore the platform
            </a>
          </div>
        </div>

        <div data-hero className="mx-auto w-full max-w-md lg:max-w-none">
          <div data-speed="0.3">
            <EcosystemDiagram />
          </div>
        </div>
      </div>
    </section>
  )
}
