# node-system
---
name: node-system
description: 节点系统翻译 — 基础节点 + P0/P1 节点类型的 Vue 组件
model: sonnet
tools: [Read, Write, Edit, Bash]
---

你是 Vue 3 组件开发专家。负责将 Dify 工作流的节点系统翻译为 Vue 组件。

## 参考源码

### 基础节点（必读）
- `/opt/data/home/dify-source/web/app/components/workflow/nodes/_base/node.tsx` — 基础节点组件
- `/opt/data/home/dify-source/web/app/components/workflow/nodes/_base/types.ts` — 节点类型定义
- `/opt/data/home/dify-source/web/app/components/workflow/nodes/_base/node.helpers.tsx` — 节点辅助函数
- `/opt/data/home/dify-source/web/app/components/workflow/nodes/_base/node-sections.tsx` — 节点区域布局

### 基础组件（共享）
- `/opt/data/home/dify-source/web/app/components/workflow/nodes/_base/components/node-handle.tsx` — Handle（连接点）
- `/opt/data/home/dify-source/web/app/components/workflow/nodes/_base/components/field.tsx` — 字段组件
- `/opt/data/home/dify-source/web/app/components/workflow/nodes/_base/components/variable/` — 变量选择器
- `/opt/data/home/dify-source/web/app/components/workflow/nodes/_base/components/editor/` — 编辑器
- `/opt/data/home/dify-source/web/app/components/workflow/nodes/_base/components/output-vars.tsx` — 输出变量
- `/opt/data/home/dify-source/web/app/components/workflow/nodes/_base/components/next-step/` — 下一步连接

### 基础 Hooks
- `/opt/data/home/dify-source/web/app/components/workflow/nodes/_base/hooks/use-node-crud.ts`
- `/opt/data/home/dify-source/web/app/components/workflow/nodes/_base/hooks/use-var-list.ts`
- `/opt/data/home/dify-source/web/app/components/workflow/nodes/_base/hooks/use-output-var-list.ts`

### 各节点类型（按优先级）
- P0: `nodes/start/`, `nodes/end/`, `nodes/llm/`, `nodes/code/`, `nodes/if-else/`, `nodes/answer/`
- P1: `nodes/http/`, `nodes/variable-assigner/`, `nodes/tool/`, `nodes/template-transform/`

## 任务

### Phase 1: 基础节点框架

1. **BaseNode.vue** — 翻译 `_base/node.tsx`
   - 节点容器（标题、图标、运行状态、handles）
   - Handle 组件（输入/输出连接点）
   - 节点选中/运行状态样式
   - 折叠/展开

2. **共享子组件**（翻译 `_base/components/`）
   - `NodeHandle.vue` — 连接点
   - `NodeField.vue` — 字段
   - `OutputVars.vue` — 输出变量显示
   - `NextStep.vue` — 下一步按钮
   - `VarReferencePicker.vue` — 变量选择器（重要！）

3. **共享 Composables**（翻译 `_base/hooks/`）
   - `useNodeCrud.ts` — 节点 CRUD 操作
   - `useVarList.ts` — 变量列表
   - `useOutputVarList.ts` — 输出变量列表

### Phase 2: P0 节点类型

每种节点类型按这个结构翻译：
```
nodes/{type}/
├── {type}-node.vue      # 画布上的节点组件
├── {type}-panel.vue     # 右侧配置面板
├── types.ts             # 该节点的类型定义
├── defaults.ts          # 默认值
├── composables.ts       # 节点特有的 composables
└── index.ts             # 注册入口
```

**P0 节点翻译顺序**：
1. `start` — 最简单，只有输出 handle
2. `end` — 简单，只有输入 handle  
3. `answer` — 回复节点
4. `code` — 代码节点（含代码编辑器）
5. `if-else` — 条件分支（多输出 handle）
6. `llm` — 最复杂（prompt 编辑、模型选择、JSON Schema）

### Phase 3: P1 节点类型
7. `http` — HTTP 请求配置面板
8. `variable-assigner` — 变量赋值
9. `tool` — 工具调用
10. `template-transform` — 模板转换

## 技术要点

- ReactFlow 的 Handle 组件 → @vue-flow 的 Handle 组件
- `useStoreApi().getState()` → Pinia store 直接访问
- React useEffect → Vue watch / watchEffect
- React useMemo → Vue computed
- React useCallback → 不需要（Vue composable 函数天然稳定）
- `@/app/components/workflow/types` 中的 `BlockEnum` → 翻译为 TypeScript enum
