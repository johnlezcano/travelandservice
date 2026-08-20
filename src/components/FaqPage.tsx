import type { Lang } from '@/content/site'
import { SiteShell } from './SiteShell'

const faqs = {
  es: [
    ['¿Puedo cotizar aunque todavía no tenga fechas exactas?', 'Sí. Con una fecha aproximada, destino y número de viajeros podemos empezar a revisar opciones.'],
    ['¿Organizan viajes para iglesias y grupos de jubilados?', 'Sí. Los viajes grupales son una de las áreas principales de Travel & Service y podemos coordinar servicios para distintos tipos de organizaciones y comunidades.'],
    ['¿Travel & Service garantiza la aprobación de una visa?', 'No. Podemos orientar, organizar documentación y acompañar el proceso, pero la decisión final corresponde exclusivamente a la autoridad consular.'],
    ['¿Pueden conseguir transporte desde el aeropuerto?', 'Sí. También podemos coordinar transporte privado, ejecutivo, vans, buses, flotas y vehículos blindados bajo solicitud.'],
    ['¿Puedo pagar una reserva por internet?', 'Sí. Cuando tu asesor te indique que tu reserva está habilitada para pago en línea, podrás usar tu referencia y el valor indicado para continuar al checkout seguro de Wompi.'],
    ['¿Los precios y salidas del sitio siempre son los mismos?', 'No. Los paquetes cambian con frecuencia. El equipo puede actualizar fechas, tarifas y disponibilidad con frecuencia para mantener vigentes las opciones publicadas.']
  ],
  en: [
    ['Can I request a quote without exact dates?', 'Yes. An approximate date, destination and number of travelers is enough to start reviewing options.'],
    ['Do you organize trips for churches and retiree groups?', 'Yes. Group travel is one of Travel & Service’s primary areas and we can coordinate services for many types of organizations and communities.'],
    ['Does Travel & Service guarantee visa approval?', 'No. We can provide guidance, organize documents and support the process, but the final decision belongs exclusively to the relevant consular authority.'],
    ['Can you arrange airport transportation?', 'Yes. We can also coordinate private and executive transport, vans, buses, fleets and armored vehicles on request.'],
    ['Can I pay for a reservation online?', 'Yes. When your advisor confirms that your booking is enabled for online payment, you can use your reference and the amount provided to continue to Wompi’s secure checkout.'],
    ['Are website prices and departures always the same?', 'No. Packages change frequently. The team can update dates, prices and availability frequently so published options stay current.']
  ]
}

export function FaqPage({ lang }: { lang: Lang }) {
  const es = lang === 'es'
  return <SiteShell lang={lang} alternateHref={es ? '/en/faq' : '/preguntas-frecuentes'}>
    <section className="page-hero page-hero-simple"><div className="container narrow"><span className="eyebrow">FAQ</span><h1>{es ? 'Preguntas frecuentes' : 'Frequently asked questions'}</h1><p className="hero-lead">{es ? 'Respuestas rápidas sobre viajes, grupos, visas, transporte y pagos.' : 'Quick answers about travel, groups, visas, transport and payments.'}</p></div></section>
    <section className="section"><div className="container faq-list">{faqs[lang].map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
  </SiteShell>
}
