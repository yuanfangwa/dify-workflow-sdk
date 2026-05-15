import { BlockEnum } from '@/types'
import type { NodeConfig } from '@/types'
import IfElseNode from './IfElseNode.vue'
import IfElsePanel from './IfElsePanel.vue'
import type { IfElseNodeType } from './types'
import { defaultIfElseNode, ifElseNodeMeta } from './defaults'

export const ifElseNodeConfig: NodeConfig = {
  type: BlockEnum.IfElse,
  component: IfElseNode,
  panel: IfElsePanel,
  defaultData: defaultIfElseNode as unknown as Record<string, unknown>,
}

export const ifElseNode = {
  ...ifElseNodeMeta,
  component: IfElseNode,
  panel: IfElsePanel,
  defaultValue: defaultIfElseNode,
}

export type { IfElseNodeType }
export { defaultIfElseNode }