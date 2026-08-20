import Link from 'next/link'
import type { Lang } from '@/content/site'
import { siteConfig } from '@/content/site'
import { getDestinations } from '@/lib/destinations'
import { getSiteVisualSettings } from '@/lib/siteSettings'
import { getTrips } from '@/lib/trips'
import { whatsappLink } from '@/lib/links'
import { SiteShell } from './SiteShell'
import { Icon } from './Icon'
import { VisualPanel } from './VisualPanel'
import { TripCard } from './TripCard'
import { LeadForm } from './LeadForm'

export async function HomePage({ lang }: { lang: Lang }) {
  const es = lang === 'es'
  const [trips, destinations, visuals] = await Promise.all([getTrips(), getDestinations(), getSiteVisualSettings()])
  const featured = trips.filter((t) => t.featured).slice(0, 4)
  const quoteHref = es ? '/contacto' : '/en/contact'
  const groupHref = es ? '/viajes-grupales' : '/en/group-travel'
  const visaHref = es ? '/visas' : '/en/visas'
  const transportHref = es ? '/transporte-especial' : '/en/special-transport'
  const alternateHref = es ? '/en' : '/'
  const wa = whatsappLink(es ? 'Hola, quiero cotizar un viaje con Travel & Service.' : 'Hello, I would like to request a travel quote with Travel & Service.')

  return <SiteShell lang={lang} alternateHref={alternateHref} whatsappMessage={es ? 'Hola, quiero cotizar un viaje.' : 'Hello, I would like a travel quote.'}>
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">{es ? 'Agencia de viajes · Medellín' : 'Travel agency · Medellín'}</span>
          <h1>{es ? <>El mundo está esperando.<br/><em>Nosotros te ayudamos a llegar.</em></> : <>The world is waiting.<br/><em>We help you get there.</em></>}</h1>
          <p className="hero-lead">{es ? 'Viajes internacionales y grupales, asesoría de visas y transporte especial con acompañamiento humano de principio a fin.' : 'International and group travel, visa assistance and special transportation with personal support from start to finish.'}</p>
          <div className="hero-actions"><Link className="button" href={quoteHref}>{es ? 'Cotiza tu viaje' : 'Request a quote'} <Icon name="arrow" size={18}/></Link><a className="button button-ghost" href={wa} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={19}/> WhatsApp</a></div>
          <div className="trust-row"><span><Icon name="users"/> {es ? 'Especialistas en grupos' : 'Group specialists'}</span><span><Icon name="passport"/> {es ? 'Asesoría de visas' : 'Visa assistance'}</span><span><Icon name="map"/> {es ? 'Atención desde Medellín' : 'Based in Medellín'}</span></div>
        </div>
        <VisualPanel tone="hero" eyebrow={es ? 'Viaja con respaldo' : 'Travel with support'} title={es ? 'Tu próxima historia empieza aquí.' : 'Your next story starts here.'} imageUrl={visuals.heroImageUrl} className="hero-visual">
          <div className="hero-stamp"><span>MEDELLÍN</span><strong>→</strong><span>{es ? 'EL MUNDO' : 'THE WORLD'}</span></div>
        </VisualPanel>
      </div>
    </section>

    <section className="section section-tight">
      <div className="container service-ribbon">
        <Link href={es ? '/viajes' : '/en/travel'}><span className="service-icon"><Icon name="plane"/></span><div><strong>{es ? 'Viajes internacionales' : 'International travel'}</strong><small>{es ? 'Circuitos, vacaciones y experiencias.' : 'Tours, vacations and experiences.'}</small></div><Icon name="arrow"/></Link>
        <Link href={groupHref}><span className="service-icon"><Icon name="users"/></span><div><strong>{es ? 'Viajes grupales' : 'Group travel'}</strong><small>{es ? 'Iglesias, jubilados, familias y organizaciones.' : 'Churches, retirees, families and organizations.'}</small></div><Icon name="arrow"/></Link>
        <Link href={visaHref}><span className="service-icon"><Icon name="passport"/></span><div><strong>{es ? 'Visas' : 'Visas'}</strong><small>{es ? 'Acompañamiento para EE. UU. y otros destinos.' : 'Assistance for the U.S. and other destinations.'}</small></div><Icon name="arrow"/></Link>
        <Link href={transportHref}><span className="service-icon"><Icon name="car"/></span><div><strong>{es ? 'Transporte especial' : 'Special transport'}</strong><small>{es ? 'Aeropuerto, grupos, ejecutivos y blindados.' : 'Airport, groups, executive and armored.'}</small></div><Icon name="arrow"/></Link>
      </div>
    </section>

    <section className="section" id="proximos-viajes">
      <div className="container">
        <div className="section-heading"><div><span className="eyebrow">{es ? 'Inspírate' : 'Get inspired'}</span><h2>{es ? 'Próximos viajes y destinos' : 'Upcoming trips and destinations'}</h2><p>{es ? 'Las fechas y tarifas cambian con frecuencia. Consulta la salida activa o pídenos una opción a tu medida.' : 'Dates and prices change frequently. Ask about the active departure or request a custom option.'}</p></div><Link className="text-link" href={es ? '/viajes' : '/en/travel'}>{es ? 'Ver todos los viajes' : 'See all trips'} <Icon name="arrow" size={17}/></Link></div>
        <div className="trip-grid">{featured.map((trip) => <TripCard key={trip.id} trip={trip} lang={lang}/>)}</div>
      </div>
    </section>

    <section className="section section-dark">
      <div className="container split-grid">
        <div className="split-copy"><span className="eyebrow eyebrow-light">{es ? 'Viajes grupales' : 'Group travel'}</span><h2>{es ? 'Tú reúnes al grupo. Nosotros resolvemos la logística.' : 'You bring the group. We handle the logistics.'}</h2><p>{es ? 'Organizamos viajes para iglesias, jubilados, comunidades, familias, empresas y asociaciones. Un solo asesor centraliza tiquetes, hoteles, transporte, excursiones y coordinación.' : 'We organize travel for churches, retirees, communities, families, companies and associations. One advisor centralizes flights, hotels, transport, excursions and coordination.'}</p><ul className="check-list light"><li><Icon name="check"/> {es ? 'Una sola persona coordinando la operación' : 'One point of contact for the operation'}</li><li><Icon name="check"/> {es ? 'Opciones pensadas para el ritmo del grupo' : 'Options matched to your group’s pace'}</li><li><Icon name="check"/> {es ? 'Apoyo antes y durante el viaje' : 'Support before and during travel'}</li></ul><Link className="button button-light" href={groupHref}>{es ? 'Organizar un viaje grupal' : 'Plan a group trip'} <Icon name="arrow" size={18}/></Link></div>
        <VisualPanel tone="group" eyebrow={es ? 'Grupos reales · experiencias memorables' : 'Real groups · memorable experiences'} title={es ? 'De Medellín al mundo, juntos.' : 'From Medellín to the world, together.'} imageUrl={visuals.groupImageUrl} className="split-visual"/>
      </div>
    </section>

    <section className="section">
      <div className="container two-cards">
        <article className="feature-card visa-card"><span className="feature-number">01</span><Icon name="passport" size={32}/><h2>{es ? 'Visas y documentación' : 'Visas and documentation'}</h2><p>{es ? 'Te acompañamos a organizar y preparar tu proceso para Estados Unidos y otros destinos, sin promesas falsas de aprobación.' : 'We help you organize and prepare your application for the United States and other destinations, without false approval guarantees.'}</p><Link className="text-link" href={visaHref}>{es ? 'Conocer el servicio' : 'Learn about the service'} <Icon name="arrow" size={17}/></Link></article>
        <article className="feature-card transport-card"><span className="feature-number">02</span><Icon name="car" size={32}/><h2>{es ? 'Transporte especial' : 'Special transport'}</h2><p>{es ? 'Un traslado al aeropuerto, un vehículo ejecutivo, una van para el grupo o una flota blindada: buscamos la solución adecuada para cada necesidad.' : 'An airport transfer, executive vehicle, group van or armored fleet: we source the right solution for each requirement.'}</p><Link className="text-link" href={transportHref}>{es ? 'Ver opciones de transporte' : 'Explore transport options'} <Icon name="arrow" size={17}/></Link></article>
      </div>
    </section>

    <section className="section section-sand">
      <div className="container">
        <div className="section-heading"><div><span className="eyebrow">{es ? 'Destinos' : 'Destinations'}</span><h2>{es ? 'Rutas que queremos ayudarte a vivir' : 'Journeys we want to help you experience'}</h2></div></div>
        <div className="destination-grid">{destinations.map((d) => <Link key={d.slug} href={es ? `/destinos/${d.slug}` : `/en/destinations/${d.slug}`} className="destination-card"><VisualPanel tone={d.tone} eyebrow={d.eyebrow} title={d.name} imageUrl={d.imageUrl}/><div className="destination-card-copy"><p>{es ? d.summaryEs : d.summaryEn}</p><span>{es ? 'Explorar destino' : 'Explore destination'} <Icon name="arrow" size={16}/></span></div></Link>)}</div>
      </div>
    </section>

    <section className="section">
      <div className="container process-grid">
        <div><span className="eyebrow">{es ? 'Así de simple' : 'Simple by design'}</span><h2>{es ? 'Una agencia para personas que quieren viajar, no volverse expertas en logística.' : 'A travel agency for people who want to travel, not become logistics experts.'}</h2></div>
        <ol className="steps"><li><span>1</span><div><strong>{es ? 'Cuéntanos tu idea' : 'Tell us your idea'}</strong><p>{es ? 'Destino, fechas, grupo y lo que necesitas.' : 'Destination, dates, group and what you need.'}</p></div></li><li><span>2</span><div><strong>{es ? 'Recibe opciones' : 'Receive options'}</strong><p>{es ? 'Un asesor organiza alternativas claras para decidir.' : 'An advisor organizes clear alternatives for you.'}</p></div></li><li><span>3</span><div><strong>{es ? 'Reserva y viaja' : 'Book and travel'}</strong><p>{es ? 'Coordinamos los servicios y seguimos disponibles.' : 'We coordinate services and stay available.'}</p></div></li></ol>
      </div>
    </section>

    <section className="section instagram-section">
      <div className="container instagram-box"><div><span className="eyebrow">Instagram</span><h2>@{siteConfig.instagram}</h2><p>{es ? 'Salidas, grupos, destinos y momentos reales de Travel & Service. Síguenos para ver lo que estamos preparando y lo que nuestros viajeros ya están viviendo.' : 'Departures, groups, destinations and real Travel & Service moments. Follow us to see what we are planning and what our travelers are already experiencing.'}</p></div><a className="button button-ghost" href={`https://instagram.com/${siteConfig.instagram}`} target="_blank" rel="noreferrer"><Icon name="instagram"/> {es ? 'Ver Instagram' : 'View Instagram'}</a></div>
    </section>

    <section className="section section-cta">
      <div className="container cta-grid"><div><span className="eyebrow eyebrow-light">{es ? '¿Listo para empezar?' : 'Ready to start?'}</span><h2>{es ? 'Cuéntanos qué viaje tienes en mente.' : 'Tell us what trip you have in mind.'}</h2><p>{es ? 'No necesitas tener todo decidido. Con destino, fechas aproximadas y número de viajeros podemos empezar.' : 'You do not need every detail decided. A destination, approximate dates and number of travelers is enough to start.'}</p></div><LeadForm lang={lang} variant="travel" compact/></div>
    </section>
  </SiteShell>
}
