import { AreaPanels } from '@/components/AreaPanels'
import { ContactBand } from '@/components/ContactBand'
import { Hero } from '@/components/Hero'
import { OfficeStrip } from '@/components/OfficeStrip'
import { FramedImage } from '@/components/FramedImage'
import { ProcessSteps } from '@/components/ProcessSteps'
import { Section } from '@/components/Section'
import { Seo } from '@/components/Seo'
import { homeSlides, introImage } from '@/content/images'
import { homePage } from '@/content/pages/home'
import { services } from '@/content/services'

export function HomePage() {
  const page = homePage

  return (
    <>
      <Seo title={page.seo.title} description={page.seo.description} />
      <Hero
        size="large"
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        lead={page.hero.lead}
        cta={page.hero.cta}
        slides={homeSlides}
      />
      <OfficeStrip />
      <div className="container section intro">
        <p className="intro__text">{page.intro}</p>
        <FramedImage photo={introImage} placeholder="Fotografía del despacho" />
      </div>
      <Section title={page.services.title} intro={page.services.intro} tone="alt" layout="stacked">
        <AreaPanels services={services} />
      </Section>
      <Section title={page.process.title} intro={page.process.intro} tone="dark" layout="stacked">
        <ProcessSteps steps={page.process.steps} />
      </Section>
      <ContactBand title={page.contact.title} text={page.contact.text} />
    </>
  )
}
