import { computed } from 'vue'
import { useWorkflowStore } from '@/stores'
import { BlockEnum } from '@/types'
import type { Block } from '@/types'

// Define all available blocks with their metadata
const ALL_BLOCKS: Block[] = [
  // P0 - Core nodes
  { type: BlockEnum.Start, title: 'Start', description: 'Starting point of the workflow' },
  { type: BlockEnum.End, title: 'End', description: 'Ending point of the workflow' },
  { type: BlockEnum.LLM, title: 'LLM', description: 'Large Language Model node' },
  { type: BlockEnum.Code, title: 'Code', description: 'Execute Python code' },
  { type: BlockEnum.IfElse, title: 'If-Else', description: 'Conditional branching' },
  { type: BlockEnum.Answer, title: 'Answer', description: 'Direct response to user' },

  // P1 - High priority
  { type: BlockEnum.HTTP, title: 'HTTP Request', description: 'Make HTTP requests' },
  { type: BlockEnum.VariableAssigner, title: 'Variable Assigner', description: 'Assign variables' },
  { type: BlockEnum.Tool, title: 'Tool', description: 'Call external tools' },
  { type: BlockEnum.TemplateTransform, title: 'Template Transform', description: 'Template transformation' },
  { type: BlockEnum.KnowledgeRetrieval, title: 'Knowledge Retrieval', description: 'Retrieve from knowledge base' },

  // P2 - Medium priority
  { type: BlockEnum.Iteration, title: 'Iteration', description: 'Iterate over items' },
  { type: BlockEnum.Loop, title: 'Loop', description: 'Loop over items' },
  { type: BlockEnum.ParameterExtractor, title: 'Parameter Extractor', description: 'Extract parameters' },
  { type: BlockEnum.QuestionClassifier, title: 'Question Classifier', description: 'Classify user questions' },
  { type: BlockEnum.Agent, title: 'Agent', description: 'Agent node' },
  { type: BlockEnum.DocumentExtractor, title: 'Document Extractor', description: 'Extract from documents' },
  { type: BlockEnum.ListOperator, title: 'List Operator', description: 'Operate on lists' },

  // P3 - Low priority
  { type: BlockEnum.HumanInput, title: 'Human Input', description: 'Request human input' },
  { type: BlockEnum.DataSource, title: 'Data Source', description: 'Connect to data source' },
  { type: BlockEnum.KnowledgeBase, title: 'Knowledge Base', description: 'Knowledge base node' },
  { type: BlockEnum.VariableAggregator, title: 'Variable Aggregator', description: 'Aggregate variables' },
  { type: BlockEnum.Assigner, title: 'Assigner', description: 'Assign values' },

  // Trigger nodes
  { type: BlockEnum.TriggerSchedule, title: 'Schedule Trigger', description: 'Trigger on schedule' },
  { type: BlockEnum.TriggerWebhook, title: 'Webhook Trigger', description: 'Trigger on webhook' },
  { type: BlockEnum.TriggerPlugin, title: 'Plugin Trigger', description: 'Trigger via plugin' },
]

// Blocks that should only appear once in a workflow
const SINGLETON_BLOCKS = [
  BlockEnum.Start,
  BlockEnum.End,
]

export function useAvailableBlocks() {
  const workflowStore = useWorkflowStore()

  const nodes = computed(() => workflowStore.nodes)

  const existingNodeTypes = computed(() => {
    const types = new Set<BlockEnum>()
    nodes.value.forEach((node) => {
      types.add(node.type as BlockEnum)
    })
    return types
  })

  function getAvailableBlocks(): Block[] {
    return ALL_BLOCKS.filter((block) => {
      // If it's a singleton block and already exists, exclude it
      if (SINGLETON_BLOCKS.includes(block.type) && existingNodeTypes.value.has(block.type))
        return false
      return true
    })
  }

  function isBlockAvailable(type: BlockEnum): boolean {
    // If it's a singleton block and already exists, it's not available
    if (SINGLETON_BLOCKS.includes(type) && existingNodeTypes.value.has(type))
      return false
    return true
  }

  function getBlockByType(type: BlockEnum): Block | undefined {
    return ALL_BLOCKS.find(b => b.type === type)
  }

  function getBlockTitle(type: BlockEnum): string {
    const block = getBlockByType(type)
    return block?.title || type
  }

  function getBlockDescription(type: BlockEnum): string {
    const block = getBlockByType(type)
    return block?.description || ''
  }

  function getBlocksByCategory(): Record<string, Block[]> {
    const categories: Record<string, Block[]> = {
      core: [],
      high: [],
      medium: [],
      low: [],
      trigger: [],
    }

    getAvailableBlocks().forEach((block) => {
      if ([BlockEnum.Start, BlockEnum.End, BlockEnum.LLM, BlockEnum.Code, BlockEnum.IfElse, BlockEnum.Answer].includes(block.type)) {
        categories.core.push(block)
      }
      else if ([BlockEnum.HTTP, BlockEnum.VariableAssigner, BlockEnum.Tool, BlockEnum.TemplateTransform, BlockEnum.KnowledgeRetrieval].includes(block.type)) {
        categories.high.push(block)
      }
      else if ([BlockEnum.Iteration, BlockEnum.Loop, BlockEnum.ParameterExtractor, BlockEnum.QuestionClassifier, BlockEnum.Agent].includes(block.type)) {
        categories.medium.push(block)
      }
      else if ([BlockEnum.HumanInput, BlockEnum.DataSource, BlockEnum.KnowledgeBase].includes(block.type)) {
        categories.low.push(block)
      }
      else {
        categories.trigger.push(block)
      }
    })

    return categories
  }

  return {
    allBlocks: ALL_BLOCKS,
    availableBlocks: computed(() => getAvailableBlocks()),
    existingNodeTypes,
    getAvailableBlocks,
    isBlockAvailable,
    getBlockByType,
    getBlockTitle,
    getBlockDescription,
    getBlocksByCategory,
  }
}
