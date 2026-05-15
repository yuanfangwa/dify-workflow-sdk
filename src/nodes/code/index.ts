import { BlockEnum } from '@/types'
import type { NodeConfig } from '@/types'
import CodeNode from './CodeNode.vue'
import CodePanel from './CodePanel.vue'
import type { CodeNodeType } from './types'
import { defaultCodeNode, codeNodeMeta } from './defaults'

export const codeNodeConfig: NodeConfig = {
  type: BlockEnum.Code,
  component: CodeNode,
  panel: CodePanel,
  defaultData: defaultCodeNode as unknown as Record<string, unknown>,
}

export const codeNode = {
  ...codeNodeMeta,
  component: CodeNode,
  panel: CodePanel,
  defaultValue: defaultCodeNode,
}

export type { CodeNodeType }
export { defaultCodeNode }