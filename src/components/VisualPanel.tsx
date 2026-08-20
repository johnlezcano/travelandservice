import type { ReactNode } from 'react'

export function VisualPanel({ tone = 'ocean', eyebrow, title, imageUrl, children, className = '' }: { tone?: string, eyebrow?: string, title: string, imageUrl?: string | null, children?: ReactNode, className?: string }) {
  const style = imageUrl ? { backgroundImage: `linear-gradient(180deg, rgba(8,20,31,.04), rgba(8,20,31,.72)), url("${imageUrl}")` } : undefined
  return <div className={`visual-panel tone-${tone} ${imageUrl ? 'has-photo' : ''} ${className}`} style={style}>
    <div className="visual-grid" aria-hidden="true"><span/><span/><span/></div>
    <div className="visual-orbit" aria-hidden="true"/>
    <div className="visual-content">{eyebrow && <span className="visual-eyebrow">{eyebrow}</span>}<strong>{title}</strong>{children}</div>
  </div>
}
