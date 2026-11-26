import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { formatPrice } from '../utils/telegram'
import TelegramOrderButton from './TelegramOrderButton'

export default function ProductCard({ product, index = 0 }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const [hovered, setHovered] = useState(false)
  const canTilt = typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches && !reduce

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 180, damping: 20 })
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 180, damping: 20 })

  function onMove(e) {
    if (!canTilt || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  function onLeave() {
    mx.set(0)
    my.set(0)
    setHovered(false)
  }

  return (
    <motion.article
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: reduce ? 0 : (index % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={!canTilt && !reduce ? { y: -5 } : undefined}
      style={{
        ...(canTilt ? { rotateX, rotateY, transformPerspective: 900 } : {}),
        borderColor: hovered ? 'rgba(185,154,98,0.45)' : 'var(--color-line)',
        boxShadow: hovered ? '0 16px 40px rgba(41,37,31,0.08)' : '0 8px 30px rgba(41,37,31,0.03)',
      }}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={onLeave}
      className="group flex h-full flex-col overflow-hidden rounded-[16px] border bg-white transition-[box-shadow,border-color] duration-300"
    >
        <Link to={`/product/${product.id}`} className="relative block bg-ivory/50 p-2 sm:p-3">
          {product.badge && (
            <span className="absolute top-2 left-2 z-10 rounded-full bg-white/92 px-2.5 py-1 text-[10px] font-semibold tracking-[0.08em] text-gold uppercase shadow-sm sm:top-3 sm:left-3">
              {product.badge}
            </span>
          )}
          <div className="flex h-[130px] items-center justify-center overflow-hidden sm:h-[160px] md:h-[220px]">
            <img
              src={product.images[0]}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-contain transition duration-500 ease-out group-hover:scale-[1.04]"
            />
          </div>
        </Link>

        <div className="flex flex-1 flex-col p-2.5 sm:p-4">
          <Link to={`/product/${product.id}`} className="block">
            <h3 className="line-clamp-2 font-serif text-[13px] leading-snug text-ink sm:text-lg">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1 text-[11px] text-muted sm:text-sm">{product.material}</p>

          <div className="mt-2 flex items-end gap-2 sm:mt-3">
            <span className="text-[14px] font-bold text-ink sm:text-base">{formatPrice(product.price)}</span>
            {product.oldPrice ? (
              <span className="pb-[1px] text-[11px] text-muted line-through sm:text-sm">
                {formatPrice(product.oldPrice)}
              </span>
            ) : null}
          </div>

          <div className="mt-3 sm:mt-4">
            <TelegramOrderButton
              product={product}
              compact
              className="w-full rounded-xl !px-2 !py-2.5 text-[11px] sm:!px-4 sm:!py-3 sm:text-[13px]"
            />
          </div>
        </div>
    </motion.article>
  )
}