<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import type { ConversationVariable } from '@/types'

const props = defineProps<{
  variable?: ConversationVariable
}>()

const emit = defineEmits<{
  close: []
  save: [variable: ConversationVariable]
}>()

const type = ref<string>('string')
const name = ref('')
const value = ref<any>('')
const description = ref('')

const isEditing = computed(() => !!props.variable)

watch(() => props.variable, (variable) => {
  if (variable) {
    type.value = variable.value_type || 'string'
    name.value = variable.name
    value.value = variable.value
    description.value = variable.description || ''
  }
  else {
    type.value = 'string'
    name.value = ''
    value.value = ''
    description.value = ''
  }
}, { immediate: true })

const handleSave = () => {
  if (!name.value.trim()) {
    return
  }

  const newVar: ConversationVariable = {
    id: props.variable?.id || crypto.randomUUID(),
    value_type: type.value,
    name: name.value.trim(),
    value: type.value === 'number' ? Number(value.value) : value.value,
    description: description.value.trim(),
  }

  emit('save', newVar)
}

const typeOptions = [
  { value: 'string', label: 'String' },
  { value: 'number', label: 'Number' },
  { value: 'boolean', label: 'Boolean' },
  { value: 'object', label: 'Object' },
  { value: 'array', label: 'Array' },
]
</script>

<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
    <div
      class="flex h-full w-[360px] flex-col rounded-2xl border border-components-panel-border bg-components-panel-bg shadow-2xl"
      :class="type === 'object' && 'w-[480px]'"
      @click.stop
    >
      <!-- Header -->
      <div class="mb-3 flex shrink-0 items-center justify-between p-4 pb-0">
        <div class="system-xl-semibold text-text-primary">
          {{ isEditing ? 'Edit Variable' : 'Add Variable' }}
        </div>
        <div
          class="flex h-6 w-6 cursor-pointer items-center justify-center"
          @click="emit('close')"
        >
          <svg class="h-4 w-4 text-text-tertiary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </div>
      </div>

      <!-- Form content -->
      <div class="max-h-[480px] overflow-y-auto px-4 py-2">
        <!-- Name -->
        <div class="mb-4">
          <div class="mb-1 flex h-6 items-center text-[13px] font-semibold text-text-secondary">
            Name
          </div>
          <input
            v-model="name"
            type="text"
            placeholder="variable_name"
            class="block w-full rounded-lg border border-components-input-border-normal bg-components-input-bg-normal px-3 py-2 text-[13px] text-components-input-text-filled placeholder:text-components-input-text-placeholder hover:border-components-input-border-hover hover:bg-components-input-bg-hover focus:border-components-input-border-active focus:bg-components-input-bg-active focus:shadow-xs focus:outline-none"
          />
        </div>

        <!-- Type selector -->
        <div class="mb-4">
          <div class="mb-1 flex h-6 items-center text-[13px] font-semibold text-text-secondary">
            Type
          </div>
          <div class="flex flex-wrap gap-2">
            <div
              v-for="option in typeOptions"
              :key="option.value"
              class="flex cursor-pointer items-center justify-center rounded-lg border border-components-option-card-option-border bg-components-option-card-option-bg px-3 py-2 text-[13px] text-text-secondary hover:border-components-option-card-option-border-hover hover:bg-components-option-card-option-bg-hover"
              :class="type === option.value && 'border-[1.5px] border-components-option-card-option-selected-border bg-components-option-card-option-selected-bg font-medium text-text-primary'"
              @click="type = option.value"
            >
              {{ option.label }}
            </div>
          </div>
        </div>

        <!-- Value -->
        <div class="mb-4">
          <div class="mb-1 flex h-6 items-center text-[13px] font-semibold text-text-secondary">
            Default Value
          </div>
          <div class="flex">
            <textarea
              v-if="type === 'string' || type === 'number'"
              v-model="value"
              rows="3"
              :placeholder="type === 'number' ? '0' : 'Enter value...'"
              class="block w-full resize-none appearance-none rounded-lg border border-components-input-border-normal bg-components-input-bg-normal p-2 text-[13px] text-components-input-text-filled placeholder:text-components-input-text-placeholder hover:border-components-input-border-hover hover:bg-components-input-bg-hover focus:border-components-input-border-active focus:bg-components-input-bg-active focus:shadow-xs focus:outline-none"
            />
            <input
              v-else-if="type === 'boolean'"
              type="checkbox"
              class="h-5 w-5"
            />
            <textarea
              v-else
              v-model="value"
              rows="3"
              placeholder="JSON value..."
              class="block w-full resize-none appearance-none rounded-lg border border-components-input-border-normal bg-components-input-bg-normal p-2 text-[13px] text-components-input-text-filled placeholder:text-components-input-text-placeholder hover:border-components-input-border-hover hover:bg-components-input-bg-hover focus:border-components-input-border-active focus:bg-components-input-bg-active focus:shadow-xs focus:outline-none"
            />
          </div>
        </div>

        <!-- Description -->
        <div class="">
          <div class="mb-1 flex h-6 items-center text-[13px] font-semibold text-text-secondary">
            Description
          </div>
          <div class="flex">
            <textarea
              v-model="description"
              rows="3"
              placeholder="Optional description..."
              class="block w-full resize-none appearance-none rounded-lg border border-components-input-border-normal bg-components-input-bg-normal p-2 text-[13px] text-components-input-text-filled placeholder:text-components-input-text-placeholder hover:border-components-input-border-hover hover:bg-components-input-bg-hover focus:border-components-input-border-active focus:bg-components-input-bg-active focus:shadow-xs focus:outline-none"
            />
          </div>
        </div>
      </div>

      <!-- Actions -->
      <div class="flex flex-row-reverse rounded-b-2xl p-4 pt-2">
        <div class="flex gap-2">
          <button
            class="rounded-lg border border-components-button-border bg-components-button-bg px-4 py-2 text-[13px] font-medium text-components-button-text hover:bg-components-button-bg-hover"
            @click="emit('close')"
          >
            Cancel
          </button>
          <button
            class="rounded-lg bg-primary-600 px-4 py-2 text-[13px] font-medium text-white hover:bg-primary-600/90"
            @click="handleSave"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  </div>
</template>