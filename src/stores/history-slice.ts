import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Node, Edge } from '@/types'

export type HistoryEventType = string

export type WorkflowHistoryState = {
  nodes: Node[]
  edges: Edge[]
  workflowHistoryEvent: HistoryEventType | undefined
  workflowHistoryEventMeta?: {
    nodeId?: string
    nodeTitle?: string
  }
}

export const useHistorySliceStore = defineStore('historySlice', () => {
  const workflowHistory = ref<WorkflowHistoryState>({
    nodes: [],
    edges: [],
    workflowHistoryEvent: undefined,
    workflowHistoryEventMeta: undefined,
  })
  const historyShortcutsEnabled = ref(true)
  const historyWorkflowData = ref<{
    nodes: Node[]
    edges: Edge[]
    name?: string
  } | null>(null)
  const showRunHistory = ref(false)
  const versionHistory = ref<Array<{
    id: string
    version: string
    createdAt: string
    nodes: Node[]
    edges: Edge[]
  }>>([])

  const setWorkflowHistory = (history: WorkflowHistoryState) => {
    workflowHistory.value = history
  }

  const setHistoryShortcutsEnabled = (enabled: boolean) => {
    historyShortcutsEnabled.value = enabled
  }

  const setHistoryWorkflowData = (data: typeof historyWorkflowData.value) => {
    historyWorkflowData.value = data
  }

  const setShowRunHistory = (show: boolean) => {
    showRunHistory.value = show
  }

  const setVersionHistory = (history: typeof versionHistory.value) => {
    versionHistory.value = history
  }

  const pushHistory = (
    nodes: Node[],
    edges: Edge[],
    event?: HistoryEventType,
    meta?: WorkflowHistoryState['workflowHistoryEventMeta'],
  ) => {
    workflowHistory.value = { nodes, edges, workflowHistoryEvent: event, workflowHistoryEventMeta: meta }
  }

  return {
    workflowHistory,
    historyShortcutsEnabled,
    historyWorkflowData,
    showRunHistory,
    versionHistory,
    setWorkflowHistory,
    setHistoryShortcutsEnabled,
    setHistoryWorkflowData,
    setShowRunHistory,
    setVersionHistory,
    pushHistory,
  }
})