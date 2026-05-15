<script setup lang="ts">
import type { BlockEnum } from '@/types'
import type { NodeBlock } from './types'
import { computed } from 'vue'
import { BLOCK_CLASSIFICATIONS, BLOCKS } from './constants'
import BlockIcon from './BlockIcon.vue'
import Badge from './Badge.vue'

type Props = {
  searchText: string
  onSelect: (type: BlockEnum) => void
  availableBlocksTypes?: BlockEnum[]
  blocks?: NodeBlock[]
}

const props = withDefaults(defineProps<Props>(), {
  availableBlocksTypes: () => [],
})

// Build blocks from props or use BLOCKS constant
const blocks = computed(() => {
  if (props.blocks && props.blocks.length > 0) {
    return props.blocks
  }
  // Build default blocks from BLOCKS constant
  return BLOCKS.map((block) => ({
    metaData: {
      classification: block.classification,
      sort: 0,
      type: block.type,
      title: block.title,
      author: 'Dify',
      description: block.description,
    },
    defaultValue: {},
    checkValid: () => ({ isValid: true }),
  })) as NodeBlock[]
})

const classificationLabels: Record<string, string> = {
  '-': '',
  'question-understand': 'AI',
  'logic': 'Logic',
  'transform': 'Transform',
  'utilities': 'Utilities',
}

const groups = computed(() => {
  return BLOCK_CLASSIFICATIONS.reduce((acc, classification) => {
    const list = blocks.value.filter((block) => {
      // Filter out trigger types from Blocks tab
      if (block.metaData.type === 'trigger-webhook'
        || block.metaData.type === 'trigger-schedule'
        || block.metaData.type === 'trigger-plugin') {
        return false
      }

      const matchesSearch = block.metaData.title.toLowerCase().includes(props.searchText.toLowerCase())
      const matchesType = props.availableBlocksTypes.length === 0 || props.availableBlocksTypes.includes(block.metaData.type)
      return matchesSearch && matchesType
    })

    return {
      ...acc,
      [classification]: list,
    }
  }, {} as Record<string, NodeBlock[]>)
})

const isEmpty = computed(() => Object.values(groups.value).every(list => !list.length))

function getClassificationLabel(classification: string): string {
  return classificationLabels[classification] || classification
}

function handleSelect(type: BlockEnum) {
  props.onSelect(type)
}
</script>

<template>
  <div class="max-h-[480px] max-w-[500px] overflow-y-auto p-1">
    <div v-if="isEmpty" class="flex h-[22px] items-center px-3 text-xs font-medium text-text-tertiary">
      No blocks found
    </div>
    <template v-else>
      <div
        v-for="classification in BLOCK_CLASSIFICATIONS"
        :key="classification"
        class="mb-1 last-of-type:mb-0"
      >
        <template v-if="classification !== '-' && groups[classification]?.length">
          <div class="flex h-[22px] items-start px-3 text-xs font-medium text-text-tertiary">
            {{ getClassificationLabel(classification) }}
          </div>
        </template>
        <template v-if="groups[classification]?.length">
          <div
            v-for="block in groups[classification]"
            :key="block.metaData.type"
            class="flex h-8 w-full cursor-pointer items-center rounded-lg px-3 hover:bg-state-base-hover"
            @click="handleSelect(block.metaData.type)"
          >
            <BlockIcon
              class="mr-2 shrink-0"
              :type="block.metaData.type"
            />
            <div class="grow text-sm text-text-secondary">{{ block.metaData.title }}</div>
            <Badge
              v-if="block.metaData.type === 'loop-end'"
              text="Loop"
              class="ml-2 shrink-0"
            />
          </div>
        </template>
      </div>
    </template>
  </div>
</template>