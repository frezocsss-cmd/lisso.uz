export const BRAND = {
  name: 'LISSO Jewelry',
  shortName: 'LISSO',
  tagline: 'Nafislik har bir detalda',
  description:
    "LISSO — kundalik obrazingizga o'zgacha nafislik qo'shadigan bijuteriya va kumush taqinchoqlar tanlovi.",
  instagram: 'https://www.instagram.com/lisso_jewelry/',
  instagramHandle: '@lisso_jewelry',
  // Configure with a username (e.g. "lisso_jewelry") or a phone number in international format.
  // If empty, Telegram share URL is used so the customer can choose the recipient.
  telegramTarget: import.meta.env.VITE_TELEGRAM_TARGET || '',
  telegramChannel: 'https://t.me/lisso_jewelry',
}

export const NAV_ITEMS = [
  { label: 'Bosh sahifa', to: '/' },
  { label: 'Katalog', to: '/catalog' },
  { label: 'Fikrlar', to: '/reviews' },
  { label: 'Biz haqimizda', to: '/about' },
  { label: 'Aloqa', to: '/contact' },
]