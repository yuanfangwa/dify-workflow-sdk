import type { StartNodeType } from './types'

export const defaultStartNode: StartNodeType = {
  variables: [],
}

export const startNodeMeta = {
  type: 'start' as const,
  label: 'Start',
  description: 'Starting point of the workflow',
  isStart: true,
  isSingleton: true,
}