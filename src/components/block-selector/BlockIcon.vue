<script setup lang="ts">
import { computed } from 'vue'
import { BlockEnum } from '@/types'

type Props = {
  type: string
  size?: 'xs' | 'sm' | 'md'
  className?: string
  toolIcon?: string | { content: string, background: string }
}

const props = withDefaults(defineProps<Props>(), {
  size: 'sm',
})

const ICON_CONTAINER_CLASSNAME_SIZE_MAP = {
  xs: 'w-4 h-4 rounded-[5px] shadow-xs',
  sm: 'w-5 h-5 rounded-md shadow-xs',
  md: 'w-6 h-6 rounded-lg shadow-md',
}

const ICON_CONTAINER_BG_COLOR_MAP: Record<string, string> = {
  'start': 'bg-util-colors-blue-brand-blue-brand-500',
  'llm': 'bg-util-colors-indigo-indigo-500',
  'code': 'bg-util-colors-blue-blue-500',
  'end': 'bg-util-colors-warning-warning-500',
  'if-else': 'bg-util-colors-cyan-cyan-500',
  'iteration': 'bg-util-colors-cyan-cyan-500',
  'loop': 'bg-util-colors-cyan-cyan-500',
  'loop-end': 'bg-util-colors-warning-warning-500',
  'http-request': 'bg-util-colors-violet-violet-500',
  'answer': 'bg-util-colors-warning-warning-500',
  'knowledge-retrieval': 'bg-util-colors-green-green-500',
  'question-classifier': 'bg-util-colors-green-green-500',
  'template-transform': 'bg-util-colors-blue-blue-500',
  'variable-assigner': 'bg-util-colors-blue-blue-500',
  'variable-aggregator': 'bg-util-colors-blue-blue-500',
  'assigner': 'bg-util-colors-blue-blue-500',
  'tool': 'bg-util-colors-blue-blue-500',
  'iteration-start': 'bg-util-colors-blue-blue-500',
  'parameter-extractor': 'bg-util-colors-blue-blue-500',
  'document-extractor': 'bg-util-colors-green-green-500',
  'list-operator': 'bg-util-colors-cyan-cyan-500',
  'agent': 'bg-util-colors-indigo-indigo-500',
  'human-input': 'bg-util-colors-cyan-cyan-500',
  'knowledge-index': 'bg-util-colors-warning-warning-500',
  'datasource': 'bg-components-icon-bg-midnight-solid',
  'datasource-empty': 'bg-components-icon-bg-midnight-solid',
  'trigger-schedule': 'bg-util-colors-violet-violet-500',
  'trigger-webhook': 'bg-util-colors-blue-blue-500',
  'trigger-plugin': 'bg-util-colors-blue-blue-500',
}

const iconContainerClass = computed(() => {
  const baseClass = 'flex items-center justify-center border-[0.5px] border-white/2 text-white'
  const sizeClass = ICON_CONTAINER_CLASSNAME_SIZE_MAP[props.size]
  const bgClass = ICON_CONTAINER_BG_COLOR_MAP[props.type] || 'bg-util-colors-blue-blue-500'
  return `${baseClass} ${sizeClass} ${bgClass} ${props.className || ''}`
})

// SVG Icons
const iconMap: Record<string, string> = {
  'start': `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 2L8 14M8 2L4 6M8 2L12 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  'llm': `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.5"/><path d="M6 8h4M8 6v4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  'code': `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 4L2 8L5 12M11 4L14 8L11 12M9 3L7 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  'end': `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="12" height="12" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="M6 8L8 10L10 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  'if-else': `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 4v8M12 4v8M4 8h8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  'http-request': `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.5"/><path d="M3 8h10M6 5l3 3-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  'answer': `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 3h10v8H3zM7 7h2M7 9h2M7 11h2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  'knowledge-retrieval': `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="6" cy="6" r="4" stroke="currentColor" stroke-width="1.5"/><path d="M9 9l3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  'question-classifier': `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.5"/><path d="M6 6c0-1.1.9-2 2-2s2 .9 2 2c0 1.1-.9 2-2 2v2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  'template-transform': `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 4h12M4 8h8M6 12h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  'variable-assigner': `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 8h10M8 3l5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  'variable-aggregator': `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 8h10M8 3l5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  'assigner': `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 8h10M8 3l5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  'tool': `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 4l8 8M8 4l-4 4 8 8 4-4-8-8z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  'iteration-start': `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 8h10M8 3l5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  'iteration': `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="8" cy="8" r="5" stroke="currentColor" stroke-width="1.5"/><path d="M6 6l4 2-4 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  'loop-start': `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 8h10M8 3l5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  'loop': `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="8" cy="8" r="5" stroke="currentColor" stroke-width="1.5"/><path d="M6 6l4 2-4 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  'loop-end': `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 4v8M12 4v8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  'parameter-extractor': `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="12" height="12" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="M5 8h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  'document-extractor': `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 2h6l4 4v8H4V2zM7 10h2M7 12h2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  'list-operator': `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 4h12M4 8h8M6 12h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  'agent': `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="8" cy="5" r="3" stroke="currentColor" stroke-width="1.5"/><path d="M3 14c0-2.8 2.2-5 5-5s5 2.2 5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  'knowledge-index': `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 3h10v10H3zM6 7h4M6 9h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  'datasource': `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="8" cy="5" rx="6" ry="2" stroke="currentColor" stroke-width="1.5"/><path d="M2 5v6c0 1.1 2.7 2 6 2s6-.9 6-2V5" stroke="currentColor" stroke-width="1.5"/></svg>`,
  'datasource-empty': `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="8" cy="5" rx="6" ry="2" stroke="currentColor" stroke-width="1.5"/><path d="M2 5v6c0 1.1 2.7 2 6 2s6-.9 6-2V5" stroke="currentColor" stroke-width="1.5"/></svg>`,
  'trigger-schedule': `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.5"/><path d="M8 4v4l3 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  'trigger-webhook': `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 8h8M4 8l3-3M4 8l3 3M12 8l-3-3M12 8l-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  'trigger-plugin': `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 4l8 8M8 4l-4 4 8 8 4-4-8-8z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  'human-input': `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="8" cy="5" r="3" stroke="currentColor" stroke-width="1.5"/><path d="M3 14c0-2.8 2.2-5 5-5s5 2.2 5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
}

const iconSvg = computed(() => iconMap[props.type] || iconMap['start'])
</script>

<template>
  <div :class="iconContainerClass">
    <span
      v-if="props.type === 'trigger-schedule' || props.type === 'trigger-webhook'"
      class="w-4.5 h-4.5"
    >
      <svg
        v-if="iconSvg"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        :class="props.size === 'xs' ? 'w-4 h-4' : 'w-4.5 h-4.5'"
        v-html="iconSvg"
      />
    </span>
    <span
      v-else
      :class="props.size === 'xs' ? 'w-3 h-3' : 'w-3.5 h-3.5'"
    >
      <svg
        v-if="iconSvg"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        :class="props.size === 'xs' ? 'w-4 h-4' : 'w-3.5 h-3.5'"
        v-html="iconSvg"
      />
    </span>
  </div>
</template>