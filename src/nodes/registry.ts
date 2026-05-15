import type { Component } from 'vue'
import type { BlockEnum, NodeConfig } from '@/types'

const nodeRegistry = new Map<BlockEnum, NodeConfig>()

export function registerNode(config: NodeConfig) {
  nodeRegistry.set(config.type, config)
}

export function getNodeConfig(type: BlockEnum): NodeConfig | undefined {
  return nodeRegistry.get(type)
}

export function getAllNodeConfigs(): NodeConfig[] {
  return Array.from(nodeRegistry.values())
}

export function getRegisteredTypes(): BlockEnum[] {
  return Array.from(nodeRegistry.keys())
}

export const nodeComponents: Record<string, Component> = {}
export const nodePanels: Record<string, Component> = {}

export function registerNodeComponent(type: string, component: Component) {
  nodeComponents[type] = component
}

export function registerNodePanel(type: string, panel: Component) {
  nodePanels[type] = panel
}