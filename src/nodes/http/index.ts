import { BlockEnum } from '@/types'
import type { NodeConfig } from '@/types'
import HttpNode from './HttpNode.vue'
import HttpPanel from './HttpPanel.vue'
import type { HttpNodeType } from './types'
import { defaultHttpNode, httpNodeMeta } from './defaults'

export const httpNodeConfig: NodeConfig = {
  type: BlockEnum.HTTP,
  component: HttpNode,
  panel: HttpPanel,
  defaultData: defaultHttpNode as unknown as Record<string, unknown>,
}

export const httpNode = {
  ...httpNodeMeta,
  component: HttpNode,
  panel: HttpPanel,
  defaultValue: defaultHttpNode,
}

export type { HttpNodeType }
export { defaultHttpNode }