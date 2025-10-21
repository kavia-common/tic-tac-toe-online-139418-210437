/**
// ============================================================================
// REQUIREMENT TRACEABILITY
// ============================================================================
// Requirement ID: REQ-CONFIG-001
// User Story: As a developer, I need global theme CSS and meta configured.
// Acceptance Criteria: Global CSS loaded, app runs on 3000, meta set.
// GxP Impact: NO - Configuration only.
// Risk Level: LOW
// Validation Protocol: N/A
// ============================================================================
*/
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  devtools: { enabled: true },
  app: {
    head: {
      title: 'Tic Tac Toe - Ocean Pro',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Play Tic Tac Toe against a friend or the computer. Ocean Professional styled.' },
        { name: 'theme-color', content: '#2563EB' },
      ],
    },
  },
  css: [
    '@/assets/styles/theme.css',
  ],
  nitro: {
    routeRules: {
      "/**": {
        headers: {
          "Access-Control-Allow-Origin": "*",
        },
      },
    },
  },
  vite: {
    server: {
      host: '0.0.0.0',
      allowedHosts: true,
      port: 3000,
    },
  },
});
