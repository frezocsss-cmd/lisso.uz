export default function SectionHeading({ eyebrow, title, description, align = 'center', className = '' }) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left'
  return (
    <div className={`max-w-2xl ${alignClass} ${className}`}>
      {eyebrow && <p className="luxury-eyebrow">{eyebrow}</p>}
      <h2 className="luxury-heading mt-4 text-4xl sm:text-5xl md:text-6xl">{title}</h2>
      {description && <p className="mt-5 text-sm leading-7 text-muted sm:text-base">{description}</p>}
    </div>
  )
}