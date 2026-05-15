import { BlockEnum } from '@/types'
import type { NodeConfig } from '@/types'
import StartNode from './StartNode.vue'
import StartPanel from './StartPanel.vue'
import type { StartNodeType } from './types'
import { defaultStartNode, startNodeMeta } from './defaults'

export const startNodeConfig: NodeConfig = {
  type: BlockEnum.Start,
  component: StartNode,
  panel: StartPanel,
  defaultData: defaultStartNode as unknown as Record<string, unknown>,
}

// Export meta for block selector
export const startNode = {
  ...startNodeMeta,
  component: StartNode,
  panel: StartPanel,
  defaultValue: defaultStartNode,
}

export type { StartNodeType }
export { defaultStartNode }