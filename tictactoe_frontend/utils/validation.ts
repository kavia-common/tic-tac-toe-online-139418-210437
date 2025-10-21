/*
// ============================================================================
// REQUIREMENT TRACEABILITY
// ============================================================================
// Requirement ID: REQ-VAL-001
// User Story: As a developer, I need reusable validation functions.
// Acceptance Criteria: Validate board indices, modes, and JSON parsing.
// GxP Impact: YES - Ensures data integrity.
// Risk Level: LOW
// Validation Protocol: VP-VAL-001
// ============================================================================
*/

// PUBLIC_INTERFACE
export function isValidIndex(index: unknown): index is number {
  /** Validate board index between 0 and 8 inclusive. */
  return typeof index === 'number' && Number.isInteger(index) && index >= 0 && index <= 8
}

// PUBLIC_INTERFACE
export function isValidMode(mode: unknown): mode is 'pvp' | 'cpu' {
  /** Validate acceptable gameplay modes. */
  return mode === 'pvp' || mode === 'cpu'
}

// PUBLIC_INTERFACE
export function safeJsonParse<T>(raw: string | null, fallback: T): T {
  /**
   * Safely parse JSON returning fallback on error.
   * Throws: None - returns fallback if parsing fails.
   */
  if (!raw) return fallback
  try {
    const parsed = JSON.parse(raw) as T
    return parsed
  } catch {
    return fallback
  }
}

// PUBLIC_INTERFACE
export function isBoardArray(value: unknown): value is Array<'X' | 'O' | null> {
  /**
   * Validate board array shape and content.
   */
  return Array.isArray(value) && value.length === 9 && value.every(v => v === 'X' || v === 'O' || v === null)
}
