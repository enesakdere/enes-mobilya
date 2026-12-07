import Image from 'next/image'
import { Allura } from 'next/font/google'
import { MessageCircle, Phone } from 'lucide-react'
import { site } from '@/lib/site'

const handwriting = Allura({ weight: '400', subsets: ['latin', 'latin-ext'], display: 'swap' })
const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  'Merhaba, mobilya yenileme / fiyat bilgisi almak istiyorum.',
)}`

export function HeroSection() {
  return (
    <section id="ana-sayfa" aria-labelledby="hero-title" className="scroll-mt-16 bg-[#191714] text-[#faf6ef]">
      <div className="mx-auto grid max-w-[1536px] md:grid-cols-[0.95fr_1.05fr]">
        <div className="flex flex-col justify-center px-6 py-9 sm:px-12 md:py-14 lg:px-16">
          <h1 id="hero-title" className={`${handwriting.className} text-balance text-[clamp(3.5rem,5.8vw,6rem)] leading-[1.03] text-[#e3bf78]`}>
            Evinizi yeniliğe açın
          </h1>
          <ul className="mt-6 space-y-2 border-l border-[#a98950] pl-5 text-base sm:text-lg">
            <li>Koltuk döşeme ve yüz değişimi</li>
            <li>Sünger değişimi</li>
            <li>Köşe takımına dönüşüm</li>
            <li>Özel ölçü sedir ve mobilya satışı</li>
          </ul>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#e3bf78] px-4 text-[#191714] hover:bg-[#f2d59b]">
              <MessageCircle size={18} aria-hidden="true" /> WhatsApp’tan fiyat al
            </a>
            <a href={`tel:${site.phoneTel}`} className="inline-flex min-h-11 items-center gap-2 hover:underline">
              <Phone size={16} aria-hidden="true" /> {site.phoneDisplay}
            </a>
          </div>
        </div>
        <div className="relative aspect-[16/9] md:aspect-auto md:min-h-96">
          <Image src="/deals/krem-gri-2.webp" alt="Enes Mobilya mağazasında krem kanepeli ve gri berjerli Ares Koltuk Takımı" fill priority sizes="(min-width: 768px) 52vw, 100vw" className="object-cover object-[50%_68%]" />
        </div>
      </div>
    </section>
  )
}
