import { computed } from 'vue'
import { useWorkflowStore } from '@/stores'
import type { WorkflowDSL, Node, Edge } from '@/types'

export function useWorkflow() {
  const store = useWorkflowStore()

  const nodes = computed(() => store.nodes)
  const edges = computed(() => store.edges)
  const viewport = computed(() => store.viewport)
  const dsl = computed(() => store.dsl)

  function setDsl(newDsl: WorkflowDSL) {
    store.setDsl(newDsl)
  }

  function addNode(node: Node) {
    store.addNode(node)
  }

  function removeNode(nodeId: string) {
    store.removeNode(nodeId)
  }

  function updateNode(nodeId: string, data: Partial<Node>) {
    store.updateNode(nodeId, data)
  }

  function addEdge(edge: Edge) {
    store.addEdge(edge)
  }

  function removeEdge(edgeId: string) {
    store.removeEdge(edgeId)
  }

  function updateViewport(vp: { x: number; y: number; zoom: number }) {
    store.updateViewport(vp)
  }

  function reset() {
    store.$reset()
  }

  return {
    dsl,
    nodes,
    edges,
    viewport,
    setDsl,
    addNode,
    removeNode,
    updateNode,
    addEdge,
    removeEdge,
    updateViewport,
    reset,
  }
}
