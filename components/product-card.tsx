'use client'

import { CreditCard } from 'lucide-react'
import { useRef, useState } from 'react'
import Image from 'next/image'
import { Check, ChevronLeft, ChevronRight, Expand, MessageCircle, Minus, Plus, ShoppingBag, X } from 'lucide-react'
import { useCart } from '@/lib/cart-context'
import { formatPrice, products, site, type Product } from '@/lib/site'

export function ProductCard({ product }: { product: Product }) {
  const photoDialog = useRef<HTMLDialogElement>(null)
  const category = product.id.split('-').pop()
  const gallery = products.filter(item => item.id.endsWith('-' + category))
  const initialIndex = gallery.findIndex(item => item.id === product.id)
  const [photoIndex, setPhotoIndex] = useState(initialIndex)
  const photo = gallery[photoIndex] ?? product
  const touchStart = useRef<{ x: number; y: number } | null>(null)

  function stepPhoto(direction: number) {
    if (gallery.length > 1) {
      setPhotoIndex(index => (index + direction + gallery.length) % gallery.length)
    }
  }

  const { addItem } = useCart()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  const inquiry = `Merhaba, sitenizde ${product.name}’nı gördüm. Ölçüleri ve kumaş seçenekleri hakkında bilgi alabilir miyim?`

  function handleAdd() {
    addItem(product.id, qty)
    setAdded(true)
    setQty(1)
    window.setTimeout(() => setAdded(false), 1500)
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card">
      <button type="button" aria-haspopup="dialog" aria-label={`${product.name} fotoğrafını büyüt`}
        onClick={() => { setPhotoIndex(initialIndex); photoDialog.current?.showModal() }}
        className="relative aspect-[4/3] w-full cursor-zoom-in overflow-hidden bg-secondary focus-visible:outline-offset-[-3px]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full bg-black/75 px-3 py-2 text-xs font-semibold text-white">
          <Expand size={16} aria-hidden="true" /> Büyüt
        </span>
      </button>
      <dialog ref={photoDialog} aria-label={photo.name}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault()
            stepPhoto(event.key === 'ArrowLeft' ? -1 : 1)
          }
        }}
        onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}
        className="fixed inset-0 m-auto w-[min(96vw,1050px)] max-h-[96dvh] overflow-auto rounded-xl border border-[#a98a52] bg-[#191714] p-0 text-[#fff8ed] backdrop:bg-black/80">
        <div className="flex items-center justify-between gap-3 px-4 py-2">
          <span aria-live="polite" className="font-serif text-xl">{photo.name}</span>
          <button type="button" aria-label="Fotoğrafı kapat" onClick={() => photoDialog.current?.close()} className="grid size-11 place-items-center">
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        <div className="relative h-[min(76dvh,800px)] bg-black">
          <div className="absolute inset-0" style={{ touchAction: 'pan-y pinch-zoom' }}
            onTouchStart={event => {
              const touch = event.touches[0]
              touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null
            }}
            onTouchCancel={() => { touchStart.current = null }}
            onTouchEnd={event => {
              const start = touchStart.current
              touchStart.current = null
              if (!start || event.touches.length) return
              const touch = event.changedTouches[0]
              const dx = touch.clientX - start.x
              if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(touch.clientY - start.y)) {
                stepPhoto(dx < 0 ? 1 : -1)
              }
            }}>
            <Image src={photo.image} alt={photo.name} fill sizes="(max-width: 1100px) 96vw, 1050px" className="object-contain" />
          </div>
          {gallery.length > 1 && (<>
            <button type="button" aria-label="Önceki model" onClick={() => stepPhoto(-1)} className="absolute left-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-gold bg-black/80 text-[#ffe1a6]"><ChevronLeft aria-hidden="true" /></button>
            <button type="button" aria-label="Sonraki model" onClick={() => stepPhoto(1)} className="absolute right-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-gold bg-black/80 text-[#ffe1a6]"><ChevronRight aria-hidden="true" /></button>
          </>)}
        </div>
      </dialog>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-lg font-semibold text-card-foreground">
          {product.name}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground text-pretty">
          {product.description}
        </p>

        <p className="mt-4 text-xl font-bold text-foreground">
          {formatPrice(product.price)}
        </p>
        <p className="mt-1 flex items-center gap-2 text-sm"><CreditCard size={18} aria-hidden="true" className="shrink-0 text-gold" /> Kredi kartına taksit imkânı</p>

        {product.id.endsWith('-takim') && (
          <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(inquiry)}`}
            target="_blank" rel="noopener noreferrer" aria-label={`${product.name} hakkında WhatsApp’tan bilgi al`}
            className="inline-flex min-h-11 items-center gap-2 self-start rounded-sm text-sm font-semibold text-foreground underline decoration-gold underline-offset-4 hover:decoration-current">
            <MessageCircle size={16} aria-hidden="true" /> Bu takımı sor
          </a>
        )}

        <div className="mt-4 flex items-center gap-3">
          <div className="flex items-center rounded-md border border-border">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="inline-flex h-10 w-10 items-center justify-center text-foreground transition-colors hover:bg-secondary disabled:opacity-40"
              aria-label="Adet azalt"
              disabled={qty <= 1}
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>
            <span
              className="w-8 text-center text-sm font-semibold tabular-nums"
              aria-live="polite"
            >
              {qty}
            </span>
            <button
              type="button"
              onClick={() => setQty((q) => q + 1)}
              className="inline-flex h-10 w-10 items-center justify-center text-foreground transition-colors hover:bg-secondary"
              aria-label="Adet artır"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {added ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                Eklendi
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                Sepete Ekle
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  )
}
