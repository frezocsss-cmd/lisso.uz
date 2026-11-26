import { Link } from 'react-router-dom'
import { FiInstagram, FiSend } from 'react-icons/fi'
import { usePageMeta } from '../hooks/usePageMeta'
import { reviews, reviewStats } from '../data/reviews'
import { BRAND } from '../config'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'

const gallery = [
  'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=80',
]

export default function ReviewsPage() {
  usePageMeta('Fikrlar', "LISSO Jewelry mijozlari fikrlari va tajribalari.")

  return (
    <div className="py-14 md:py-20">
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            eyebrow="Mijozlar fikri"
            title="Ishonch bilan tanlangan brend"
            description="LISSO Jewelry mijozlarining tajribasi biz uchun muhim. Siz ham o'z fikringizni Instagram yoki Telegram orqali qoldirishingiz mumkin."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          <div className="soft-card rounded-[24px] p-6 text-center">
            <div className="font-serif text-4xl text-gold">{reviewStats.happyCustomers}</div>
            <p className="mt-2 text-sm text-muted">Mamnun mijozlar</p>
          </div>
          <div className="soft-card rounded-[24px] p-6 text-center">
            <div className="font-serif text-4xl text-gold">{reviewStats.quality}</div>
            <p className="mt-2 text-sm text-muted">Nafis taqinchoqlar</p>
          </div>
          <div className="soft-card rounded-[24px] p-6 text-center">
            <div className="font-serif text-4xl text-gold">UZB</div>
            <p className="mt-2 text-sm text-muted">{reviewStats.delivery}</p>
          </div>
        </div>

        {reviews.length > 0 ? (
          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {reviews.map((review) => (
              <article key={review.id} className="soft-card rounded-[24px] p-6">
                {review.rating ? (
                  <div className="flex gap-1 text-gold" aria-label={`${review.rating} yulduz`}>
                    {'★'.repeat(review.rating)}
                  </div>
                ) : null}
                <p className="mt-4 text-sm leading-7 text-muted">{review.text}</p>
                {review.productImage && (
                  <img src={review.productImage} alt="" loading="lazy" className="mt-4 h-44 w-full rounded-2xl object-cover" />
                )}
                {review.name && <p className="mt-4 font-medium text-ink">{review.name}</p>}
              </article>
            ))}
          </div>
        ) : (
          <div className="soft-card mt-12 rounded-[28px] p-8 text-center md:p-12">
            <p className="luxury-eyebrow">Fikrlar bo'limi</p>
            <h2 className="mt-4 font-serif text-3xl text-ink sm:text-4xl">Haqiqiy mijoz fikrlari tez orada</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
              Biz faqat haqiqiy va tasdiqlangan mijoz fikrlarini joylaymiz. LISSO Jewelry tajribangiz haqida Instagram yoki Telegram orqali fikr qoldiring.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <a href={BRAND.instagram} target="_blank" rel="noreferrer" className="luxury-btn luxury-btn-primary">
                <FiInstagram /> Instagramga o'tish
              </a>
              <a href={BRAND.telegramChannel} target="_blank" rel="noreferrer" className="luxury-btn luxury-btn-secondary">
                <FiSend /> Telegram
              </a>
            </div>
          </div>
        )}

        <div className="mt-16">
          <SectionHeading
            eyebrow="Galereya"
            title="Mijozlar tanlovi"
            description="LISSO taqinchoqlari kundalik obrazlarda qanday nafis ko'rinishini ko'ring."
            align="left"
            className="mx-0"
          />
          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            {gallery.map((src, i) => (
              <div key={src} className="overflow-hidden rounded-[20px] bg-ivory-2">
                <img src={src} alt={`LISSO mijoz galereyasi ${i + 1}`} loading="lazy" className="h-[220px] w-full object-cover sm:h-[280px]" />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 rounded-[32px] bg-ink px-6 py-12 text-center text-white">
          <h2 className="font-serif text-4xl sm:text-5xl">O'zingizga mos taqinchoqni tanlang</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/70">Buyurtma berish uchun katalogga o'ting yoki Telegram orqali bog'laning.</p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/catalog" className="luxury-btn bg-gold text-white hover:bg-[#ad8d55]">Buyurtma berish</Link>
            <a href={BRAND.telegramChannel} target="_blank" rel="noreferrer" className="luxury-btn border border-white/20 text-white hover:border-gold hover:text-gold">Telegram</a>
          </div>
        </div>
      </div>
    </div>
  )
}