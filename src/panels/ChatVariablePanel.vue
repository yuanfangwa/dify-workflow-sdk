<script setup lang="ts">
import { ref, computed } from 'vue'
import type { ConversationVariable } from '@/types'
import { useVariablesSliceStore } from '@/stores'
import VariableModal from './VariableModal.vue'

const variablesSliceStore = useVariablesSliceStore()

const showTip = ref(true)
const showVariableModal = ref(false)
const currentVar = ref<ConversationVariable | undefined>()

const varList = computed(() => variablesSliceStore.conversationVariables)

const handleEdit = (chatVar: ConversationVariable) => {
  currentVar.value = chatVar
  showVariableModal.value = true
}

const handleAdd = () => {
  currentVar.value = undefined
  showVariableModal.value = true
}

const handleDelete = (chatVar: ConversationVariable) => {
  const newList = varList.value.filter(v => v.id !== chatVar.id)
  variablesSliceStore.setConversationVariables(newList)
}

const handleSave = (chatVar: ConversationVariable) => {
  if (!currentVar.value) {
    // Adding new
    variablesSliceStore.setConversationVariables([chatVar, ...varList.value])
  }
  else {
    // Editing existing
    const newList = varList.value.map(v => v.id === currentVar.value!.id ? chatVar : v)
    variablesSliceStore.setConversationVariables(newList)
  }
  showVariableModal.value = false
  currentVar.value = undefined
}

const handleClose = () => {
  variablesSliceStore.setShowChatVariablePanel(false)
}

const handleModalClose = () => {
  currentVar.value = undefined
  showVariableModal.value = false
}

const toggleTip = () => {
  showTip.value = !showTip.value
}
</script>

<template>
  <div
    class="relative flex h-full w-[420px] flex-col rounded-l-2xl border border-components-panel-border bg-components-panel-bg-alt"
  >
    <!-- Header -->
    <div class="flex shrink-0 items-center justify-between p-4 pb-0">
      <div class="system-xl-semibold text-text-primary">
        Chat Variables
      </div>
      <div class="flex items-center gap-1">
        <button
          class="flex h-6 w-6 items-center justify-center rounded-md transition-colors"
          :class="showTip ? 'bg-primary-600/10 text-primary-600' : 'text-text-tertiary hover:bg-state-base-hover'"
          @click="toggleTip"
        >
          <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4M12 8h.01" />
          </svg>
        </button>
        <div
          class="flex h-6 w-6 cursor-pointer items-center justify-center"
          @click="handleClose"
        >
          <svg class="h-4 w-4 text-text-tertiary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </div>
      </div>
    </div>

    <!-- Tips panel -->
    <div
      v-if="showTip"
      class="shrink-0 px-3 pt-2.5 pb-2"
    >
      <div class="relative rounded-2xl bg-background-section-burn p-3">
        <div class="mb-1 inline-block rounded-[5px] border border-divider-deep px-[5px] py-[3px] text-[10px] font-semibold uppercase text-text-tertiary">
          TIPS
        </div>
        <div class="mb-4 text-[13px] text-text-secondary">
          Variables that can be used across the conversation in chat mode.
        </div>
        <div class="flex items-center gap-2">
          <div class="flex flex-col rounded-[10px] border border-workflow-block-border bg-workflow-block-bg p-3 pb-4 shadow-md">
            <svg class="mb-1 h-4 w-4 shrink-0 text-util-colors-teal-teal-700" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 7l-8-4-8 4m16 0l-8 4-8-4m16 0v10l-8 4m0-10L12 7m0 0l-8 4m8-4v10" />
            </svg>
            <div class="text-[12px] font-semibold text-text-secondary">conversation_var</div>
            <div class="text-[10px] text-text-tertiary">String</div>
          </div>
          <div class="grow">
            <div class="mb-2 flex items-center gap-2 py-1">
              <div class="flex h-3 w-16 shrink-0 items-center gap-1 px-1">
                <svg class="h-2 grow text-text-quaternary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 12H5M12 5l-7 7 7 7" />
                </svg>
                <div class="shrink-0 text-[10px] font-semibold text-text-tertiary">WRITE</div>
              </div>
              <svg class="shrink-0" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="18" height="18" rx="2" class="fill-util-colors-violet-violet-600" />
              </svg>
              <div class="grow truncate text-[12px] font-semibold text-text-secondary">Assigner</div>
            </div>
            <div class="flex items-center gap-2 py-1">
              <div class="flex h-3 w-16 shrink-0 items-center gap-1 px-1">
                <div class="shrink-0 text-[10px] font-semibold text-text-tertiary">READ</div>
                <svg class="h-2 grow text-text-quaternary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
              <svg class="shrink-0" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="18" height="18" rx="2" class="fill-primary-600" />
              </svg>
              <div class="grow truncate text-[12px] font-semibold text-text-secondary">LLM</div>
            </div>
          </div>
        </div>
        <div class="absolute top-[-4px] right-[38px] z-10 h-3 w-3 rotate-45 bg-background-section-burn" />
      </div>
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
      <div
        v-for="chatVar in varList"
        :key="chatVar.id"
        class="group mb-1 rounded-lg border border-components-panel-border-subtle bg-components-panel-on-panel-item-bg px-2.5 py-2 shadow-xs hover:bg-components-panel-on-panel-item-bg-hover"
      >
        <div class="flex items-center justify-between">
          <div class="flex grow items-center gap-1">
            <svg class="h-4 w-4 text-util-colors-orange-orange-600" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
            <div class="system-sm-medium text-text-primary">{{ chatVar.name }}</div>
            <div class="system-xs-medium rounded-md bg-background-default-subtle px-1.5 py-0.5 text-text-tertiary">
              {{ chatVar.value_type }}
            </div>
          </div>
          <div class="flex shrink-0 items-center gap-1 text-text-tertiary">
            <div
              class="cursor-pointer rounded-lg p-1 hover:bg-state-base-hover hover:text-text-secondary"
              @click="handleEdit(chatVar)"
            >
              <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
            </div>
            <div
              class="cursor-pointer rounded-lg p-1 hover:bg-state-destructive-hover hover:text-text-destructive"
              @click="handleDelete(chatVar)"
            >
              <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              </svg>
            </div>
          </div>
        </div>
        <div
          v-if="chatVar.description"
          class="mt-1.5 truncate text-[12px] text-text-tertiary"
        >
          {{ chatVar.description }}
        </div>
      </div>

      <div
        v-if="varList.length === 0"
        class="flex flex-col items-center justify-center py-12 text-text-tertiary"
      >
        <svg class="mb-2 h-10 w-10 opacity-50" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M20 7l-8-4-8 4m16 0l-8 4-8-4m16 0v10l-8 4m0-10L12 7m0 0l-8 4m8-4v10" />
        </svg>
        <span class="text-[13px]">No chat variables</span>
      </div>
    </div>

    <!-- Variable Modal -->
    <VariableModal
      v-if="showVariableModal"
      :variable="currentVar"
      @close="handleModalClose"
      @save="handleSave"
    />
  </div>
</template>