import { BlockEnum } from '@/types'
import type { NodeConfig } from '@/types'
import VariableAssignerNode from './VariableAssignerNode.vue'
import VariableAssignerPanel from './VariableAssignerPanel.vue'
import type { VariableAssignerNodeType } from './types'
import { defaultVariableAssignerNode, variableAssignerNodeMeta } from './defaults'

export const variableAssignerNodeConfig: NodeConfig = {
  type: BlockEnum.VariableAssigner,
  component: VariableAssignerNode,
  panel: VariableAssignerPanel,
  defaultData: defaultVariableAssignerNode as unknown as Record<string, unknown>,
}

export const variableAssignerNode = {
  ...variableAssignerNodeMeta,
  component: VariableAssignerNode,
  panel: VariableAssignerPanel,
  defaultValue: defaultVariableAssignerNode,
}

export type { VariableAssignerNodeType }
export { defaultVariableAssignerNode }