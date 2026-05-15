<script setup lang="ts">
import { getBezierPath, Position } from '@vue-flow/core'

const props = defineProps<{
  fromX: number
  fromY: number
  toX: number
  toY: number
  fromPosition?: any
  toPosition?: any
}>()

const [path] = getBezierPath({
  sourceX: props.fromX,
  sourceY: props.fromY,
  sourcePosition: props.fromPosition || Position.Right,
  targetX: props.toX,
  targetY: props.toY,
  targetPosition: props.toPosition || Position.Left,
  curvature: 0.16,
})
</script>

<template>
  <g>
    <path
      :d="path"
      fill="none"
      stroke="#D0D5DD"
      stroke-width="2"
    />
    <circle
      :cx="toX"
      :cy="toY"
      r="4"
      fill="#2970FF"
    />
  </g>
</template>

<style scoped>
path {
  pointer-events: none;
}
</style>