/*
// ============================================================================
// REQUIREMENT TRACEABILITY
// ============================================================================
// Requirement ID: REQ-AUD-001
// User Story: As a product owner, I need an audit trail of user actions.
// Acceptance Criteria: Log action, timestamp (ISO), before/after board, reason, userId.
// GxP Impact: YES - Audit trail implementation (ALCOA+).
// Risk Level: MEDIUM
// Validation Protocol: VP-AUD-001
// ============================================================================
*/

import { safeJsonParse } from './validation'

export type AuditAction = 'PLACE' | 'RESET' | 'MODE_CHANGE' | 'ERROR'
export interface AuditEntry {
  userId: string
  action: AuditAction
  timestamp: string
  before?: Array<'X' | 'O' | null>
  after?: Array<'X' | 'O' | null>
  reason?: string
  details?: Record<string, unknown>
}

const AUDIT_STORAGE_KEY = 'tto_audit_logs_v1'
let inMemoryLogs: AuditEntry[] = []

/**
// PUBLIC_INTERFACE
 * getAuditUserId
 * Purpose: Return the current user ID context (stubbed as 'local-user').
 * GxP Critical: Yes - Attributable requirement.
 * Parameters: None
 * Returns: string userId
 * Throws: None
 * Audit: Not logged itself.
 */
export function getAuditUserId(): string {
  return 'local-user'
}

/**
// PUBLIC_INTERFACE
 * initAudit
 * Purpose: Initialize audit log store from sessionStorage.
 * GxP Critical: Yes - Enduring & Available within session.
 * Parameters: None
 * Returns: void
 * Throws: None
 * Audit: Not logged itself.
 */
export function initAudit(): void {
  if (typeof window === 'undefined') return
  const loaded = safeJsonParse<AuditEntry[]>(sessionStorage.getItem(AUDIT_STORAGE_KEY), [])
  inMemoryLogs = loaded
}

/**
// PUBLIC_INTERFACE
 * logAudit
 * Purpose: Append an audit entry; persists to sessionStorage.
 * GxP Critical: Yes
 * Parameters:
 *  - entry (partial): action, before/after, reason, details
 * Returns: void
 * Throws: None
 * Audit: Records ISO timestamp and userId.
 */
export function logAudit(entry: Omit<AuditEntry, 'timestamp' | 'userId'>): void {
  const record: AuditEntry = {
    ...entry,
    userId: getAuditUserId(),
    timestamp: new Date().toISOString(),
  }
  inMemoryLogs.push(record)
  if (typeof window !== 'undefined') {
    sessionStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(inMemoryLogs))
  }
}

/**
// PUBLIC_INTERFACE
 * getAuditLogs
 * Purpose: Retrieve a snapshot of audit logs.
 * GxP Critical: Yes
 * Parameters: None
 * Returns: AuditEntry[]
 * Throws: None
 * Audit: Read-only access.
 */
export function getAuditLogs(): AuditEntry[] {
  return [...inMemoryLogs]
}

/**
// PUBLIC_INTERFACE
 * clearAudit
 * Purpose: Clear audit log store (for resets across sessions).
 * GxP Critical: Yes
 * Parameters: None
 * Returns: void
 * Throws: None
 * Audit: Adds RESET entry should be performed by caller.
 */
export function clearAudit(): void {
  inMemoryLogs = []
  if (typeof window !== 'undefined') {
    sessionStorage.removeItem(AUDIT_STORAGE_KEY)
  }
}
