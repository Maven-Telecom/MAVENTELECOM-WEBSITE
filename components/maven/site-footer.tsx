import { Logo } from './logo'

const COLUMNS = [
  {
    title: 'Platform',
    links: [
      { label: 'Activations', href: '#platform' },
      { label: 'Inventory', href: '#platform' },
      { label: 'Commissions', href: '#platform' },
      { label: 'API', href: '#platform' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Coverage', href: '#coverage' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Contact', href: '#contact' },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-14 md:flex-row md:justify-between">
        <div className="flex max-w-xs flex-col gap-4">
          <Logo />
          <p className="text-sm leading-relaxed text-muted-foreground">
            The wireless distribution platform for independent dealers across the United States.
          </p>
        </div>
        <div className="flex gap-16">
          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title} className="flex flex-col gap-3">
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                {col.title}
              </p>
              {col.links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="text-sm text-foreground/80 transition-colors hover:text-foreground"
                >
                  {l.label}
                </a>
              ))}
            </nav>
          ))}
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-muted-foreground md:flex-row md:justify-between">
          <p>{`© ${new Date().getFullYear()} Maven Telecom. All rights reserved.`}</p>
          <p>Carrier names are trademarks of their respective owners.</p>
        </div>
      </div>
    </footer>
  )
}
