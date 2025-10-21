<!--
============================================================================
REQUIREMENT TRACEABILITY
============================================================================
Requirement ID: REQ-COMP-AUDIT-001
User Story: As a user, I want transparent view of recent actions taken.
Acceptance Criteria: Show timestamp, action, and brief details.
GxP Impact: YES - Transparency and traceability.
Risk Level: LOW
Validation Protocol: VP-COMP-AUD-001
============================================================================
-->
<template>
  <div>
    <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:12px;">
      <h2 style="font-size:16px; margin:0;">Recent Activity</h2>
      <span class="badge">Audit</span>
    </div>
    <div v-if="(logs?.length || 0) === 0" class="footer">No actions yet.</div>
    <ul v-else style="list-style:none; padding:0; margin:0; display:grid; gap:8px;">
      <li v-for="(log, idx) in logs" :key="idx" class="card" style="padding:10px 12px;">
        <div style="display:flex; align-items:center; justify-content:space-between;">
          <div>
            <div style="font-weight:700;">{{ log.action }}</div>
            <div class="footer">{{ log.reason || '—' }}</div>
          </div>
          <div class="footer">{{ log.timestamp }}</div>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
/**
// PUBLIC_INTERFACE
 * AuditLogViewer Props
 * Purpose: Render list of audit logs in a legible format.
 * GxP Critical: Yes
 * Parameters:
 *  - logs: Array of audit entries
 * Returns: void
 * Throws: None
 * Audit: Display only.
 */
defineProps<{
  logs: Array<{
    userId: string
    action: string
    timestamp: string
    before?: Array<'X' | 'O' | null>
    after?: Array<'X' | 'O' | null>
    reason?: string
    details?: Record<string, unknown>
  }>
}>()
</script>
