import { FiInstagram, FiSend, FiMapPin, FiPackage } from 'react-icons/fi'
import { usePageMeta } from '../hooks/usePageMeta'
import { BRAND } from '../config'
import SectionHeading from '../components/SectionHeading'
import OrderForm from '../components/OrderForm'
import Reveal from '../components/Reveal'

export default function ContactPage() {
  usePageMeta('Aloqa', "LISSO Jewelry bilan bog'laning — Telegram va Instagram orqali buyurtma bering.")

  return (
    <div className="py-14 md:py-20">
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            eyebrow="Aloqa"
            title="Biz bilan bog'laning"
            description="Buyurtma berish yoki savollaringiz bo'lsa, Telegram orqali yozing. Sizga mamnuniyat bilan yordam beramiz."
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div>
            <div className="soft-card rounded-[24px] p-6 sm:p-8">
              <h2 className="font-serif text-3xl text-ink">Aloqa ma'lumotlari</h2>
              <div className="mt-6 space-y-5">
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold"><FiSend /></div>
                  <div>
                    <p className="font-medium text-ink">Telegram</p>
                    <a href={BRAND.telegramChannel} target="_blank" rel="noreferrer" className="text-sm text-muted hover:text-gold">
                      Buyurtmalar Telegram orqali qabul qilinadi
                    </a>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold"><FiInstagram /></div>
                  <div>
                    <p className="font-medium text-ink">Instagram</p>
                    <a href={BRAND.instagram} target="_blank" rel="noreferrer" className="text-sm text-muted hover:text-gold">
                      {BRAND.instagramHandle}
                    </a>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold"><FiMapPin /></div>
                  <div>
                    <p className="font-medium text-ink">Manzil</p>
                    <p className="text-sm text-muted">Uzbekistan</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold"><FiPackage /></div>
                  <div>
                    <p className="font-medium text-ink">Yetkazib berish</p>
                    <p className="text-sm text-muted">O'zbekiston bo'ylab yetkazib berish mavjud</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={BRAND.telegramChannel} target="_blank" rel="noreferrer" className="luxury-btn luxury-btn-primary">
                  <FiSend /> Telegram orqali yozish
                </a>
                <a href={BRAND.instagram} target="_blank" rel="noreferrer" className="luxury-btn luxury-btn-secondary">
                  <FiInstagram /> Instagram
                </a>
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-[24px]">
              <img
                src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=1200&q=80"
                alt="LISSO Jewelry"
                loading="lazy"
                className="h-[260px] w-full object-cover"
              />
            </div>
          </div>

          <div>
            <OrderForm product={null} />
          </div>
        </div>
      </div>
    </div>
  )
}