import Image from 'next/image'
import { Allura } from 'next/font/google'
import { MessageCircle } from 'lucide-react'
import { site } from '@/lib/site'

const handwriting = Allura({ weight: '400', subsets: ['latin', 'latin-ext'], display: 'swap' })
const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  'Merhaba, mobilya yenileme / fiyat bilgisi almak istiyorum.',
)}`

export function HeroSection() {
  return (
    <section id="ana-sayfa" aria-labelledby="hero-title" className="relative isolate scroll-mt-16 overflow-hidden bg-[#201b18] text-center">
      <Image src="/salon-kahverengi.webp" alt="" fill priority sizes="100vw" className="object-cover object-[center_58%]" />
      <div aria-hidden="true" className="absolute inset-0 bg-black/45" />
      <div className="relative mx-auto flex min-h-[470px] max-w-4xl flex-col items-center justify-center px-5 py-12 sm:min-h-[540px]">
        <Image src="/enes-mobilya-logo.png" alt="Enes Mobilya" width={366} height={303} priority sizes="(min-width: 640px) 300px, 230px" className="h-auto w-[230px] drop-shadow-[0_3px_12px_rgba(0,0,0,0.85)] sm:w-[300px]" />
        <h1 id="hero-title" className={`${handwriting.className} mt-3 text-4xl text-[#ffe1a6] drop-shadow-md sm:text-5xl`}>Evinizi yeniliğe açın</h1>
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-md bg-[#e3bf78] px-5 text-sm font-semibold text-[#191714] hover:bg-[#f2d59b]">
          <MessageCircle size={18} aria-hidden="true" /> WhatsApp’tan fiyat al
        </a>
      </div>
    </section>
  )
}
