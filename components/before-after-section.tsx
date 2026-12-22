'use client'

import { useCallback, useRef, useState } from 'react'
import Image from 'next/image'
import { MessageCircle, MoveHorizontal } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

import { site } from '@/lib/site'

const examples = [
  { id: 1, caption: 'Mavi kanepenin kollarını, sırtını ve oturumunu aynı gri kumaşla kapladık.' },
  { id: 2, caption: 'Mor oturumlu berjeri bej kumaşla yenileyip kare desenli bir kırlentle tamamladık.' },
  { id: 3, caption: 'Kanepenin düz sırtına düğme detaylı iki sırt minderi ekleyip döşemeyi açık griye çevirdik.' },
  { id: 4, caption: 'Ahşap kollu tekli koltuğun kollarını da kaplayıp sırtına dikey dikişlerle yeni bir görünüm verdik.' },
]

const quoteMessage = 'Merhaba, sitenizdeki koltuk yenileme örneklerini gördüm. Kendi koltuğumun fotoğrafını göndersem fiyat verebilir misiniz?'

const chairModels = [
  { slug: 'dikisli', name: 'Dikişli sırtlı sandalye', before: 'kiremit', after: 'krem' },
  { slug: 'yuvarlak', name: 'Yuvarlak sırtlı sandalye', before: 'zeytin yeşili', after: 'bej' },
  { slug: 'yuksek', name: 'Yüksek sırtlı sandalye', before: 'bordo', after: 'gri' },
]

function Comparison({ id, caption, chair = false, model }: {
  id?: number
  caption: string
  chair?: boolean
  model?: (typeof chairModels)[number]
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState(50)
  const draggingRef = useRef(false)

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(100, Math.max(0, pct)))
  }, [])

  const onPointerDown = (e: React.PointerEvent) => {
    draggingRef.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    updateFromClientX(e.clientX)
  }
  const onPointerMove = (e: React.PointerEvent) => {
    if (!draggingRef.current) return
    updateFromClientX(e.clientX)
  }
  const onPointerUp = () => {
    draggingRef.current = false
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') setPosition((p) => Math.max(0, p - 4))
    if (e.key === 'ArrowRight') setPosition((p) => Math.min(100, p + 4))
  }

  return (
    <figure>
          <div
            style={{ aspectRatio: model ? '1 / 1' : chair ? '3 / 4' : id && id !== 5 ? '1 / 1' : '16 / 10' }}
            ref={containerRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            className="relative  w-full touch-pan-y select-none overflow-hidden rounded-xl border border-border shadow-xl shadow-foreground/5"
          >
            {/* After (base layer) */}
            <Image
              src={model ? `/before-after/sandalye-${model.slug}-sonrasi.webp` : chair ? "/before-after/sandalye-tek.webp" : id ? `/before-after/${id}-studio-sonrasi.webp${id === 5 ? '?v=2' : ''}` : "/before-after/sonrasi.PNG"}
              alt={model ? `${model.name}, ${model.after} kumaş` : chair ? 'Bej kumaş döşemeli sandalye' : id === 5 ? 'Krem kumaşla yenilenen düz sırtlı üçlü koltuk' : 'Yenileme sonrası tazelenmiş koltuk'}
              fill
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
            <span className="absolute right-4 top-4 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-gold-foreground">
              Sonrası
            </span>

            {/* Before (clipped overlay) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <Image
src={model ? `/before-after/sandalye-${model.slug}-oncesi.webp` : chair ? "/before-after/sandalye-temsili.webp" : id ? `/before-after/${id}-studio-oncesi.webp${id === 5 ? '?v=2' : ''}` : "/before-after/oncesi.PNG"}
                alt={model ? `${model.name}, temsili yıpranmış ${model.before} kumaş` : chair ? 'Mor döşemesi yıpranmış sandalye' : id === 5 ? 'Oturma kumaşı yırtılmış gri kapitoneli üçlü koltuk' : 'Yenileme öncesi eskimiş koltuk'}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
              <span className="absolute left-4 top-4 rounded-full bg-foreground px-3 py-1 text-xs font-semibold text-background">
                {model ? 'Temsili öncesi' : 'Öncesi'}
              </span>
            </div>

            {/* Handle */}
            <div
              className="absolute inset-y-0 z-10 w-0.5 bg-background"
              style={{ left: `${position}%` }}
            >
              <button
                type="button"
                onKeyDown={onKeyDown}
                onPointerDown={onPointerDown}
                className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full bg-background text-foreground shadow-lg ring-1 ring-border focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                aria-label="Öncesi ve sonrası ayırıcısını sürükleyin"
                role="slider"
                aria-valuenow={Math.round(position)}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <MoveHorizontal className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
      <figcaption className="mt-3 text-sm leading-relaxed text-foreground/80">{caption}</figcaption>
    </figure>
  )
}

export function BeforeAfterSection() {
  return (
    <section
      id="oncesi-sonrasi"
      className="scroll-mt-16 bg-secondary/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Öncesi / Sonrası"
          title="Değişimi Kendiniz Görün"
          description="Koltuk ve sandalye döşeme çalışmalarımızı inceleyin."
          align="center"
        />

        <div className="mx-auto mt-12 max-w-4xl">
          <h3 className="mb-5 text-2xl font-semibold">Koltuk Takımları</h3>
          <Comparison caption="Mor ve çiçek desenli köşe takımını krem rengi döşeme ve aynı kumaştan bir pufla yeniledik." />
          <div className="mt-6">
            <Comparison id={5} caption="Klasikten moderne. Üçlü koltuğun sırt ve kollarındaki düğmeli kapitoneyi kaldırdık. Koltuğu krem rengi kumaşla kaplayıp oturma yüzeyini tek parça hâlinde döşedik." />
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {examples.map(example => <Comparison key={example.id} {...example} />)}
          </div>
          <div className="mt-8 text-center">
            <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(quoteMessage)}`}
              target="_blank" rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-[#e3bf78] bg-[#191714] px-5 py-3 text-sm font-semibold text-[#ffe1a6] hover:bg-[#30291e]">
              <MessageCircle size={18} aria-hidden="true" /> Benim koltuğum için fiyat al
            </a>
          </div>
        </div>
        <section aria-labelledby="sandalye-baslik" className="mx-auto mt-14 max-w-4xl border-t border-border pt-10">
          <h3 id="sandalye-baslik" className="mb-5 text-2xl font-semibold">Sandalyeler</h3>
          <div className="grid gap-6 sm:grid-cols-2">
            <Comparison chair caption="Temsili sandalye yenilemesi. Mor döşemeden bej kumaşa geçişi görmek için kaydırın." />
            {chairModels.map(model => (
              <Comparison key={model.slug} model={model} caption={model.name} />
            ))}
          </div>
        </section>
      </div>
    </section>
  )
}
