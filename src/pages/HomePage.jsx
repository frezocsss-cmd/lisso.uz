import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { FiArrowRight, FiTruck, FiHeart, FiStar, FiShield } from 'react-icons/fi'
import { usePageMeta } from '../hooks/usePageMeta'
import { products } from '../data/products'
import { reviews, reviewStats } from '../data/reviews'
import { BRAND } from '../config'
import ProductCard from '../components/ProductCard'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import CountUp from '../components/CountUp'

const categories = [
  { name: 'Uzuklar', filter: 'rings', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80' },
  { name: 'Bilaguzuklar', filter: 'bracelets', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80' },
  { name: "Sirg'alar", filter: 'earrings', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80' },
  { name: 'Zanjirlar', filter: 'necklaces', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80' },
  { name: 'Komplektlar', filter: 'sets', image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=900&q=80' },
  { name: 'Kumush taqinchoqlar', filter: 'silver', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80' },
]

const whyItems = [
  { icon: FiHeart, title: '5000+ mamnun mijoz', text: "Mijozlarimiz ishonchi — biz uchun eng katta qadriyat." },
  { icon: FiStar, title: 'Premium dizaynlar', text: "Har bir taqinchoq nafislik va zamonaviy uslub bilan tanlanadi." },
  { icon: FiShield, title: 'Sifatli mahsulotlar', text: "Tanlovimizda ko'rinish va sifat muvozanatiga alohida e'tibor beriladi." },
  { icon: FiTruck, title: "O'zbekiston bo'ylab", text: "Buyurtmangizni qulay tarzda yetkazib berish xizmati mavjud." },
]

const instaImages = [
  'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=700&q=80',
]

export default function HomePage() {
  usePageMeta('Bosh sahifa', "LISSO Jewelry — nafis bijuteriya va kumush taqinchoqlar. O'zbekiston bo'ylab yetkazib berish.")
  const bestsellers = products.filter((p) => p.isBestseller).slice(0, 4)
  const reduce = useReducedMotion()
  const headline = ['Har', 'bir', 'detalda']

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ivory">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(185,154,98,0.16),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(185,154,98,0.1),transparent_30%)]" />
        {!reduce && (
          <>
            <motion.div className="absolute top-24 right-[12%] h-20 w-20 rounded-full border border-gold/20" animate={{ y: [0, -12, 0], rotate: [0, 8, 0] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }} />
            <motion.div className="absolute bottom-24 left-[8%] h-3 w-3 rounded-full bg-gold/30" animate={{ y: [0, -16, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} />
          </>
        )}
        <div className="section-shell grid min-h-[calc(100svh-84px)] items-center gap-10 py-12 md:grid-cols-2 md:py-16">
          <div className="relative z-10">
            <motion.p className="luxury-eyebrow" initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              LISSO Jewelry · Uzbekistan
            </motion.p>
            <h1 className="luxury-heading mt-5 max-w-xl text-5xl sm:text-6xl md:text-7xl">
              {headline.map((word, i) => (
                <motion.span
                  key={word}
                  className="mr-[0.22em] inline-block"
                  initial={reduce ? false : { opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.08 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  {word}
                </motion.span>
              ))}
              <motion.span
                className="inline-block text-gold"
                initial={reduce ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                nafislik.
              </motion.span>
            </h1>
            <motion.p
              className="mt-6 max-w-lg text-base leading-8 text-muted sm:text-lg"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Sizning uslubingizga o'zgacha joziba qo'shadigan zargarlik buyumlari.
            </motion.p>
            <motion.div
              className="mt-8 flex flex-col gap-3 sm:flex-row"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Link to="/catalog" className="luxury-btn luxury-btn-primary group">
                Katalogni ko'rish <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <a href={BRAND.telegramChannel} target="_blank" rel="noreferrer" className="luxury-btn luxury-btn-secondary">
                Buyurtma berish
              </a>
            </motion.div>
            <motion.div
              className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-line/70 pt-6"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.65 }}
            >
              <div>
                <div className="font-serif text-2xl text-ink"><CountUp value="5000" suffix="+" /></div>
                <div className="text-xs text-muted">Mamnun mijoz</div>
              </div>
              <div>
                <div className="font-serif text-2xl text-ink">Premium</div>
                <div className="text-xs text-muted">Tanlov</div>
              </div>
              <div>
                <div className="font-serif text-2xl text-ink">UZB</div>
                <div className="text-xs text-muted">Yetkazib berish</div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-[40px] border border-gold/20" />
            <motion.div
              animate={reduce ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="relative overflow-hidden rounded-[32px] bg-ivory-2"
            >
              <img
                src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1200&q=80"
                alt="LISSO Jewelry taqinchoqlari"
                className="h-[420px] w-full object-cover sm:h-[520px] md:h-[640px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/15 via-transparent to-transparent" />
            </motion.div>
            <motion.div
              animate={reduce ? undefined : { y: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="glass-panel absolute -bottom-4 -left-2 rounded-2xl px-5 py-4 sm:-left-6"
            >
              <p className="font-serif text-2xl text-ink">Kumush & Bijuteriya</p>
              <p className="text-xs tracking-[0.15em] text-gold uppercase">Elegant collection</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 md:py-24">
        <div className="section-shell">
          <Reveal>
          <SectionHeading
            eyebrow="Kategoriyalar"
            title="O'zingizga mos taqinchoqni toping"
            description="Har bir kategoriya sizning uslubingizni nafis detalllar bilan to'ldirish uchun tanlangan."
          />
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
              >
                <Link
                  to={`/catalog?category=${cat.filter}`}
                  className="group relative block overflow-hidden rounded-[20px] bg-ivory-2"
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="h-[180px] w-full object-cover transition duration-700 group-hover:scale-[1.04] sm:h-[260px]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/5 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <h3 className="font-serif text-2xl text-white sm:text-3xl">{cat.name}</h3>
                    <span className="mt-1 inline-flex items-center gap-1 text-xs tracking-[0.12em] text-white/80 uppercase">
                      Ko'rish <FiArrowRight />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="bg-ivory-2/50 py-20 md:py-24">
        <div className="section-shell">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal className="md:flex-1">
            <SectionHeading
              eyebrow="Bestsellerlar"
              title="Eng ko'p tanlangan taqinchoqlar"
              description="Mijozlarimiz eng ko'p tanlagan nafis va zamonaviy modellar."
              align="left"
              className="mx-0"
            />
            </Reveal>
            <Link to="/catalog?category=bestseller" className="luxury-btn luxury-btn-secondary self-start">
              Barchasini ko'rish
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-[10px] sm:gap-4 lg:grid-cols-4">
            {bestsellers.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="py-20 md:py-24">
        <div className="section-shell">
          <Reveal>
          <SectionHeading
            eyebrow="Nega LISSO?"
            title="Ishonch va nafislik uyg'unligi"
            description="LISSO Jewelry — sifat, dizayn va mijozga e'tibor birlashgan brend."
          />
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {whyItems.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="soft-card rounded-[24px] p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/10 text-gold">
                  <item.icon size={20} />
                </div>
                <h3 className="mt-5 font-serif text-2xl text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews preview */}
      <section className="bg-ivory-2/50 py-20 md:py-24">
        <div className="section-shell">
          <Reveal>
          <SectionHeading
            eyebrow="Mijozlar fikri"
            title="5000+ mijoz ishonchi"
            description="LISSO Jewelry'ni tanlagan mijozlarimiz tajribasi va fikrlari biz uchun muhim."
          />
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {reviews.length > 0 ? (
              reviews.slice(0, 3).map((review) => (
                <div key={review.id} className="soft-card rounded-[24px] p-6">
                  <div className="flex gap-1 text-gold">{'★'.repeat(review.rating || 5)}</div>
                  <p className="mt-4 text-sm leading-7 text-muted">{review.text}</p>
                  {review.name && <p className="mt-4 font-medium text-ink">{review.name}</p>}
                </div>
              ))
            ) : (
              <>
                <div className="soft-card rounded-[24px] p-6">
                  <div className="font-serif text-4xl text-gold">{reviewStats.happyCustomers}</div>
                  <p className="mt-3 text-sm leading-7 text-muted">Mamnun mijozlar LISSO taqinchoqlarini tanlab kelmoqda.</p>
                </div>
                <div className="soft-card rounded-[24px] p-6">
                  <div className="font-serif text-4xl text-gold">Premium</div>
                  <p className="mt-3 text-sm leading-7 text-muted">Nafis dizayn va sifatli ko'rinish — har bir detalda seziladi.</p>
                </div>
                <div className="soft-card rounded-[24px] p-6">
                  <div className="font-serif text-4xl text-gold">UZB</div>
                  <p className="mt-3 text-sm leading-7 text-muted">O'zbekiston bo'ylab yetkazib berish va Telegram orqali qulay buyurtma.</p>
                </div>
              </>
            )}
          </div>
          <div className="mt-8 text-center">
            <Link to="/reviews" className="luxury-btn luxury-btn-secondary">
              Barcha fikrlarni ko'rish
            </Link>
          </div>
        </div>
      </section>

      {/* Instagram */}
      <section className="py-20 md:py-24">
        <div className="section-shell">
          <Reveal>
          <SectionHeading
            eyebrow="Instagram"
            title={BRAND.instagramHandle}
            description="Yangi kolleksiyalar, obrazlar va mijozlarimiz tanlovlari bilan tanishing."
          />
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {instaImages.map((src, i) => (
              <a
                key={src}
                href={BRAND.instagram}
                target="_blank"
                rel="noreferrer"
                className="group overflow-hidden rounded-[18px] bg-ivory-2"
              >
                <img
                  src={src}
                  alt={`LISSO Jewelry Instagram ${i + 1}`}
                  loading="lazy"
                  className="h-[160px] w-full object-cover transition duration-500 group-hover:scale-[1.05] sm:h-[200px]"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 pb-20 md:pb-24">
        <Reveal>
        <div className="section-shell overflow-hidden rounded-[32px] bg-ink px-6 py-14 text-center text-white md:px-10 md:py-20">
          <p className="text-xs tracking-[0.28em] text-gold-soft uppercase">LISSO Jewelry</p>
          <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl leading-tight sm:text-5xl md:text-6xl">
            Go'zallik kichik detallardan boshlanadi.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
            O'zingizga mos taqinchoqni tanlang va obrazingizga nafis joziba qo'shing.
          </p>
          <Link to="/catalog" className="luxury-btn mt-8 bg-gold text-white hover:bg-[#ad8d55]">
            O'z buyumingizni tanlang
          </Link>
        </div>
        </Reveal>
      </section>
    </div>
  )
}