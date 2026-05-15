<script setup lang="ts">
import { computed, ref } from 'vue'
import { useWorkflowStore, useRunSliceStore } from '@/stores'
import type { InputVar } from '@/types'
import { BlockEnum, InputVarType } from '@/types'

const props = defineProps<{
  onRun?: () => void
}>()

const emit = defineEmits<{
  run: [inputs: Record<string, any>]
}>()

const workflowStore = useWorkflowStore()
const runSliceStore = useRunSliceStore()

const inputs = ref<Record<string, any>>({})
const files = ref<any[]>([])

const startNode = computed(() => {
  const nodes = workflowStore.nodes
  return nodes.find(n => n.type === BlockEnum.Start)
})

const startVariables = computed(() => {
  return startNode.value?.data?.variables || []
})

const fileSettings = ref<{ image?: { enabled: boolean } } | null>(null)

const variables = computed<InputVar[]>(() => {
  const data = startVariables.value || []
  if (fileSettings.value?.image?.enabled) {
    return [
      ...data,
      {
        type: InputVarType.files,
        variable: '__image',
        required: false,
        label: 'files',
      },
    ]
  }
  return data
})

const initialInputs = computed(() => {
  const result: Record<string, any> = { ...inputs.value }
  if (startVariables.value) {
    startVariables.value.forEach((variable: any) => {
      if (variable.default)
        result[variable.variable] = variable.default
      if (inputs.value[variable.variable] !== undefined)
        result[variable.variable] = inputs.value[variable.variable]
    })
  }
  return result
})

const handleValueChange = (variable: string, v: any) => {
  if (variable === '__image') {
    files.value = v
  }
  else {
    inputs.value = {
      ...inputs.value,
      [variable]: v,
    }
  }
}

const canRun = computed(() => {
  return true
})

const handleRun = () => {
  emit('run', initialInputs.value)
  props.onRun?.()
}
</script>

<template>
  <div class="flex h-full w-[400px] flex-col rounded-l-2xl border border-components-panel-border bg-components-panel-bg shadow-xl">
    <!-- Header -->
    <div class="flex items-center justify-between p-4 pb-0">
      <div class="system-xl-semibold text-text-primary">
        Inputs
      </div>
    </div>

    <!-- Variables form -->
    <div class="px-4 pt-3 pb-2">
      <div
        v-for="(variable, index) in variables"
        :key="variable.variable"
        class="mb-2 last-of-type:mb-0"
      >
        <div class="mb-1 flex h-5 items-center text-[12px] font-medium text-text-secondary">
          {{ typeof variable.label === 'string' ? variable.label : variable.variable }}
          <span
            v-if="variable.required"
            class="text-text-destructive"
          >
            *
          </span>
        </div>

        <!-- Text input -->
        <input
          v-if="variable.type === InputVarType.textInput || variable.type === InputVarType.url"
          :value="initialInputs[variable.variable]"
          type="text"
          :placeholder="variable.placeholder || ''"
          class="block w-full rounded-lg border border-components-input-border-normal bg-components-input-bg-normal px-3 py-2 text-[13px] text-components-input-text-filled placeholder:text-components-input-text-placeholder hover:border-components-input-border-hover hover:bg-components-input-bg-hover focus:border-components-input-border-active focus:bg-components-input-bg-active focus:shadow-xs focus:outline-none"
          @input="(e) => handleValueChange(variable.variable, (e.target as HTMLInputElement).value)"
        />

        <!-- Number input -->
        <input
          v-else-if="variable.type === InputVarType.number"
          :value="initialInputs[variable.variable]"
          type="number"
          :placeholder="variable.placeholder || '0'"
          class="block w-full rounded-lg border border-components-input-border-normal bg-components-input-bg-normal px-3 py-2 text-[13px] text-components-input-text-filled placeholder:text-components-input-text-placeholder hover:border-components-input-border-hover hover:bg-components-input-bg-hover focus:border-components-input-border-active focus:bg-components-input-bg-active focus:shadow-xs focus:outline-none"
          @input="(e) => handleValueChange(variable.variable, Number((e.target as HTMLInputElement).value))"
        />

        <!-- Paragraph -->
        <textarea
          v-else-if="variable.type === InputVarType.paragraph"
          :value="initialInputs[variable.variable]"
          rows="3"
          :placeholder="variable.placeholder || ''"
          class="block w-full resize-none appearance-none rounded-lg border border-components-input-border-normal bg-components-input-bg-normal p-2 text-[13px] text-components-input-text-filled placeholder:text-components-input-text-placeholder hover:border-components-input-border-hover hover:bg-components-input-bg-hover focus:border-components-input-border-active focus:bg-components-input-bg-active focus:shadow-xs focus:outline-none"
          @input="(e) => handleValueChange(variable.variable, (e.target as HTMLTextAreaElement).value)"
        />

        <!-- Select -->
        <select
          v-else-if="variable.type === InputVarType.select && variable.options"
          :value="initialInputs[variable.variable]"
          class="block w-full rounded-lg border border-components-input-border-normal bg-components-input-bg-normal px-3 py-2 text-[13px] text-components-input-text-filled hover:border-components-input-border-hover hover:bg-components-input-bg-hover focus:border-components-input-border-active focus:bg-components-input-bg-active focus:shadow-xs focus:outline-none"
          @change="(e) => handleValueChange(variable.variable, (e.target as HTMLSelectElement).value)"
        >
          <option
            v-for="option in variable.options"
            :key="option"
            :value="option"
          >
            {{ option }}
          </option>
        </select>

        <!-- Files -->
        <div
          v-else-if="variable.type === InputVarType.files"
          class="flex flex-col gap-2"
        >
          <div
            v-for="(file, fileIndex) in initialInputs[variable.variable]"
            :key="fileIndex"
            class="flex items-center gap-2 rounded-lg border border-components-input-border-normal bg-components-input-bg-normal p-2"
          >
            <span class="text-[13px] text-text-secondary truncate flex-1">
              {{ file.name || file.filename || 'File' }}
            </span>
          </div>
          <button class="text-[13px] text-primary-600 hover:text-primary-600/80">
            + Add File
          </button>
        </div>

        <!-- Default text display for unknown types -->
        <input
          v-else
          :value="initialInputs[variable.variable]"
          type="text"
          :placeholder="variable.placeholder || ''"
          class="block w-full rounded-lg border border-components-input-border-normal bg-components-input-bg-normal px-3 py-2 text-[13px] text-components-input-text-filled placeholder:text-components-input-text-placeholder hover:border-components-input-border-hover hover:bg-components-input-bg-hover focus:border-components-input-border-active focus:bg-components-input-bg-active focus:shadow-xs focus:outline-none"
          @input="(e) => handleValueChange(variable.variable, (e.target as HTMLInputElement).value)"
        />
      </div>
    </div>

    <!-- Run button -->
    <div class="flex items-center justify-between px-4 py-2">
      <button
        class="w-full rounded-lg bg-primary-600 px-4 py-2 text-[13px] font-medium text-white hover:bg-primary-600/90 disabled:opacity-50"
        :disabled="!canRun || runSliceStore.isRunning"
        @click="handleRun"
      >
        Start Run
      </button>
    </div>
  </div>
</template>