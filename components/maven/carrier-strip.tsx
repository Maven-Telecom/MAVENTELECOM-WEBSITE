import { CARRIERS } from '@/lib/carriers'
import { CarrierMark } from './carrier-mark'

export function CarrierStrip() {
  const loop = [...CARRIERS, ...CARRIERS]

  return (
    <section aria-label="Supported carriers" className="border-b border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-10 md:flex-row md:gap-10">
        <p className="shrink-0 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Authorized on
        </p>
        <ul className="sr-only">
          {CARRIERS.map((c) => (
            <li key={c.name}>{c.name}</li>
          ))}
        </ul>
        <div className="marquee-wrap marquee-mask w-full overflow-hidden" aria-hidden="true">
          <div className="marquee flex w-max items-center gap-4">
            {loop.map((c, i) => (
              <div
                key={`${c.name}-${i}`}
                className="flex h-14 items-center gap-3 rounded-full border border-border bg-card py-2 pl-2 pr-5"
              >
                <CarrierMark carrier={c} className="h-10" />
                {!c.wordmark && (
                  <span className="text-base font-semibold tracking-tight">{c.name}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
