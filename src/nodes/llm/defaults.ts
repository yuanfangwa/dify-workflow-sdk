import type { LLMNodeType } from './types'
import type { PromptRole } from '@/types'

export const defaultLLMNode: LLMNodeType = {
  model: {
    provider: '',
    name: '',
    mode: 'chat',
    completion_params: {
      temperature: 0.7,
    },
  },
  prompt_template: [
    {
      role: 'system' as PromptRole,
      text: '',
    },
  ],
  context: {
    enabled: false,
    variable_selector: [],
  },
  vision: {
    enabled: false,
  },
}

export const llmNodeMeta = {
  type: 'llm' as const,
  label: 'LLM',
  description: 'Large language model node',
  sort: 1,
}