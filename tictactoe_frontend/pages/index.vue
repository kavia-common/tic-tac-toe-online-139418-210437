<!--
============================================================================
REQUIREMENT TRACEABILITY
============================================================================
Requirement ID: REQ-UX-001
User Story: As a user, I want to play Tic Tac Toe with PvP and vs Computer modes, see scores and logs, and reset the game.
Acceptance Criteria:
- Home page with game board, current player indicator, mode toggle, reset, and score display.
- Error area for friendly messages.
- Audit log viewer for transparency.
GxP Impact: YES - Displays audit info, validates inputs, ensures user messaging.
Risk Level: LOW
Validation Protocol: VP-UX-001
============================================================================
-->
<template>
  <div class="grid" style="gap: 18px;">
    <div class="card" style="padding: 16px;">
      <div style="display:flex; flex-wrap:wrap; gap:12px; align-items:center; justify-content:space-between;">
        <div style="display:flex; flex-direction:column; gap:6px;">
          <div aria-live="polite" class="current-player">
            Current: {{ currentPlayerLabel }}
          </div>
          <div class="score">
            <ScoreBoard :x="scores.x" :o="scores.o" :draws="scores.draws" />
          </div>
        </div>
        <div style="display:flex; align-items:center; gap:10px;">
          <ModeToggle :mode="mode" @change="onModeChange" />
          <button class="btn btn-outline" @click="onReset" aria-label="Reset game">
            Reset
          </button>
        </div>
      </div>
    </div>

    <!-- Error area (pages cannot yield named slots to app.vue, render locally) -->
    <div v-if="errorMessage" class="error-banner card" style="padding: 8px 12px;">
      {{ errorMessage }}
    </div>

    <div class="card" style="padding: 16px;">
      <GameBoard
        :board="board"
        :disabled="disabledBoard"
        @place="onPlace"
      />
    </div>

    <div class="card" style="padding: 16px;">
      <AuditLogViewer :logs="auditLogs" />
    </div>
  </div>
</template>

<script setup lang="ts">
// ============================================================================
// IMPORTS AND DEPENDENCIES
// ============================================================================
import GameBoard from '@/components/GameBoard.vue'
import ScoreBoard from '@/components/ScoreBoard.vue'
import ModeToggle from '@/components/ModeToggle.vue'
import AuditLogViewer from '@/components/AuditLogViewer.vue'
import { useTicTacToe } from '@/composables/useTicTacToe'

// ============================================================================
// FEATURE IMPLEMENTATION
// ============================================================================
/**
// PUBLIC_INTERFACE
 * initializePage
 * Purpose: Initialize the Tic Tac Toe composable and surface bindings to the UI.
 * GxP Critical: Yes - user interactions trigger audit logs and validation.
 * Parameters: None
 * Returns: void
 * Throws: None - composable handles internal errors and sets errorMessage.
 * Audit: Actions logged via composable (place, reset, mode change).
 */
const {
  board,
  currentPlayer,
  currentPlayerLabel,
  mode,
  scores,
  disabledBoard,
  errorMessage,
  auditLogs,
  placeMark,
  resetGame,
  setMode,
} = useTicTacToe()

/**
 * Handle place event from board with validation and audit handled by composable.
 * @param idx index on board 0..8
 */
function onPlace(idx: number) {
  // Validation handled internally, but we still guard types
  if (typeof idx !== 'number') return
  placeMark(idx)
}

/**
 * Handle reset game.
 */
function onReset() {
  resetGame('User requested reset')
}

/**
 * Handle mode change from child component.
 */
function onModeChange(newMode: 'pvp' | 'cpu') {
  setMode(newMode)
}
</script>
