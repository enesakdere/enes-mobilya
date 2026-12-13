export const site = {
  name: 'Enes Mobilya',
  slogan: 'Eskisini Yeniliyor, Evinize Değer Katıyoruz.',
  phoneDisplay: '0536 509 81 90',
  phoneTel: '+905365098190',
  whatsapp: '905365098190',
  email: 'info@enesmobilya.com.tr',
  address: 'Gaziosmanpaşa, Sarı Cami Sk. 74/b, 42020 Karatay/Konya',
  hours: 'Pazartesi - Cumartesi 08:30 - 19:30 · Pazar kapalı',
}

export type Product = {
  id: string
  name: string
  description: string
  price: number
  image: string
}

export const products: Product[] = [
   
  {
  id: 'mira-takim',
  name: 'Mira Koltuk Takımı',
  description: 'Mira model koltuk takımı.',
  price: 92000,
  image: '/products/CD474463-711C-4621-8D5C-E06378C7F2C4.png',
},
{
  id: 'mira-kanepe',
  name: 'Mira Kanepe',
  description: 'Mira model kanepe.',
  price: 36500,
  image: '/products/40527798-4DFE-41F8-87C5-B06B93C97E32.png',
},
{
  id: 'mira-berjer',
  name: 'Mira Berjer',
  description: 'Mira model berjer.',
  price: 13800,
  image: '/products/9E24B621-3B67-4232-96B5-22100F485D3D.png',
},
{
  id: 'damla-takim',
  name: 'Damla Koltuk Takımı',
  description: 'Damla model koltuk takımı.',
  price: 92000,
  image: '/products/B7CA7BFA-48F1-4513-8552-70B5EE763B5E.png',
},
{
  id: 'damla-kanepe',
  name: 'Damla Kanepe',
  description: 'Damla model kanepe.',
  price: 36500,
  image: '/products/E642FE72-3B88-4DFB-99F4-3F2CA8A99066.png',
},
{
  id: 'damla-berjer',
  name: 'Damla Berjer',
  description: 'Damla model berjer.',
  price: 13800,
  image: '/products/9E24B621-3B67-4232-96B5-22100F485D3D.png',

  },
{
  id: 'atlantik-takim',
  name: 'Atlantik Koltuk Takımı',
  description: 'Atlantik model koltuk takımı.',
  price: 92000,
  image: '/products/5D72A37A-4D9A-4232-A37B-D4BB0096CC81.png',
},
{
  id: 'atlantik-kanepe',
  name: 'Atlantik Kanepe',
  description: 'Atlantik model kanepe.',
  price: 36500,
  image: '/products/59AEA33A-1EF7-4C26-BDA9-010858C6D6A3.png',
},
{
  id: 'atlantik-berjer',
  name: 'Atlantik Berjer',
  description: 'Atlantik model berjer.',
  price: 13800,
  image: '/products/2EEBE324-1068-4261-B1EA-F42504A1DF29.png',
    
  },

  {
  id: 'zenhart-takim',
  name: 'Zenhart Koltuk Takımı',
  description: 'Zenhart model koltuk takımı.',
  price: 92000,
  image: '/products/2FCA6F29-1B4E-4EC3-903B-EBD17CB34CD0.png',
},
{
  id: 'zenhart-kanepe',
  name: 'Zenhart Kanepe',
  description: 'Zenhart model kanepe.',
  price: 36500,
  image: '/products/34ECEFA5-0573-480C-9E00-81B419EDEDB4.png',
},
{
  id: 'zenhart-berjer',
  name: 'Zenhart Berjer',
  description: 'Zenhart model berjer.',
  price: 13800,
  image: '/products/610708C6-EBBF-4524-AB4A-F67F8D5A0C30.png',
},  
 {
    
  id: 'bohem-takim',
  name: 'Bohem Koltuk Takımı',
  description: 'Bohem model koltuk takımı.',
  price: 84000,
  image: '/products/89C5C981-571B-409D-97ED-82A55461B3C6.png',
},
{
  id: 'bohem-kanepe',
  name: 'Bohem Kanepe',
  description: 'Bohem model kanepe.',
  price: 33500,
  image: '/products/DA3C8231-B456-47D8-9099-C41E75A4748A.png',
},
{
  id: 'bohem-berjer',
  name: 'Bohem Berjer',
  description: 'Bohem model berjer.',
  price: 12650,
  image: '/products/18CA22C0-75C1-4BB7-B4B8-34F6A48F45E1.png',
},

  {
    id: 'porto-takim',
    name: 'Porto Koltuk Takımı',
    description: 'Porto model koltuk takımı.',
    price: 89000,
image: '/products/19CF6132-93C0-4796-A195-41B8FA1EF1CC.png',
  },
  {
    id: 'porto-kanepe',
    name: 'Porto Kanepe',
    description: 'Porto model kanepe.',
    price: 35000,
image: '/products/294C8DAA-EE44-4A34-8C28-AE563A80F651.png',
  },
  {
    id: 'porto-berjer',
    name: 'Porto Berjer',
    description: 'Porto model berjer.',
    price: 13800,
image: '/products/88159513-4F0D-4E8B-AA95-15FC8E267CF1.png',
  },
]

export type Deal = {
  id: string
  name: string
  description: string
  oldPrice?: number
  price: number
  image: string
  gallery?: string[]
  sold?: boolean
}


  
  export const deals: Deal[] = [
  {
    id: 'bordo-pudra-kapitone',
    name: 'Bordo ve Pudra Kapitone Koltuk Takımı',
    description: 'Az kullanılmış, çok temiz iki kanepe ve iki berjerle salonunuzu bordo ve pudranın şık uyumuyla yenileyin.',
    oldPrice: 95000,
    price: 40000,
    image: '/deals/bordo-pudra-1.webp',
    gallery: [
      '/deals/bordo-pudra-1.webp',
      '/deals/bordo-pudra-2.webp',
      '/deals/bordo-pudra-3.webp',
      '/deals/bordo-pudra-4.webp',
    ],
  },
  {
    id: 'krem-gri-koltuk-takimi',
    name: 'Ares Koltuk Takımı',
    description: 'İki krem kanepe ve iki gri berjerden oluşan dört parçalı takım.',
    oldPrice: 110000,
    price: 85000,
    image: '/deals/krem-gri-2.webp',
    gallery: ['/deals/krem-gri-2.webp', '/deals/krem-gri-1.webp', '/deals/krem-gri-3.webp', '/deals/krem-gri-4.webp'],
  },
  {
    id: 'firsat-koltuk-takimi',
    name: 'Fırsat Koltuk Takımı',
    description: '3+3+1+1 modern koltuk takımı. Sınırlı stok.',
    oldPrice: 92000,
    price: 59999,
    image: '/deals/B1BEE287-4056-4573-9AB3-722B4A34B86F.png',
  },
]

export const services = [
  {
    title: 'Koltuk Yüzü ve Sünger Değişimi',
    description: 'Takımınızın kumaşını değiştiriyor, isterseniz çöken oturum süngerlerini de yeniliyoruz.',
  },
  {
    title: 'Sandalye ve Berjer Döşeme',
    description: 'Sandalyelerinizin ve berjerlerinizin oturumunu ve sırtını seçtiğiniz kumaşla kaplıyoruz.',
  },
  {
    title: 'Köşe Takımına Dönüşüm',
    description: 'Çekyatlarınızı veya üçlü koltuklarınızı odanızın ölçüsüne uygun bir köşe takımına dönüştürüyoruz.',
  },
  {
    title: 'Özel Ölçü Sedir ve Köşe',
    description: 'Balkon, mutfak ve salon için ölçüye göre sandıklı sedir ve köşe takımı üretiyoruz.',
  },
]

export type Faq = {
  question: string
  answer: string
}

export const faqs: Faq[] = [
  {
    question: 'Ücretsiz keşif ve fiyat teklifi veriyor musunuz?',
    answer:
      'Evet. Konya içinde adresinize gelerek ücretsiz keşif yapıyor, işin kapsamına göre net fiyat teklifi sunuyoruz. Dilerseniz fotoğraf göndererek WhatsApp üzerinden de ön fiyat alabilirsiniz.',
  },
  {
    question: 'Koltuk döşeme veya yenileme işi ne kadar sürüyor?',
    answer:
      'Standart bir koltuk takımı döşemesi genellikle 3-5 iş günü içinde tamamlanır. Süre; kumaş seçimi, sünger değişimi ve işin yoğunluğuna göre değişebilir. Kesin süreyi keşif sonrası paylaşıyoruz.',
  },
  {
    question: 'Eski mobilyamı yenilemek mi yoksa yenisini almak mı daha mantıklı?',
    answer:
      'Sağlam iskeletli mobilyalarda yenileme, sıfır almaya göre çoğu zaman daha ekonomiktir ve alıştığınız konforu korur. Keşif sırasında mobilyanızın durumunu değerlendirip size en uygun seçeneği dürüstçe öneriyoruz.',
  },
  {
    question: 'Kumaş ve renk seçeneklerini nasıl görebilirim?',
    answer:
      'Atölyemizde geniş bir kumaş ve renk kataloğu bulunuyor. Keşif sırasında örnekleri yerinde görebilir, mekânınıza en uygun dokuyu birlikte seçebiliriz.',
  },
  {
    question: 'İkinci el ve fırsat ürünleri garantili mi?',
    answer:
      'Fırsat ve ikinci el ürünlerimiz atölyemizde kontrol edilip bakımı yapıldıktan sonra satışa sunulur. Ürünün durumu ve detayları hakkında WhatsApp’tan net bilgi veriyoruz.',
  },
  {
    question: 'Teslimat ve nakliye yapıyor musunuz?',
    answer:
      'Konya içinde teslimat ve montaj desteği sağlıyoruz. Nakliye koşullarını ürün ve adrese göre keşif sırasında netleştiriyoruz.',
  },
]

export function formatPrice(value: number): string {
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
    maximumFractionDigits: 0,
  }).format(value)
}
