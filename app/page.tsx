import { CreditCard } from 'lucide-react'
import { AboutSection } from '@/components/about-section'
import { KoseSection } from '@/components/kose-section'
import { SedirSection } from '@/components/sedir-section'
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
          <p className="flex items-center justify-center gap-2 border-t border-[#a88a50]/40 px-4 py-3 text-center text-sm font-semibold text-[#e7c789]"><CreditCard size={18} aria-hidden="true" className="shrink-0 text-gold" /> Tüm ürünlerde kredi kartına taksit imkânı</p>
        </section>
        <SectionDivider />
        <BeforeAfterSection />
        <SectionDivider />
        <SedirSection />
        <SectionDivider />
        <KoseSection />
        <SectionDivider />
        <section id="yorumlar" aria-labelledby="yorum-baslik" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 id="yorum-baslik" className="flex items-center justify-center gap-3 text-center font-serif text-3xl font-bold">
            <svg viewBox="0 0 48 48" className="size-9 shrink-0" aria-hidden="true">
              <path fill="#4285F4" d="M43.61 24.46c0-1.36-.12-2.66-.35-3.92H24v7.42h11a9.4 9.4 0 0 1-4.08 6.17v5.12h6.61c3.87-3.56 6.08-8.8 6.08-14.79z" />
              <path fill="#34A853" d="M24 44c5.51 0 10.14-1.82 13.53-4.95l-6.61-5.12c-1.83 1.23-4.18 1.97-6.92 1.97-5.32 0-9.83-3.59-11.45-8.42H5.73v5.29A20.44 20.44 0 0 0 24 44z" />
              <path fill="#FBBC05" d="M12.55 27.48a12 12 0 0 1 0-7.56v-5.29H5.73a20 20 0 0 0 0 18.14l6.82-5.29z" />
              <path fill="#EA4335" d="M24 11.5c3 0 5.67 1.03 7.8 3.05l5.85-5.85C34.11 5.4 29.51 3.4 24 3.4c-7.96 0-14.84 4.56-18.27 11.23l6.82 5.29C14.17 15.09 18.68 11.5 24 11.5z" />
            </svg>
            <span>Müşterilerimiz ne diyor?<span className="sr-only"> Google yorumları</span></span>
          </h2>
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
