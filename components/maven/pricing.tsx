import { Check } from 'lucide-react'
import { SectionHeading } from './section-heading'

const PLANS = [
  {
    name: 'Starter',
    price: '$149',
    period: '/month',
    description: 'For single-location dealers getting started.',
    features: ['1 store location', 'All 6 carriers', 'Activation & port workflows', 'Email support'],
    featured: false,
    cta: 'Start with Starter',
  },
  {
    name: 'Growth',
    price: '$399',
    period: '/month',
    description: 'For growing dealers running multiple stores.',
    features: [
      'Up to 10 locations',
      'Real-time inventory',
      'Commission tracking',
      'Next-day logistics',
      'Priority support',
    ],
    featured: true,
    cta: 'Choose Growth',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For master agents and large retail networks.',
    features: [
      'Unlimited locations',
      'Open API & webhooks',
      'Custom commission rules',
      'Dedicated account manager',
    ],
    featured: false,
    cta: 'Talk to sales',
  },
]

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="border-b border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-20 md:py-28">
        <SectionHeading
          id="pricing-title"
          eyebrow="Pricing"
          title="Simple plans that scale with your stores."
          description="No setup fees. Cancel anytime. Carrier commissions are always paid out in full."
        />

        <div className="grid gap-4 md:grid-cols-3">
          {PLANS.map((plan) => (
            <article
              key={plan.name}
              data-reveal
              className={`flex flex-col gap-6 rounded-xl border p-6 ${
                plan.featured
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-border bg-card text-card-foreground'
              }`}
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">{plan.name}</h3>
                  {plan.featured && (
                    <span className="rounded-full border border-background/30 px-2 py-0.5 font-mono text-xs uppercase tracking-wider">
                      Popular
                    </span>
                  )}
                </div>
                <p className={`text-sm leading-relaxed ${plan.featured ? 'text-background/70' : 'text-muted-foreground'}`}>
                  {plan.description}
                </p>
              </div>
              <p className="flex items-baseline gap-1">
                <span className="text-4xl font-semibold tracking-tight">{plan.price}</span>
                {plan.period && (
                  <span className={plan.featured ? 'text-background/70' : 'text-muted-foreground'}>
                    {plan.period}
                  </span>
                )}
              </p>
              <ul className="flex flex-col gap-3 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <Check className="size-4 shrink-0" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`mt-auto inline-flex h-11 items-center justify-center rounded-md text-sm font-medium transition-opacity hover:opacity-90 ${
                  plan.featured
                    ? 'bg-background text-foreground'
                    : 'border border-border bg-transparent text-foreground hover:bg-accent'
                }`}
              >
                {plan.cta}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
