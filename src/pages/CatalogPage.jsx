import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { usePageMeta } from '../hooks/usePageMeta'
import { categories, filterProducts } from '../data/products'
import ProductCard from '../components/ProductCard'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'

const sortOptions = [
  { value: 'featured', label: 'Tavsiya etilgan' },
  { value: 'price-asc', label: 'Narx: pastdan yuqoriga' },
  { value: 'price-desc', label: 'Narx: yuqoridan pastga' },
  { value: 'new', label: 'Yangi kelganlar' },
]

export default function CatalogPage() {
  usePageMeta('Katalog', "LISSO Jewelry katalogi — uzuklar, sirg'alar, bilaguzuklar, zanjirlar va kumush taqinchoqlar.")
  const [searchParams, setSearchParams] = useSearchParams()
  const active = searchParams.get('category') || 'all'
  const [sort, setSort] = useState('featured')

  const filtered = useMemo(() => {
    let list = filterProducts(active)
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
    if (sort === 'new') list = [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew))
    return list
  }, [active, sort])

  const onFilter = (id) => {
    if (id === 'all') setSearchParams({})
    else setSearchParams({ category: id })
  }

  return (
    <div className="py-14 md:py-20">
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            eyebrow="Katalog"
            title="Premium taqinchoqlar to'plami"
            description="Har bir detal nafislik bilan tanlangan. O'zingizga mos taqinchoqni toping."
          />
        </Reveal>

        <div className="mt-10 flex flex-col gap-4 md:mt-12 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onFilter(cat.id)}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm transition ${
                  active === cat.id
                    ? 'border-gold bg-gold text-white'
                    : 'border-line bg-white text-muted hover:border-gold/50 hover:text-ink'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <label className="text-sm text-muted" htmlFor="sort">Saralash:</label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-full border border-[rgba(185,154,98,0.2)] bg-[rgba(248,245,239,0.72)] px-4 py-2 text-sm text-ink outline-none backdrop-blur-md focus:border-gold"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-8 text-sm text-muted">{filtered.length} ta mahsulot</div>

        <motion.div
          layout
          className="mt-5 grid grid-cols-2 gap-[10px] sm:gap-4 md:grid-cols-3 xl:grid-cols-4"
        >
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <div className="soft-card mt-8 rounded-[24px] p-10 text-center text-muted">
            Bu kategoriyada hozircha mahsulot topilmadi.
          </div>
        )}
      </div>
    </div>
  )
}