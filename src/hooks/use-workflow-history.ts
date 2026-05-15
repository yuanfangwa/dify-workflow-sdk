import { ref, computed } from 'vue'
import { useHistorySliceStore } from '@/stores'
import { useWorkflowStore } from '@/stores'
import type { Node, Edge } from '@/types'
import type { HistoryEventType } from '@/stores/history-slice'

// Simple undo/redo stack implementation
const undoStack = ref<Array<{
  nodes: Node[]
  edges: Edge[]
}>>([])
const redoStack = ref<Array<{
  nodes: Node[]
  edges: Edge[]
}>>([])

export function useWorkflowHistory() {
  const historyStore = useHistorySliceStore()
  const workflowStore = useWorkflowStore()

  const canUndo = computed(() => undoStack.value.length > 0)
  const canRedo = computed(() => redoStack.value.length > 0)
  const historyEnabled = computed(() => historyStore.historyShortcutsEnabled)

  function pushHistory(
    event?: HistoryEventType,
    meta?: { nodeId?: string; nodeTitle?: string },
  ) {
    const currentState = {
      nodes: JSON.parse(JSON.stringify(workflowStore.nodes)),
      edges: JSON.parse(JSON.stringify(workflowStore.edges)),
    }

    undoStack.value.push(currentState)
    redoStack.value = [] // Clear redo stack on new action

    // Also sync to history store
    historyStore.pushHistory(
      currentState.nodes,
      currentState.edges,
      event,
      meta,
    )
  }

  function undo() {
    if (!canUndo.value)
      return

    // Save current state to redo stack
    const currentState = {
      nodes: JSON.parse(JSON.stringify(workflowStore.nodes)),
      edges: JSON.parse(JSON.stringify(workflowStore.edges)),
    }
    redoStack.value.push(currentState)

    // Pop from undo stack and apply
    const previousState = undoStack.value.pop()!
    workflowStore.setNodes(previousState.nodes)
    workflowStore.setEdges(previousState.edges)
  }

  function redo() {
    if (!canRedo.value)
      return

    // Save current state to undo stack
    const currentState = {
      nodes: JSON.parse(JSON.stringify(workflowStore.nodes)),
      edges: JSON.parse(JSON.stringify(workflowStore.edges)),
    }
    undoStack.value.push(currentState)

    // Pop from redo stack and apply
    const nextState = redoStack.value.pop()!
    workflowStore.setNodes(nextState.nodes)
    workflowStore.setEdges(nextState.edges)
  }

  function clearHistory() {
    undoStack.value = []
    redoStack.value = []
  }

  function setHistoryEnabled(enabled: boolean) {
    historyStore.setHistoryShortcutsEnabled(enabled)
  }

  return {
    canUndo,
    canRedo,
    historyEnabled,
    pushHistory,
    undo,
    redo,
    clearHistory,
    setHistoryEnabled,
    // From history store
    showRunHistory: computed(() => historyStore.showRunHistory),
    versionHistory: computed(() => historyStore.versionHistory),
    setShowRunHistory: historyStore.setShowRunHistory,
    setVersionHistory: historyStore.setVersionHistory,
  }
}
