import type { CommonNodeType, ValueSelector } from '@/types'

export enum VarType {
  variable = 'variable',
  constant = 'constant',
}

export type ToolVarInputs = Record<string, {
  type: VarType
  value?: string
}>

export type ToolNodeType = CommonNodeType & {
  provider_id: string
  provider_type: 'builtIn' | 'custom' | 'workflow' | 'mcp'
  provider_name: string
  tool_name: string
  tool_label: string
  tool_parameters: ToolVarInputs
  tool_configurations: Record<string, any>
  paramSchemas?: Record<string, any>[]
  version?: string
  tool_node_version?: string
  tool_description?: string
  is_team_authorization?: boolean
  params?: Record<string, any>
  plugin_id?: string
  provider_icon?: string
  plugin_unique_identifier?: string
}