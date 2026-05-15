<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue'
import { useVueFlow } from '@vue-flow/core'
import { useNodeSliceStore } from '@/stores'
import type { BlockEnum } from '@/types'

const props = defineProps<{
  nodeId?: string
}>()

const nodeSliceStore = useNodeSliceStore()
const { findNode } = useVueFlow()

const selectedNodeId = computed(() => props.nodeId || nodeSliceStore.nodeMenu?.nodeId || null)

const selectedNode = computed(() => {
  if (!selectedNodeId.value)
    return null
  return findNode(selectedNodeId.value)
})

const nodeType = computed(() => selectedNode.value?.type as BlockEnum | undefined)
const nodeData = computed(() => selectedNode.value?.data || {})

const nodeFields = computed(() => {
  const data = nodeData.value
  if (!data || typeof data !== 'object')
    return []

  return Object.entries(data)
    .filter(([key]) => !key.startsWith('_') && key !== 'id' && key !== 'type')
    .map(([key, value]) => ({
      key,
      value: typeof value === 'object' ? JSON.stringify(value) : String(value),
    }))
})

function closePanel() {
  nodeSliceStore.setNodeMenu(null)
}

function handleKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape')
    closePanel()
}

onMounted(() => {
  document.addEventListener('keydown', handleKeyDown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeyDown)
})
</script>

<template>
  <div class="node-panel">
    <div class="node-panel-header">
      <h3 class="node-panel-title">{{ nodeType || 'Node' }}</h3>
      <button class="close-btn" @click="closePanel">x</button>
    </div>
    <div class="node-panel-content">
      <template v-if="selectedNode">
        <div class="node-info">
          <div class="info-row">
            <span class="info-label">ID</span>
            <span class="info-value id">{{ selectedNode.id }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Type</span>
            <span class="info-value type">{{ nodeType }}</span>
          </div>
        </div>

        <div class="fields-section">
          <h4 class="section-title">Configuration</h4>
          <div v-if="nodeFields.length > 0">
            <div
              v-for="field in nodeFields"
              :key="field.key"
              class="field-item"
            >
              <span class="field-key">{{ field.key }}</span>
              <span class="field-value">{{ field.value }}</span>
            </div>
          </div>
          <div v-else class="empty-fields">
            No configuration fields
          </div>
        </div>
      </template>
      <div v-else class="node-panel-empty">
        Select a node to view its configuration
      </div>
    </div>
  </div>
</template>

<style scoped>
.node-panel {
  width: 360px;
  min-width: 320px;
  height: 100%;
  background: rgb(var(--color-bg-soft));
  border-left: 1px solid rgb(var(--color-border));
  display: flex;
  flex-direction: column;
}

.node-panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid rgb(var(--color-border));
}

.node-panel-title {
  font-size: 14px;
  font-weight: 600;
  color: rgb(var(--color-text-primary));
  margin: 0;
  text-transform: capitalize;
}

.close-btn {
  background: none;
  border: none;
  font-size: 18px;
  color: rgb(var(--color-text-tertiary));
  cursor: pointer;
  padding: 4px 8px;
}

.close-btn:hover {
  color: rgb(var(--color-text-primary));
}

.node-panel-content {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
}

.node-info {
  background: rgb(var(--color-bg-primary));
  border: 1px solid rgb(var(--color-border));
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 16px;
}

.info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 0;
}

.info-row:not(:last-child) {
  border-bottom: 1px solid rgb(var(--color-border));
}

.info-label {
  font-size: 12px;
  font-weight: 500;
  color: rgb(var(--color-text-secondary));
}

.info-value {
  font-size: 12px;
  color: rgb(var(--color-text-primary));
}

.info-value.id {
  font-family: monospace;
  font-size: 11px;
}

.info-value.type {
  text-transform: capitalize;
  background: rgba(var(--color-primary), 0.1);
  color: rgb(var(--color-primary));
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 500;
}

.fields-section {
  margin-top: 8px;
}

.section-title {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  color: rgb(var(--color-text-tertiary));
  letter-spacing: 0.5px;
  margin: 0 0 12px 4px;
}

.field-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 10px 12px;
  background: rgb(var(--color-bg-primary));
  border: 1px solid rgb(var(--color-border));
  border-radius: 6px;
  margin-bottom: 8px;
}

.field-key {
  font-size: 11px;
  font-weight: 500;
  color: rgb(var(--color-text-secondary));
  text-transform: capitalize;
}

.field-value {
  font-size: 12px;
  color: rgb(var(--color-text-primary));
  word-break: break-all;
  font-family: monospace;
}

.empty-fields {
  color: rgb(var(--color-text-tertiary));
  font-size: 12px;
  text-align: center;
  padding: 20px;
}

.node-panel-empty {
  color: rgb(var(--color-text-tertiary));
  font-size: 13px;
  text-align: center;
  padding: 40px 20px;
}
</style>