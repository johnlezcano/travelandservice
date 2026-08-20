import Link from 'next/link'
export default function NotFound(){return <main className="not-found"><div><span className="eyebrow">Ruta no encontrada</span><h1>404</h1><h2>Este viaje no sale por aquí.</h2><p>Regresa al inicio o cuéntanos qué estás buscando.</p><Link className="button" href="/">Volver al inicio</Link></div></main>}
