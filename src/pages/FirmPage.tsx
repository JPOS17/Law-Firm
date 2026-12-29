import { CallToAction } from '@/components/CallToAction'
import { Hero } from '@/components/Hero'
import { Section } from '@/components/Section'
import { Seo } from '@/components/Seo'
import { ValuesSlider } from '@/components/ValuesSlider'
import { heroImages } from '@/content/images'
import { firmPage } from '@/content/pages/firm'
import { values } from '@/content/values'

export function FirmPage() {
  const page = firmPage

  return (
    <>
      <Seo title={page.seo.title} description={page.seo.description} />
      <Hero title={page.title} lead={page.lead} image={heroImages.inner} />
      <Section title={page.about.title}>
        <div className="flow">
          {page.about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>
      <Section title={page.values.title} tone="dark" layout="stacked">
        <ValuesSlider items={values.items} />
        <p className="values-summary">{values.summary}</p>
      </Section>
      <CallToAction {...page.callToAction} />
    </>
  )
}
