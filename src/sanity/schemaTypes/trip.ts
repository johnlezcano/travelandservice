import { defineField, defineType } from 'sanity'

export const tripType = defineType({
  name: 'trip',
  title: 'Viajes / Departures',
  type: 'document',
  fields: [
    defineField({ name: 'titleEs', title: 'Título (ES)', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'titleEn', title: 'Title (EN)', type: 'string' }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'titleEs' }, validation: (r) => r.required() }),
    defineField({ name: 'destinationSlug', title: 'Destino (slug)', type: 'string', description: 'Ej: turquia, tailandia, dubai' }),
    defineField({ name: 'summaryEs', title: 'Resumen (ES)', type: 'text', rows: 4 }),
    defineField({ name: 'summaryEn', title: 'Summary (EN)', type: 'text', rows: 4 }),
    defineField({ name: 'heroImage', title: 'Foto principal', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'departureDate', title: 'Fecha de salida', type: 'date' }),
    defineField({ name: 'returnDate', title: 'Fecha de regreso', type: 'date' }),
    defineField({ name: 'durationDays', title: 'Duración (días)', type: 'number' }),
    defineField({ name: 'price', title: 'Precio desde', type: 'number' }),
    defineField({ name: 'currency', title: 'Moneda', type: 'string', initialValue: 'COP', options: { list: ['COP', 'USD'] } }),
    defineField({ name: 'inclusionsEs', title: 'Incluye (ES)', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'inclusionsEn', title: 'Includes (EN)', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'exclusionsEs', title: 'No incluye (ES)', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'exclusionsEn', title: 'Excludes (EN)', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'featured', title: 'Destacar en inicio', type: 'boolean', initialValue: false }),
    defineField({ name: 'groupTrip', title: 'Viaje grupal', type: 'boolean', initialValue: true }),
    defineField({ name: 'active', title: 'Publicado/activo', type: 'boolean', initialValue: true })
  ],
  preview: {
    select: { title: 'titleEs', subtitle: 'departureDate', media: 'heroImage' }
  }
})
