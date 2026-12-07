import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

export function Cta() {
  return (
    <section id="contact" aria-labelledby="cta-title">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <div
          data-reveal
          data-active
          className="glow-card relative grid items-center gap-8 overflow-hidden rounded-2xl border border-border bg-card p-8 md:grid-cols-5 md:p-14"
        >
          <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative flex flex-col items-start gap-6 md:col-span-3">
            <h2
              id="cta-title"
              className="max-w-2xl text-balance text-3xl font-semibold tracking-tight md:text-5xl"
            >
              Ready to sell <span className="text-signal">every carrier</span> from one counter?
            </h2>
            <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Apply in minutes. Our dealer team will review your store and get you activating lines
              fast.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:dealers@maventelecom.com?subject=Dealer%20application"
                className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground shadow-[0_0_40px_-8px_var(--signal)] transition-opacity hover:opacity-90"
              >
                Apply as a dealer
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href="mailto:sales@maventelecom.com"
                className="inline-flex h-11 items-center rounded-md border border-border px-5 text-sm font-medium transition-colors hover:bg-accent"
              >
                Talk to sales
              </a>
            </div>
          </div>
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-stage md:col-span-2">
            <div data-speed="0.25" className="absolute -inset-y-12 inset-x-0">
              <Image
                src="/images/sim-3d.png"
                alt=""
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="float object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
