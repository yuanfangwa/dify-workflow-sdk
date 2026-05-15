import { computed } from 'vue'
import { registerNode, getNodeConfig, getAllNodeConfigs, getRegisteredTypes } from '@/nodes/registry'
import {
  startNode,
  endNode,
  llmNode,
  codeNode,
  ifElseNode,
  answerNode,
} from '@/nodes'

import type { Component } from 'vue'

// Export node components directly for canvas registration
export {
  startNode,
  endNode,
  llmNode,
  codeNode,
  ifElseNode,
  answerNode,
} from '@/nodes'

// Re-export node types
export type { StartNodeType } from '@/nodes/start'
export type { EndNodeType } from '@/nodes/end'
export type { LLMNodeType } from '@/nodes/llm'
export type { CodeNodeType } from '@/nodes/code'
export type { IfElseNodeType } from '@/nodes/if-else'
export type { AnswerNodeType } from '@/nodes/answer'

// Map node type to component for canvas
const nodeComponents: Record<string, Component> = {}

// Register all P0 nodes
export function registerAllNodes() {
  registerNode(startNode as any)
  registerNode(endNode as any)
  registerNode(llmNode as any)
  registerNode(codeNode as any)
  registerNode(ifElseNode as any)
  registerNode(answerNode as any)

  // Also populate the component map
  nodeComponents['start'] = startNode.component as any
  nodeComponents['end'] = endNode.component as any
  nodeComponents['llm'] = llmNode.component as any
  nodeComponents['code'] = codeNode.component as any
  nodeComponents['if-else'] = ifElseNode.component as any
  nodeComponents['answer'] = answerNode.component as any
}

// Get node component by type
export function getNodeComponent(type: string): Component | undefined {
  return nodeComponents[type]
}

// Node composable for managing node state
export function useNodes() {
  const registeredTypes = computed(() => getRegisteredTypes())
  const allConfigs = computed(() => getAllNodeConfigs())

  function getNodeByType(type: string) {
    return getNodeConfig(type as any)
  }

  return {
    registeredTypes,
    allConfigs,
    getNodeByType,
    registerAllNodes,
    getNodeComponent,
    nodeComponents,
  }
}

// Node validation helper
export function validateNode(type: string, data: any): { isValid: boolean; errorMessage?: string } {
  const config = getNodeConfig(type as any)
  if (!config) {
    return { isValid: false, errorMessage: `Unknown node type: ${type}` }
  }
  return { isValid: true }
}