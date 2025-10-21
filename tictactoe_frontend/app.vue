<!--
============================================================================
REQUIREMENT TRACEABILITY
============================================================================
Requirement ID: REQ-APP-SHELL-001
User Story: As a user, I want a consistent shell with error area and header.
Acceptance Criteria: Layout shell with header, content slot, footer, and error banner area.
GxP Impact: YES - Provides areas for compliant user messaging and context.
Risk Level: LOW
Validation Protocol: VP-UI-001
============================================================================
-->
<template>
  <div id="app">
    <NuxtRouteAnnouncer />
    <div class="container" style="padding-top: 24px;">
      <header class="header card" role="banner" aria-label="Application Header">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:16px;">
          <div>
            <h1 style="margin:0; font-size:22px;">Tic Tac Toe</h1>
            <div class="badge" aria-label="Application theme">
              Ocean Professional
            </div>
          </div>
          <div class="footer">Session: local-user</div>
        </div>
      </header>

      <main style="margin-top: 20px;">
        <!-- Global non-intrusive error banner (controlled per page via named slot) -->
        <slot name="errors" />
        <NuxtPage />
      </main>

      <footer style="margin-top: 24px; text-align:center;" aria-label="Footer" class="footer">
        Built with Nuxt 3 • GxP-aligned UI scaffolding
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
// PUBLIC_INTERFACE
 * App.vue shell for Nuxt application.
 * Purpose: Provide a consistent layout and slot for error messages.
 * GxP Critical: Yes - enables compliant user messages context.
 * Parameters: None
 * Returns: void
 * Throws: None
 * Audit: No direct logging (display layer only).
 */
</script>
