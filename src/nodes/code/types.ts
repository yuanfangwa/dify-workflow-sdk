import type { VarType } from '@/types'

export enum CodeLanguage {
  python3 = 'python3',
  javascript = 'javascript',
  json = 'json',
}

export type OutputVar = Record<string, {
  type: VarType
  children: null
}>

export interface CodeNodeType {
  variables: Array<{
    variable: string
    type: VarType
    value_selector: string[]
  }>
  code_language: CodeLanguage
  code: string
  outputs: OutputVar
}