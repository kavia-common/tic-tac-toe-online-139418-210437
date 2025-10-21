<!--
============================================================================
REQUIREMENT TRACEABILITY
============================================================================
Requirement ID: REQ-COMP-SCORE-001
User Story: As a user, I want to see cumulative scores for X, O, and draws.
Acceptance Criteria: Clear display with Ocean Pro styling.
GxP Impact: NO - Display only.
Risk Level: LOW
Validation Protocol: N/A
============================================================================
-->
<template>
  <div class="score" role="status" aria-live="polite">
    <div class="score-item">X Wins: <strong>{{ x }}</strong></div>
    <div class="score-item">O Wins: <strong>{{ o }}</strong></div>
    <div class="score-item">Draws: <strong>{{ draws }}</strong></div>
  </div>
</template>

<script setup lang="ts">
/**
// PUBLIC_INTERFACE
 * ScoreBoard Props
 * Purpose: Render score counts.
 * GxP Critical: No
 * Parameters:
 *  - x: number >= 0
 *  - o: number >= 0
 *  - draws: number >= 0
 * Returns: void
 * Throws: None
 * Audit: None
 */
defineProps<{
  x: number
  o: number
  draws: number
}>()
</script>
