import type { AnswerNodeType } from './types'

export const defaultAnswerNode: AnswerNodeType = {
  variables: [],
  answer: '',
}

export const answerNodeMeta = {
  type: 'answer' as const,
  label: 'Answer',
  description: 'Send a text response',
  sort: 1,
}