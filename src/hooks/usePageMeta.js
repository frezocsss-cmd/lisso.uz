import { useEffect } from 'react'

export function usePageMeta(title, description) {
  useEffect(() => {
    const fullTitle = title ? `${title} | LISSO Jewelry` : 'LISSO Jewelry — Nafislik har bir detalda'
    document.title = fullTitle
    if (description) {
      let meta = document.querySelector('meta[name="description"]')
      if (!meta) {
        meta = document.createElement('meta')
        meta.name = 'description'
        document.head.appendChild(meta)
      }
      meta.content = description
    }
  }, [title, description])
}