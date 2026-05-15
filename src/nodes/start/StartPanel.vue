<script setup lang="ts">
import { ref, watch } from 'vue'
import type { StartNodeType, InputVar } from './types'

interface Props {
  id: string
  data: StartNodeType & {
    title: string
    desc?: string
  }
  readonly?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  readonly: false,
})

const emit = defineEmits<{
  'update': [data: Partial<StartNodeType>]
}>()

const variables = ref(props.data.variables || [])

// Sync with parent
watch(() => props.data.variables, (val) => {
  variables.value = val || []
})

function handleAddVariable() {
  // TODO: Open add variable modal
}

function handleRemoveVariable(index: number) {
  variables.value.splice(index, 1)
  emit('update', { variables: variables.value })
}

function handleUpdateVariable(index: number, updated: InputVar) {
  variables.value[index] = updated
  emit('update', { variables: variables.value })
}
</script>

<template>
  <div class="start-panel mt-2">
    <div class="space-y-4 px-4 pb-2">
      <!-- Input Variables -->
      <div class="field">
        <div class="field-header">
          <span class="field-title">Input Variables</span>
          <button
            v-if="!readonly"
            type="button"
            class="add-btn"
            @click="handleAddVariable"
          >
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M12 5v14M5 12h14" stroke-width="2" stroke-linecap="round" />
            </svg>
          </button>
        </div>

        <div class="var-list">
          <div
            v-for="(variable, index) in variables"
            :key="variable.variable"
            class="var-item"
          >
            <div class="var-info">
              <input
                v-if="!readonly"
                v-model="variable.variable"
                class="var-name-input"
                placeholder="Variable name"
                @change="handleUpdateVariable(index, variable)"
              />
              <span v-else class="var-name">{{ variable.variable }}</span>
              <select v-if="!readonly" v-model="variable.type" class="var-type-select">
                <option value="text-input">String</option>
                <option value="number">Number</option>
                <option value="paragraph">Paragraph</option>
                <option value="select">Select</option>
                <option value="files">Files</option>
              </select>
              <span v-else class="var-type">{{ variable.type }}</span>
            </div>
            <button
              v-if="!readonly"
              type="button"
              class="remove-btn"
              @click="handleRemoveVariable(index)"
            >
              <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M6 18L18 6M6 6l12 12" stroke-width="2" stroke-linecap="round" />
              </svg>
            </button>
          </div>

          <div v-if="variables.length === 0" class="empty-state">
            No input variables defined
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.field-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.field-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-color, #374151);
}

.add-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--text-tertiary, #9ca3af);
  cursor: pointer;
}

.add-btn:hover {
  background: var(--hover-bg, #f3f4f6);
  color: var(--text-color, #374151);
}

.var-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.var-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  border-radius: 8px;
  background: var(--bg-secondary, #f9fafb);
}

.var-info {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
}

.var-name-input {
  flex: 1;
  padding: 4px 8px;
  border: 1px solid var(--border-color, #e5e7eb);
  border-radius: 4px;
  font-size: 13px;
}

.var-name {
  flex: 1;
  font-size: 13px;
  color: var(--text-color, #374151);
}

.var-type-select {
  padding: 4px 8px;
  border: 1px solid var(--border-color, #e5e7eb);
  border-radius: 4px;
  font-size: 12px;
  color: var(--text-secondary, #6b7280);
}

.var-type {
  font-size: 12px;
  color: var(--text-secondary, #6b7280);
}

.remove-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: var(--text-tertiary, #9ca3af);
  cursor: pointer;
}

.remove-btn:hover {
  background: var(--error-bg, #fee2e2);
  color: var(--error-color, #ef4444);
}

.empty-state {
  padding: 16px;
  text-align: center;
  font-size: 13px;
  color: var(--text-tertiary, #9ca3af);
}
</style>