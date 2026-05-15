import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { WorkflowDSL, Node, Edge } from '@/types'

export const useWorkflowStore = defineStore('workflow', () => {
  // DSL state
  const dsl = ref<WorkflowDSL>({
    nodes: [],
    edges: [],
    viewport: { x: 0, y: 0, zoom: 1 },
  })

  // Derived state
  const nodes = computed(() => dsl.value.nodes)
  const edges = computed(() => dsl.value.edges)
  const viewport = computed(() => dsl.value.viewport)

  // Selected node
  const selectedNodeId = ref<string | null>(null)
  const selectedNode = computed(() =>
    selectedNodeId.value ? dsl.value.nodes.find(n => n.id === selectedNodeId.value) ?? null : null,
  )

  // DSL operations
  const setDsl = (newDsl: WorkflowDSL) => {
    dsl.value = newDsl
  }

  const $reset = () => {
    dsl.value = { nodes: [], edges: [], viewport: { x: 0, y: 0, zoom: 1 } }
    selectedNodeId.value = null
  }

  // Node CRUD
  const addNode = (node: Node) => {
    dsl.value.nodes.push(node)
    return node
  }

  const removeNode = (nodeId: string) => {
    dsl.value.nodes = dsl.value.nodes.filter(n => n.id !== nodeId)
    dsl.value.edges = dsl.value.edges.filter(e => e.source !== nodeId && e.target !== nodeId)
    if (selectedNodeId.value === nodeId)
      selectedNodeId.value = null
  }

  const updateNode = (nodeId: string, data: Partial<Node>) => {
    const idx = dsl.value.nodes.findIndex(n => n.id === nodeId)
    if (idx !== -1)
      dsl.value.nodes[idx] = { ...dsl.value.nodes[idx], ...data }
  }

  const getNode = (nodeId: string) => {
    return dsl.value.nodes.find(n => n.id === nodeId) ?? null
  }

  const selectNode = (nodeId: string | null) => {
    selectedNodeId.value = nodeId
  }

  // Edge CRUD
  const addEdge = (edge: Edge) => {
    // Avoid duplicate edges
    const exists = dsl.value.edges.some(
      e => e.source === edge.source && e.target === edge.target
        && e.sourceHandle === edge.sourceHandle && e.targetHandle === edge.targetHandle,
    )
    if (!exists)
      dsl.value.edges.push(edge)
    return edge
  }

  const removeEdge = (edgeId: string) => {
    dsl.value.edges = dsl.value.edges.filter(e => e.id !== edgeId)
  }

  const updateEdge = (edgeId: string, data: Partial<Edge>) => {
    const idx = dsl.value.edges.findIndex(e => e.id === edgeId)
    if (idx !== -1)
      dsl.value.edges[idx] = { ...dsl.value.edges[idx], ...data }
  }

  const getEdge = (edgeId: string) => {
    return dsl.value.edges.find(e => e.id === edgeId) ?? null
  }

  // Remove edges connected to a node (used when deleting a node)
  const removeEdgesForNode = (nodeId: string) => {
    dsl.value.edges = dsl.value.edges.filter(e => e.source !== nodeId && e.target !== nodeId)
  }

  // Viewport
  const updateViewport = (vp: { x: number; y: number; zoom: number }) => {
    dsl.value.viewport = vp
  }

  // Bulk operations
  const clearNodes = () => {
    dsl.value.nodes = []
  }

  const clearEdges = () => {
    dsl.value.edges = []
  }

  const setNodes = (nodes: Node[]) => {
    dsl.value.nodes = nodes
  }

  const setEdges = (edges: Edge[]) => {
    dsl.value.edges = edges
  }

  return {
    // State
    dsl,
    nodes,
    edges,
    viewport,
    selectedNodeId,
    selectedNode,
    // DSL
    setDsl,
    $reset,
    // Node CRUD
    addNode,
    removeNode,
    updateNode,
    getNode,
    selectNode,
    removeEdgesForNode,
    // Edge CRUD
    addEdge,
    removeEdge,
    updateEdge,
    getEdge,
    // Viewport
    updateViewport,
    // Bulk
    clearNodes,
    clearEdges,
    setNodes,
    setEdges,
  }
})