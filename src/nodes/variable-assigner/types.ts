import type { CommonNodeType, ValueSelector, VarType } from '@/types'

export type VarGroupItem = {
  output_type: VarType
  variables: ValueSelector[]
}

export type AdvancedSettings = {
  group_enabled: boolean
  groups: Array<{
    group_name: string
    groupId: string
  } & VarGroupItem>
}

export type VariableAssignerNodeType = CommonNodeType & VarGroupItem & {
  advanced_settings: AdvancedSettings
}