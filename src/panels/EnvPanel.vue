<script setup lang="ts">
import { ref, computed } from 'vue'
import { useVariablesSliceStore } from '@/stores'
import type { EnvironmentVariable } from '@/types'
import EnvVariableItem from './EnvVariableItem.vue'
import EnvVariableModal from './EnvVariableModal.vue'

const variablesSliceStore = useVariablesSliceStore()

const showVariableModal = ref(false)
const currentVar = ref<EnvironmentVariable | undefined>()
const showRemoveConfirm = ref(false)
const cacheForDelete = ref<EnvironmentVariable>()

const envList = computed(() => variablesSliceStore.environmentVariables)
const envSecrets = computed(() => variablesSliceStore.envSecrets)

const handleEdit = (env: EnvironmentVariable) => {
  currentVar.value = env
  showVariableModal.value = true
}

const handleDelete = (env: EnvironmentVariable) => {
  // Check if variable is in use (simplified version - full implementation would check nodes)
  const newList = envList.value.filter(e => e.id !== env.id)
  variablesSliceStore.setEnvironmentVariables(newList)

  if (env.value_type === 'secret') {
    const nextSecrets = { ...envSecrets.value }
    delete nextSecrets[env.id]
    variablesSliceStore.setEnvSecrets(nextSecrets)
  }
}

const handleAdd = () => {
  currentVar.value = undefined
  showVariableModal.value = true
}

const handleSave = (env: EnvironmentVariable) => {
  if (!currentVar.value) {
    // Adding new
    if (env.value_type === 'secret') {
      // Format and save secret
      const formatted = formatSecret(String(env.value))
      variablesSliceStore.setEnvSecrets({
        ...envSecrets.value,
        [env.id]: formatted,
      })
    }
    variablesSliceStore.setEnvironmentVariables([env, ...envList.value])
  }
  else {
    // Editing existing
    const newList = envList.value.map(e => e.id === currentVar.value!.id ? env : e)
    variablesSliceStore.setEnvironmentVariables(newList)
  }
  showVariableModal.value = false
  currentVar.value = undefined
}

const handleClose = () => {
  variablesSliceStore.setShowEnvPanel(false)
}

const handleModalClose = () => {
  currentVar.value = undefined
  showVariableModal.value = false
}

const formatSecret = (secret: string) => {
  return secret.length > 8
    ? `${secret.slice(0, 6)}************${secret.slice(-2)}`
    : '********************'
}
</script>

<template>
  <div
    class="relative flex h-full w-[420px] flex-col rounded-l-2xl border border-components-panel-border bg-components-panel-bg-alt"
  >
    <!-- Header -->
    <div class="flex shrink-0 items-center justify-between p-4 pb-0">
      <div class="system-xl-semibold text-text-primary">
        Environment Variables
      </div>
      <div
        class="flex h-6 w-6 cursor-pointer items-center justify-center"
        @click="handleClose"
      >
        <svg class="h-4 w-4 text-text-tertiary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </div>
    </div>

    <!-- Description -->
    <div class="shrink-0 px-4 py-1 text-[13px] text-text-tertiary">
      Secure variables for workflow configuration
    </div>

    <!-- Add button -->
    <div class="shrink-0 px-4 pt-2 pb-3">
      <button
        class="flex h-8 w-full items-center justify-center gap-1 rounded-lg border border-dashed border-components-button-secondary-border bg-components-button-secondary-bg text-[13px] font-medium text-components-button-secondary-text hover:bg-components-button-secondary-bg-hover hover:border-components-button-secondary-border-hover"
        @click="handleAdd"
      >
        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 5v14M5 12h14" />
        </svg>
        Add Variable
      </button>
    </div>

    <!-- Variables list -->
    <div class="grow overflow-y-auto rounded-b-2xl px-4">
      <EnvVariableItem
        v-for="env in envList"
        :key="env.id"
        :env="env"
        @edit="handleEdit"
        @delete="handleDelete"
      />

      <div
        v-if="envList.length === 0"
        class="flex flex-col items-center justify-center py-12 text-text-tertiary"
      >
        <svg class="mb-2 h-10 w-10 opacity-50" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M20 7l-8-4-8 4m16 0l-8 4-8-4m16 0v10l-8 4m0-10L12 7m0 0l-8 4m8-4v10M4 7l8 4m0 0v10" />
        </svg>
        <span class="text-[13px]">No environment variables</span>
      </div>
    </div>

    <!-- Variable Modal -->
    <EnvVariableModal
      v-if="showVariableModal"
      :env="currentVar"
      @close="handleModalClose"
      @save="handleSave"
    />
  </div>
</template>