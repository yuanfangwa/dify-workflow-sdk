import { BlockEnum } from '@/types'
import type { NodeConfig } from '@/types'
import LLMNode from './LLMNode.vue'
import LLMPanel from './LLMPanel.vue'
import type { LLMNodeType } from './types'
import { defaultLLMNode, llmNodeMeta } from './defaults'

export const llmNodeConfig: NodeConfig = {
  type: BlockEnum.LLM,
  component: LLMNode,
  panel: LLMPanel,
  defaultData: defaultLLMNode as unknown as Record<string, unknown>,
}

export const llmNode = {
  ...llmNodeMeta,
  component: LLMNode,
  panel: LLMPanel,
  defaultValue: defaultLLMNode,
}

export type { LLMNodeType }
export { defaultLLMNode }