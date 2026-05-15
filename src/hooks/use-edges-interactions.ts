import { useVueFlow } from '@vue-flow/core'
import type { EdgeChange, Connection } from '@vue-flow/core'
import { useWorkflowStore } from '@/stores'

export function useEdgesInteractions() {
  const { applyEdgeChanges } = useVueFlow()
  const store = useWorkflowStore()

  function handleEdgesChange(changes: EdgeChange[]) {
    // Apply changes to VueFlow
    applyEdgeChanges(changes)

    // Sync to store
    changes.forEach((change) => {
      if (change.type === 'remove') {
        store.removeEdge(change.id)
      }
      if (change.type === 'select') {
        store.updateEdge(change.id, {
          selected: change.selected,
        })
      }
    })
  }

  function addEdge(edgeData: {
    id?: string
    source: string
    target: string
    sourceHandle?: string
    targetHandle?: string
    type?: string
    data?: Record<string, unknown>
  }) {
    store.addEdge({
      id: edgeData.id || `edge-${Date.now()}`,
      source: edgeData.source,
      target: edgeData.target,
      sourceHandle: edgeData.sourceHandle,
      targetHandle: edgeData.targetHandle,
      type: edgeData.type || 'custom',
      data: edgeData.data,
    })
  }

  function removeEdge(edgeId: string) {
    store.removeEdge(edgeId)
  }

  function updateEdgeData(edgeId: string, data: Record<string, unknown>) {
    store.updateEdge(edgeId, { data })
  }

  function selectEdge(edgeId: string, selected: boolean) {
    store.updateEdge(edgeId, { selected })
  }

  function handleConnect(connection: Connection) {
    if (!connection.source || !connection.target) return

    addEdge({
      source: connection.source,
      target: connection.target,
      sourceHandle: connection.sourceHandle || undefined,
      targetHandle: connection.targetHandle || undefined,
      type: 'custom',
    })
  }

  return {
    handleEdgesChange,
    addEdge,
    removeEdge,
    updateEdgeData,
    selectEdge,
    handleConnect,
  }
}