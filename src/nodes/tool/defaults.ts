import type { ToolNodeType } from './types'

export const defaultToolNode: ToolNodeType = {
  provider_id: '',
  provider_type: 'builtIn',
  provider_name: '',
  tool_name: '',
  tool_label: '',
  tool_parameters: {},
  tool_configurations: {},
  tool_node_version: '2',
}

export const toolNodeMeta = {
  type: 'tool' as const,
  label: 'Tool',
  description: 'Invoke external tools and services',
  sort: -1,
}