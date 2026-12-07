import { SiteHeader } from '@/components/maven/site-header'
import { Hero } from '@/components/maven/hero'
import { CarrierStrip } from '@/components/maven/carrier-strip'
import { PlatformBento } from '@/components/maven/platform-bento'
import { Coverage } from '@/components/maven/coverage'
import { Pricing } from '@/components/maven/pricing'
import { Faq } from '@/components/maven/faq'
import { Cta } from '@/components/maven/cta'
import { SiteFooter } from '@/components/maven/site-footer'
import { ScrollReveal } from '@/components/maven/scroll-reveal'

export default function Page() {
  return (
    <ScrollReveal>
      <SiteHeader />
      <main>
        <Hero />
        <CarrierStrip />
        <PlatformBento />
        <Coverage />
        <Pricing />
        <Faq />
        <Cta />
      </main>
      <SiteFooter />
    </ScrollReveal>
  )
}
