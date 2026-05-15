<script setup lang="ts">
import { ref, watch } from 'vue'
import type { AnswerNodeType } from './types'

interface Props {
  id: string
  data: AnswerNodeType & {
    title: string
    desc?: string
  }
  readonly?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  readonly: false,
})

const emit = defineEmits<{
  'update': [data: Partial<AnswerNodeType>]
}>()

const answer = ref(props.data.answer || '')

watch(() => props.data.answer, (val) => {
  answer.value = val || ''
})

function handleAnswerChange(newAnswer: string) {
  answer.value = newAnswer
  emit('update', { answer: answer.value })
}
</script>

<template>
  <div class="answer-panel mt-2">
    <div class="space-y-4 px-4 pb-4">
      <!-- Answer Text -->
      <div class="field">
        <label class="field-label">Response Text</label>
        <textarea
          v-if="!readonly"
          v-model="answer"
          class="answer-textarea"
          placeholder="Enter the response text..."
          rows="6"
          @change="handleAnswerChange(answer)"
        />
        <div v-else class="answer-display">
          {{ answer || 'No response text entered' }}
        </div>
      </div>

      <!-- Variables -->
      <div class="field">
        <label class="field-label">Used Variables</label>
        <div v-if="data.variables && data.variables.length > 0" class="var-list">
          <div
            v-for="(variable, index) in data.variables"
            :key="index"
            class="var-item"
          >
            <span class="var-name">{{ variable.variable || `var_${index}` }}</span>
            <span class="var-type">{{ variable.value_type || 'string' }}</span>
          </div>
        </div>
        <div v-else class="empty-state">
          No variables used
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

.field-label {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-color, #374151);
}

.answer-textarea {
  padding: 12px;
  border: 1px solid var(--border-color, #e5e7eb);
  border-radius: 6px;
  font-size: 13px;
  resize: vertical;
  background: white;
}

.answer-textarea:focus {
  outline: none;
  border-color: var(--color-primary, #3b82f6);
}

.answer-display {
  padding: 12px;
  background: var(--bg-secondary, #f9fafb);
  border-radius: 6px;
  font-size: 13px;
  color: var(--text-secondary, #6b7280);
  white-space: pre-wrap;
}

.var-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.var-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  background: var(--bg-secondary, #f9fafb);
  border-radius: 6px;
}

.var-name {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-color, #374151);
}

.var-type {
  font-size: 11px;
  color: var(--text-tertiary, #9ca3af);
}

.empty-state {
  padding: 16px;
  text-align: center;
  font-size: 13px;
  color: var(--text-tertiary, #9ca3af);
}
</style>