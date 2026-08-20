export type Lang = 'es' | 'en'

export const siteConfig = {
  name: 'Travel & Service',
  legalName: 'Travel and Service S.A.S.',
  domain: 'travelandservice.com.co',
  phone: '+57 (604) 448 9996',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '573003549825',
  instagram: 'agenciadeviajestys',
  address: 'Calle 23A #58-9, Cabañitas, Bello, Antioquia',
  city: 'Medellín y área metropolitana',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.travelandservice.com.co'
}

export const nav = {
  es: [
    ['Inicio', '/'],
    ['Viajes', '/viajes'],
    ['Viajes grupales', '/viajes-grupales'],
    ['Visas', '/visas'],
    ['Transporte especial', '/transporte-especial'],
    ['Nosotros', '/nosotros'],
    ['Contacto', '/contacto']
  ],
  en: [
    ['Home', '/en'],
    ['Travel', '/en/travel'],
    ['Group travel', '/en/group-travel'],
    ['Visas', '/en/visas'],
    ['Special transport', '/en/special-transport'],
    ['About', '/en/about'],
    ['Contact', '/en/contact']
  ]
} as const

export type Destination = {
  slug: string
  name: string
  eyebrow: string
  summaryEs: string
  summaryEn: string
  highlightsEs: string[]
  highlightsEn: string[]
  tone: string
  imageUrl?: string | null
}

export const destinations: Destination[] = [
  {
    slug: 'turquia', name: 'Turquía', eyebrow: 'Europa + Asia', tone: 'sunset',
    summaryEs: 'Una ruta de historia, mezquitas, bazares, paisajes de Capadocia y ciudades que conectan dos continentes.',
    summaryEn: 'A journey through history, mosques, bazaars, Cappadocia landscapes and cities that connect two continents.',
    highlightsEs: ['Estambul', 'Capadocia', 'Pamukkale', 'Experiencias culturales'],
    highlightsEn: ['Istanbul', 'Cappadocia', 'Pamukkale', 'Cultural experiences']
  },
  {
    slug: 'tailandia', name: 'Tailandia', eyebrow: 'Asia', tone: 'jungle',
    summaryEs: 'Templos, gastronomía, mercados, islas y una cultura inolvidable en uno de los destinos más completos de Asia.',
    summaryEn: 'Temples, food, markets, islands and unforgettable culture in one of Asia’s most complete destinations.',
    highlightsEs: ['Bangkok', 'Templos', 'Playas e islas', 'Gastronomía'],
    highlightsEn: ['Bangkok', 'Temples', 'Beaches and islands', 'Food']
  },
  {
    slug: 'dubai', name: 'Dubai', eyebrow: 'Emiratos Árabes Unidos', tone: 'desert',
    summaryEs: 'Arquitectura icónica, desierto, compras y experiencias modernas con una logística pensada para viajar sin complicaciones.',
    summaryEn: 'Iconic architecture, desert experiences, shopping and modern travel with logistics handled end to end.',
    highlightsEs: ['Ciudad moderna', 'Desierto', 'Compras', 'Experiencias premium'],
    highlightsEn: ['Modern city', 'Desert', 'Shopping', 'Premium experiences']
  },
  {
    slug: 'europa', name: 'Europa', eyebrow: 'Circuitos internacionales', tone: 'coast',
    summaryEs: 'Circuitos pensados para conocer varias ciudades y países en un mismo viaje, con acompañamiento y coordinación para grupos.',
    summaryEn: 'Multi-city and multi-country itineraries designed for groups, with coordinated logistics and personal assistance.',
    highlightsEs: ['Circuitos multicudad', 'Historia y cultura', 'Grupos acompañados', 'Itinerarios a la medida'],
    highlightsEn: ['Multi-city routes', 'History and culture', 'Escorted groups', 'Custom itineraries']
  },
  {
    slug: 'mexico', name: 'México', eyebrow: 'Latinoamérica', tone: 'coral',
    summaryEs: 'Ciudades, cultura, gastronomía y playa con opciones para grupos, familias y viajeros que buscan una experiencia fácil de organizar.',
    summaryEn: 'Cities, culture, food and beaches with options for groups, families and travelers who want an easy-to-organize trip.',
    highlightsEs: ['Cancún y Riviera Maya', 'Ciudad de México', 'Cultura', 'Viajes grupales'],
    highlightsEn: ['Cancún and Riviera Maya', 'Mexico City', 'Culture', 'Group travel']
  },
  {
    slug: 'brasil', name: 'Brasil', eyebrow: 'Sudamérica', tone: 'ocean',
    summaryEs: 'Playas, ciudades vibrantes y experiencias culturales para descubrir Brasil con una ruta organizada desde Medellín.',
    summaryEn: 'Beaches, vibrant cities and cultural experiences in an organized journey departing from Medellín.',
    highlightsEs: ['Río de Janeiro', 'Playas', 'Cultura', 'Grupos y familias'],
    highlightsEn: ['Rio de Janeiro', 'Beaches', 'Culture', 'Groups and families']
  }
]

export type Trip = {
  id: string
  slug: string
  destinationSlug: string
  titleEs: string
  titleEn: string
  summaryEs: string
  summaryEn: string
  departureDate?: string | null
  returnDate?: string | null
  durationDays?: number | null
  price?: number | null
  currency?: string
  featured?: boolean
  groupTrip?: boolean
  imageUrl?: string | null
  inclusionsEs?: string[]
  inclusionsEn?: string[]
}

// Safe launch content: real destinations, no invented prices or departure dates.
// Once Sanity is connected, editors can publish live packages without touching code.
export const fallbackTrips: Trip[] = destinations.slice(0, 6).map((destination, index) => ({
  id: `fallback-${destination.slug}`,
  slug: `${destination.slug}-viaje-grupal`,
  destinationSlug: destination.slug,
  titleEs: `${destination.name} en grupo`,
  titleEn: `Group trip to ${destination.name}`,
  summaryEs: destination.summaryEs,
  summaryEn: destination.summaryEn,
  departureDate: null,
  returnDate: null,
  durationDays: null,
  price: null,
  currency: 'COP',
  featured: index < 4,
  groupTrip: true,
  imageUrl: null,
  inclusionsEs: ['Planeación personalizada', 'Acompañamiento de un asesor', 'Coordinación de servicios turísticos'],
  inclusionsEn: ['Personalized planning', 'Dedicated travel advisor', 'Coordination of travel services']
}))

export const services = {
  travel: {
    es: {
      eyebrow: 'Viajes internacionales',
      title: 'Tu próximo destino, bien organizado desde el principio.',
      lead: 'Diseñamos y coordinamos viajes internacionales, circuitos, cruceros y vacaciones con atención humana desde Medellín.',
      bullets: ['Destinos internacionales', 'Circuitos y experiencias', 'Viajes para familias y parejas', 'Cruceros y vacaciones', 'Asesoría antes y durante el viaje'],
      cta: 'Cotizar mi viaje'
    },
    en: {
      eyebrow: 'International travel',
      title: 'Your next destination, organized properly from day one.',
      lead: 'We plan and coordinate international trips, tours, cruises and vacations with personal service from Medellín.',
      bullets: ['International destinations', 'Tours and experiences', 'Family and couple travel', 'Cruises and vacations', 'Support before and during your trip'],
      cta: 'Request a travel quote'
    }
  },
  groups: {
    es: {
      eyebrow: 'Viajes grupales',
      title: 'Tú reúnes al grupo. Nosotros resolvemos la logística.',
      lead: 'Iglesias, jubilados, familias, asociaciones, empresas y comunidades: coordinamos el viaje completo para que el organizador no cargue con todo.',
      bullets: ['Coordinación de grupos', 'Tiquetes y alojamiento', 'Transporte y excursiones', 'Apoyo con documentación', 'Un asesor para centralizar la operación'],
      cta: 'Cotizar un grupo'
    },
    en: {
      eyebrow: 'Group travel',
      title: 'You bring the group. We handle the logistics.',
      lead: 'Churches, retirees, families, associations, companies and communities: we coordinate the full trip so the organizer does not have to.',
      bullets: ['Group coordination', 'Flights and lodging', 'Transport and excursions', 'Documentation support', 'One advisor to centralize the operation'],
      cta: 'Quote a group trip'
    }
  },
  visas: {
    es: {
      eyebrow: 'Visas y documentación',
      title: 'Acompañamiento claro para tu proceso de visa.',
      lead: 'Te ayudamos a organizar y preparar tu proceso para Estados Unidos y otros destinos. La decisión final siempre corresponde a la autoridad consular.',
      bullets: ['Orientación sobre el proceso', 'Revisión y organización documental', 'Preparación de información', 'Acompañamiento paso a paso', 'Asesoría para distintos destinos'],
      cta: 'Solicitar asesoría de visa'
    },
    en: {
      eyebrow: 'Visas and documentation',
      title: 'Clear guidance throughout your visa process.',
      lead: 'We help you organize and prepare your application for the United States and other destinations. Final decisions always belong to the relevant consular authority.',
      bullets: ['Process guidance', 'Document organization and review', 'Information preparation', 'Step-by-step support', 'Guidance for multiple destinations'],
      cta: 'Request visa assistance'
    }
  },
  transport: {
    es: {
      eyebrow: 'Transporte especial',
      title: 'Del aeropuerto a una flota completa: conseguimos la solución correcta.',
      lead: 'Traslados, transporte ejecutivo, grupos, vehículos con conductor y opciones blindadas bajo solicitud en Medellín y alrededores.',
      bullets: ['Traslados de aeropuerto', 'Transporte privado y ejecutivo', 'Vans, buses y flotas', 'Transporte para grupos y eventos', 'Vehículos blindados bajo solicitud'],
      cta: 'Solicitar transporte'
    },
    en: {
      eyebrow: 'Special transport',
      title: 'From an airport transfer to a full fleet: we source the right solution.',
      lead: 'Airport transfers, executive transport, group vehicles, chauffeured service and armored options on request in Medellín and surrounding areas.',
      bullets: ['Airport transfers', 'Private and executive transport', 'Vans, buses and fleets', 'Transport for groups and events', 'Armored vehicles on request'],
      cta: 'Request transport'
    }
  }
} as const
