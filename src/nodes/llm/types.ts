import type { ModelConfig, PromptItem, Memory, VisionSetting, Variable } from '@/types'

export interface LLMNodeType {
  model: ModelConfig
  prompt_template: PromptItem[] | PromptItem
  prompt_config?: {
    jinja2_variables?: Variable[]
  }
  memory?: Memory
  context: {
    enabled: boolean
    variable_selector: string[]
  }
  vision: {
    enabled: boolean
    configs?: VisionSetting
  }
  structured_output_enabled?: boolean
  structured_output?: {
    schema: {
      type: 'object'
      properties: Record<string, any>
      required?: string[]
    }
  }
  reasoning_format?: 'tagged' | 'separated'
}