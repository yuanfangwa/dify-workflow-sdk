import type { CodeNodeType } from './types'
import { CodeLanguage } from './types'

export const defaultCodeNode: CodeNodeType = {
  variables: [],
  code_language: CodeLanguage.python3,
  code: '',
  outputs: {},
}

export const codeNodeMeta = {
  type: 'code' as const,
  label: 'Code',
  description: 'Execute Python or JavaScript code',
  sort: 1,
}