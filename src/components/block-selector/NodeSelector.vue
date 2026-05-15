<script setup lang="ts">
import { ref, computed } from 'vue'
import type { BlockEnum, ToolWithProvider } from '@/types'
import type { TabsEnum, NodeBlock } from './types'
import { useTabs } from './composables/useTabs'
import Tabs from './Tabs.vue'
import AllStartBlocks from './AllStartBlocks.vue'
import Blocks from './Blocks.vue'
import AllTools from './AllTools.vue'
import DataSources from './DataSources.vue'
import Input from './Input.vue'

export type NodeSelectorProps = {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  onSelect: (type: BlockEnum, value?: any) => void
  trigger?: (open: boolean) => any
  placement?: 'top' | 'bottom' | 'left' | 'right'
  offset?: number
  triggerStyle?: Record<string, string>
  triggerClassName?: string
  triggerInnerClassName?: string
  popupClassName?: string
  asChild?: boolean
  availableBlocksTypes?: BlockEnum[]
  disabled?: boolean
  blocks?: NodeBlock[]
  dataSources?: ToolWithProvider[]
  noBlocks?: boolean
  noTools?: boolean
  showStartTab?: boolean
  defaultActiveTab?: TabsEnum
  forceShowStartContent?: boolean
  ignoreNodeIds?: string[]
  forceEnableStartTab?: boolean
  allowUserInputSelection?: boolean
}

const props = withDefaults(defineProps<NodeSelectorProps>(), {
  availableBlocksTypes: () => [],
  dataSources: () => [],
  noBlocks: false,
  noTools: false,
  showStartTab: false,
  forceShowStartContent: false,
  ignoreNodeIds: () => [],
})

const emit = defineEmits<{
  'update:open': [value: boolean]
}>()

const searchText = ref('')
const tags = ref<string[]>([])
const localOpen = ref(false)

const open = computed(() => props.open ?? localOpen.value)

const handleOpenChange = (newOpen: boolean) => {
  if (props.disabled)
    return

  localOpen.value = newOpen

  if (!newOpen)
    searchText.value = ''

  emit('update:open', newOpen)
  props.onOpenChange?.(newOpen)
}

const handleTrigger = (e: Event) => {
  e.stopPropagation()
}

const handleSelect = (type: BlockEnum, pluginDefaultValue?: any) => {
  handleOpenChange(false)
  props.onSelect(type, pluginDefaultValue)
}

const {
  tabs,
  activeTab,
  setActiveTab,
} = useTabs({
  noBlocks: props.noBlocks,
  noSources: !props.dataSources?.length,
  noTools: props.noTools,
  noStart: !props.showStartTab,
  defaultActiveTab: props.defaultActiveTab,
  hasUserInputNode: false,
  forceEnableStartTab: props.forceEnableStartTab,
})

const handleActiveTabChange = (newActiveTab: TabsEnum) => {
  setActiveTab(newActiveTab)
}

const searchPlaceholder = computed(() => {
  if (activeTab.value === 'start')
    return 'Search triggers...'
  if (activeTab.value === 'blocks')
    return 'Search blocks...'
  if (activeTab.value === 'tools')
    return 'Search tools...'
  if (activeTab.value === 'sources')
    return 'Search data sources...'
  return ''
})

const defaultTriggerElement = {
  class: 'z-10 flex h-4 w-4 cursor-pointer items-center justify-center rounded-full border-0 bg-components-button-primary-bg p-0 text-text-primary-on-surface hover:bg-components-button-primary-bg-hover focus-visible:ring-1 focus-visible:ring-components-input-border-hover focus-visible:outline-hidden',
  style: {},
  onClick: handleTrigger,
}

const triggerElement = computed(() => {
  if (props.trigger)
    return props.trigger(open.value)
  return null
})

const resolvedTriggerElement = computed(() => {
  if (triggerElement.value) {
    return {
      element: triggerElement.value,
      onClick: handleTrigger,
    }
  }
  return defaultTriggerElement
})
</script>

<template>
  <div class="relative inline-block">
    <!-- Trigger -->
    <div
      v-if="!trigger"
      :class="defaultTriggerElement.class"
      :style="defaultTriggerElement.style"
      @click="handleTrigger"
    >
      <svg class="h-2.5 w-2.5" viewBox="0 0 10 10" fill="currentColor">
        <path d="M5 2v6M2 5h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      </svg>
    </div>
    <div
      v-else
      :class="props.triggerInnerClassName"
      @click="handleTrigger"
    >
      <component :is="(resolvedTriggerElement as any).element" />
    </div>

    <!-- Popup -->
    <Teleport to="body">
      <div
        v-if="open"
        class="fixed inset-0 z-50"
        @click="handleOpenChange(false)"
      >
        <div
          class="absolute rounded-lg border-[0.5px] border-components-panel-border bg-components-panel-bg shadow-lg"
          :class="[
            placement === 'right' ? 'left-0 top-0' : 'left-0 top-0',
            props.popupClassName || 'w-[500px]'
          ]"
          :style="{
            transform: placement === 'right' ? 'translateX(16px)' : 'translateX(0)',
          }"
          @click.stop
        >
          <!-- Tabs Header -->
          <div class="relative flex bg-background-section-burn pt-1 pl-1">
            <div
              v-for="tab in tabs"
              :key="tab.key"
              :class="[
                'relative mr-0.5 flex h-8 items-center rounded-t-lg px-3 text-sm font-medium',
                tab.disabled
                  ? 'cursor-not-allowed text-text-disabled opacity-60'
                  : activeTab === tab.key
                    ? 'cursor-default bg-components-panel-bg text-text-accent'
                    : 'cursor-pointer text-text-tertiary',
              ]"
              :aria-disabled="tab.disabled"
              @click="tab.disabled || activeTab === tab.key ? null : handleActiveTabChange(tab.key)"
            >
              {{ tab.name }}
            </div>
          </div>

          <!-- Search Input -->
          <div class="relative m-2" @click.stop>
            <Input
              v-if="activeTab === 'start' || activeTab === 'blocks' || activeTab === 'sources'"
              :model-value="searchText"
              show-left-icon
              show-clear-icon
              auto-focus
              :placeholder="searchPlaceholder"
              @update:model-value="searchText = $event"
              @clear="searchText = ''"
            />
          </div>

          <!-- Tab Content -->
          <div class="border-t border-divider-subtle">
            <AllStartBlocks
              v-if="activeTab === 'start' && (!noBlocks || forceShowStartContent)"
              :search-text="searchText"
              :on-select="handleSelect"
              :available-blocks-types="availableBlocksTypes"
              :hide-user-input="!allowUserInputSelection"
            />
            <Blocks
              v-if="activeTab === 'blocks' && !noBlocks"
              :search-text="searchText"
              :on-select="handleSelect"
              :available-blocks-types="availableBlocksTypes"
              :blocks="blocks"
            />
            <DataSources
              v-if="activeTab === 'sources' && dataSources?.length"
              :search-text="searchText"
              :on-select="handleSelect"
              :data-sources="dataSources"
            />
            <AllTools
              v-if="activeTab === 'tools' && !noTools"
              :search-text="searchText"
              :tags="tags"
              :on-select="handleSelect"
              @update:tags="tags = $event"
            />
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>