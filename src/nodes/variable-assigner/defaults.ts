import type { VariableAssignerNodeType } from './types'
import { VarType } from '@/types'

export const defaultVariableAssignerNode: VariableAssignerNodeType = {
  output_type: VarType.any,
  variables: [],
  advanced_settings: {
    group_enabled: false,
    groups: [],
  },
}

export const variableAssignerNodeMeta = {
  type: 'variable-assigner' as const,
  label: 'Variable Assigner',
  description: 'Assign values to workflow variables',
  sort: 3,
}