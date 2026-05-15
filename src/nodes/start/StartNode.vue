<script setup lang="ts">
import { computed } from 'vue'
import { Handle, Position } from '@vue-flow/core'
import type { BlockEnum, NodeRunningStatus } from '@/types'

const props = defineProps<{
  id: string
  data: {
    type: BlockEnum
    title: string
    desc?: string
    selected?: boolean
    _runningStatus?: NodeRunningStatus
    _dimmed?: boolean
    variables?: Array<{
      variable: string
      type: string
      required?: boolean
    }>
  }
  selected?: boolean
}>()

const showSelectedBorder = computed(() => props.selected || props.data.selected)
const isContainerNode = computed(() => {
  return props.data.type === 'iteration' || props.data.type === 'loop'
})
const hasVariables = computed(() => props.data.variables && props.data.variables.length > 0)
const isIfElse = computed(() => props.data.type === 'if-else')
</script>

<template>
  <div
    class="start-node"
    :class="{
      selected: showSelectedBorder,
      dimmed: data._dimmed,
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
      <div class="node-icon">
        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="12" cy="12" r="10" stroke-width="2" />
          <path d="M12 8v8M8 12h8" stroke-width="2" stroke-linecap="round" />
        </svg>
      </div>
      <span class="node-title">{{ data.title }}</span>
    </div>

    <!-- Body: Variables -->
    <div v-if="hasVariables" class="node-body">
      <div
        v-for="variable in data.variables"
        :key="variable.variable"
        class="var-item"
      >
        <div class="var-info">
          <svg class="var-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M4 7h16M4 12h16M4 17h10" stroke-width="2" stroke-linecap="round" />
          </svg>
          <span class="var-name">{{ variable.variable }}</span>
        </div>
        <div class="var-meta">
          <span v-if="variable.required" class="required-badge">Required</span>
          <span class="var-type">{{ variable.type }}</span>
        </div>
      </div>
    </div>

    <!-- Source Handle (Right) - hidden for IfElse -->
    <Handle
      v-if="!isIfElse"
      id="source"
      type="source"
      :position="Position.Right"
      class="handle-right"
    />
  </div>
</template>

<style scoped>
.start-node {
  background: var(--bg-color, white);
  border: 1px solid var(--border-color, #e5e7eb);
  border-radius: 12px;
  padding: 12px 16px;
  min-width: 120px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: all 0.2s ease;
}

.start-node.selected {
  border-color: var(--color-primary, #3b82f6);
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.3);
}

.start-node.dimmed {
  opacity: 0.5;
  pointer-events: none;
}

.node-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.node-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  color: var(--text-accent, #6670f0);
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

.var-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px 8px;
  margin: 2px 0;
  border-radius: 6px;
  background: var(--bg-secondary, #f9fafb);
}

.var-info {
  display: flex;
  align-items: center;
  gap: 6px;
}

.var-icon {
  width: 14px;
  height: 14px;
  color: var(--text-accent, #6670f0);
}

.var-name {
  font-size: 12px;
  color: var(--text-color, #374151);
}

.var-meta {
  display: flex;
  align-items: center;
  gap: 4px;
}

.required-badge {
  font-size: 9px;
  font-weight: 500;
  text-transform: uppercase;
  color: var(--text-tertiary, #9ca3af);
}

.var-type {
  font-size: 10px;
  color: var(--text-tertiary, #9ca3af);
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