import { defineField, defineType } from 'sanity'

export const siteSettingsType = defineType({
  name: 'siteSettings',
  title: 'Ajustes visuales del sitio',
  type: 'document',
  fields: [
    defineField({ name: 'heroImage', title: 'Foto principal del inicio', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'groupImage', title: 'Foto de viajes grupales', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'aboutImage', title: 'Foto de Nosotros', type: 'image', options: { hotspot: true } })
  ],
  preview: { prepare: () => ({ title: 'Fotos principales del sitio' }) }
})
