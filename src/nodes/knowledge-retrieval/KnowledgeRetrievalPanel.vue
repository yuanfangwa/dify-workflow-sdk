<script setup lang="ts">
import { ref, watch } from 'vue'
import type { KnowledgeRetrievalNodeType } from './types'
import { RetrievalMode } from './types'

interface Props {
  id: string
  data: KnowledgeRetrievalNodeType & {
    title: string
    desc?: string
  }
  readonly?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  readonly: false,
})

const emit = defineEmits<{
  'update': [data: Partial<KnowledgeRetrievalNodeType>]
}>()

const queryVariableSelector = ref(props.data.query_variable_selector || [])
const datasetIds = ref(props.data.dataset_ids || [])
const retrievalMode = ref(props.data.retrieval_mode || RetrievalMode.multiWay)

watch(() => props.data.query_variable_selector, (val) => {
  queryVariableSelector.value = val || []
})

watch(() => props.data.dataset_ids, (val) => {
  datasetIds.value = val || []
})

watch(() => props.data.retrieval_mode, (val) => {
  retrievalMode.value = val || RetrievalMode.multiWay
})

function handleQueryVarChange(selector: string[]) {
  queryVariableSelector.value = selector
  emit('update', { query_variable_selector: selector })
}

function handleDatasetIdsChange(ids: string[]) {
  datasetIds.value = ids
  emit('update', { dataset_ids: ids })
}

function handleRetrievalModeChange(mode: RetrievalMode) {
  retrievalMode.value = mode
  emit('update', { retrieval_mode: mode })
}

function handleTopKChange(topK: number) {
  emit('update', {
    multiple_retrieval_config: {
      ...props.data.multiple_retrieval_config,
      top_k: topK,
    },
  })
}

function handleAddDataset() {
  // In a real implementation, this would open a dataset picker
  const newId = `dataset-${Date.now()}`
  handleDatasetIdsChange([...datasetIds.value, newId])
}

function handleRemoveDataset(index: number) {
  const newIds = [...datasetIds.value]
  newIds.splice(index, 1)
  handleDatasetIdsChange(newIds)
}
</script>

<template>
  <div class="knowledge-retrieval-panel mt-2">
    <div class="space-y-4 px-4 pb-4">
      <!-- Query Variable -->
      <div class="field">
        <label class="field-label">Query Variable</label>
        <input
          v-if="!readonly"
          v-model="queryVariableSelector[0]"
          class="input"
          placeholder="node.variable"
          @change="handleQueryVarChange(queryVariableSelector)"
        />
        <div v-else class="input-display">
          {{ queryVariableSelector.join('.') || 'Not set' }}
        </div>
      </div>

      <!-- Retrieval Mode -->
      <div class="field">
        <label class="field-label">Retrieval Mode</label>
        <select
          v-model="retrievalMode"
          class="select"
          :disabled="readonly"
          @change="handleRetrievalModeChange(retrievalMode)"
        >
          <option value="multi_way">Multiple Way</option>
          <option value="one_way">One Way</option>
        </select>
      </div>

      <!-- Top K -->
      <div class="field">
        <label class="field-label">Top K</label>
        <input
          :value="props.data.multiple_retrieval_config?.top_k"
          type="number"
          class="input"
          placeholder="10"
          :readonly="readonly"
          @change="handleTopKChange(parseInt(($event.target as HTMLInputElement).value) || 10)"
        />
      </div>

      <!-- Datasets -->
      <div class="field">
        <div class="flex items-center justify-between">
          <label class="field-label">Knowledge</label>
          <button
            v-if="!readonly"
            type="button"
            class="add-btn"
            @click="handleAddDataset"
          >
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M12 5v14M5 12h14" stroke-width="2" stroke-linecap="round" />
            </svg>
          </button>
        </div>
        <div class="space-y-2">
          <div
            v-for="(datasetId, index) in datasetIds"
            :key="datasetId"
            class="flex items-center gap-2 p-2 bg-gray-50 rounded-md"
          >
            <span class="flex-1 text-sm text-text-secondary">{{ datasetId }}</span>
            <button
              v-if="!readonly"
              type="button"
              class="remove-btn"
              @click="handleRemoveDataset(index)"
            >
              <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M6 18L18 6M6 6l12 12" stroke-width="2" stroke-linecap="round" />
              </svg>
            </button>
          </div>
          <div v-if="datasetIds.length === 0" class="text-xs text-text-tertiary text-center py-2">
            No datasets selected
          </div>
        </div>
      </div>
    </div>

    <!-- Output Variables -->
    <div class="border-t border-gray-200 px-4 py-3">
      <div class="text-xs font-medium text-text-secondary">Output Variables</div>
      <div class="mt-2 space-y-1">
        <div class="text-xs text-text-tertiary">result (Array[Object])</div>
        <div class="pl-3 text-[10px] text-text-tertiary">- content (string)</div>
        <div class="pl-3 text-[10px] text-text-tertiary">- title (string)</div>
        <div class="pl-3 text-[10px] text-text-tertiary">- url (string)</div>
        <div class="pl-3 text-[10px] text-text-tertiary">- metadata (object)</div>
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

.field-label {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-color, #374151);
}

.input,
.select {
  padding: 8px 12px;
  border: 1px solid var(--border-color, #e5e7eb);
  border-radius: 6px;
  font-size: 13px;
  background: white;
}

.input:focus,
.select:focus {
  outline: none;
  border-color: var(--color-primary, #3b82f6);
}

.input-display {
  padding: 8px 12px;
  background: var(--bg-secondary, #f9fafb);
  border: 1px solid var(--border-color, #e5e7eb);
  border-radius: 6px;
  font-size: 13px;
  color: var(--text-secondary, #6b7280);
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
</style>