<!--
============================================================================
REQUIREMENT TRACEABILITY
============================================================================
Requirement ID: REQ-COMP-MODE-001
User Story: As a user, I want to switch between PvP and vs Computer modes.
Acceptance Criteria: Toggle control that emits validated mode strings.
GxP Impact: YES - Influences behavior and audit trail.
Risk Level: LOW
Validation Protocol: VP-COMP-MODE-001
============================================================================
-->
<template>
  <div style="display:flex; align-items:center; gap:10px;">
    <label for="mode" class="footer" style="font-weight:700;">Mode</label>
    <select id="mode" class="card" style="padding:10px 12px; border-radius: 10px;" :value="mode" @change="onSelect">
      <option value="pvp">Player vs Player</option>
      <option value="cpu">Player vs Computer</option>
    </select>
  </div>
</template>

<script setup lang="ts">
/**
// PUBLIC_INTERFACE
 * ModeToggle Props and Emits
 * Purpose: Provide UI to switch mode and emit validated selections.
 * GxP Critical: Yes
 * Parameters:
 *  - mode: 'pvp' | 'cpu'
 * Returns: Emits 'change' with valid mode
 * Throws: None
 * Audit: Mode changes logged upstream.
 */
const props = defineProps<{
  mode: 'pvp' | 'cpu'
}>()

const emit = defineEmits<{
  (e: 'change', mode: 'pvp' | 'cpu'): void
}>()

function onSelect(e: Event) {
  const value = (e.target as HTMLSelectElement)?.value
  if (value === 'pvp' || value === 'cpu') {
    emit('change', value)
  }
}
</script>
