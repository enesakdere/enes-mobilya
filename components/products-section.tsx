'use client'

import { useState } from 'react'
import { MapPin } from 'lucide-react'
import { ProductCard } from '@/components/product-card'
import { SectionHeading } from '@/components/section-heading'
import { products, site } from '@/lib/site'

const directions = new URLSearchParams({
  api: '1',
  destination: `${site.name}, ${site.address}`,
  destination_place_id: 'ChIJ6an796WF0BQRd19DVVbxwV0',
})

const filters = [
  { value: 'all', label: 'Tümü' },
  { value: 'takim', label: 'Koltuk Takımları' },
  { value: 'kanepe', label: 'Kanepeler' },
  { value: 'berjer', label: 'Berjerler' },
]

export function ProductsSection() {
  const [selected, setSelected] = useState('takim')
  const visibleProducts = selected === 'all'
    ? products
    : products.filter(product => product.id.endsWith('-' + selected))

  return (
    <section id="urunler" className="scroll-mt-16 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Ürünler"
          title="Satıştaki Mobilyalar"
          description="Beğendiğiniz ürünü sepete ekleyin, siparişinizi WhatsApp üzerinden kolayca tamamlayın."
        />

        <div role="group" aria-label="Ürün kategorisi" className="mt-8 flex flex-wrap gap-2">
          {filters.map(({ value, label }) => (
            <button key={value} type="button" aria-pressed={selected === value} aria-controls="urun-listesi"
              onClick={() => setSelected(value)}
              className="min-h-11 rounded-full border border-[#ad915a] px-4 text-sm font-semibold text-foreground hover:border-[#866a35] focus-visible:outline-2 focus-visible:outline-offset-2 aria-pressed:bg-[#191714] aria-pressed:text-[#ffe1a6]">
              {label}
            </button>
          ))}
        </div>
        <div id="urun-listesi" className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <aside id="magaza" aria-label="Mağazamız" className="mt-8 flex scroll-mt-24 flex-col gap-3 rounded-xl border border-[#ad915a] bg-secondary/40 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-serif text-xl font-semibold">Kumaşı ve rengi mağazamızda görün</p>
            <p className="mt-1 text-sm text-muted-foreground">Gaziosmanpaşa, Karatay / Konya</p>
          </div>
          <a href={`https://www.google.com/maps/dir/?${directions}`} target="_blank" rel="noopener noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-md border border-[#cba65d] bg-[#191714] px-5 text-sm font-semibold text-[#ffe1a6] hover:bg-[#30291e]">
            <MapPin size={17} aria-hidden="true" /> Yol tarifi al
          </a>
        </aside>
      </div>
    </section>
  )
}
