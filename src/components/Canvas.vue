<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { VueFlow, useVueFlow } from '@vue-flow/core'
import type { Node, Edge, Connection, NodeChange, EdgeChange } from '@vue-flow/core'
import { useWorkflowStore } from '@/stores'
import { registerAllNodes } from '@/composables'
import Background from './Background.vue'
import Controls from './Controls.vue'
import CustomEdge from './CustomEdge.vue'
import ConnectionLine from './ConnectionLine.vue'

// Import all node components for registration
import { startNode as StartNode } from '@/nodes/start'
import { endNode as EndNode } from '@/nodes/end'
import { llmNode as LLMNode } from '@/nodes/llm'
import { codeNode as CodeNode } from '@/nodes/code'
import { ifElseNode as IfElseNode } from '@/nodes/if-else'
import { answerNode as AnswerNode } from '@/nodes/answer'

// Viewport type
interface Viewport {
  x: number
  y: number
  zoom: number
}

defineProps<{
  nodes?: Node[]
  edges?: Edge[]
  readonly?: boolean
}>()

const emit = defineEmits<{
  'nodes-change': [changes: NodeChange[]]
  'edges-change': [changes: EdgeChange[]]
  'viewport-change': [viewport: Viewport]
  'connect': [connection: Connection]
  'drop': [event: DragEvent]
  'dragover': [event: DragEvent]
}>()

const store = useWorkflowStore()
const { fitView, zoomIn, zoomOut, getViewport, setViewport, findNode } = useVueFlow()

// Register all P0 nodes on mount
onMounted(() => {
  registerAllNodes()
})

// Node type mapping for VueFlow
const nodeTypes = computed(() => ({
  start: StartNode,
  end: EndNode,
  llm: LLMNode,
  code: CodeNode,
  'if-else': IfElseNode,
  answer: AnswerNode,
}))

const viewportState = ref<Viewport>({ x: 0, y: 0, zoom: 1 })

const edgeTypes = {
  custom: CustomEdge,
}

function handleNodesChange(changes: NodeChange[]) {
  emit('nodes-change', changes)
  // Sync to store
  changes.forEach((change) => {
    if (change.type === 'position' && change.position) {
      store.updateNode(change.id, { position: change.position })
    }
    if (change.type === 'remove') {
      store.removeNode(change.id)
    }
  })
}

function handleEdgesChange(changes: EdgeChange[]) {
  emit('edges-change', changes)
  // Sync to store
  changes.forEach((change) => {
    if (change.type === 'remove') {
      store.removeEdge(change.id)
    }
  })
}

let edgeIdCounter = 0

function handleConnect(connection: Connection) {
  emit('connect', connection)
  // Add edge to store
  if (connection.source && connection.target) {
    store.addEdge({
      id: `edge-${++edgeIdCounter}`,
      source: connection.source,
      target: connection.target,
      sourceHandle: connection.sourceHandle || undefined,
      targetHandle: connection.targetHandle || undefined,
      type: 'custom',
    })
  }
}

// VueFlow @move-end passes { event, flowTransform }
function handleMoveEnd(payload: { event: any; flowTransform: { x: number; y: number; zoom: number } }) {
  const viewport: Viewport = {
    x: payload.flowTransform.x,
    y: payload.flowTransform.y,
    zoom: payload.flowTransform.zoom,
  }
  viewportState.value = viewport
  emit('viewport-change', viewport)
  store.updateViewport(viewport)
}

function handleDrop(event: DragEvent) {
  emit('drop', event)
}

function handleDragOver(event: DragEvent) {
  emit('dragover', event)
}

function fitViewAnimated(options?: { duration?: number }) {
  fitView(options)
}

function zoomToLevel(level: number) {
  const currentZoom = getViewport().zoom
  const delta = level - currentZoom
  if (delta > 0) {
    for (let i = 0; i < Math.ceil(delta * 10); i++) {
      zoomIn()
    }
  } else {
    for (let i = 0; i < Math.ceil(Math.abs(delta) * 10); i++) {
      zoomOut()
    }
  }
}

function centerOnNodeById(nodeId: string) {
  const node = findNode(nodeId)
  if (node) {
    setViewport({ x: -node.position.x, y: -node.position.y, zoom: 1 })
  }
}

function getViewportState() {
  return getViewport()
}

function setViewportState(x: number, y: number, zoom: number) {
  setViewport({ x, y, zoom })
}

defineExpose({
  fitView: fitViewAnimated,
  zoomIn,
  zoomOut,
  zoomTo: zoomToLevel,
  centerOn: centerOnNodeById,
  getViewport: getViewportState,
  setViewport: setViewportState,
})
</script>

<template>
  <div class="canvas-wrapper">
    <VueFlow
      :nodes="nodes"
      :edges="edges"
      :node-types="nodeTypes"
      :edge-types="edgeTypes"
      :connection-line-component="ConnectionLine"
      :readonly="readonly"
      :default-viewport="{ x: 0, y: 0, zoom: 1 }"
      :min-zoom="0.1"
      :max-zoom="2"
      :snap-to-grid="true"
      :snap-grid="[15, 15]"
      :nodes-draggable="true"
      :nodes-connectable="true"
      :elements-selectable="true"
      :select-nodes-on-drag="true"
      :pan-on-drag="true"
      :pan-on-scroll="true"
      :zoom-on-scroll="true"
      :zoom-on-pinch="true"
      :attribution="false"
      @nodes-change="handleNodesChange"
      @edges-change="handleEdgesChange"
      @connect="handleConnect"
      @move-end="handleMoveEnd"
      @drop="handleDrop"
      @dragover="handleDragOver"
    >
      <Background variant="dots" :gap="20" :size="1" />
      <Controls />
    </VueFlow>
  </div>
</template>

<style scoped>
.canvas-wrapper {
  width: 100%;
  height: 100%;
  min-height: 400px;
}

.canvas-wrapper :deep(.vue-flow) {
  width: 100%;
  height: 100%;
}

.canvas-wrapper :deep(.vue-flow__background) {
  background-color: var(--bg-color, #fafafa);
}

.canvas-wrapper :deep(.vue-flow__controls) {
  bottom: 20px;
  left: 20px;
}

.canvas-wrapper :deep(.vue-flow__edge-path) {
  stroke: var(--edge-color, #D0D5DD);
  stroke-width: 2;
}

.canvas-wrapper :deep(.vue-flow__handle) {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: var(--handle-color, #D0D5DD);
}
</style>