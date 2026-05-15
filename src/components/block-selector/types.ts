import type { BlockEnum, ToolWithProvider } from '@/types'
import { BlockClassificationEnum } from './constants'

export enum TabsEnum {
  Start = 'start',
  Blocks = 'blocks',
  Tools = 'tools',
  Sources = 'sources',
}

export enum ToolTypeEnum {
  All = 'all',
  BuiltIn = 'built-in',
  Custom = 'custom',
  Workflow = 'workflow',
  MCP = 'mcp',
}

type PluginCommonDefaultValue = {
  provider_id: string
  provider_type: string
  provider_name: string
}

export type TriggerDefaultValue = PluginCommonDefaultValue & {
  plugin_id?: string
  event_name: string
  event_label: string
  event_description: string
  title: string
  plugin_unique_identifier: string
  is_team_authorization: boolean
  params: Record<string, unknown>
  paramSchemas: Record<string, unknown>[]
  output_schema: Record<string, unknown>
  subscription_id?: string
  meta?: unknown
}

export type ToolDefaultValue = PluginCommonDefaultValue & {
  tool_name: string
  tool_label: string
  tool_description: string
  title: string
  is_team_authorization: boolean
  params: Record<string, unknown>
  paramSchemas: Record<string, unknown>[]
  output_schema?: Record<string, unknown>
  credential_id?: string
  meta?: unknown
  plugin_id?: string
  provider_icon?: string | { background: string, content: string }
  provider_icon_dark?: string | { background: string, content: string }
  plugin_unique_identifier?: string
}

export type DataSourceDefaultValue = Omit<PluginCommonDefaultValue, 'provider_id'> & {
  plugin_id: string
  provider_type: string
  provider_name: string
  datasource_name: string
  datasource_label: string
  title: string
  fileExtensions?: string[]
  plugin_unique_identifier?: string
}

export type PluginDefaultValue = ToolDefaultValue | DataSourceDefaultValue | TriggerDefaultValue

export type ToolValue = {
  provider_name: string
  provider_show_name?: string
  tool_name: string
  tool_label: string
  tool_description?: string
  settings?: Record<string, unknown>
  parameters?: Record<string, unknown>
  enabled?: boolean
  extra?: { description?: string } & Record<string, unknown>
  credential_id?: string
  type?: string
}

export type DataSourceItem = {
  plugin_id: string
  plugin_unique_identifier: string
  provider: string
  declaration: {
    credentials_schema: unknown[]
    provider_type: string
    identity: {
      author: string
      description: string
      icon: string | { background: string, content: string }
      label: string
      name: string
      tags: string[]
    }
    datasources: {
      description: string
      identity: {
        author: string
        icon?: string | { background: string, content: string }
        label: string
        name: string
        provider: string
      }
      parameters: unknown[]
      output_schema?: {
        type: string
        properties: Record<string, unknown>
      }
    }[]
  }
  is_authorized: boolean
}

export type Block = {
  classification: BlockClassificationEnum
  type: BlockEnum
  title: string
  description?: string
}

export type BlockMetadata = {
  type: BlockEnum
  title: string
  description?: string
  author?: string
  sort?: number
}

export type ToolProviderWithTools = ToolWithProvider & {
  tools: Tool[]
}

export type Tool = {
  name: string
  label: Record<string, string>
  description: Record<string, string>
  parameters?: Record<string, unknown>[]
}

export type NodeBlock = {
  metaData: {
    classification: BlockClassificationEnum
    sort: number
    type: BlockEnum
    title: string
    author?: string
    description?: string
  }
  defaultValue: Record<string, unknown>
  checkValid: () => { isValid: boolean }
}