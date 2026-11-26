import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { FiInstagram, FiMenu, FiSend, FiX } from 'react-icons/fi'
import { BRAND, NAV_ITEMS } from '../config'

const navLinkClass = ({ isActive }) =>
  `relative py-2 text-sm tracking-[0.08em] transition-colors duration-300 ${
    isActive ? 'text-ink' : 'text-muted hover:text-ink'
  }`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const reduce = useReducedMotion()
  const [prevPath, setPrevPath] = useState(location.pathname)

  if (location.pathname !== prevPath) {
    setPrevPath(location.pathname)
    if (open) setOpen(false)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  return (
    <header
      className="fixed top-0 left-0 z-50 w-full transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(248, 245, 239, 0.88)' : 'rgba(248, 245, 239, 0.72)',
        backdropFilter: `blur(${scrolled ? 24 : 20}px)`,
        WebkitBackdropFilter: `blur(${scrolled ? 24 : 20}px)`,
        borderBottom: '1px solid rgba(185, 154, 98, 0.16)',
        boxShadow: scrolled ? '0 8px 32px rgba(41, 37, 31, 0.06)' : '0 2px 16px rgba(41, 37, 31, 0.03)',
      }}
    >
      <div
        className="section-shell flex items-center justify-between gap-4 transition-all duration-500"
        style={{ height: scrolled ? 68 : 84 }}
      >
        <Link to="/" className="shrink-0" aria-label="LISSO Jewelry bosh sahifa">
          <div className="font-serif text-[1.7rem] leading-none tracking-[0.08em] text-ink md:text-[2rem]">
            LISSO
          </div>
          <div className="mt-0.5 text-[10px] tracking-[0.32em] text-gold uppercase">Jewelry</div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Asosiy navigatsiya">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} className={navLinkClass} end={item.to === '/'}>
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-0 -bottom-px h-px bg-gold"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={BRAND.instagram}
            target="_blank"
            rel="noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(185,154,98,0.2)] text-muted transition hover:border-gold hover:text-gold"
            aria-label="Instagram"
          >
            <FiInstagram />
          </a>
          <a
            href={BRAND.telegramChannel}
            target="_blank"
            rel="noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(185,154,98,0.2)] text-muted transition hover:border-gold hover:text-gold"
            aria-label="Telegram"
          >
            <FiSend />
          </a>
        </div>

        <button
          type="button"
          className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(185,154,98,0.2)] text-ink md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Menyuni yopish' : 'Menyuni ochish'}
          aria-expanded={open}
        >
          <AnimatePresence initial={false} mode="wait">
            <motion.span
              key={open ? 'x' : 'menu'}
              initial={reduce ? false : { opacity: 0, rotate: -45 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, rotate: 45 }}
              transition={{ duration: 0.2 }}
              className="flex"
            >
              {open ? <FiX size={20} /> : <FiMenu size={20} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 top-[68px] z-40 bg-ink/15 backdrop-blur-[2px] md:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel absolute top-[calc(100%+8px)] right-4 left-4 z-50 rounded-[24px] p-5 md:hidden"
            >
              <nav className="flex flex-col gap-1" aria-label="Mobil navigatsiya">
                {NAV_ITEMS.map((item) => {
                  const active = location.pathname === item.to
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={() => setOpen(false)}
                      className={`rounded-xl px-3 py-3 text-[15px] tracking-wide transition ${
                        active ? 'bg-white/70 text-ink border border-line/60' : 'text-muted hover:text-ink'
                      }`}
                      end={item.to === '/'}
                    >
                      {item.label}
                    </NavLink>
                  )
                })}
              </nav>

              <div className="mt-5 grid gap-3">
                <Link
                  to="/catalog"
                  onClick={() => setOpen(false)}
                  className="luxury-btn luxury-btn-primary w-full"
                >
                  Katalogni ko'rish
                </Link>
                <a
                  href={BRAND.telegramChannel}
                  target="_blank"
                  rel="noreferrer"
                  className="luxury-btn luxury-btn-secondary w-full"
                >
                  <FiSend /> Telegram orqali
                </a>
              </div>

              <div className="mt-5 flex items-center gap-3">
                <a
                  href={BRAND.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(185,154,98,0.2)] text-muted"
                  aria-label="Instagram"
                >
                  <FiInstagram />
                </a>
                <a
                  href={BRAND.telegramChannel}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(185,154,98,0.2)] text-muted"
                  aria-label="Telegram"
                >
                  <FiSend />
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}