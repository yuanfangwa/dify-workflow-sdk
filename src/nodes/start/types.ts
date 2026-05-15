import type { InputVar, ValueSelector } from '@/types'

export interface StartNodeType {
  variables: InputVar[]
}

export type StartNodeDefault = {
  label: string
  description?: string
}

export const defaultStartData: StartNodeType = {
  variables: [],
}