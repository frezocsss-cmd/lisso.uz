import { useState } from 'react'
import { FiSend } from 'react-icons/fi'
import { openTelegramOrder } from '../utils/telegram'

export default function OrderForm({ product }) {
  const [form, setForm] = useState({ name: '', phone: '', username: '', quantity: 1, note: '' })

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    openTelegramOrder({ product, ...form })
  }

  const fieldClass =
    'w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-gold'

  return (
    <form onSubmit={onSubmit} className="soft-card rounded-[24px] p-5 sm:p-6">
      <p className="luxury-eyebrow">Buyurtma ma'lumotlari</p>
      <h3 className="mt-3 font-serif text-3xl text-ink">Tez buyurtma</h3>
      <p className="mt-2 text-sm leading-6 text-muted">
        Ma'lumotlarni kiriting — Telegram orqali tayyor xabar ochiladi.
      </p>

      <div className="mt-5 grid gap-3">
        <input name="name" value={form.name} onChange={onChange} placeholder="Ismingiz" className={fieldClass} />
        <input name="phone" value={form.phone} onChange={onChange} placeholder="Telefon raqam" className={fieldClass} />
        <input name="username" value={form.username} onChange={onChange} placeholder="Telegram username" className={fieldClass} />
        <input name="quantity" type="number" min="1" value={form.quantity} onChange={onChange} placeholder="Miqdor" className={fieldClass} />
        <textarea name="note" value={form.note} onChange={onChange} placeholder="Qo'shimcha izoh" rows="3" className={fieldClass} />
      </div>

      <button type="submit" className="luxury-btn luxury-btn-primary mt-5 w-full">
        <FiSend /> Telegramda yuborish
      </button>
    </form>
  )
}