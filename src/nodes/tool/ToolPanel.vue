<script setup lang="ts">
import { ref, watch } from 'vue'
import type { ToolNodeType } from './types'
import { VarType } from './types'

interface Props {
  id: string
  data: ToolNodeType & {
    title: string
    desc?: string
  }
  readonly?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  readonly: false,
})

const emit = defineEmits<{
  'update': [data: Partial<ToolNodeType>]
}>()

const providerId = ref(props.data.provider_id || '')
const providerType = ref(props.data.provider_type || 'builtIn')
const toolName = ref(props.data.tool_name || '')
const toolLabel = ref(props.data.tool_label || '')

watch(() => props.data.provider_id, (val) => {
  providerId.value = val || ''
})

watch(() => props.data.provider_type, (val) => {
  providerType.value = val || 'builtIn'
})

watch(() => props.data.tool_name, (val) => {
  toolName.value = val || ''
})

watch(() => props.data.tool_label, (val) => {
  toolLabel.value = val || ''
})

function handleToolChange() {
  emit('update', {
    provider_id: providerId.value,
    provider_type: providerType.value,
    tool_name: toolName.value,
    tool_label: toolLabel.value,
    tool_parameters: props.data.tool_parameters,
    tool_configurations: props.data.tool_configurations,
  })
}

function handleParametersChange(parameters: Record<string, any>) {
  emit('update', { tool_parameters: parameters })
}

function handleConfigurationsChange(configurations: Record<string, any>) {
  emit('update', { tool_configurations: configurations })
}
</script>

<template>
  <div class="tool-panel mt-2">
    <div class="space-y-4 px-4 pb-4">
      <!-- Provider Info -->
      <div class="field">
        <label class="field-label">Provider</label>
        <div class="input-display">{{ providerType }} / {{ providerName }}</div>
      </div>

      <!-- Tool Selection -->
      <div class="field">
        <label class="field-label">Tool</label>
        <input
          v-model="toolName"
          class="input"
          placeholder="tool_name"
          :readonly="readonly"
          @change="handleToolChange"
        />
      </div>

      <!-- Tool Label -->
      <div class="field">
        <label class="field-label">Tool Label</label>
        <input
          v-model="toolLabel"
          class="input"
          placeholder="Display name"
          :readonly="readonly"
          @change="handleToolChange"
        />
      </div>

      <!-- Parameters (simplified) -->
      <div class="field">
        <label class="field-label">Parameters</label>
        <div class="space-y-2">
          <div
            v-for="(param, key) in props.data.tool_parameters"
            :key="key"
            class="flex items-center gap-2"
          >
            <span class="w-24 text-xs font-medium text-text-secondary">{{ key }}</span>
            <input
              v-if="!readonly"
              v-model="param.value"
              class="input flex-1"
              placeholder="value"
              @change="handleParametersChange(props.data.tool_parameters)"
            />
            <span v-else class="flex-1 text-xs text-text-tertiary">{{ param.value }}</span>
          </div>
          <div v-if="Object.keys(props.data.tool_parameters || {}).length === 0" class="text-xs text-text-tertiary">
            No parameters configured
          </div>
        </div>
      </div>

      <!-- Configurations -->
      <div class="field">
        <label class="field-label">Settings</label>
        <div class="space-y-2">
          <div
            v-for="(config, key) in props.data.tool_configurations"
            :key="key"
            class="flex items-center gap-2"
          >
            <span class="w-24 text-xs font-medium text-text-secondary">{{ key }}</span>
            <input
              v-if="!readonly"
              v-model="props.data.tool_configurations[key]"
              class="input flex-1"
              @change="handleConfigurationsChange(props.data.tool_configurations)"
            />
            <span v-else class="flex-1 text-xs text-text-tertiary">{{ config }}</span>
          </div>
          <div v-if="Object.keys(props.data.tool_configurations || {}).length === 0" class="text-xs text-text-tertiary">
            No settings configured
          </div>
        </div>
      </div>
    </div>

    <!-- Output Variables -->
    <div class="border-t border-gray-200 px-4 py-3">
      <div class="text-xs font-medium text-text-secondary">Output Variables</div>
      <div class="mt-2 space-y-1">
        <div class="text-xs text-text-tertiary">text (string)</div>
        <div class="text-xs text-text-tertiary">files (array[file])</div>
        <div class="text-xs text-text-tertiary">json (array[object])</div>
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
</style>