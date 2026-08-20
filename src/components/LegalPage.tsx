import type { Lang } from '@/content/site'
import { siteConfig } from '@/content/site'
import { SiteShell } from './SiteShell'

export function LegalPage({ lang, type }: { lang: Lang, type: 'privacy'|'terms' }) {
  const es = lang === 'es'
  const privacy = type === 'privacy'
  return <SiteShell lang={lang} alternateHref={privacy ? (es ? '/en/privacy' : '/politica-de-privacidad') : (es ? '/en/terms' : '/terminos-y-condiciones')}>
    <section className="page-hero page-hero-simple"><div className="container narrow"><span className="eyebrow">{es ? 'Legal' : 'Legal'}</span><h1>{privacy ? (es ? 'Política de privacidad' : 'Privacy policy') : (es ? 'Términos y condiciones del sitio' : 'Website terms and conditions')}</h1></div></section>
    <section className="section"><article className="container legal-copy">
      {privacy ? <>
        <h2>{es ? 'Tratamiento de información' : 'Information handling'}</h2><p>{es ? `${siteConfig.legalName} utiliza la información enviada mediante formularios para atender solicitudes, preparar cotizaciones, coordinar servicios y realizar seguimiento comercial relacionado con la solicitud del usuario.` : `${siteConfig.legalName} uses information submitted through forms to respond to requests, prepare quotes, coordinate services and follow up on the user’s request.`}</p>
        <h2>{es ? 'Datos que podemos solicitar' : 'Information we may request'}</h2><p>{es ? 'Nombre, teléfono, correo electrónico, destino, fechas aproximadas, número de viajeros y la información que el usuario decida incluir en su mensaje. Los formularios de visa pueden solicitar contexto adicional necesario para orientar el servicio.' : 'Name, phone, email, destination, approximate dates, number of travelers and information the user chooses to include. Visa inquiry forms may request additional context needed to provide guidance.'}</p>
        <h2>{es ? 'Analítica y cookies' : 'Analytics and cookies'}</h2><p>{es ? 'La analítica opcional solo se activa cuando el visitante acepta el uso correspondiente. Las cookies estrictamente necesarias pueden utilizarse para el funcionamiento básico del sitio.' : 'Optional analytics only loads after the visitor accepts it. Strictly necessary cookies may be used for basic website functionality.'}</p>
        <h2>{es ? 'Pagos' : 'Payments'}</h2><p>{es ? 'Cuando el pago en línea está habilitado, el procesamiento se realiza mediante Wompi. Travel & Service no almacena los datos completos de tarjetas de pago.' : 'When online payment is enabled, processing is handled by Wompi. Travel & Service does not store full payment card details.'}</p>
      </> : <>
        <h2>{es ? 'Información del sitio' : 'Website information'}</h2><p>{es ? 'Las tarifas, fechas, disponibilidad, requisitos migratorios y condiciones de proveedores pueden cambiar. Una publicación en el sitio no constituye una reserva confirmada hasta que Travel & Service emita la confirmación correspondiente.' : 'Prices, dates, availability, immigration requirements and supplier conditions may change. Website content does not constitute a confirmed reservation until Travel & Service issues the relevant confirmation.'}</p>
        <h2>{es ? 'Visas' : 'Visas'}</h2><p>{es ? 'Travel & Service presta servicios de asesoría y acompañamiento. Ningún servicio ofrecido implica garantía de aprobación de visa o decisión migratoria, las cuales dependen de las autoridades correspondientes.' : 'Travel & Service provides guidance and support. No service implies a guarantee of visa approval or immigration decision, which remain under the authority of the relevant government bodies.'}</p>
        <h2>{es ? 'Pagos y reservas' : 'Payments and bookings'}</h2><p>{es ? 'Cada viaje puede tener políticas particulares de abonos, pagos, cancelaciones y cambios. Las condiciones específicas comunicadas por el asesor y los proveedores aplican a cada reserva.' : 'Each trip may have specific deposit, payment, cancellation and change policies. The specific conditions communicated by the advisor and suppliers apply to each booking.'}</p>
      </>}
    </article></section>
  </SiteShell>
}
