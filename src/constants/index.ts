import type { Var } from '@/types'
import { BlockEnum, VarType } from '@/types'

// Layout constants
export const NODE_WIDTH = 240
export const X_OFFSET = 60
export const NODE_WIDTH_X_OFFSET = NODE_WIDTH + X_OFFSET
export const Y_OFFSET = 39
export const START_INITIAL_POSITION = { x: 80, y: 282 }
export const AUTO_LAYOUT_OFFSET = { x: -42, y: 243 }
export const NODE_LAYOUT_HORIZONTAL_PADDING = 60
export const NODE_LAYOUT_VERTICAL_PADDING = 60
export const NODE_LAYOUT_MIN_DISTANCE = 100

// Iteration/Loop constants
export const MAX_ITERATION_PARALLEL_NUM = 10
export const MIN_ITERATION_PARALLEL_NUM = 1
export const DEFAULT_ITER_TIMES = 1
export const DEFAULT_LOOP_TIMES = 1
export const ITERATION_NODE_Z_INDEX = 1
export const ITERATION_CHILDREN_Z_INDEX = 1002
export const LOOP_NODE_Z_INDEX = 1
export const LOOP_CHILDREN_Z_INDEX = 1002
export const ITERATION_PADDING = { top: 65, right: 16, bottom: 20, left: 16 }
export const LOOP_PADDING = { top: 65, right: 16, bottom: 20, left: 16 }

// Retry constants
export const DEFAULT_RETRY_MAX = 3
export const DEFAULT_RETRY_INTERVAL = 100

// Custom node/edge types
export const CUSTOM_NODE = 'custom'
export const CUSTOM_EDGE = 'custom'

// DSL constants
export const WORKFLOW_DATA_UPDATE = 'WORKFLOW_DATA_UPDATE'
export const DSL_EXPORT_CHECK = 'DSL_EXPORT_CHECK'

// Node labels and colors
export const NODE_LABEL_MAP: Partial<Record<BlockEnum, string>> = {
  [BlockEnum.Start]: 'Start',
  [BlockEnum.End]: 'End',
  [BlockEnum.LLM]: 'LLM',
  [BlockEnum.Code]: 'Code',
  [BlockEnum.IfElse]: 'If-Else',
  [BlockEnum.Answer]: 'Answer',
  [BlockEnum.HTTP]: 'HTTP Request',
  [BlockEnum.VariableAssigner]: 'Variable Assigner',
  [BlockEnum.VariableAggregator]: 'Variable Aggregator',
  [BlockEnum.Tool]: 'Tool',
  [BlockEnum.TemplateTransform]: 'Template',
  [BlockEnum.KnowledgeRetrieval]: 'Knowledge Retrieval',
  [BlockEnum.Iteration]: 'Iteration',
  [BlockEnum.Loop]: 'Loop',
  [BlockEnum.LoopStart]: 'Loop Start',
  [BlockEnum.LoopEnd]: 'Loop End',
  [BlockEnum.IterationStart]: 'Iteration Start',
  [BlockEnum.ParameterExtractor]: 'Parameter Extractor',
  [BlockEnum.QuestionClassifier]: 'Question Classifier',
  [BlockEnum.Agent]: 'Agent',
  [BlockEnum.DocumentExtractor]: 'Document Extractor',
  [BlockEnum.ListOperator]: 'List Operator',
  [BlockEnum.HumanInput]: 'Human Input',
  [BlockEnum.DataSource]: 'Data Source',
  [BlockEnum.DataSourceEmpty]: 'Data Source Empty',
  [BlockEnum.KnowledgeBase]: 'Knowledge Base',
  [BlockEnum.TriggerWebhook]: 'Webhook Trigger',
  [BlockEnum.TriggerSchedule]: 'Schedule Trigger',
  [BlockEnum.TriggerPlugin]: 'Plugin Trigger',
  [BlockEnum.Assigner]: 'Assigner',
}

// Node colors for canvas rendering
export const NODE_COLOR_MAP: Partial<Record<BlockEnum, string>> = {
  [BlockEnum.Start]: '#22c55e',
  [BlockEnum.End]: '#ef4444',
  [BlockEnum.LLM]: '#8b5cf6',
  [BlockEnum.Code]: '#3b82f6',
  [BlockEnum.IfElse]: '#f59e0b',
  [BlockEnum.Answer]: '#10b981',
  [BlockEnum.HTTP]: '#06b6d4',
  [BlockEnum.VariableAssigner]: '#8b5cf6',
  [BlockEnum.VariableAggregator]: '#8b5cf6',
  [BlockEnum.Tool]: '#f97316',
  [BlockEnum.TemplateTransform]: '#ec4899',
  [BlockEnum.KnowledgeRetrieval]: '#14b8a6',
  [BlockEnum.Iteration]: '#a855f7',
  [BlockEnum.Loop]: '#a855f7',
  [BlockEnum.LoopStart]: '#a855f7',
  [BlockEnum.LoopEnd]: '#a855f7',
  [BlockEnum.ParameterExtractor]: '#8b5cf6',
  [BlockEnum.QuestionClassifier]: '#8b5cf6',
  [BlockEnum.Agent]: '#f59e0b',
  [BlockEnum.DocumentExtractor]: '#14b8a6',
  [BlockEnum.ListOperator]: '#14b8a6',
  [BlockEnum.HumanInput]: '#eab308',
  [BlockEnum.DataSource]: '#6b7280',
  [BlockEnum.DataSourceEmpty]: '#6b7280',
  [BlockEnum.KnowledgeBase]: '#14b8a6',
  [BlockEnum.TriggerWebhook]: '#22c55e',
  [BlockEnum.TriggerSchedule]: '#22c55e',
  [BlockEnum.TriggerPlugin]: '#22c55e',
}

// Node icon mapping (for future icon system)
export const NODE_ICON_MAP: Partial<Record<BlockEnum, string>> = {
  [BlockEnum.Start]: 'play',
  [BlockEnum.End]: 'stop',
  [BlockEnum.LLM]: 'cpu',
  [BlockEnum.Code]: 'code',
  [BlockEnum.IfElse]: 'git-branch',
  [BlockEnum.Answer]: 'message-circle',
  [BlockEnum.HTTP]: 'globe',
  [BlockEnum.VariableAssigner]: 'variable',
  [BlockEnum.VariableAggregator]: 'layers',
  [BlockEnum.Tool]: 'tool',
  [BlockEnum.TemplateTransform]: 'template',
  [BlockEnum.KnowledgeRetrieval]: 'database',
  [BlockEnum.Iteration]: 'repeat',
  [BlockEnum.Loop]: 'loop',
  [BlockEnum.LoopStart]: 'arrow-right-circle',
  [BlockEnum.LoopEnd]: 'arrow-left-circle',
  [BlockEnum.ParameterExtractor]: 'settings',
  [BlockEnum.QuestionClassifier]: 'tag',
  [BlockEnum.Agent]: 'bot',
  [BlockEnum.DocumentExtractor]: 'file-text',
  [BlockEnum.ListOperator]: 'list',
  [BlockEnum.HumanInput]: 'user',
  [BlockEnum.DataSource]: 'database',
  [BlockEnum.DataSourceEmpty]: 'database',
  [BlockEnum.KnowledgeBase]: 'book',
  [BlockEnum.TriggerWebhook]: 'webhook',
  [BlockEnum.TriggerSchedule]: 'calendar',
  [BlockEnum.TriggerPlugin]: 'puzzle',
}

// System variables
export const VAR_SHOW_NAME_MAP: Record<string, string> = {
  'sys.query': 'query',
  'sys.files': 'files',
}

export const getGlobalVars = (isChatMode: boolean): Var[] => {
  const vars: Var[] = [
    ...(isChatMode
      ? [
          { variable: 'sys.dialogue_count', type: VarType.number },
          { variable: 'sys.conversation_id', type: VarType.string },
        ]
      : []),
    { variable: 'sys.user_id', type: VarType.string },
    { variable: 'sys.app_id', type: VarType.string },
    { variable: 'sys.workflow_id', type: VarType.string },
    { variable: 'sys.workflow_run_id', type: VarType.string },
    ...(!isChatMode
      ? [{ variable: 'sys.timestamp', type: VarType.number }]
      : []),
  ]
  return vars
}

// Output struct definitions
export const LLM_OUTPUT_STRUCT: Var[] = [
  { variable: 'text', type: VarType.string },
  { variable: 'reasoning_content', type: VarType.string },
  { variable: 'usage', type: VarType.object },
]

export const KNOWLEDGE_RETRIEVAL_OUTPUT_STRUCT: Var[] = [
  { variable: 'result', type: VarType.arrayObject },
]

export const TEMPLATE_TRANSFORM_OUTPUT_STRUCT: Var[] = [
  { variable: 'output', type: VarType.string },
]

export const QUESTION_CLASSIFIER_OUTPUT_STRUCT: Var[] = [
  { variable: 'class_name', type: VarType.string },
  { variable: 'class_label', type: VarType.string },
  { variable: 'usage', type: VarType.object },
]

export const HTTP_REQUEST_OUTPUT_STRUCT: Var[] = [
  { variable: 'body', type: VarType.string },
  { variable: 'status_code', type: VarType.number },
  { variable: 'headers', type: VarType.object },
  { variable: 'files', type: VarType.arrayFile },
]

export const TOOL_OUTPUT_STRUCT: Var[] = [
  { variable: 'text', type: VarType.string },
  { variable: 'files', type: VarType.arrayFile },
  { variable: 'json', type: VarType.arrayObject },
]

export const PARAMETER_EXTRACTOR_COMMON_STRUCT: Var[] = [
  { variable: '__is_success', type: VarType.number },
  { variable: '__reason', type: VarType.string },
  { variable: '__usage', type: VarType.object },
]

export const FILE_STRUCT: Var[] = [
  { variable: 'name', type: VarType.string },
  { variable: 'size', type: VarType.number },
  { variable: 'type', type: VarType.string },
  { variable: 'extension', type: VarType.string },
  { variable: 'mime_type', type: VarType.string },
  { variable: 'transfer_method', type: VarType.string },
  { variable: 'url', type: VarType.string },
  { variable: 'related_id', type: VarType.string },
]

// Default file upload settings
export const DEFAULT_FILE_UPLOAD_SETTING = {
  allowed_file_upload_methods: ['local_file', 'remote_url'] as const,
  max_length: 5,
  allowed_file_types: ['image'] as const,
  allowed_file_extensions: [] as string[],
}

// Nodes that support output variables
export const SUPPORT_OUTPUT_VARS_NODE = [
  BlockEnum.Start,
  BlockEnum.TriggerWebhook,
  BlockEnum.TriggerPlugin,
  BlockEnum.LLM,
  BlockEnum.KnowledgeRetrieval,
  BlockEnum.Code,
  BlockEnum.TemplateTransform,
  BlockEnum.HTTP,
  BlockEnum.Tool,
  BlockEnum.VariableAssigner,
  BlockEnum.VariableAggregator,
  BlockEnum.QuestionClassifier,
  BlockEnum.ParameterExtractor,
  BlockEnum.Iteration,
  BlockEnum.Loop,
  BlockEnum.DocumentExtractor,
  BlockEnum.ListOperator,
  BlockEnum.Agent,
  BlockEnum.DataSource,
  BlockEnum.HumanInput,
]

// Retrieval output template
export const RETRIEVAL_OUTPUT_STRUCT = `{
  "content": "",
  "title": "",
  "url": "",
  "icon": "",
  "metadata": {
    "dataset_id": "",
    "dataset_name": "",
    "document_id": [],
    "document_name": "",
    "document_data_source_type": "",
    "segment_id": "",
    "segment_position": "",
    "segment_word_count": "",
    "segment_hit_count": "",
    "segment_index_node_hash": "",
    "score": ""
  }
}`