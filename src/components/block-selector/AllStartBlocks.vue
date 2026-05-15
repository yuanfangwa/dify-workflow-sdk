<script setup lang="ts">
import { computed } from 'vue'
import { START_BLOCKS } from './constants'
import BlockIcon from './BlockIcon.vue'
import type { BlockEnum } from '@/types'

type Props = {
  searchText: string
  onSelect: (type: BlockEnum) => void
  availableBlocksTypes?: BlockEnum[]
  hideUserInput?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  availableBlocksTypes: () => [],
  hideUserInput: false,
})

const blockTitles: Record<string, string> = {
  'start': 'User Input',
  'trigger-schedule': 'Schedule Trigger',
  'trigger-webhook': 'Webhook Trigger',
  'trigger-plugin': 'Plugin Trigger',
}

const blockDescriptions: Record<string, string> = {
  'start': 'Traditional start node for user input',
  'trigger-schedule': 'Time-based workflow trigger',
  'trigger-webhook': 'HTTP callback trigger',
  'trigger-plugin': 'Plugin trigger',
}

const filteredBlocks = computed(() => {
  const normalizedSearch = props.searchText.toLowerCase()

  return START_BLOCKS.filter((block) => {
    // Hide User Input (Start) if hideUserInput is true
    if (block.type === 'start' && props.hideUserInput)
      return false

    // Filter by search text
    const displayName = blockTitles[block.type] || block.title
    if (!displayName.toLowerCase().includes(normalizedSearch) && !block.title.toLowerCase().includes(normalizedSearch))
      return false

    // Filter by availableBlocksTypes
    if (props.availableBlocksTypes.length > 0 && !props.availableBlocksTypes.includes(block.type))
      return false

    return true
  })
})

const isEmpty = computed(() => filteredBlocks.value.length === 0)

function getBlockTitle(type: string): string {
  return blockTitles[type] || type
}

function handleSelect(type: BlockEnum) {
  props.onSelect(type)
}
</script>

<template>
  <div class="p-1">
    <div v-if="isEmpty" class="flex h-[22px] items-center px-3 text-xs font-medium text-text-tertiary">
      No blocks found
    </div>
    <div v-else>
      <div v-for="(block, index) in filteredBlocks" :key="block.type">
        <div
          class="flex h-8 w-full cursor-pointer items-center rounded-lg px-3 hover:bg-state-base-hover"
          @click="handleSelect(block.type)"
        >
          <BlockIcon
            class="mr-2 shrink-0"
            :type="block.type"
          />
          <div class="flex w-0 grow items-center justify-between text-sm text-text-secondary">
            <span class="truncate">{{ getBlockTitle(block.type) }}</span>
            <span
              v-if="block.type === 'start'"
              class="ml-2 shrink-0 text-xs text-text-quaternary"
            >Original</span>
          </div>
        </div>
        <div
          v-if="block.type === 'start' && index < filteredBlocks.length - 1"
          class="my-1 px-3"
        >
          <div class="border-t border-divider-subtle" />
        </div>
      </div>
    </div>
  </div>
</template>