<script setup lang="ts">
import { computed } from 'vue'
import { getBezierPath, BaseEdge, EdgeLabelRenderer, type EdgeProps } from '@vue-flow/core'
import { Position } from '@vue-flow/core'

const props = defineProps<EdgeProps>()

const [path, labelX, labelY] = getBezierPath({
  sourceX: props.sourceX - 8,
  sourceY: props.sourceY,
  sourcePosition: Position.Right,
  targetX: props.targetX + 8,
  targetY: props.targetY,
  targetPosition: Position.Left,
  curvature: 0.16,
})

const stroke = computed(() => {
  if (props.selected) return '#2970FF'
  return '#D0D5DD'
})

const opacity = computed(() => {
  return props.data?.opacity ?? 1
})
</script>

<template>
  <BaseEdge
    :id="id"
    :path="path"
    :style="{
      stroke,
      strokeWidth: 2,
      opacity,
    }"
  />
  <EdgeLabelRenderer>
    <div
      class="edge-label"
      :style="{
        position: 'absolute',
        transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)`,
        pointerEvents: 'all',
      }"
    >
      <slot name="label" />
    </div>
  </EdgeLabelRenderer>
</template>

<style scoped>
.edge-label {
  cursor: pointer;
}
</style>