import { defineConfig, isDev } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schemaTypes'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'demo1234'
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'

export default defineConfig({
  name: 'default',
  title: 'Travel & Service CMS',
  projectId,
  dataset,
  plugins: [structureTool(), ...(isDev ? [visionTool()] : [])],
  schema: { types: schemaTypes }
})
