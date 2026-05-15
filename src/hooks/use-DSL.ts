import { computed } from 'vue'
import { useWorkflowStore } from '@/stores'
import type { WorkflowDSL, Node, Edge } from '@/types'

export function useDSL() {
  const workflowStore = useWorkflowStore()

  const dsl = computed(() => workflowStore.dsl)
  const nodes = computed(() => workflowStore.nodes)
  const edges = computed(() => workflowStore.edges)
  const viewport = computed(() => workflowStore.viewport)

  function exportDSL(): WorkflowDSL {
    return {
      version: '1.0',
      nodes: nodes.value,
      edges: edges.value,
      viewport: viewport.value,
    }
  }

  function importDSL(newDsl: WorkflowDSL): boolean {
    if (!validateDSL(newDsl))
      return false

    workflowStore.setDsl(newDsl)
    return true
  }

  function validateDSL(dsl: unknown): dsl is WorkflowDSL {
    if (!dsl || typeof dsl !== 'object')
      return false

    const dslObj = dsl as Record<string, unknown>

    if (!Array.isArray(dslObj.nodes))
      return false

    if (!Array.isArray(dslObj.edges))
      return false

    // Validate nodes structure
    for (const node of dslObj.nodes) {
      if (!node || typeof node !== 'object')
        return false
      const nodeObj = node as Record<string, unknown>
      if (typeof nodeObj.id !== 'string')
        return false
      if (typeof nodeObj.type !== 'string')
        return false
      if (!nodeObj.position || typeof nodeObj.position !== 'object')
        return false
    }

    // Validate edges structure
    for (const edge of dslObj.edges) {
      if (!edge || typeof edge !== 'object')
        return false
      const edgeObj = edge as Record<string, unknown>
      if (typeof edgeObj.id !== 'string')
        return false
      if (typeof edgeObj.source !== 'string')
        return false
      if (typeof edgeObj.target !== 'string')
        return false
    }

    return true
  }

  function setNodes(newNodes: Node[]) {
    workflowStore.setNodes(newNodes)
  }

  function setEdges(newEdges: Edge[]) {
    workflowStore.setEdges(newEdges)
  }

  function clearWorkflow() {
    workflowStore.clearNodes()
    workflowStore.clearEdges()
  }

  return {
    dsl,
    nodes,
    edges,
    viewport,
    exportDSL,
    importDSL,
    validateDSL,
    setNodes,
    setEdges,
    clearWorkflow,
  }
}
