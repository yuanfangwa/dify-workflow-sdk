import type { IfElseNodeType } from './types'
import { LogicalOperator } from './types'

export const defaultIfElseNode: IfElseNodeType = {
  _targetBranches: [
    { id: 'true', name: 'IF' },
    { id: 'false', name: 'ELSE' },
  ],
  cases: [
    {
      case_id: 'true',
      logical_operator: LogicalOperator.and,
      conditions: [],
    },
  ],
  isInIteration: false,
  isInLoop: false,
}

export const ifElseNodeMeta = {
  type: 'if-else' as const,
  label: 'If-Else',
  description: 'Branch based on conditions',
  sort: 1,
}