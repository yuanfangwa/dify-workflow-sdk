<script setup lang="ts">
import { ref, watch } from 'vue'
import type { IfElseNodeType, Condition, CaseItem } from './types'
import { LogicalOperator } from './types'

interface Props {
  id: string
  data: IfElseNodeType & {
    title: string
    desc?: string
  }
  readonly?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  readonly: false,
})

const emit = defineEmits<{
  'update': [data: Partial<IfElseNodeType>]
}>()

const cases = ref<CaseItem[]>(props.data.cases || [])

watch(() => props.data.cases, (val) => {
  cases.value = val || []
}, { deep: true })

function addCondition(caseIndex: number) {
  const newCondition: Condition = {
    id: `cond_${Date.now()}`,
    varType: 'string' as any,
    variable_selector: [],
    comparison_operator: 'is' as any,
    value: '',
  }
  cases.value[caseIndex].conditions.push(newCondition)
  emit('update', { cases: cases.value })
}

function removeCondition(caseIndex: number, condIndex: number) {
  cases.value[caseIndex].conditions.splice(condIndex, 1)
  emit('update', { cases: cases.value })
}

function updateCondition(caseIndex: number, condIndex: number, updated: Condition) {
  cases.value[caseIndex].conditions[condIndex] = updated
  emit('update', { cases: cases.value })
}

function addCase() {
  const newCase: CaseItem = {
    case_id: `case_${Date.now()}`,
    logical_operator: LogicalOperator.and,
    conditions: [],
  }
  cases.value.push(newCase)
  emit('update', { cases: cases.value })
}

function removeCase(index: number) {
  cases.value.splice(index, 1)
  emit('update', { cases: cases.value })
}
</script>

<template>
  <div class="if-else-panel mt-2">
    <div class="space-y-4 px-4 pb-4">
      <!-- Cases -->
      <div
        v-for="(caseItem, caseIndex) in cases"
        :key="caseItem.case_id"
        class="case-group"
      >
        <div class="case-header">
          <span class="case-label">{{ caseIndex === 0 ? 'IF' : `ELIF ${caseIndex}` }}</span>
          <button
            v-if="!readonly && cases.length > 1"
            type="button"
            class="remove-case-btn"
            @click="removeCase(caseIndex)"
          >
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M6 18L18 6M6 6l12 12" stroke-width="2" stroke-linecap="round" />
            </svg>
          </button>
        </div>

        <!-- Conditions -->
        <div class="conditions-list">
          <div
            v-for="(condition, condIndex) in caseItem.conditions"
            :key="condition.id"
            class="condition-item"
          >
            <div class="condition-row">
              <!-- Variable selector -->
              <input
                v-if="!readonly"
                v-model="condition.variable_selector![0]"
                class="input"
                placeholder="Node ID"
                @change="updateCondition(caseIndex, condIndex, condition)"
              />
              <input
                v-if="!readonly"
                v-model="condition.variable_selector![1]"
                class="input"
                placeholder="Variable"
                @change="updateCondition(caseIndex, condIndex, condition)"
              />
              <span v-else class="var-display">
                {{ condition.variable_selector?.join('.') || 'Not set' }}
              </span>

              <!-- Operator -->
              <select
                v-if="!readonly"
                v-model="condition.comparison_operator"
                class="select"
                @change="updateCondition(caseIndex, condIndex, condition)"
              >
                <option value="is">is</option>
                <option value="isNot">is not</option>
                <option value="contains">contains</option>
                <option value="notContains">not contains</option>
                <option value="empty">empty</option>
                <option value="notEmpty">not empty</option>
                <option value="equal">=</option>
                <option value="notEqual">≠</option>
              </select>
              <span v-else class="op-display">{{ condition.comparison_operator || '=' }}</span>

              <!-- Value -->
              <input
                v-if="!readonly && condition.comparison_operator !== 'empty' && condition.comparison_operator !== 'notEmpty'"
                v-model="condition.value as string"
                class="input value-input"
                placeholder="Value"
                @change="updateCondition(caseIndex, condIndex, condition)"
              />
              <span v-else-if="condition.comparison_operator === 'empty' || condition.comparison_operator === 'notEmpty'" class="op-display">
                -
              </span>

              <button
                v-if="!readonly"
                type="button"
                class="remove-btn"
                @click="removeCondition(caseIndex, condIndex)"
              >
                <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M6 18L18 6M6 6l12 12" stroke-width="2" stroke-linecap="round" />
                </svg>
              </button>
            </div>

            <!-- Logical operator between conditions -->
            <div v-if="condIndex < caseItem.conditions.length - 1" class="logical-op">
              <span>{{ caseItem.logical_operator.toUpperCase() }}</span>
            </div>
          </div>
        </div>

        <button
          v-if="!readonly"
          type="button"
          class="add-condition-btn"
          @click="addCondition(caseIndex)"
        >
          + Add Condition
        </button>
      </div>

      <!-- Add Case -->
      <button
        v-if="!readonly"
        type="button"
        class="add-case-btn"
        @click="addCase"
      >
        + Add ELIF
      </button>
    </div>
  </div>
</template>

<style scoped>
.case-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  background: var(--bg-secondary, #f9fafb);
  border-radius: 8px;
}

.case-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.case-label {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-color, #374151);
}

.remove-case-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: var(--text-tertiary, #9ca3af);
  cursor: pointer;
}

.remove-case-btn:hover {
  background: var(--error-bg, #fee2e2);
  color: var(--error-color, #ef4444);
}

.conditions-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.condition-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.condition-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.input {
  padding: 6px 10px;
  border: 1px solid var(--border-color, #e5e7eb);
  border-radius: 4px;
  font-size: 12px;
  min-width: 80px;
}

.input:focus {
  outline: none;
  border-color: var(--color-primary, #3b82f6);
}

.var-display,
.op-display {
  font-size: 12px;
  color: var(--text-secondary, #6b7280);
  min-width: 40px;
}

.value-input {
  flex: 1;
  min-width: 100px;
}

.select {
  padding: 6px 10px;
  border: 1px solid var(--border-color, #e5e7eb);
  border-radius: 4px;
  font-size: 12px;
  background: white;
}

.remove-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: var(--text-tertiary, #9ca3af);
  cursor: pointer;
  margin-left: auto;
}

.remove-btn:hover {
  background: var(--error-bg, #fee2e2);
  color: var(--error-color, #ef4444);
}

.logical-op {
  display: flex;
  justify-content: center;
  padding: 4px;
  font-size: 11px;
  font-weight: 600;
  color: var(--text-accent, #6670f0);
  text-transform: uppercase;
}

.add-condition-btn,
.add-case-btn {
  padding: 8px 12px;
  border: 1px dashed var(--border-color, #e5e7eb);
  border-radius: 6px;
  background: transparent;
  font-size: 13px;
  color: var(--text-tertiary, #9ca3af);
  cursor: pointer;
  transition: all 0.2s;
}

.add-condition-btn:hover,
.add-case-btn:hover {
  border-color: var(--color-primary, #3b82f6);
  color: var(--color-primary, #3b82f6);
  background: var(--bg-hover, #f3f4f6);
}
</style>