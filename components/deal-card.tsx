'use client'

import { CreditCard } from 'lucide-react'
import { useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Expand, MessageCircle, Share2, X } from 'lucide-react'
import { formatPrice, site, type Deal } from '@/lib/site'

export function DealCard({ deal }: { deal: Deal }) {
  const [photo, setPhoto] = useState(0)
  const gallery = deal.gallery?.length ? deal.gallery : [deal.image].filter(Boolean)
  const multiple = gallery.length > 1
  const isAres = deal.id === 'krem-gri-koltuk-takimi'
  const anchor = isAres ? 'ares-koltuk-takimi' : deal.id
  const shareText = `${deal.name} · ${deal.price.toLocaleString('tr-TR')} TL\nhttps://www.enesmobilya.com.tr/#${anchor}`
  const titleId = anchor + '-gallery-title'
  const dialog = useRef<HTMLDialogElement>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)
  function step(direction: number) {
    if (multiple) setPhoto(current => (current + direction + gallery.length) % gallery.length)
  }
  const message = `Merhaba, "${deal.name}" (${formatPrice(
    deal.price,
  )}) fırsat ürünü hakkında bilgi almak istiyorum.`
  const waHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    message,
  )}`

  return (
    <article id={anchor} className="scroll-mt-24 group flex flex-col overflow-hidden rounded-xl border border-border bg-card">
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        <Image
          src={deal.gallery?.[photo] || deal.image || '/placeholder.svg'}
          alt={deal.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={`object-cover transition-transform duration-500 group-hover:scale-105 ${
            deal.sold ? 'grayscale' : ''
          }`}
        />

        <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase tracking-wide text-gold-foreground">
          Fırsat
        </span>

        {gallery.length > 0 && (
          <button type="button" aria-label={`${deal.name} fotoğrafını büyüt`} aria-haspopup="dialog"
            onClick={() => dialog.current?.showModal()} className="absolute inset-0 flex items-end justify-end p-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-black/75 px-3 py-2 text-xs font-semibold text-white">
              <Expand size={16} /> Büyüt
            </span>
          </button>
        )}

        {deal.sold && (
          <div className="absolute inset-0 flex items-center justify-center bg-foreground/45">
            <span className="rotate-[-8deg] rounded-md border-2 border-background px-6 py-2 text-2xl font-extrabold uppercase tracking-widest text-background">
              Satıldı
            </span>
          </div>
        )}
      </div>

      {multiple && (
        <div className="flex gap-2 px-5 pt-3">
          {gallery.map((src, index) => (
            <button key={src} type="button" onClick={() => setPhoto(index)}
              aria-label={`${deal.name}, fotoğraf ${index + 1}`} aria-pressed={photo === index}
              className="relative h-12 w-12 overflow-hidden rounded border-2 border-transparent aria-pressed:border-gold">
              <Image src={src} alt="" fill sizes="48px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-lg font-semibold text-card-foreground">
          {deal.name}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground text-pretty">
          {deal.description}
        </p>

        <div className="mt-4 flex items-end gap-2">
          {deal.oldPrice && (
            <span className="text-sm font-medium text-muted-foreground line-through">
              {formatPrice(deal.oldPrice)}
            </span>
          )}
          <span className="text-xl font-bold text-gold">
            {formatPrice(deal.price)}
          </span>
        </div>
        {!deal.sold && (<p className="mt-1 flex items-center gap-2 text-sm"><CreditCard size={18} aria-hidden="true" className="shrink-0 text-gold" /> Kredi kartına taksit imkânı</p>)}

        {!deal.sold && deal.oldPrice !== undefined && deal.oldPrice > deal.price && (
          <p className="mt-1 text-sm font-semibold text-[#85651f]">
            {(deal.oldPrice - deal.price).toLocaleString('tr-TR')} TL avantaj
          </p>
        )}

        {deal.sold ? (
          <span className="mt-4 inline-flex h-11 items-center justify-center rounded-md border border-border bg-secondary px-4 text-sm font-semibold text-muted-foreground">
            Satıldı
          </span>
        ) : (
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp&apos;tan Sor
          </a>
        )}
        {!deal.sold && (
          <a href={`https://wa.me/?text=${encodeURIComponent(shareText)}`} target="_blank" rel="noopener noreferrer"
            aria-label={`${deal.name} ürününü WhatsApp’ta paylaş`}
            className="mt-1 inline-flex min-h-11 items-center justify-center gap-2 self-center rounded px-3 text-sm font-medium hover:underline">
            <Share2 size={16} aria-hidden="true" /> Takımı paylaş
          </a>
        )}
      </div>
      {gallery.length > 0 && (
        <dialog ref={dialog} aria-labelledby={titleId}
          onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}
          onKeyDown={event => {
            if (event.key === 'ArrowRight') step(1)
            if (event.key === 'ArrowLeft') step(-1)
          }}
          className="fixed inset-0 m-auto w-[min(94vw,760px)] max-h-[94dvh] overflow-auto rounded-2xl border border-[#a98a52] bg-[#191714] p-0 text-[#fff8ed] backdrop:bg-black/80">
          <div className="flex items-center justify-between px-4 py-2">
            <h2 id={titleId} className="font-serif text-xl">{deal.name}</h2>
            <button type="button" aria-label="Galeriyi kapat" onClick={() => dialog.current?.close()} className="grid size-11 place-items-center"><X size={22} /></button>
          </div>
          <div className="relative h-[min(62dvh,760px)] touch-pan-y bg-black"
            onTouchStart={event => { touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY } }}
            onTouchCancel={() => { touch.current = null }}
            onTouchEnd={event => {
              if (!touch.current) return
              const dx = event.changedTouches[0].clientX - touch.current.x
              const dy = event.changedTouches[0].clientY - touch.current.y
              touch.current = null
              if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1)
            }}>
            <Image src={gallery[photo]} alt={`${deal.name}, fotoğraf ${photo + 1}`} fill sizes="(max-width: 800px) 94vw, 760px" className="object-contain" />
            {multiple && <>
            <button type="button" aria-label="Önceki fotoğraf" onClick={() => step(-1)} className="absolute left-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-black/65 text-white"><ChevronLeft /></button>
            <button type="button" aria-label="Sonraki fotoğraf" onClick={() => step(1)} className="absolute right-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-black/65 text-white"><ChevronRight /></button>
            </>}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 p-4">
            {multiple && <span aria-live="polite" className="text-sm tabular-nums">{photo + 1} / {gallery.length}</span>}
            {!deal.sold && <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#e3bf78] px-4 text-sm font-semibold text-[#191714]"><MessageCircle size={16} /> {isAres ? "Ares için WhatsApp’tan bilgi al" : "Bu takım için WhatsApp’tan bilgi al"}</a>}
          </div>
        </dialog>
      )}
    </article>
  )
}
