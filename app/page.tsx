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

function SectionDivider() {
  return (
    <div aria-hidden="true" className="pointer-events-none relative h-4 overflow-hidden sm:h-7">
      <div className="absolute inset-0 bg-[#cba65d]" style={{ clipPath: 'polygon(0 92%, 24% 42%, 38% 76%, 71% 0, 100% 92%, 100% 100%, 0 100%)' }}>
        <div className="absolute inset-0 translate-y-[2px] bg-[#201d19]" style={{ clipPath: 'inherit' }} />
      </div>
    </div>
  )
}

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <SectionDivider />
        <section aria-label="Enes Mobilya’da neler yapıyoruz?" className="bg-[#191714] text-[#faf6ef]">
          <dl className="mx-auto grid max-w-6xl gap-4 px-6 py-5 sm:grid-cols-2 lg:grid-cols-4 sm:gap-6 sm:py-7">
            {[
              ['Koltuk döşeme', 'Koltuk, berjer ve sandalyelerin kumaşını değiştiriyor, çöken süngerleri yeniliyoruz.'],
              ['Köşe takımına dönüşüm', 'Çekyat ve üçlü koltukları odanızın ölçüsüne uygun köşe takımına dönüştürüyoruz.'],
              ['Özel ölçü imalat', 'Eviniz veya balkonunuz için sandıklı sedir ve köşe takımı üretiyoruz.'],
            ].map(([title, description]) => (
              <div key={title} className="border-l border-[#a88a50] pl-4">
                <dt className="font-serif text-lg font-semibold text-[#e7c789]">{title}</dt>
                <dd className="mt-1 text-sm leading-relaxed">{description}</dd>
              </div>
            ))}
            <div className="border-l border-[#a88a50] pl-4">
              <dt className="font-serif text-lg font-semibold text-[#e7c789]">Instagram</dt>
              <dd><a href="https://www.instagram.com/enesmobilya__/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">@enesmobilya__</a></dd>
            </div>
          </dl>
        </section>
        <SectionDivider />
        <BeforeAfterSection />
        <SectionDivider />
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
        <SectionDivider />
        <ServicesSection />
        <SectionDivider />
        <ProductsSection />
        <SectionDivider />
        <DealsSection />
        <SectionDivider />
        <AboutSection />
        <SectionDivider />
        <ContactSection />
      </main>
      <SiteFooter />
      <CartDrawer />
      <WhatsappFloat />
    </>
  )
}
