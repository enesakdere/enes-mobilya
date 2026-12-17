'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { Maximize2, X, MessageCircle } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { site } from '@/lib/site'

const work = [['mavi', 'Mavi ve gri U sedir'], ['antrasit', 'Antrasit sedir takımı']]
const ideas = [
  ['cam-balkon', 'Adaçayı yeşili balkon sediri'],
  ['mavi-salon', 'Geniş salon için mavi U sedir'],
  ['krem-vizon', 'Krem ve vizon U sedir'],
]

export function SedirSection() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [detail, setDetail] = useState(false)
  const [photo, setPhoto] = useState(['mavi', work[0][1]])

  function cards(items: string[][], example = false) {
    return items.map(([id, title]) => {
      const key = id === 'antrasit' && detail ? 'detay' : id
      const label = key === 'detay' ? 'Antrasit sedirin kumaş ve gövde detayı' : title
      return (
        <article key={id} className="flex flex-col items-start">
          <button type="button" className="group relative block aspect-square w-full overflow-hidden rounded-xl"
            aria-label={label + ' fotoğrafını büyüt'}
            onClick={() => { setPhoto([key, label]); dialog.current?.showModal() }}>
            <Image src={'/sedir/' + key + '.webp'} alt={label} fill sizes="(max-width: 640px) 95vw, 550px"
              className="object-cover transition-transform motion-safe:group-hover:scale-105" />
            {example && <span className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white">Örnek tasarım</span>}
            <span className="absolute bottom-3 right-3 rounded-full bg-black/65 p-2 text-white"><Maximize2 size={16} /></span>
          </button>
          <h3 className="mt-3 font-serif text-lg font-semibold">{title}</h3>
          {id === 'antrasit' && <button type="button" className="py-2 text-sm underline underline-offset-4"
            onClick={() => setDetail(!detail)}>{detail ? 'Genel görünüme dön' : 'Kumaş ve gövde detayını gör'}</button>}
          <a className="mt-auto inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline"
            href={'https://wa.me/' + site.whatsapp + '?text=' + encodeURIComponent('Merhaba, sitenizdeki “' + title + '” modeli için ölçülerime göre fiyat alabilir miyim?')}
            target="_blank" rel="noopener noreferrer"><MessageCircle size={17} /> Fiyat sor</a>
        </article>
      )
    })
  }

  return (
    <section id="sedir" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-16 sm:px-6">
      <SectionHeading align="center" eyebrow="Ölçüye özel imalat" title="Sedir Üretimlerimiz"
        description="Odanızın ölçülerine göre sedirin yerleşimini, kumaşını ve gövde rengini birlikte seçelim." />
      <div className="mt-10 grid gap-6 sm:grid-cols-2">{cards(work)}</div>
      <div className="mt-6 grid gap-6 md:grid-cols-3">{cards(ideas, true)}</div>
      <dialog ref={dialog} aria-label={photo[1]} className="fixed inset-0 m-auto w-[92vw] max-w-[min(80dvh,800px)] rounded-xl bg-background text-foreground backdrop:bg-black/80"
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
        <Image src={'/sedir/' + photo[0] + '.webp'} width={800} height={800} alt={photo[1]} className="w-full" />
        <button type="button" aria-label="Kapat" className="absolute right-3 top-3 rounded-full bg-black/75 p-3 text-white" onClick={() => dialog.current?.close()}><X size={20} /></button>
      </dialog>
    </section>
  )
}
