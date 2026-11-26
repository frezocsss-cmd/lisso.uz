import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import { FiArrowLeft, FiCheck } from 'react-icons/fi'
import { usePageMeta } from '../hooks/usePageMeta'
import { getProductById, products } from '../data/products'
import { formatPrice } from '../utils/telegram'
import TelegramOrderButton from '../components/TelegramOrderButton'
import OrderForm from '../components/OrderForm'
import ProductCard from '../components/ProductCard'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'

export default function ProductDetailsPage() {
  const { id } = useParams()
  const product = getProductById(id)
  const [activeImg, setActiveImg] = useState(0)

  usePageMeta(
    product ? product.name : 'Mahsulot topilmadi',
    product ? `${product.name} — ${product.material}. LISSO Jewelry.` : 'Mahsulot topilmadi.',
  )

  if (!product) {
    return (
      <div className="section-shell py-20 text-center">
        <h1 className="luxury-heading text-4xl">Mahsulot topilmadi</h1>
        <p className="mt-4 text-muted">Kechirasiz, bu mahsulot mavjud emas.</p>
        <Link to="/catalog" className="luxury-btn luxury-btn-primary mt-8">Katalogga qaytish</Link>
      </div>
    )
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)

  return (
    <div className="py-10 md:py-16">
      <div className="section-shell">
        <Link to="/catalog" className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-gold">
          <FiArrowLeft /> Katalogga qaytish
        </Link>

        <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <div className="overflow-hidden rounded-[28px] border border-line bg-white p-4 sm:p-6">
              <div className="flex h-[320px] items-center justify-center sm:h-[420px] md:h-[520px]">
                <img
                  src={product.images[activeImg]}
                  alt={product.name}
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
            {product.images.length > 1 && (
              <div className="mt-4 flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImg(i)}
                    className={`h-20 w-20 overflow-hidden rounded-2xl border bg-white p-1 transition sm:h-24 sm:w-24 ${
                      activeImg === i ? 'border-gold' : 'border-line'
                    }`}
                  >
                    <img src={img} alt="" className="h-full w-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            {product.badge && (
              <span className="inline-block rounded-full bg-gold/10 px-3 py-1 text-xs font-semibold tracking-[0.1em] text-gold uppercase">
                {product.badge}
              </span>
            )}
            <h1 className="luxury-heading mt-4 text-4xl sm:text-5xl md:text-6xl">{product.name}</h1>
            <p className="mt-3 text-base text-muted">{product.material}</p>

            <div className="mt-5 flex items-end gap-3">
              <span className="font-serif text-4xl text-ink">{formatPrice(product.price)}</span>
              {product.oldPrice && (
                <span className="pb-1 text-lg text-muted line-through">{formatPrice(product.oldPrice)}</span>
              )}
            </div>

            <p className="mt-6 max-w-xl text-sm leading-8 text-muted sm:text-base">{product.description}</p>

            <ul className="mt-6 space-y-3">
              {product.details.map((detail) => (
                <li key={detail} className="flex items-center gap-3 text-sm text-ink">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold/10 text-gold">
                    <FiCheck size={14} />
                  </span>
                  {detail}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <TelegramOrderButton product={product} className="sm:min-w-[220px]" />
              <a href="#order-form" className="luxury-btn luxury-btn-secondary">Batafsil buyurtma</a>
            </div>

            <div id="order-form" className="mt-10 scroll-mt-24">
              <OrderForm product={product} />
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-20">
            <Reveal>
            <SectionHeading
              eyebrow="O'xshash mahsulotlar"
              title="Sizga yoqishi mumkin"
              align="left"
              className="mx-0"
            />
            </Reveal>
            <div className="mt-8 grid grid-cols-2 gap-[10px] sm:gap-4 lg:grid-cols-4">
              {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          </section>
        )}
      </div>

      {/* Mobile fixed CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ivory/95 p-3 backdrop-blur md:hidden">
        <TelegramOrderButton product={product} className="w-full" />
      </div>
      <div className="h-20 md:hidden" />
    </div>
  )
}