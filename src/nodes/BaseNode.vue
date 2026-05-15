<script setup lang="ts">
import { computed } from 'vue'
import { Handle, Position } from '@vue-flow/core'
import type { BlockEnum, NodeRunningStatus } from '@/types'

interface Props {
  id: string
  data: {
    type: BlockEnum
    title: string
    desc?: string
    selected?: boolean
    _runningStatus?: NodeRunningStatus
    _dimmed?: boolean
  }
  selected?: boolean
}

const props = defineProps<Props>()

const showSelectedBorder = computed(() => props.selected || props.data.selected)
const isContainerNode = computed(() => {
  return props.data.type === 'iteration' || props.data.type === 'loop'
})
</script>

<template>
  <div
    class="base-node"
    :class="{
      selected: showSelectedBorder,
      dimmed: data._dimmed,
      container: isContainerNode,
    }"
  >
    <!-- Target Handle (Left) -->
    <Handle
      id="target"
      type="target"
      :position="Position.Left"
      class="handle-left"
    />

    <!-- Header -->
    <div class="node-header">
      <slot name="icon" />
      <span class="node-title">{{ data.title }}</span>
      <slot name="meta" />
    </div>

    <!-- Body -->
    <div class="node-body">
      <slot />
    </div>

    <!-- Source Handle (Right) - hidden for IfElse -->
    <Handle
      v-if="data.type !== 'if-else'"
      id="source"
      type="source"
      :position="Position.Right"
      class="handle-right"
    />
  </div>
</template>

<style scoped>
.base-node {
  background: var(--bg-color, white);
  border: 1px solid var(--border-color, #e5e7eb);
  border-radius: 12px;
  padding: 12px 16px;
  min-width: 120px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: all 0.2s ease;
}

.base-node.selected {
  border-color: var(--color-primary, #3b82f6);
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.3);
}

.base-node.dimmed {
  opacity: 0.5;
  pointer-events: none;
}

.base-node.container {
  min-width: 240px;
}

.node-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.node-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-color, #374151);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.node-body {
  font-size: 12px;
  color: var(--text-secondary, #6b7280);
}

/* Handle styles */
:deep(.vue-flow__handle) {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--handle-color, #D0D5DD);
  border: none;
}

:deep(.handle-left) {
  left: -4px;
}

:deep(.handle-right) {
  right: -4px;
}
</style>