import { BlockEnum } from '@/types'
import type { NodeConfig } from '@/types'
import KnowledgeRetrievalNode from './KnowledgeRetrievalNode.vue'
import KnowledgeRetrievalPanel from './KnowledgeRetrievalPanel.vue'
import type { KnowledgeRetrievalNodeType } from './types'
import { defaultKnowledgeRetrievalNode, knowledgeRetrievalNodeMeta } from './defaults'

export const knowledgeRetrievalNodeConfig: NodeConfig = {
  type: BlockEnum.KnowledgeRetrieval,
  component: KnowledgeRetrievalNode,
  panel: KnowledgeRetrievalPanel,
  defaultData: defaultKnowledgeRetrievalNode as unknown as Record<string, unknown>,
}

export const knowledgeRetrievalNode = {
  ...knowledgeRetrievalNodeMeta,
  component: KnowledgeRetrievalNode,
  panel: KnowledgeRetrievalPanel,
  defaultValue: defaultKnowledgeRetrievalNode,
}

export type { KnowledgeRetrievalNodeType }
export { defaultKnowledgeRetrievalNode }