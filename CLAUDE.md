# Dify Workflow SDK — Vue 3 + Vite

## 项目目标
将 Dify 的可视化工作流编辑器封装为可嵌入的 Vue 3 SDK（Vite library 模式），去掉协作、注释、同步等边缘功能。

## 技术栈映射

| Dify (React) | SDK (Vue 3) |
|---------------|-------------|
| ReactFlow | @vue-flow/core |
| Zustand + immer | Pinia |
| React hooks | Vue composables |
| React.memo / useMemo | Vue reactive / computed |
| Tailwind CSS | UnoCSS |
| React components | Vue SFC |
| Next.js i18n | vue-i18n（或不用） |

## 源码参考位置
Dify 工作流前端源码在 `/opt/data/home/dify-source/web/app/components/workflow/`

### 核心目录结构（源码 1496 文件）

```
workflow/
├── index.tsx              # 主入口（ReactFlowProvider 包裹）
├── context.tsx            # WorkflowContext + Zustand store 注入
├── types.ts               # BlockEnum、Node/Edge 类型定义
├── constants.ts           # 常量
├── style.css              # 全局样式
│
├── nodes/                 # 788 文件 — 所有节点类型
│   ├── _base/             # 节点基类组件（node.tsx、panel hooks、handles、variables）
│   │   ├── node.tsx       # 基础节点组件
│   │   ├── types.ts       # 基础节点类型
│   │   ├── components/    # 共享 UI 组件（handle、field、editor、variable-picker 等）
│   │   └── hooks/         # use-node-crud、use-one-step-run、use-var-list 等
│   ├── start/             # 开始节点
│   ├── end/               # 结束节点
│   ├── llm/               # LLM 节点（含 JSON Schema 编辑器、prompt 配置）
│   ├── code/              # 代码节点
│   ├── if-else/           # 条件分支节点
│   ├── http/              # HTTP 请求节点
│   ├── answer/            # 回复节点
│   ├── variable-assigner/ # 变量赋值节点
│   ├── tool/              # 工具节点
│   ├── knowledge-retrieval/
│   ├── iteration/         # 迭代节点
│   ├── loop/              # 循环节点
│   ├── agent/             # Agent 节点
│   ├── template-transform/
│   ├── parameter-extractor/
│   ├── question-classifier/
│   ├── document-extractor/
│   ├── list-operator/
│   ├── assigner/
│   ├── human-input/
│   ├── data-source/
│   ├── knowledge-base/
│   ├── trigger-*/         # 触发器节点
│   └── loop-start/loop-end/
│
├── hooks/                 # 128 文件 — 核心 hooks
│   ├── use-workflow.ts            # 主工作流 hook
│   ├── use-nodes-interactions.ts  # 节点交互
│   ├── use-edges-interactions.ts  # 边交互
│   ├── use-DSL.ts                 # DSL 导入导出
│   ├── use-workflow-run.ts        # 运行逻辑
│   ├── use-workflow-interactions.ts
│   ├── use-panel-interactions.ts
│   ├── use-selection-interactions.ts
│   ├── use-workflow-history.ts    # 历史记录
│   ├── use-workflow-variables.ts  # 变量管理
│   ├── use-workflow-zoom.ts
│   ├── use-workflow-search.tsx
│   ├── use-available-blocks.ts
│   ├── use-checklist.ts           # 校验清单
│   ├── use-workflow-run-event/    # 运行事件处理（20+ 事件 hook）
│   └── ... (约 60+ hooks)
│
├── store/                 # 42 文件 — Zustand 状态管理
│   ├── index.ts
│   └── workflow/
│       ├── index.ts               # createWorkflowStore 组合所有 slice
│       ├── workflow-slice.ts      # 核心 slice（运行状态、clipboard、控制模式）
│       ├── node-slice.ts          # 节点 CRUD
│       ├── panel-slice.ts         # 面板状态
│       ├── layout-slice.ts        # 布局
│       ├── history-slice.ts       # 撤销/重做
│       ├── workflow-draft-slice.ts# 草稿保存
│       ├── version-slice.ts       # 版本管理
│       ├── chat-variable-slice.ts # 会话变量
│       ├── env-variable-slice.ts  # 环境变量
│       ├── form-slice.ts          # 表单状态
│       ├── tool-slice.ts          # 工具状态
│       ├── help-line-slice.ts     # 辅助线
│       ├── comment-slice.ts       # 注释（可排除）
│       └── debug/inspect-vars-slice.ts
│
├── panel/                 # 105 文件 — 侧边面板
│   ├── chat-record/
│   ├── chat-variable-panel/
│   ├── comments-panel/    # 可排除
│   ├── debug-and-preview/
│   ├── env-panel/
│   ├── global-variable-panel/
│   └── version-history-panel/
│
├── block-selector/        # 58 文件 — 节点选择器弹窗
├── run/                   # 69 文件 — 运行/调试
├── header/                # 43 文件 — 顶部工具栏
├── operator/              # 12 文件 — 操作按钮
├── hooks-store/           # 独立的 hooks 状态 store
├── constants/             # 常量定义
│
├── custom-edge.tsx        # 自定义边
├── custom-edge-linear-gradient-render.tsx
├── custom-connection-line.tsx
├── node-contextmenu.tsx   # 节点右键菜单
├── edge-contextmenu.tsx   # 边右键菜单
├── panel-contextmenu.tsx  # 面板右键菜单
├── selection-contextmenu.tsx
├── candidate-node.tsx     # 候选节点
├── candidate-node-main.tsx
├── dsl-export-confirm-modal.tsx
├── update-dsl-modal.tsx
│
├── collaboration/         # 排除
├── comment/               # 排除
├── help-line/             # 可排除
├── shortcuts/             # 可排除
├── note-node/             # 可排除
├── syncing-data-modal.tsx # 排除
└── variable-inspect/      # 低优先级
```

## SDK 输出接口设计

```typescript
// 主入口
import { WorkflowEditor } from '@dify/workflow-sdk'

// Vue 组件用法
<WorkflowEditor
  :dsl="workflowDsl"           // DSL JSON
  :readonly="false"            // 只读模式
  :nodes-config="nodeConfig"   // 注册的节点类型
  @change="onChange"           // DSL 变更回调
  @run="onRun"                 // 运行回调
  @save="onSave"               // 保存回调
/>
```

## 可排除模块（SDK 不需要）

- `collaboration/` — 实时协作（需要 WebSocket 服务端）
- `comment/` + `comment-manager.tsx` — 评论功能
- `syncing-data-modal.tsx` — 同步弹窗
- `help-line/` — 辅助对齐线
- `shortcuts/` — 快捷键（可后补）
- `note-node/` — 便签节点
- `variable-inspect/` — 变量检查器（低优先级）
- `datasets-detail-store/` — 数据集详情（后端耦合）

## 节点类型优先级

### P0 — 必须有（核心流程）
1. start — 开始节点
2. end — 结束节点
3. llm — LLM 节点
4. code — 代码节点
5. if-else — 条件分支
6. answer — 回复节点

### P1 — 高优先级
7. http — HTTP 请求
8. variable-assigner — 变量赋值
9. tool — 工具调用
10. template-transform — 模板转换
11. knowledge-retrieval — 知识检索

### P2 — 中优先级
12. iteration — 迭代
13. loop — 循环
14. parameter-extractor — 参数提取
15. question-classifier — 问题分类
16. agent — Agent 节点
17. document-extractor
18. list-operator

### P3 — 低优先级（按需）
19. human-input
20. data-source / knowledge-base
21. trigger-* (webhook/schedule/plugin)
22. assigner

## 编码规范

- TypeScript strict mode
- Vue 3 Composition API（setup script）
- Pinia store 用 Setup Store 风格（类似 composable）
- UnoCSS 原子化类名
- 每个节点类型一个目录：`node.vue`, `panel.vue`, `types.ts`, `composables.ts`, `defaults.ts`
- 节点注册通过插件机制：`registerNode(type, { component, panel, defaults })`

## 关键参考文件（翻译时必读）

1. `/opt/data/home/dify-source/web/app/components/workflow/types.ts` — 类型系统
2. `/opt/data/home/dify-source/web/app/components/workflow/index.tsx` — 主入口结构
3. `/opt/data/home/dify-source/web/app/components/workflow/context.tsx` — Store 注入模式
4. `/opt/data/home/dify-source/web/app/components/workflow/store/workflow/workflow-slice.ts` — 核心状态
5. `/opt/data/home/dify-source/web/app/components/workflow/store/workflow/node-slice.ts` — 节点 CRUD
6. `/opt/data/home/dify-source/web/app/components/workflow/nodes/_base/node.tsx` — 基础节点组件
7. `/opt/data/home/dify-source/web/app/components/workflow/nodes/_base/types.ts` — 节点类型基础
8. `/opt/data/home/dify-source/web/app/components/workflow/custom-edge.tsx` — 自定义边
9. `/opt/data/home/dify-source/web/app/components/workflow/hooks/use-DSL.ts` — DSL 导入导出
10. `/opt/data/home/dify-source/web/app/components/workflow/hooks/use-nodes-interactions.ts` — 节点交互
