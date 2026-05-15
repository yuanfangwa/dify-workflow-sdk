import type { EndNodeType } from './types'

export const defaultEndNode: EndNodeType = {
  outputs: [],
}

export const endNodeMeta = {
  type: 'end' as const,
  label: 'End',
  description: 'End point of the workflow',
  isRequired: false,
}