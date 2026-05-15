import { createPinia } from 'pinia'

export const pinia = createPinia()

export { useWorkflowStore } from './workflow'
export { useNodeSliceStore } from './node-slice'
export { useEdgeSliceStore } from './edge-slice'
export { usePanelSliceStore } from './panel-slice'
export { useHistorySliceStore } from './history-slice'
export { useVariablesSliceStore } from './variables-slice'
export { useRunSliceStore } from './run-slice'