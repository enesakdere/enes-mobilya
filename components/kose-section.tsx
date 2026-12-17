'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, MessageCircle, X } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { site } from '@/lib/site'

const views = [
  'Petrol mavisi U köşe takımının genel görünümü',
  'Üç bölümde de açık sandıklar',
  'Pencere önünden uzanan oturma alanı',
  'Karşı açıdan açık sandıklar',
  'Kiremit rengi kırlentler ve köşe birleşimleri',
  'Dikey dikişli sırt ve metal ayaklar',
  'Döşemeli kolçak ve gümüş renkli aksesuar',
]
const src = (n: number) => '/kose/sandikli-u-' + (n + 1) + '.webp'
const message = 'Merhaba, sitenizdeki petrol mavisi sandıklı U köşe takımı için kendi ölçülerime göre fiyat alabilir miyim?'

export function KoseSection() {
  const [active, setActive] = useState(0)
  const modal = useRef<HTMLDialogElement>(null)
  const start = useRef<number | null>(null)
  const move = (step: number) => setActive(i => (i + step + views.length) % views.length)
  const control = 'absolute top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2.5 text-white hover:bg-black/80'

  function gallery(large: boolean) {
    return (
      <div className={'relative overflow-hidden rounded-xl ' + (large ? 'w-[min(96vw,73dvh)]' : 'w-full')}
        onTouchStart={e => { start.current = e.touches[0].clientX }}
        onTouchCancel={() => { start.current = null }}
        onTouchEnd={e => {
          if (start.current === null) return
          const dx = e.changedTouches[0].clientX - start.current
          if (Math.abs(dx) > 45) move(dx < 0 ? 1 : -1)
          start.current = null
        }}>
        <Image src={src(active)} alt={views[active]} width={706} height={850} className="block h-auto w-full" />
        <span aria-live="polite" className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-sm text-white">{active + 1} / {views.length}</span>
        <button type="button" className="absolute right-3 top-3 rounded-full bg-black/60 p-3 text-white"
          aria-label={large ? 'Kapat' : 'Köşe takımı fotoğrafını büyüt'}
          onClick={() => large ? modal.current?.close() : modal.current?.showModal()}>
          {large ? <X size={20} /> : <Maximize2 size={20} />}
        </button>
        <button type="button" aria-label="Önceki fotoğraf" className={control + ' left-2'} onClick={() => move(-1)}><ChevronLeft /></button>
        <button type="button" aria-label="Sonraki fotoğraf" className={control + ' right-2'} onClick={() => move(1)}><ChevronRight /></button>
      </div>
    )
  }

  return (
    <section id="kose-takimi" className="scroll-mt-16 bg-secondary/60 py-16"
      onKeyDown={e => {
        if (e.key === 'ArrowLeft') move(-1)
        if (e.key === 'ArrowRight') move(1)
      }}>
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading align="center" eyebrow="Ölçüye özel imalat" title="Köşe Takımı Uygulamalarımız" />
        <div className="mt-10 grid items-center gap-6 md:grid-cols-2 md:gap-12">
          {gallery(false)}
          <div>
            <h3 className="font-serif text-2xl font-semibold sm:text-3xl">Sandıklı U köşe takımı</h3>
            <p className="mt-3 leading-relaxed text-foreground/80">Bu salonun üç duvarına göre ürettiğimiz petrol mavisi takımda, oturma alanlarının altına sandık yerleştirdik. Dikey dikişli sırt ve kolları kiremit rengi kırlentlerle tamamladık.</p>
            <div className="mt-6 grid grid-cols-7 gap-1.5">
              {views.map((label, i) => (
                <button key={label} type="button" aria-label={label} aria-pressed={i === active} onClick={() => setActive(i)}
                  className={'overflow-hidden rounded-md ' + (i === active ? 'ring-2 ring-gold ring-offset-2' : '')}>
                  <Image src={src(i)} alt="" width={706} height={850} className="w-full" />
                </button>
              ))}
            </div>
            <p className="mt-3 text-sm text-foreground/75" aria-live="polite">{views[active]}</p>
            <a href={'https://wa.me/' + site.whatsapp + '?text=' + encodeURIComponent(message)} target="_blank" rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-gold px-5 text-sm font-semibold text-gold-foreground">
              <MessageCircle size={18} /> WhatsApp’tan fiyat sor
            </a>
          </div>
        </div>
        <CornerModels />
        <dialog ref={modal} aria-label="Köşe takımı fotoğrafları" className="fixed inset-0 m-auto max-w-none rounded-xl bg-transparent backdrop:bg-black/85"
          onClick={e => { if (e.target === e.currentTarget) modal.current?.close() }}>
          {gallery(true)}
        </dialog>
      </div>
    </section>
  )
}

const models = [
  'Altın ayaklı gri U köşe takımı',
  'Pudra tonlarında banklı köşe takımı',
  'Krem fitilli yeşil köşe takımı',
  'Ahşap detaylı bej L köşe',
  'Puflu krem köşe takımı',
  'İki tonlu gri L köşe',
  'Ahşap kol detaylı açık bej köşe',
  'Düğmeli sırt minderli köşe takımı',
  'Berjerli, yuvarlak uçlu köşe takımı',
].map((title, index) => ({ title, image: '/kose/model-' + String(index + 1).padStart(2, '0') + '.webp' }))

function CornerModels() {
  const viewer = useRef<HTMLDialogElement>(null)
  const [current, setCurrent] = useState(0)
  const model = models[current]
  const step = (offset: number) => setCurrent(i => (i + offset + models.length) % models.length)
  const price = (title: string) => (
    <a className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline"
      target="_blank" rel="noopener noreferrer"
      href={'https://wa.me/' + site.whatsapp + '?text=' + encodeURIComponent('Merhaba, sitenizdeki “' + title + '” modeli için kendi ölçülerime göre fiyat alabilir miyim?')}>
      <MessageCircle size={17} /> Fiyat sor
    </a>
  )
  return (
    <div id="kose-modelleri" className="mt-12 scroll-mt-24 border-t border-border pt-8" onKeyDown={e => e.stopPropagation()}>
      <h3 className="font-serif text-2xl font-semibold">Diğer köşe takımlarımız</h3>
      <p className="mt-2 text-sm text-foreground/75">Modellerimizi farklı ev ortamlarında göstermek için görselleri dijital olarak düzenledik.</p>
      <div className="mt-6 grid gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
        {models.map(({ title, image }, i) => (
          <article key={image} className="flex flex-col items-start">
            <button type="button" className="relative aspect-[4/3] w-full overflow-hidden rounded-xl"
              aria-label={title + ' fotoğrafını büyüt'} onClick={() => { setCurrent(i); viewer.current?.showModal() }}>
              <Image src={image} alt={title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                className={i === 8 ? 'object-cover object-[50%_62%]' : 'object-cover'} />
              <span className="absolute bottom-3 right-3 rounded-full bg-black/65 p-2 text-white"><Maximize2 size={16} /></span>
            </button>
            <h4 className="mb-auto mt-3 font-serif text-lg font-semibold">{title}</h4>
            {price(title)}
          </article>
        ))}
      </div>
      <dialog ref={viewer} aria-label="Köşe modelleri" className="fixed inset-0 m-auto w-[94vw] max-w-4xl rounded-xl bg-background text-foreground backdrop:bg-black/85"
        onClick={e => { if (e.target === e.currentTarget) viewer.current?.close() }}
        onKeyDown={e => {
          if (e.key === 'ArrowLeft') step(-1)
          if (e.key === 'ArrowRight') step(1)
        }}>
        <div className="relative h-[min(65dvh,70vw)] bg-black">
          <Image fill src={model.image} alt={model.title} sizes="94vw" className="object-contain" />
          <button type="button" aria-label="Kapat" onClick={() => viewer.current?.close()} className="absolute right-2 top-2 rounded-full bg-black/70 p-3 text-white"><X size={20} /></button>
        </div>
        <div className="flex items-center justify-between gap-2 p-3">
          <button type="button" aria-label="Önceki model" className="p-3" onClick={() => step(-1)}><ChevronLeft /></button>
          <div className="text-center"><p aria-live="polite" className="font-serif font-semibold">{model.title}</p>{price(model.title)}</div>
          <button type="button" aria-label="Sonraki model" className="p-3" onClick={() => step(1)}><ChevronRight /></button>
        </div>
      </dialog>
    </div>
  )
}
