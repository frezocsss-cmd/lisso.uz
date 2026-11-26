import { BRAND } from '../config'

export function formatPrice(value) {
  return `${new Intl.NumberFormat('uz-UZ').format(value)} so'm`
}

export function buildProductUrl(productId) {
  const origin = typeof window !== 'undefined' ? window.location.origin : ''
  return `${origin}/product/${productId}`
}

export function buildOrderMessage({ product, name, phone, username, quantity, note }) {
  const lines = [
    'Assalomu alaykum! ✨',
    '',
    "LISSO Jewelry'dan buyurtma bermoqchiman.",
    '',
  ]

  if (product) {
    lines.push(`💎 Mahsulot: ${product.name}`)
    lines.push(`💰 Narxi: ${formatPrice(product.price)}`)
    if (product.material) lines.push(`📦 Material: ${product.material}`)
    lines.push(`🔗 Mahsulot: ${buildProductUrl(product.id)}`)
  }

  if (quantity && Number(quantity) > 1) {
    lines.push(`🔢 Miqdor: ${quantity}`)
  }

  if (name || phone || username || note) {
    lines.push('')
    lines.push("👤 Mijoz ma'lumotlari:")
    if (name) lines.push(`Ism: ${name}`)
    if (phone) lines.push(`Telefon: ${phone}`)
    if (username) lines.push(`Telegram: ${username}`)
    if (note) lines.push(`Izoh: ${note}`)
  }

  lines.push('')
  lines.push("Iltimos, buyurtma haqida ma'lumot bersangiz.")

  return lines.join('\n')
}

export function getTelegramOrderUrl(message) {
  const encoded = encodeURIComponent(message)
  const target = (BRAND.telegramTarget || '').trim().replace(/^@/, '')

  if (!target) {
    return `https://t.me/share/url?url=${encodeURIComponent(BRAND.instagram)}&text=${encoded}`
  }

  // Phone number target: use Telegram share URL with prefilled text.
  if (/^\+?\d[\d\s()-]{6,}$/.test(target)) {
    return `https://t.me/share/url?url=&text=${encoded}`
  }

  // Username / bot / direct target.
  return `https://t.me/${target}?text=${encoded}`
}

export function openTelegramOrder(payload) {
  const message = buildOrderMessage(payload)
  const url = getTelegramOrderUrl(message)
  window.open(url, '_blank', 'noopener,noreferrer')
}