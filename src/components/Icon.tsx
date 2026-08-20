import type { ReactNode } from 'react'

type IconName = 'arrow' | 'plane' | 'users' | 'passport' | 'car' | 'whatsapp' | 'instagram' | 'check' | 'shield' | 'map' | 'clock' | 'menu' | 'close'

const paths: Record<IconName, ReactNode> = {
  arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
  plane: <><path d="M22 2 9.5 14.5"/><path d="m22 2-7.5 20-4-8-8-4Z"/></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
  passport: <><rect x="5" y="2" width="14" height="20" rx="2"/><circle cx="12" cy="11" r="3"/><path d="M9 11h6M12 8a6 6 0 0 1 0 6M12 8a6 6 0 0 0 0 6"/><path d="M9 17h6"/></>,
  car: <><path d="m5 17-2 2v2h3l1-2h10l1 2h3v-2l-2-2-2-7a2 2 0 0 0-2-1H9a2 2 0 0 0-2 1Z"/><path d="M5 14h14"/><circle cx="7.5" cy="16.5" r=".5"/><circle cx="16.5" cy="16.5" r=".5"/></>,
  whatsapp: <><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-3.7-.9L3 20.5l1.5-5a8.7 8.7 0 1 1 16.5-4Z"/><path d="M8.3 8.2c.3-.7.6-.7.9-.7h.5c.2 0 .4 0 .6.5l.8 2c.1.3.1.5-.1.7l-.7.9c-.2.2-.3.4-.1.7.4.8 1.1 1.6 1.8 2 .3.2.6.3.8.1l1-1.1c.2-.2.4-.3.7-.2l2 .9c.3.1.5.3.5.5 0 .2-.1 1.3-.8 1.9-.6.6-1.5.9-2.4.8-1.2-.1-2.7-.7-4.2-2-1.8-1.6-3-3.5-3.1-4.9 0-.9.3-1.7.8-2.1Z"/></>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".5" fill="currentColor"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></>,
  map: <><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21 3 6"/><line x1="9" x2="9" y1="3" y2="18"/><line x1="15" x2="15" y1="6" y2="21"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
  close: <><path d="m6 6 12 12M18 6 6 18"/></>
}

export function Icon({ name, size = 20 }: { name: IconName, size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}
