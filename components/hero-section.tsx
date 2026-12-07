'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Allura } from 'next/font/google'
import { MessageCircle, Pause, Play } from 'lucide-react'
import { products, site } from '@/lib/site'

const handwriting = Allura({ weight: '400', subsets: ['latin', 'latin-ext'], display: 'swap' })
const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  'Merhaba, koltuğumu yeniletmek istiyorum. Fotoğraflarını göndersem fiyat verebilir misiniz?',
)}`

// Each strip spans the poster's full width between its printed header and footer.
const heroFrames: Record<string, { width: number; height: number; top: number; bottom: number }> = {
  'mira-takim': { width: 1536, height: 1024, top: 430, bottom: 865 },
  'damla-takim': { width: 1536, height: 1024, top: 436, bottom: 1024 },
  'atlantik-takim': { width: 1254, height: 1254, top: 505, bottom: 1254 },
  'zenhart-takim': { width: 1536, height: 1024, top: 488, bottom: 840 },
  'bohem-takim': { width: 1536, height: 1024, top: 315, bottom: 852 },
  'porto-takim': { width: 1672, height: 941, top: 340, bottom: 704 },
}

const sets = products.filter(product => heroFrames[product.id])

export function HeroSection() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [ready, setReady] = useState<string[]>([])
  const next = (active + 1) % (sets.length || 1)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setPaused(motion.matches)
    sync()
    motion.addEventListener('change', sync)
    return () => motion.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (paused || sets.length < 2 || !ready.includes(sets[next].id)) return
    const timer = window.setTimeout(() => setActive(next), 5500)
    return () => window.clearTimeout(timer)
  }, [next, paused, ready])

  return (
    <section id="ana-sayfa" aria-labelledby="hero-title" className="relative isolate scroll-mt-16 overflow-hidden bg-[#201b18] text-center">
      {sets.map((product, index) => {
        if (index !== active && index !== next && !ready.includes(product.id)) return null
        const frame = heroFrames[product.id]
        const stripHeight = frame.bottom - frame.top
        const previous = (active + sets.length - 1) % sets.length
        const position = index === active ? 'translate-x-0 opacity-100' :
          index === previous ? '-translate-x-[5%] opacity-0' : 'translate-x-[5%] opacity-0'
        return (
          <div key={product.id} aria-hidden="true" className={`absolute inset-0 transition-[transform,opacity] duration-1000 ease-in-out motion-reduce:transition-none ${position}`}>
            <div className="absolute inset-0 overflow-hidden" style={{ containerType: 'size' }}>
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden"
                style={{ width: `max(100%, ${100 * frame.width / stripHeight}cqh)`, aspectRatio: `${frame.width} / ${stripHeight}` }}>
                <Image src={product.image} alt="" width={frame.width} height={frame.height}
                  priority={index === 0} loading={index === 0 ? undefined : 'eager'} sizes="100vw"
                  className="absolute inset-x-0 top-0 h-auto w-full"
                  style={{ transform: `translateY(-${100 * frame.top / frame.height}%)` }}
                  onLoad={() => setReady(ids => ids.includes(product.id) ? ids : [...ids, product.id])} />
              </div>
            </div>
          </div>
        )
      })}
      <div aria-hidden="true" className="absolute inset-0 bg-black/45" />
      <div className="relative mx-auto flex min-h-[470px] max-w-4xl flex-col items-center justify-center px-5 py-12 sm:min-h-[540px]">
        <Image src="/enes-mobilya-logo.png" alt="Enes Mobilya" width={366} height={303} priority sizes="(min-width: 640px) 300px, 230px" className="h-auto w-[230px] drop-shadow-[0_3px_12px_rgba(0,0,0,0.85)] sm:w-[300px]" />
        <h1 id="hero-title" className={`${handwriting.className} mt-3 text-4xl text-[#ffe1a6] drop-shadow-md sm:text-5xl`}>Evinizi yeniliğe açın</h1>
        <div className="mt-6 flex w-full max-w-xs flex-col justify-center gap-3 sm:w-auto sm:max-w-none sm:flex-row">
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#e3bf78] px-5 text-sm font-semibold text-[#191714] hover:bg-[#f2d59b]">
            <MessageCircle size={18} aria-hidden="true" /> Koltuğumu yeniletmek istiyorum
          </a>
          <a href="#urunler" className="inline-flex min-h-11 items-center justify-center rounded-md border border-[#e3bf78] bg-[#191714] px-5 text-sm font-semibold text-[#ffe1a6] hover:bg-[#30291e]">
            Koltuk takımlarını gör
          </a>
        </div>
      </div>
      {sets.length > 1 && (
        <button type="button" onClick={() => setPaused(value => !value)}
          aria-label={paused ? 'Fotoğraf geçişlerini başlat' : 'Fotoğraf geçişlerini duraklat'}
          className="absolute bottom-3 right-4 grid size-11 place-items-center rounded-full border border-white/40 bg-black/50 text-white hover:bg-black/70">
          {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
        </button>
      )}
    </section>
  )
}
