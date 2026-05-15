import type { TemplateTransformNodeType } from './types'

export const defaultTemplateTransformNode: TemplateTransformNodeType = {
  variables: [],
  template: '',
}

export const templateTransformNodeMeta = {
  type: 'template-transform' as const,
  label: 'Template Transform',
  description: 'Transform text using Jinja2 templates',
  sort: 2,
}