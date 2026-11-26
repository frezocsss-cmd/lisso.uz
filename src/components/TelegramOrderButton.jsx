import { FiSend } from 'react-icons/fi'
import { openTelegramOrder } from '../utils/telegram'

export default function TelegramOrderButton({ product, className = '', children = 'Buyurtma berish', compact = false }) {
  return (
    <button
      type="button"
      onClick={() => openTelegramOrder({ product })}
      className={`luxury-btn luxury-btn-primary ${compact ? 'px-3 py-2.5 text-[11px] sm:text-[13px]' : ''} ${className}`}
    >
      <FiSend className={compact ? 'text-[12px]' : 'text-sm'} />
      <span>{children}</span>
    </button>
  )
}