import { AboutSection } from '@/components/about-section'
import { BeforeAfterSection } from '@/components/before-after-section'
import { CartDrawer } from '@/components/cart-drawer'
import { ContactSection } from '@/components/contact-section'
import { DealsSection } from '@/components/deals-section'
import { HeroSection } from '@/components/hero-section'
import { ProductsSection } from '@/components/products-section'
import { ServicesSection } from '@/components/services-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { WhatsappFloat } from '@/components/whatsapp-float'

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="[&>section+section]:border-t-2 [&>section+section]:border-t-gold/70">
        <HeroSection />
<BeforeAfterSection />
        <section id="yorumlar" aria-labelledby="yorum-baslik" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 id="yorum-baslik" className="text-center font-serif text-3xl font-bold">Müşterilerimiz ne diyor?</h2>
          <div className="mt-8 flex snap-x gap-4 overflow-x-auto pb-3 md:grid md:grid-cols-3">
            {[
              ['Burak furkan Bağcı', 'Söz verdikleri tarihte eksiksiz ve sorunsuz bir şekilde teslimat yapıldı.'],
              ['Mehmet Ali Özden', 'Mobilyaların yenilenmiş hali beklediğimizden de güzel oldu.'],
              ['MUSTAFA Tenker', 'Mükemmel işçilik çok memnun kaldık herkese tavsiye ediyorum'],
            ].map(([name, quote]) => (
              <figure key={name} className="w-[84%] shrink-0 snap-center rounded-xl border border-border bg-card p-6 md:w-auto">
                <span aria-label="5 üzerinden 5 yıldız" className="text-gold">★★★★★</span>
                <blockquote className="my-4">“{quote}”</blockquote>
                <figcaption className="text-sm font-semibold">{name} · Google</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-5 text-center">
            <a className="inline-block rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground" href="https://maps.app.goo.gl/CLhTy8VDvHknbhVf7" target="_blank" rel="noopener noreferrer">Tüm yorumları Google’da gör</a>
          </div>
        </section>
<ServicesSection />
<ProductsSection />
<DealsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <CartDrawer />
      <WhatsappFloat />
    </>
  )
}
