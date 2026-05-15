import { BlockEnum } from '@/types'
import type { NodeConfig } from '@/types'
import TemplateTransformNode from './TemplateTransformNode.vue'
import TemplateTransformPanel from './TemplateTransformPanel.vue'
import type { TemplateTransformNodeType } from './types'
import { defaultTemplateTransformNode, templateTransformNodeMeta } from './defaults'

export const templateTransformNodeConfig: NodeConfig = {
  type: BlockEnum.TemplateTransform,
  component: TemplateTransformNode,
  panel: TemplateTransformPanel,
  defaultData: defaultTemplateTransformNode as unknown as Record<string, unknown>,
}

export const templateTransformNode = {
  ...templateTransformNodeMeta,
  component: TemplateTransformNode,
  panel: TemplateTransformPanel,
  defaultValue: defaultTemplateTransformNode,
}

export type { TemplateTransformNodeType }
export { defaultTemplateTransformNode }