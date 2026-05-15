import { BlockEnum } from '@/types'
import type { NodeConfig } from '@/types'
import EndNode from './EndNode.vue'
import EndPanel from './EndPanel.vue'
import type { EndNodeType } from './types'
import { defaultEndNode, endNodeMeta } from './defaults'

export const endNodeConfig: NodeConfig = {
  type: BlockEnum.End,
  component: EndNode,
  panel: EndPanel,
  defaultData: defaultEndNode as unknown as Record<string, unknown>,
}

export const endNode = {
  ...endNodeMeta,
  component: EndNode,
  panel: EndPanel,
  defaultValue: defaultEndNode,
}

export type { EndNodeType }
export { defaultEndNode }