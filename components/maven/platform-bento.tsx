import Image from 'next/image'
import { Code2, DollarSign, Zap } from 'lucide-react'
import { carrierByName } from '@/lib/carriers'
import { CarrierMark } from './carrier-mark'
import { SectionHeading } from './section-heading'

const ACTIVATIONS = [
  { carrier: 'Verizon', plan: 'Unlimited Plus', status: 'Active' },
  { carrier: 'T-Mobile', plan: 'Go5G', status: 'Active' },
  { carrier: 'Cricket', plan: 'Unlimited', status: 'Porting' },
  { carrier: 'AT&T', plan: 'Unlimited Starter', status: 'Active' },
]

const COMMISSION_BARS = [38, 52, 46, 64, 58, 72, 80]

function Card({
  className = '',
  icon: Icon,
  title,
  children,
  description,
}: {
  className?: string
  icon: React.ComponentType<{ className?: string }>
  title: string
  description: string
  children?: React.ReactNode
}) {
  return (
    <article
      data-reveal
      className={`glow-card flex flex-col gap-6 rounded-xl border border-border bg-card p-6 ${className}`}
    >
      <div className="flex flex-col gap-3">
        <span className="bg-signal inline-flex size-9 items-center justify-center rounded-md text-primary-foreground">
          <Icon className="size-4" aria-hidden="true" />
        </span>
        <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
      {children}
    </article>
  )
}

function IllustratedCard({
  image,
  title,
  description,
}: {
  image: string
  title: string
  description: string
}) {
  return (
    <article
      data-reveal
      className="glow-card flex flex-col overflow-hidden rounded-xl border border-border bg-card md:col-span-2"
    >
      <div className="relative m-2 aspect-[16/10] overflow-hidden rounded-lg bg-stage">
        <div data-speed="0.18" className="absolute -inset-y-10 inset-x-0">
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="float object-contain"
          />
        </div>
      </div>
      <div className="flex flex-col gap-2 px-6 pb-6">
        <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
    </article>
  )
}

export function PlatformBento() {
  return (
    <section id="platform" aria-labelledby="platform-title" className="border-b border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-20 md:py-28">
        <SectionHeading
          id="platform-title"
          eyebrow="Platform"
          title="Run your whole wireless business from one core."
          description="Activations, inventory, payouts and fulfillment share the same data, so your stores spend less time switching portals and more time selling."
        />

        <div className="grid gap-4 md:grid-cols-6">
          <Card
            className="md:col-span-4"
            icon={Zap}
            title="Multi-carrier activations"
            description="Activate new lines, ports and upgrades across six carriers from a single checkout flow."
          >
            <ul className="mt-auto flex flex-col divide-y divide-border rounded-lg border border-border">
              {ACTIVATIONS.map((a) => {
                const carrier = carrierByName(a.carrier)
                return (
                  <li key={a.carrier} className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
                    <span className="flex min-w-28 items-center gap-3 font-medium">
                      {carrier && <CarrierMark carrier={carrier} className="h-7" />}
                      {!carrier?.wordmark && a.carrier}
                    </span>
                    <span className="hidden flex-1 text-muted-foreground sm:block">{a.plan}</span>
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
                      <span
                        className={`size-1.5 rounded-full ${a.status === 'Active' ? 'bg-signal-2' : 'bg-muted-foreground'}`}
                        aria-hidden="true"
                      />
                      {a.status}
                    </span>
                  </li>
                )
              })}
            </ul>
          </Card>

          <Card
            className="md:col-span-2"
            icon={DollarSign}
            title="Commission tracking"
            description="See spiffs, residuals and chargebacks per store, rep and carrier as they post."
          >
            <div className="mt-auto flex h-24 items-end gap-2" aria-hidden="true">
              {COMMISSION_BARS.map((h, i) => (
                <span
                  key={i}
                  className={`flex-1 rounded-sm ${i === COMMISSION_BARS.length - 1 ? 'bg-signal' : 'bg-foreground/15'}`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </Card>

          <IllustratedCard
            image="/images/3d-inventory.png"
            title="Real-time inventory"
            description="Serialized device and SIM tracking across every location, with low-stock alerts."
          />
          <IllustratedCard
            image="/images/3d-portal.png"
            title="Dealer portal"
            description="Role-based access for owners, managers and reps, with store-level reporting."
          />
          <IllustratedCard
            image="/images/3d-logistics.png"
            title="Logistics"
            description="Order devices and accessories with next-day shipping to any store you operate."
          />

          <Card
            className="md:col-span-6"
            icon={Code2}
            title="Open API"
            description="Connect your POS, CRM or accounting tools to Maven with REST endpoints and webhooks."
          >
            <pre className="overflow-x-auto rounded-lg border border-border bg-background p-4 font-mono text-xs leading-relaxed text-muted-foreground">
              <code>
                <span className="text-signal-2">POST</span>
                {` /v1/activations
{
  "carrier": "t-mobile",
  "store_id": "str_8821",
  "imei": "35xxxxxxxxxxxxx",
  "plan": "go5g"
}`}
              </code>
            </pre>
          </Card>
        </div>
      </div>
    </section>
  )
}
