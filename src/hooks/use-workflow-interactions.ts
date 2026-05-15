import { computed } from 'vue'
import { useVueFlow } from '@vue-flow/core'
import { useWorkflowStore, useNodeSliceStore } from '@/stores'
import type { Node, Edge } from '@/types'
import { nanoid } from 'nanoid'

export function useWorkflowInteractions() {
  const workflowStore = useWorkflowStore()
  const nodeSliceStore = useNodeSliceStore()
  const { applyNodeChanges, applyEdgeChanges } = useVueFlow()

  const selectedNodeId = computed(() => workflowStore.selectedNodeId)
  const selectedNode = computed(() => workflowStore.selectedNode)
  const nodes = computed(() => workflowStore.nodes)
  const edges = computed(() => workflowStore.edges)

  // Selection
  function selectNode(nodeId: string | null) {
    workflowStore.selectNode(nodeId)
  }

  function deselectAll() {
    workflowStore.selectNode(null)
    // Deselect all nodes in the graph
    nodes.value.forEach((node) => {
      workflowStore.updateNode(node.id, { selected: false })
    })
  }

  // Node CRUD
  function addNode(node: Node): Node {
    return workflowStore.addNode(node)
  }

  function removeNode(nodeId: string) {
    workflowStore.removeNode(nodeId)
  }

  function updateNode(nodeId: string, data: Partial<Node>) {
    workflowStore.updateNode(nodeId, data)
  }

  function getNode(nodeId: string): Node | null {
    return workflowStore.getNode(nodeId)
  }

  // Copy/Paste
  function copyNode(nodeId: string) {
    const node = workflowStore.getNode(nodeId)
    if (!node)
      return null

    // Store copy data in nodeSliceStore for paste
    nodeSliceStore.setCandidateNode({
      id: nanoid(),
      type: node.type,
      position: {
        x: node.position.x + 50,
        y: node.position.y + 50,
      },
      data: JSON.parse(JSON.stringify(node.data)),
    })

    return nodeSliceStore.candidateNode
  }

  function pasteNode(): Node | null {
    const candidate = nodeSliceStore.candidateNode
    if (!candidate)
      return null

    const newNode = workflowStore.addNode({
      id: nanoid(),
      type: candidate.type as any,
      position: candidate.position,
      data: candidate.data,
    })

    nodeSliceStore.setCandidateNode(null)
    return newNode
  }

  function duplicateNode(nodeId: string): Node | null {
    const node = workflowStore.getNode(nodeId)
    if (!node)
      return null

    return workflowStore.addNode({
      id: nanoid(),
      type: node.type as any,
      position: {
        x: node.position.x + 50,
        y: node.position.y + 50,
      },
      data: JSON.parse(JSON.stringify(node.data)),
    })
  }

  // Delete
  function deleteNode(nodeId: string) {
    workflowStore.removeNode(nodeId)
  }

  function deleteEdge(edgeId: string) {
    workflowStore.removeEdge(edgeId)
  }

  // Connection
  function connectNodes(
    sourceId: string,
    targetId: string,
    sourceHandle?: string,
    targetHandle?: string,
  ): Edge {
    const edge: Edge = {
      id: nanoid(),
      source: sourceId,
      target: targetId,
      sourceHandle,
      targetHandle,
    }
    return workflowStore.addEdge(edge)
  }

  // Edge operations
  function getEdge(edgeId: string): Edge | null {
    return workflowStore.getEdge(edgeId)
  }

  function updateEdge(edgeId: string, data: Partial<Edge>) {
    workflowStore.updateEdge(edgeId, data)
  }

  // Node menu
  function showNodeMenu(clientX: number, clientY: number, nodeId: string) {
    nodeSliceStore.setNodeMenu({ clientX, clientY, nodeId })
  }

  function hideNodeMenu() {
    nodeSliceStore.setNodeMenu(null)
  }

  // Connecting node
  function startConnecting(nodeId: string, nodeType: string, handleType: string, handleId: string | null) {
    nodeSliceStore.setConnectingNodePayload({ nodeId, nodeType, handleType, handleId })
  }

  function endConnecting() {
    nodeSliceStore.setConnectingNodePayload(null)
  }

  return {
    // State
    selectedNodeId,
    selectedNode,
    nodes,
    edges,
    // Selection
    selectNode,
    deselectAll,
    // Node CRUD
    addNode,
    removeNode,
    updateNode,
    getNode,
    // Copy/Paste
    copyNode,
    pasteNode,
    duplicateNode,
    // Delete
    deleteNode,
    deleteEdge,
    // Connection
    connectNodes,
    // Edge operations
    getEdge,
    updateEdge,
    // Menu
    showNodeMenu,
    hideNodeMenu,
    nodeMenu: computed(() => nodeSliceStore.nodeMenu),
    // Connecting
    startConnecting,
    endConnecting,
    connectingNode: computed(() => nodeSliceStore.connectingNodePayload),
  }
}
