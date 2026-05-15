<script setup lang="ts">
import { computed } from 'vue'

type Props = {
  modelValue?: string
  placeholder?: string
  showLeftIcon?: boolean
  showClearIcon?: boolean
  autoFocus?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  placeholder: '',
  showLeftIcon: false,
  showClearIcon: false,
  autoFocus: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  'clear': []
}>()

const inputValue = computed({
  get: () => props.modelValue,
  set: (value: string) => emit('update:modelValue', value),
})

const handleInput = (e: Event) => {
  const target = e.target as HTMLInputElement
  inputValue.value = target.value
}

const handleClear = () => {
  inputValue.value = ''
  emit('clear')
}
</script>

<template>
  <div class="relative flex items-center">
    <svg
      v-if="showLeftIcon"
      class="absolute left-2.5 h-4 w-4 text-text-tertiary"
      viewBox="0 0 16 16"
      fill="none"
    >
      <circle cx="7" cy="7" r="5" stroke="currentColor" stroke-width="1.5"/>
      <path d="M11 11l3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
    </svg>
    <input
      v-model="inputValue"
      type="text"
      :placeholder="placeholder"
      :autofocus="autoFocus"
      :class="[
        'h-8 w-full rounded-lg border border-components-input-border bg-components-input-bg pl-9 pr-8 text-sm text-text-primary placeholder:text-text-tertiary focus:border-components-input-border-hover focus:outline-hidden focus:ring-1 focus:ring-components-input-border-hover',
        showLeftIcon ? 'pl-9' : 'pl-3',
        showClearIcon ? 'pr-8' : 'pr-3',
      ]"
      @input="handleInput"
    />
    <button
      v-if="showClearIcon && inputValue"
      type="button"
      class="absolute right-2 flex h-4 w-4 items-center justify-center rounded text-text-tertiary hover:text-text-secondary"
      @click="handleClear"
    >
      <svg class="h-3 w-3" viewBox="0 0 12 12" fill="currentColor">
        <path d="M3 3l6 6M9 3l-6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      </svg>
    </button>
  </div>
</template>