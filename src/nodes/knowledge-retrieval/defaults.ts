import type { KnowledgeRetrievalNodeType } from './types'
import { RetrievalMode } from './types'

export const defaultKnowledgeRetrievalNode: KnowledgeRetrievalNodeType = {
  query_variable_selector: [],
  query_attachment_selector: [],
  dataset_ids: [],
  retrieval_mode: RetrievalMode.multiWay,
  multiple_retrieval_config: {
    top_k: 10,
    score_threshold: undefined,
    reranking_enable: false,
  },
}

export const knowledgeRetrievalNodeMeta = {
  type: 'knowledge-retrieval' as const,
  label: 'Knowledge Retrieval',
  description: 'Query knowledge bases for relevant content',
  sort: 2,
}