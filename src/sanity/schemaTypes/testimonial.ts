import { defineField, defineType } from 'sanity'

export const testimonialType = defineType({
  name: 'testimonial',
  title: 'Testimonios',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Nombre', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'trip', title: 'Viaje / grupo', type: 'string' }),
    defineField({ name: 'quoteEs', title: 'Testimonio (ES)', type: 'text' }),
    defineField({ name: 'quoteEn', title: 'Testimonial (EN)', type: 'text' }),
    defineField({ name: 'photo', title: 'Foto', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'active', title: 'Activo', type: 'boolean', initialValue: true })
  ]
})
