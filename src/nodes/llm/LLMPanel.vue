<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import type { LLMNodeType, ModelConfig } from './types'

interface Props {
  id: string
  data: LLMNodeType & {
    title: string
    desc?: string
  }
  readonly?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  readonly: false,
})

const emit = defineEmits<{
  'update': [data: Partial<LLMNodeType>]
}>()

const model = ref<ModelConfig>(props.data.model || {
  provider: '',
  name: '',
  mode: 'chat',
  completion_params: {},
})

watch(() => props.data.model, (val) => {
  model.value = val || { provider: '', name: '', mode: 'chat', completion_params: {} }
})

const promptTemplate = ref(props.data.prompt_template || [])

watch(() => props.data.prompt_template, (val) => {
  promptTemplate.value = val || []
})

function handleModelChange(newModel: ModelConfig) {
  model.value = newModel
  emit('update', { model: model.value })
}

function handlePromptChange(prompts: any[]) {
  promptTemplate.value = prompts
  emit('update', { prompt_template: promptTemplate.value })
}

function handleContextChange(enabled: boolean, variableSelector: string[]) {
  emit('update', {
    context: {
      enabled,
      variable_selector: variableSelector,
    },
  })
}

function handleVisionChange(enabled: boolean) {
  emit('update', {
    vision: {
      ...props.data.vision,
      enabled,
    },
  })
}
</script>

<template>
  <div class="llm-panel mt-2">
    <div class="space-y-4 px-4 pb-4">
      <!-- Model Selection -->
      <div class="field">
        <label class="field-label">Model</label>
        <div class="model-selector">
          <input
            v-model="model.provider"
            class="input"
            placeholder="Provider"
            :readonly="readonly"
            @change="handleModelChange(model)"
          />
          <input
            v-model="model.name"
            class="input"
            placeholder="Model name"
            :readonly="readonly"
            @change="handleModelChange(model)"
          />
        </div>
      </div>

      <!-- Context -->
      <div class="field">
        <label class="field-label">Context</label>
        <div class="checkbox-row">
          <input
            type="checkbox"
            :checked="data.context?.enabled"
            :disabled="readonly"
            @change="handleContextChange(($event.target as HTMLInputElement).checked, data.context?.variable_selector || [])"
          />
          <span>Enable context</span>
        </div>
      </div>

      <!-- Prompt Template -->
      <div class="field">
        <label class="field-label">Prompt</label>
        <div class="prompt-list">
          <div
            v-for="(prompt, index) in promptTemplate"
            :key="index"
            class="prompt-item"
          >
            <select
              v-if="!readonly"
              v-model="prompt.role"
              class="role-select"
            >
              <option value="system">System</option>
              <option value="user">User</option>
              <option value="assistant">Assistant</option>
            </select>
            <textarea
              v-if="!readonly"
              v-model="prompt.text"
              class="prompt-textarea"
              placeholder="Enter prompt text..."
              rows="3"
              @change="handlePromptChange(promptTemplate)"
            />
            <div v-else class="prompt-display">{{ prompt.text || 'No content' }}</div>
          </div>
        </div>
      </div>

      <!-- Vision -->
      <div class="field">
        <label class="field-label">Vision</label>
        <div class="checkbox-row">
          <input
            type="checkbox"
            :checked="data.vision?.enabled"
            :disabled="readonly"
            @change="handleVisionChange(($event.target as HTMLInputElement).checked)"
          />
          <span>Enable vision</span>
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

.input {
  padding: 8px 12px;
  border: 1px solid var(--border-color, #e5e7eb);
  border-radius: 6px;
  font-size: 13px;
}

.input:focus {
  outline: none;
  border-color: var(--color-primary, #3b82f6);
}

.model-selector {
  display: flex;
  gap: 8px;
}

.model-selector .input {
  flex: 1;
}

.checkbox-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.prompt-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.prompt-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.role-select {
  padding: 4px 8px;
  border: 1px solid var(--border-color, #e5e7eb);
  border-radius: 4px;
  font-size: 12px;
}

.prompt-textarea {
  padding: 8px;
  border: 1px solid var(--border-color, #e5e7eb);
  border-radius: 6px;
  font-size: 13px;
  resize: vertical;
}

.prompt-textarea:focus {
  outline: none;
  border-color: var(--color-primary, #3b82f6);
}

.prompt-display {
  padding: 8px;
  background: var(--bg-secondary, #f9fafb);
  border-radius: 6px;
  font-size: 13px;
  color: var(--text-secondary, #6b7280);
}
</style>