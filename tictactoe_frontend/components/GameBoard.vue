<!--
============================================================================
REQUIREMENT TRACEABILITY
============================================================================
Requirement ID: REQ-COMP-BOARD-001
User Story: As a user, I want to interact with a 3x3 board to place marks.
Acceptance Criteria: 3x3 grid, emits index on click, respects disabled state.
GxP Impact: YES - User interaction entry point; validation needed.
Risk Level: LOW
Validation Protocol: VP-COMP-BOARD-001
============================================================================
-->
<template>
  <div
    class="board"
    role="grid"
    aria-label="Tic Tac Toe board"
  >
    <button
      v-for="(cell, idx) in board"
      :key="idx"
      class="cell"
      :class="{ disabled: disabled || Boolean(cell) }"
      role="gridcell"
      :aria-label="`Cell ${idx + 1} ${cell ? 'occupied by ' + cell : 'empty'}`"
      :disabled="disabled || Boolean(cell)"
      @click="onClick(idx)"
    >
      {{ cell || '' }}
    </button>
  </div>
</template>

<script setup lang="ts">
// ============================================================================
// IMPORTS AND DEPENDENCIES
// ============================================================================

import { computed } from 'vue'

// ============================================================================
// FEATURE IMPLEMENTATION
// ============================================================================
/**
// PUBLIC_INTERFACE
 * Props for GameBoard
 * Purpose: Provide board state and disabled status.
 * GxP Critical: Yes - entry point for user inputs; validation is required.
 * Parameters:
 *  - board: (readonly) array of 9 elements: 'X' | 'O' | null
 *  - disabled: boolean (optional)
 * Returns: Renders board and emits 'place' with an index when a cell is clicked.
 * Throws: None
 * Audit: Actions are logged in the composable; component emits only.
 */
const props = defineProps<{
  board: Array<'X' | 'O' | null>,
  disabled?: boolean
}>()

/**
// PUBLIC_INTERFACE
 * Emits
 * Purpose: Emit 'place' with a numeric index 0..8 when user clicks an empty cell.
 * GxP Critical: Yes - user input forwarder.
 * Audit: Emission only; main audit occurs in composable.
 */
const emit = defineEmits<{
  (e: 'place', index: number): void
}>()

/**
 * Click handler that guards against invalid indices and disabled state.
 */
function onClick(index: number) {
  if (props.disabled) return
  if (index < 0 || index > 8) return
  if (props.board[index] !== null) return
  emit('place', index)
}
</script>
