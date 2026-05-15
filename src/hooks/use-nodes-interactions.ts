import { useVueFlow } from '@vue-flow/core'
import type { NodeChange } from '@vue-flow/core'
import { useWorkflowStore } from '@/stores'

export function useNodesInteractions() {
  const { applyNodeChanges } = useVueFlow()
  const store = useWorkflowStore()

  function handleNodesChange(changes: NodeChange[]) {
    // Apply changes to VueFlow
    applyNodeChanges(changes)

    // Sync to store
    changes.forEach((change) => {
      if (change.type === 'position' && change.position) {
        store.updateNode(change.id, {
          position: change.position,
        })
      }
      if (change.type === 'dimensions' && change.dimensions) {
        store.updateNode(change.id, {
          dimensions: change.dimensions,
        })
      }
      if (change.type === 'remove') {
        store.removeNode(change.id)
      }
      if (change.type === 'select') {
        store.updateNode(change.id, {
          selected: change.selected,
        })
      }
    })
  }

  function addNode(nodeData: {
    id: string
    type: string
    position: { x: number; y: number }
    data?: Record<string, unknown>
  }) {
    store.addNode({
      id: nodeData.id,
      type: nodeData.type as any,
      data: nodeData.data || {},
      position: nodeData.position,
    })
  }

  function removeNode(nodeId: string) {
    store.removeNode(nodeId)
  }

  function updateNodeData(nodeId: string, data: Record<string, unknown>) {
    store.updateNode(nodeId, { data })
  }

  function moveNode(nodeId: string, position: { x: number; y: number }) {
    store.updateNode(nodeId, { position })
  }

  function selectNode(nodeId: string, selected: boolean) {
    store.updateNode(nodeId, { selected })
  }

  function selectNodes(nodeIds: string[], selected: boolean) {
    nodeIds.forEach((id) => {
      store.updateNode(id, { selected })
    })
  }

  return {
    handleNodesChange,
    addNode,
    removeNode,
    updateNodeData,
    moveNode,
    selectNode,
    selectNodes,
  }
}