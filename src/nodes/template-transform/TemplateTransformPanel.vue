<script setup lang="ts">
import { ref, watch } from 'vue'
import type { TemplateTransformNodeType } from './types'

interface Props {
  id: string
  data: TemplateTransformNodeType & {
    title: string
    desc?: string
  }
  readonly?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  readonly: false,
})

const emit = defineEmits<{
  'update': [data: Partial<TemplateTransformNodeType>]
}>()

const template = ref(props.data.template || '')
const variables = ref(props.data.variables || [])

watch(() => props.data.template, (val) => {
  template.value = val || ''
})

watch(() => props.data.variables, (val) => {
  variables.value = val || []
})

function handleTemplateChange(newTemplate: string) {
  template.value = newTemplate
  emit('update', { template: template.value, variables: variables.value })
}

function handleAddVariable() {
  variables.value.push({
    variable: '',
    value_selector: [],
  })
  emit('update', { template: template.value, variables: variables.value })
}

function handleRemoveVariable(index: number) {
  variables.value.splice(index, 1)
  emit('update', { template: template.value, variables: variables.value })
}

function handleVariableChange(index: number, updated: { variable: string; value_selector: string[] }) {
  variables.value[index] = updated
  emit('update', { template: template.value, variables: variables.value })
}
</script>

<template>
  <div class="template-transform-panel mt-2">
    <div class="space-y-4 px-4 pb-4">
      <!-- Input Variables -->
      <div class="field">
        <div class="flex items-center justify-between">
          <label class="field-label">Input Variables</label>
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

        <div class="space-y-2">
          <div
            v-for="(variable, index) in variables"
            :key="index"
            class="flex items-center gap-2 p-2 bg-gray-50 rounded-md"
          >
            <input
              v-model="variable.variable"
              class="input flex-1"
              placeholder="variable_name"
              :readonly="readonly"
              @change="handleVariableChange(index, variable)"
            />
            <input
              v-model="variable.value_selector[0]"
              class="input flex-1"
              placeholder="node.output"
              :readonly="readonly"
              @change="handleVariableChange(index, variable)"
            />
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
          <div v-if="variables.length === 0" class="text-xs text-text-tertiary text-center py-2">
            No variables defined
          </div>
        </div>
      </div>

      <!-- Template Code -->
      <div class="field">
        <div class="flex items-center justify-between mb-2">
          <label class="field-label">Template</label>
          <a
            href="https://jinja.palletsprojects.com/en/3.1.x/templates/"
            target="_blank"
            rel="noopener noreferrer"
            class="text-xs text-text-tertiary hover:text-primary flex items-center gap-1"
          >
            Jinja2 support
            <svg class="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
        </div>
        <textarea
          v-model="template"
          class="textarea font-mono text-sm"
          placeholder="Enter Jinja2 template..."
          rows="6"
          :readonly="readonly"
          @change="handleTemplateChange(template)"
        />
      </div>
    </div>

    <!-- Output Variables -->
    <div class="border-t border-gray-200 px-4 py-3">
      <div class="text-xs font-medium text-text-secondary">Output Variables</div>
      <div class="mt-2 space-y-1">
        <div class="text-xs text-text-tertiary">output (string)</div>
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
.textarea {
  padding: 8px 12px;
  border: 1px solid var(--border-color, #e5e7eb);
  border-radius: 6px;
  font-size: 13px;
  background: white;
}

.input:focus,
.textarea:focus {
  outline: none;
  border-color: var(--color-primary, #3b82f6);
}

.textarea {
  resize: vertical;
  font-family: 'Monaco', 'Consolas', monospace;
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