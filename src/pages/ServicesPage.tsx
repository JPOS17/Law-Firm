import { CallToAction } from '@/components/CallToAction'
import { Hero } from '@/components/Hero'
import { Section } from '@/components/Section'
import { Seo } from '@/components/Seo'
import { ServiceExplorer } from '@/components/ServiceExplorer'
import { heroImages } from '@/content/images'
import { servicesPage } from '@/content/pages/services'
import { services } from '@/content/services'

export function ServicesPage() {
  const page = servicesPage

  return (
    <>
      <Seo title={page.seo.title} description={page.seo.description} />
      <Hero title={page.title} lead={page.lead} image={heroImages.inner} />
      <Section title={page.practiceAreas.title} intro={page.practiceAreas.intro} layout="stacked">
        <ServiceExplorer services={services} />
      </Section>
      <CallToAction {...page.callToAction} />
    </>
  )
}
