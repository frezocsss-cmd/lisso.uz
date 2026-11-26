import { motion } from 'framer-motion'
import { FiHeart, FiTruck, FiStar } from 'react-icons/fi'
import { usePageMeta } from '../hooks/usePageMeta'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'

const highlights = [
  { icon: FiHeart, title: '5000+ mamnun mijozlar', text: "Mijozlarimiz ishonchi va mamnunligi — brendimizning eng katta kuchi." },
  { icon: FiStar, title: 'Zamonaviy va nafis dizaynlar', text: "Har bir taqinchoq zamonaviy uslub va nafislik uyg'unligida tanlanadi." },
  { icon: FiTruck, title: "O'zbekiston bo'ylab yetkazib berish", text: "Qayerda bo'lishingizdan qat'i nazar, buyurtmangizni yetkazib beramiz." },
]

export default function AboutPage() {
  usePageMeta('Biz haqimizda', "LISSO — nafislik har bir detalda. Bijuteriya va kumush taqinchoqlar brendi.")

  return (
    <div className="py-14 md:py-20">
      <div className="section-shell">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="luxury-eyebrow">Biz haqimizda</p>
            <h1 className="luxury-heading mt-5 text-5xl sm:text-6xl md:text-7xl">
              LISSO — <span className="text-gold">nafislik</span> har bir detalda.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg">
              LISSO — kundalik obrazingizga o'zgacha nafislik qo'shadigan bijuteriya va kumush taqinchoqlar tanlovi.
            </p>
            <p className="mt-4 max-w-xl text-sm leading-8 text-muted sm:text-base">
              Biz har bir detalda go'zallik, sifat va zamonaviy uslubni qadrlaymiz. LISSO taqinchoqlari sizning kundalik va maxsus onlaringizga nafis joziba qo'shish uchun yaratilgan.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -top-4 -right-4 h-24 w-24 rounded-full border border-gold/30" />
            <img
              src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1200&q=80"
              alt="LISSO Jewelry"
              className="h-[420px] w-full rounded-[32px] object-cover sm:h-[520px]"
            />
          </motion.div>
        </div>

        <div className="mt-20">
          <Reveal>
          <SectionHeading
            eyebrow="Qadriyatlarimiz"
            title="Nega mijozlar LISSOni tanlaydi"
            description="Biz uchun har bir mijoz va har bir detal muhim."
          />
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="soft-card rounded-[24px] p-7"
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

        <div className="mt-20 grid gap-4 sm:grid-cols-2">
          <img
            src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=900&q=80"
            alt="LISSO taqinchoqlari"
            loading="lazy"
            className="h-[280px] w-full rounded-[24px] object-cover sm:h-[360px]"
          />
          <img
            src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80"
            alt="LISSO kumush taqinchoqlar"
            loading="lazy"
            className="h-[280px] w-full rounded-[24px] object-cover sm:h-[360px]"
          />
        </div>
      </div>
    </div>
  )
}