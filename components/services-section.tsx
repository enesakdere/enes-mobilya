import {
  Armchair,
  Hammer,
  MessageCircle,
  Ruler,
  Sofa,
  type LucideIcon,
} from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { services, site } from '@/lib/site'

const icons: LucideIcon[] = [Sofa, Armchair, Hammer, Ruler]

function quoteHref(serviceTitle: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    `Merhaba, "${serviceTitle}" hizmeti için fiyat teklifi almak istiyorum.`,
  )}`
}

export function ServicesSection() {
  return (
    <section id="hizmetler" className="scroll-mt-16 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Hizmetlerimiz"
          title="Döşeme ve Özel İmalat"
          description="Fiyat almak için ilgili hizmeti seçip WhatsApp’tan fotoğraf veya ölçü gönderebilirsiniz."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-2">
          {services.map((service, i) => {
            const Icon = icons[i % icons.length]
            return (
              <div
                key={service.title}
                className="flex flex-col gap-4 rounded-xl border border-[#ae8948] bg-[#191714] p-6 shadow-md transition-colors hover:border-[#eed18b]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#30291e] text-[#edcd88]">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="font-serif text-lg font-semibold text-[#f2d59b]">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#e4dfd5] text-pretty">
                  {service.description}
                </p>
                <a
                  href={quoteHref(service.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 rounded-md bg-[#dfbb71] px-4 text-sm font-semibold text-[#171410] hover:bg-[#f2d59b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp’tan fiyat al
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
