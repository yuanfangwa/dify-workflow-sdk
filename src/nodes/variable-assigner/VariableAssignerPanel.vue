<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import type { VariableAssignerNodeType } from './types'
import { VarType } from '@/types'

interface Props {
  id: string
  data: VariableAssignerNodeType & {
    title: string
    desc?: string
  }
  readonly?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  readonly: false,
})

const emit = defineEmits<{
  'update': [data: Partial<VariableAssignerNodeType>]
}>()

const isGroupEnabled = computed(() => props.data.advanced_settings?.group_enabled || false)

const outputType = ref(VarType.any)
const variables = ref<string[][]>(props.data.variables || [])

watch(() => props.data.output_type, (val) => {
  outputType.value = val || VarType.any
})

watch(() => props.data.variables, (val) => {
  variables.value = val || []
})

watch(() => props.data.advanced_settings?.group_enabled, (val) => {
  // Handle group mode change
})

function handleOutputTypeChange(newType: VarType) {
  outputType.value = newType
  emit('update', { output_type: newType, variables: variables.value })
}

function handleVariablesChange(newVariables: string[][]) {
  variables.value = newVariables
  emit('update', { output_type: outputType.value, variables: newVariables })
}

function handleGroupEnabledChange(enabled: boolean) {
  emit('update', {
    advanced_settings: {
      ...props.data.advanced_settings,
      group_enabled: enabled,
    },
  })
}

function handleAddGroup() {
  const newGroup = {
    group_name: `Group ${(props.data.advanced_settings?.groups?.length || 0) + 1}`,
    groupId: `group-${Date.now()}`,
    output_type: VarType.any,
    variables: [],
  }
  emit('update', {
    advanced_settings: {
      ...props.data.advanced_settings,
      groups: [...(props.data.advanced_settings?.groups || []), newGroup],
    },
  })
}

function handleRemoveGroup(groupId: string) {
  emit('update', {
    advanced_settings: {
      ...props.data.advanced_settings,
      groups: props.data.advanced_settings?.groups?.filter(g => g.groupId !== groupId) || [],
    },
  })
}
</script>

<template>
  <div class="variable-assigner-panel mt-2">
    <div class="space-y-4 px-4 pb-4">
      <!-- Single Group Mode -->
      <div v-if="!isGroupEnabled" class="field">
        <label class="field-label">Output Type</label>
        <select
          v-model="outputType"
          class="select"
          :disabled="readonly"
          @change="handleOutputTypeChange(outputType)"
        >
          <option value="string">String</option>
          <option value="number">Number</option>
          <option value="integer">Integer</option>
          <option value="boolean">Boolean</option>
          <option value="object">Object</option>
          <option value="array">Array</option>
          <option value="any">Any</option>
        </select>
      </div>

      <div v-if="!isGroupEnabled" class="field">
        <label class="field-label">Variables</label>
        <div class="space-y-2">
          <div
            v-for="(variable, index) in variables"
            :key="index"
            class="flex items-center gap-2"
          >
            <input
              v-model="variable[0]"
              class="input flex-1"
              placeholder="node.variable"
              :readonly="readonly"
              @change="handleVariablesChange(variables)"
            />
            <button
              v-if="!readonly"
              type="button"
              class="remove-btn"
              @click="variables.splice(index, 1); handleVariablesChange(variables)"
            >
              <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M6 18L18 6M6 6l12 12" stroke-width="2" stroke-linecap="round" />
              </svg>
            </button>
          </div>
          <button
            v-if="!readonly"
            type="button"
            class="add-btn"
            @click="variables.push([]); handleVariablesChange(variables)"
          >
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M12 5v14M5 12h14" stroke-width="2" stroke-linecap="round" />
            </svg>
            Add Variable
          </button>
        </div>
      </div>

      <!-- Group Mode -->
      <div v-if="isGroupEnabled" class="space-y-3">
        <div
          v-for="group in props.data.advanced_settings?.groups"
          :key="group.groupId"
          class="group-item p-3 border border-gray-200 rounded-lg"
        >
          <div class="flex items-center justify-between mb-2">
            <input
              v-model="group.group_name"
              class="input text-sm font-medium"
              :readonly="readonly"
              @change="emit('update', { advanced_settings: props.data.advanced_settings })"
            />
            <button
              v-if="!readonly && (props.data.advanced_settings?.groups?.length || 0) > 1"
              type="button"
              class="remove-btn"
              @click="handleRemoveGroup(group.groupId)"
            >
              <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M6 18L18 6M6 6l12 12" stroke-width="2" stroke-linecap="round" />
              </svg>
            </button>
          </div>
          <select
            v-model="group.output_type"
            class="select mb-2 w-full"
            :disabled="readonly"
            @change="emit('update', { advanced_settings: props.data.advanced_settings })"
          >
            <option value="string">String</option>
            <option value="number">Number</option>
            <option value="integer">Integer</option>
            <option value="boolean">Boolean</option>
            <option value="object">Object</option>
            <option value="array">Array</option>
            <option value="any">Any</option>
          </select>
          <div class="space-y-1">
            <div
              v-for="(variable, idx) in group.variables"
              :key="idx"
              class="flex items-center gap-2"
            >
              <input
                v-model="group.variables[idx][0]"
                class="input flex-1"
                placeholder="node.variable"
                :readonly="readonly"
                @change="emit('update', { advanced_settings: props.data.advanced_settings })"
              />
              <button
                v-if="!readonly"
                type="button"
                class="remove-btn"
                @click="group.variables.splice(idx, 1); emit('update', { advanced_settings: props.data.advanced_settings })"
              >
                <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M6 18L18 6M6 6l12 12" stroke-width="2" stroke-linecap="round" />
                </svg>
              </button>
            </div>
            <button
              v-if="!readonly"
              type="button"
              class="add-btn text-xs"
              @click="group.variables.push([]); emit('update', { advanced_settings: props.data.advanced_settings })"
            >
              <svg class="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M12 5v14M5 12h14" stroke-width="2" stroke-linecap="round" />
              </svg>
              Add Variable
            </button>
          </div>
        </div>

        <button
          v-if="!readonly"
          type="button"
          class="add-btn"
          @click="handleAddGroup"
        >
          <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M12 5v14M5 12h14" stroke-width="2" stroke-linecap="round" />
          </svg>
          Add Group
        </button>
      </div>

      <!-- Aggregation Group Toggle -->
      <div class="field pt-2 border-t border-gray-200">
        <div class="flex items-center justify-between">
          <label class="text-sm font-medium">Aggregation Group</label>
          <input
            type="checkbox"
            :checked="isGroupEnabled"
            :disabled="readonly"
            @change="handleGroupEnabledChange(($event.target as HTMLInputElement).checked)"
          />
        </div>
        <p class="text-xs text-text-tertiary mt-1">Enable to manage multiple variable groups</p>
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

.add-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  border: 1px dashed var(--border-color, #d1d5db);
  border-radius: 6px;
  background: transparent;
  color: var(--text-secondary, #6b7280);
  font-size: 13px;
  cursor: pointer;
}

.add-btn:hover {
  background: var(--hover-bg, #f3f4f6);
  border-color: var(--color-primary, #3b82f6);
  color: var(--color-primary, #3b82f6);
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

.group-item {
  background: var(--bg-secondary, #f9fafb);
}
</style>