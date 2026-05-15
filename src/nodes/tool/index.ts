import { BlockEnum } from '@/types'
import type { NodeConfig } from '@/types'
import ToolNode from './ToolNode.vue'
import ToolPanel from './ToolPanel.vue'
import type { ToolNodeType } from './types'
import { defaultToolNode, toolNodeMeta } from './defaults'

export const toolNodeConfig: NodeConfig = {
  type: BlockEnum.Tool,
  component: ToolNode,
  panel: ToolPanel,
  defaultData: defaultToolNode as unknown as Record<string, unknown>,
}

export const toolNode = {
  ...toolNodeMeta,
  component: ToolNode,
  panel: ToolPanel,
  defaultValue: defaultToolNode,
}

export type { ToolNodeType }
export { defaultToolNode }