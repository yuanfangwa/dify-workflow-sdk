<script setup lang="ts">
import type { ToolWithProvider } from '@/types'
import type { TabsEnum } from './types'

type Tab = {
  key: TabsEnum
  name: string
  disabled?: boolean
}

type Props = {
  activeTab: TabsEnum
  onActiveTabChange: (activeTab: TabsEnum) => void
  searchText: string
  tabs: Tab[]
  filterElem: any
  noBlocks?: boolean
  noTools?: boolean
  noSources?: boolean
  forceShowStartContent?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  noBlocks: false,
  noTools: false,
  noSources: false,
  forceShowStartContent: false,
})
</script>

<template>
  <div @click.stop>
    <div v-if="!noBlocks" class="relative flex bg-background-section-burn pt-1 pl-1">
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
        @click="tab.disabled || activeTab === tab.key ? null : onActiveTabChange(tab.key)"
      >
        {{ tab.name }}
      </div>
    </div>
    <component :is="filterElem" />
    <template v-if="activeTab === 'start' && (!noBlocks || forceShowStartContent)">
      <slot name="start" />
    </template>
    <template v-if="activeTab === 'blocks' && !noBlocks">
      <slot name="blocks" />
    </template>
    <template v-if="activeTab === 'sources' && !noSources">
      <slot name="sources" />
    </template>
    <template v-if="activeTab === 'tools' && !noTools">
      <slot name="tools" />
    </template>
  </div>
</template>