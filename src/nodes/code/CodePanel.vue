<script setup lang="ts">
import { ref, watch } from 'vue'
import type { CodeNodeType } from './types'
import { CodeLanguage } from './types'

interface Props {
  id: string
  data: CodeNodeType & {
    title: string
    desc?: string
  }
  readonly?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  readonly: false,
})

const emit = defineEmits<{
  'update': [data: Partial<CodeNodeType>]
}>()

const codeLanguage = ref(props.data.code_language || CodeLanguage.python3)
const code = ref(props.data.code || '')

watch(() => props.data.code_language, (val) => {
  codeLanguage.value = val || CodeLanguage.python3
})

watch(() => props.data.code, (val) => {
  code.value = val || ''
})

function handleLanguageChange(lang: CodeLanguage) {
  codeLanguage.value = lang
  emit('update', { code_language: codeLanguage.value, code: code.value })
}

function handleCodeChange(newCode: string) {
  code.value = newCode
  emit('update', { code_language: codeLanguage.value, code: code.value })
}
</script>

<template>
  <div class="code-panel mt-2">
    <div class="space-y-4 px-4 pb-4">
      <!-- Language Selection -->
      <div class="field">
        <label class="field-label">Language</label>
        <select
          v-model="codeLanguage"
          class="select"
          :disabled="readonly"
          @change="handleLanguageChange(codeLanguage)"
        >
          <option value="python3">Python 3</option>
          <option value="javascript">JavaScript</option>
          <option value="json">JSON</option>
        </select>
      </div>

      <!-- Code Editor -->
      <div class="field">
        <label class="field-label">Code</label>
        <textarea
          v-if="!readonly"
          v-model="code"
          class="code-textarea"
          placeholder="Enter your code here..."
          rows="10"
          @change="handleCodeChange(code)"
        />
        <pre v-else class="code-display">{{ code || 'No code entered' }}</pre>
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

.select {
  padding: 8px 12px;
  border: 1px solid var(--border-color, #e5e7eb);
  border-radius: 6px;
  font-size: 13px;
  background: white;
}

.select:focus {
  outline: none;
  border-color: var(--color-primary, #3b82f6);
}

.code-textarea {
  padding: 12px;
  border: 1px solid var(--border-color, #e5e7eb);
  border-radius: 6px;
  font-size: 13px;
  font-family: 'Monaco', 'Consolas', monospace;
  resize: vertical;
  background: var(--bg-secondary, #f9fafb);
}

.code-textarea:focus {
  outline: none;
  border-color: var(--color-primary, #3b82f6);
}

.code-display {
  padding: 12px;
  background: var(--bg-secondary, #f9fafb);
  border-radius: 6px;
  font-size: 13px;
  font-family: 'Monaco', 'Consolas', monospace;
  overflow-x: auto;
  white-space: pre-wrap;
  color: var(--text-secondary, #6b7280);
}
</style>