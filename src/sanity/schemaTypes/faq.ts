import { defineField, defineType } from 'sanity'

export const faqType = defineType({
  name: 'faq',
  title: 'Preguntas frecuentes',
  type: 'document',
  fields: [
    defineField({ name: 'questionEs', title: 'Pregunta (ES)', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'answerEs', title: 'Respuesta (ES)', type: 'text' }),
    defineField({ name: 'questionEn', title: 'Question (EN)', type: 'string' }),
    defineField({ name: 'answerEn', title: 'Answer (EN)', type: 'text' }),
    defineField({ name: 'category', title: 'Categoría', type: 'string', options: { list: ['travel', 'groups', 'visas', 'transport', 'payments'] } }),
    defineField({ name: 'order', title: 'Orden', type: 'number', initialValue: 10 }),
    defineField({ name: 'active', title: 'Activo', type: 'boolean', initialValue: true })
  ]
})
