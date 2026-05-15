<script setup lang="ts">
const props = defineProps<{
  edgeId: string
  position: { x: number; y: number }
}>()

const emit = defineEmits<{
  delete: [edgeId: string]
}>()
</script>

<template>
  <div
    class="edge-context-menu"
    :style="{
      left: `${position.x}px`,
      top: `${position.y}px`,
    }"
  >
    <div class="menu-item destructive" @click="emit('delete', props.edgeId)">
      <span class="menu-label">Delete</span>
      <span class="menu-shortcut">Del</span>
    </div>
  </div>
</template>

<style scoped>
.edge-context-menu {
  position: fixed;
  min-width: 160px;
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