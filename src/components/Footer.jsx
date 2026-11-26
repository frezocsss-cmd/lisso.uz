import { Link } from 'react-router-dom'
import { FiInstagram, FiSend } from 'react-icons/fi'
import { BRAND, NAV_ITEMS } from '../config'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ivory-2/50">
      <div className="section-shell grid gap-10 py-14 md:grid-cols-[1.2fr_0.8fr_0.8fr] md:py-16">
        <div>
          <div className="font-serif text-4xl tracking-[0.08em] text-ink">LISSO</div>
          <div className="mt-1 text-[11px] tracking-[0.32em] text-gold uppercase">Jewelry</div>
          <p className="mt-5 max-w-sm text-sm leading-7 text-muted">{BRAND.description}</p>
          <div className="mt-6 flex gap-3">
            <a
              href={BRAND.instagram}
              target="_blank"
              rel="noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-muted transition hover:border-gold hover:text-gold"
              aria-label="Instagram"
            >
              <FiInstagram />
            </a>
            <a
              href={BRAND.telegramChannel}
              target="_blank"
              rel="noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-muted transition hover:border-gold hover:text-gold"
              aria-label="Telegram"
            >
              <FiSend />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">Sahifalar</h3>
          <ul className="mt-5 space-y-3">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-sm text-muted transition hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">Aloqa</h3>
          <ul className="mt-5 space-y-3 text-sm text-muted">
            <li>O'zbekiston bo'ylab yetkazib berish</li>
            <li>Buyurtmalar Telegram orqali</li>
            <li>
              <a href={BRAND.instagram} target="_blank" rel="noreferrer" className="hover:text-gold">
                {BRAND.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line/70 py-5">
        <div className="section-shell flex flex-col gap-2 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {BRAND.name}. Barcha huquqlar himoyalangan.</p>
          <p>Kichik detallar — qimmat ko'rinish.</p>
        </div>
      </div>
    </footer>
  )
}