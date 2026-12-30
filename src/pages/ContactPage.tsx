import { ContactDetails } from '@/components/ContactDetails'
import { ContactForm } from '@/components/ContactForm'
import { Hero } from '@/components/Hero'
import { LocationMap } from '@/components/LocationMap'
import { QuickContacts } from '@/components/QuickContacts'
import { Seo } from '@/components/Seo'
import { heroImages } from '@/content/images'
import { contactPage } from '@/content/pages/contact'

export function ContactPage() {
  const page = contactPage

  return (
    <>
      <Seo title={page.seo.title} description={page.seo.description} />
      <div className="contact-page">
        <Hero title={page.title} lead={page.lead} image={heroImages.inner} />
        <div className="container">
          <QuickContacts />
        </div>
        <section className="container contact-boxes" aria-labelledby="contact-form-title">
          <div className="contact-box">
            <h2 id="contact-form-title" className="contact-box__title">
              {page.form.title}
            </h2>
            <ContactForm />
          </div>
          <div className="contact-box contact-aside">
            <ContactDetails />
            <LocationMap />
          </div>
        </section>
      </div>
    </>
  )
}
