<script setup lang="ts">
import { computed } from 'vue'
import type { BlockEnum } from '@/types'

const props = defineProps<{
  nodeId: string
  position: { x: number; y: number }
}>()

const emit = defineEmits<{
  delete: [nodeId: string]
  duplicate: [nodeId: string]
  copy: [nodeId: string]
  paste: []
}>()

const menuItems = [
  { id: 'copy', label: 'Copy', shortcut: 'Ctrl+C' },
  { id: 'paste', label: 'Paste', shortcut: 'Ctrl+V' },
  { id: 'duplicate', label: 'Duplicate', shortcut: 'Ctrl+D' },
  { id: 'delete', label: 'Delete', shortcut: 'Del', variant: 'destructive' as const },
]

function handleAction(action: string) {
  switch (action) {
    case 'delete':
      emit('delete', props.nodeId)
      break
    case 'duplicate':
      emit('duplicate', props.nodeId)
      break
    case 'copy':
      emit('copy', props.nodeId)
      break
    case 'paste':
      emit('paste')
      break
  }
}
</script>

<template>
  <div
    class="node-context-menu"
    :style="{
      left: `${position.x}px`,
      top: `${position.y}px`,
    }"
  >
    <div
      v-for="item in menuItems"
      :key="item.id"
      class="menu-item"
      :class="{ destructive: item.variant === 'destructive' }"
      @click="handleAction(item.id)"
    >
      <span class="menu-label">{{ item.label }}</span>
      <span class="menu-shortcut">{{ item.shortcut }}</span>
    </div>
  </div>
</template>

<style scoped>
.node-context-menu {
  position: fixed;
  min-width: 180px;
  background: rgb(var(--color-bg-soft));
  border: 1px solid rgb(var(--color-border));
  border-radius: 8px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  padding: 6px;
  z-index: 200;
}

.menu-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 13px;
}

.menu-item:hover {
  background: rgb(var(--color-bg-hover));
}

.menu-item.destructive {
  color: rgb(var(--color-error));
}

.menu-item.destructive:hover {
  background: rgba(var(--color-error), 0.1);
}

.menu-label {
  color: inherit;
}

.menu-shortcut {
  font-size: 11px;
  color: rgb(var(--color-text-tertiary));
  margin-left: 16px;
}
</style>