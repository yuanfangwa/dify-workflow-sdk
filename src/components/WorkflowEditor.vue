<script setup lang="ts">
import { provide, watch, ref } from 'vue'
import type { Node, Edge, Connection, NodeChange, EdgeChange } from '@vue-flow/core'
import Canvas from './Canvas.vue'
import { useWorkflow } from '@/composables'
import type { WorkflowEditorProps, WorkflowDSL } from '@/types'

// Viewport type
interface Viewport {
  x: number
  y: number
  zoom: number
}

const props = withDefaults(defineProps<WorkflowEditorProps>(), {
  dsl: () => ({ nodes: [], edges: [] }),
  readonly: false,
  nodesConfig: () => [],
})

const emit = defineEmits<{
  'change': [dsl: WorkflowDSL]
  'run': [dsl: WorkflowDSL]
  'save': [dsl: WorkflowDSL]
}>()

const { nodes, edges, setDsl, updateViewport } = useWorkflow()
const canvasRef = ref<InstanceType<typeof Canvas> | null>(null)

// Sync DSL to store
watch(
  () => props.dsl,
  (newDsl) => {
    setDsl(newDsl)
  },
  { immediate: true, deep: true },
)

function handleMoveEnd(viewport: Viewport) {
  updateViewport(viewport)
  emit('change', { nodes: nodes.value, edges: edges.value, viewport })
}

// Expose canvas methods
function fitView(options?: { duration?: number }) {
  canvasRef.value?.fitView(options)
}

function zoomTo(level: number) {
  canvasRef.value?.zoomTo(level)
}

function centerOn(nodeId: string) {
  canvasRef.value?.centerOn(nodeId)
}

function getViewport() {
  return canvasRef.value?.getViewport()
}

function setViewport(x: number, y: number, zoom: number) {
  canvasRef.value?.setViewport(x, y, zoom)
}

// Provide readonly mode to child components
provide('readonly', props.readonly)

defineExpose({
  fitView,
  zoomTo,
  centerOn,
  getViewport,
  setViewport,
})
</script>

<template>
  <div class="workflow-editor">
    <Canvas
      ref="canvasRef"
      :nodes="nodes as Node[]"
      :edges="edges as Edge[]"
      :readonly="readonly"
      @viewport-change="handleMoveEnd"
      @drop="(e: DragEvent) => {}"
      @dragover="(e: DragEvent) => {}"
    />
  </div>
</template>

<style scoped>
.workflow-editor {
  width: 100%;
  height: 100%;
  min-height: 400px;
  position: relative;
  overflow: hidden;
}
</style>
