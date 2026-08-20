import { defineField, defineType } from 'sanity'

export const destinationType = defineType({
  name: 'destination',
  title: 'Destinos',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Nombre', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'name' }, validation: (r) => r.required() }),
    defineField({ name: 'heroImage', title: 'Foto principal', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'summaryEs', title: 'Descripción (ES)', type: 'text' }),
    defineField({ name: 'summaryEn', title: 'Description (EN)', type: 'text' }),
    defineField({ name: 'highlightsEs', title: 'Destacados (ES)', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'highlightsEn', title: 'Highlights (EN)', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'active', title: 'Activo', type: 'boolean', initialValue: true })
  ]
})
