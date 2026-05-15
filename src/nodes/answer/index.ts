import { BlockEnum } from '@/types'
import type { NodeConfig } from '@/types'
import AnswerNode from './AnswerNode.vue'
import AnswerPanel from './AnswerPanel.vue'
import type { AnswerNodeType } from './types'
import { defaultAnswerNode, answerNodeMeta } from './defaults'

export const answerNodeConfig: NodeConfig = {
  type: BlockEnum.Answer,
  component: AnswerNode,
  panel: AnswerPanel,
  defaultData: defaultAnswerNode as unknown as Record<string, unknown>,
}

export const answerNode = {
  ...answerNodeMeta,
  component: AnswerNode,
  panel: AnswerPanel,
  defaultValue: defaultAnswerNode,
}

export type { AnswerNodeType }
export { defaultAnswerNode }