/*
// ============================================================================
// REQUIREMENT TRACEABILITY
// ============================================================================
// Requirement ID: REQ-LOGIC-001
// User Story: As a user, I want a functional Tic Tac Toe game with PvP and vs Computer modes and score tracking.
// Acceptance Criteria:
//  - Manage board and player turns
//  - Detect wins/draws and prevent invalid moves
//  - Simple AI: win, block, center, corners, sides
//  - Scores persisted in localStorage
//  - Audit logs for place, reset, mode change, and errors
// GxP Impact: YES - Validations, audit logging, and consistent state management.
// Risk Level: MEDIUM
// Validation Protocol: VP-LOGIC-001
// ============================================================================
*/

import { ref, computed, watch, onMounted } from 'vue'
import { isBoardArray, isValidIndex, isValidMode, safeJsonParse } from '@/utils/validation'
import { initAudit, logAudit, getAuditLogs, type AuditEntry } from '@/utils/audit'

// Types
type Player = 'X' | 'O'
type Cell = Player | null
type Mode = 'pvp' | 'cpu'
type Board = Cell[]

const SCORE_KEY = 'tto_scores_v1'

interface Scores {
  x: number
  o: number
  draws: number
}

/**
// PUBLIC_INTERFACE
 * useTicTacToe
 * Purpose: Encapsulate all game state and operations for Tic Tac Toe.
 * GxP Critical: Yes
 * Parameters: None
 * Returns: State refs and operations for the UI to bind to.
 * Throws: None (errors surfaced via errorMessage and audit 'ERROR' entries)
 * Audit: Logs PLACE, RESET, MODE_CHANGE, ERROR entries with board snapshots.
 */
export function useTicTacToe() {
  // State
  const board = ref<Board>(Array<Cell>(9).fill(null))
  const currentPlayer = ref<Player>('X')
  const mode = ref<Mode>('pvp')
  const disabledBoard = ref<boolean>(false)
  const errorMessage = ref<string>('')

  // Scores
  const scores = ref<Scores>({ x: 0, o: 0, draws: 0 })

  // Audit
  const auditLogs = ref<AuditEntry[]>([])

  // Derived state
  const currentPlayerLabel = computed(() => {
    return `${currentPlayer.value} (${mode.value === 'cpu' && currentPlayer.value === 'O' ? 'Computer' : 'Player'})`
  })

  // Initialization
  onMounted(() => {
    initAudit()
    auditLogs.value = getAuditLogs()
    loadScores()
  })

  // Persist scores on change
  watch(scores, (val) => {
    try {
      localStorage.setItem(SCORE_KEY, JSON.stringify(val))
    } catch (e) {
      handleError('Failed to persist scores', e)
    }
  }, { deep: true })

  // Core helpers
  function handleError(message: string, error?: unknown) {
    errorMessage.value = message
    // Audit error
    logAudit({
      action: 'ERROR',
      reason: message,
      details: { error: String(error ?? '') }
    })
    auditLogs.value = getAuditLogs()
    // Clear after a while to keep UI clean
    setTimeout(() => {
      if (errorMessage.value === message) errorMessage.value = ''
    }, 3000)
  }

  function loadScores() {
    try {
      const parsed = safeJsonParse<Scores>(localStorage.getItem(SCORE_KEY), { x: 0, o: 0, draws: 0 })
      if (parsed && typeof parsed === 'object' && typeof parsed.x === 'number' && typeof parsed.o === 'number' && typeof parsed.draws === 'number') {
        scores.value = parsed
      }
    } catch (e) {
      // Ignore and reset silently, but audit
      logAudit({ action: 'ERROR', reason: 'Invalid scores in localStorage', details: {} })
      scores.value = { x: 0, o: 0, draws: 0 }
    } finally {
      auditLogs.value = getAuditLogs()
    }
  }

  function cloneBoard(b: Board): Board {
    return [...b]
  }

  function checkWinner(b: Board): Player | null {
    const lines = [
      [0,1,2],[3,4,5],[6,7,8], // rows
      [0,3,6],[1,4,7],[2,5,8], // cols
      [0,4,8],[2,4,6],         // diags
    ]
    for (const [a,bIndex,c] of lines) {
      if (b[a] && b[a] === b[bIndex] && b[a] === b[c]) {
        return b[a]
      }
    }
    return null
  }

  function isDraw(b: Board): boolean {
    return b.every(c => c !== null) && !checkWinner(b)
  }

  function updateScoresForResult(winner: Player | null) {
    if (winner === 'X') scores.value.x += 1
    else if (winner === 'O') scores.value.o += 1
    else scores.value.draws += 1
  }

  // AI Logic: win -> block -> center -> corners -> sides
  function aiMove() {
    const b = board.value
    const my: Player = 'O'
    const opp: Player = 'X'

    const emptyIndices = b.map((v, i) => v === null ? i : -1).filter(v => v !== -1)

    // Try winning move
    for (const i of emptyIndices) {
      const copy = cloneBoard(b)
      copy[i] = my
      if (checkWinner(copy) === my) return i
    }
    // Block opponent winning
    for (const i of emptyIndices) {
      const copy = cloneBoard(b)
      copy[i] = opp
      if (checkWinner(copy) === opp) return i
    }
    // Center
    if (b[4] === null) return 4
    // Corners
    const corners = [0,2,6,8].filter(i => b[i] === null)
    if (corners.length) return corners[0]
    // Sides
    const sides = [1,3,5,7].filter(i => b[i] === null)
    if (sides.length) return sides[0]
    return -1
  }

  // PUBLIC_INTERFACE
  function placeMark(index: unknown): void {
    /**
     * Place current player's mark at index if valid; handle turn switching, win/draw detection,
     * scoring updates, audit logging, and AI response when applicable.
     * GxP Critical: Yes
     * Parameters: index (0..8)
     * Returns: void
     * Throws: None
     * Audit: PLACE action with before/after board snapshots.
     */
    if (!isValidIndex(index)) {
      handleError('Invalid move index')
      return
    }
    if (disabledBoard.value) return
    const i = index as number
    const before = cloneBoard(board.value)

    // Prevent placing on occupied cell
    if (board.value[i] !== null) {
      handleError('Cell already occupied')
      return
    }

    board.value[i] = currentPlayer.value
    logAudit({
      action: 'PLACE',
      before,
      after: cloneBoard(board.value),
      details: { index: i, player: currentPlayer.value }
    })
    auditLogs.value = getAuditLogs()

    // Check end state
    const winner = checkWinner(board.value)
    if (winner) {
      disabledBoard.value = true
      updateScoresForResult(winner)
      // After small delay, reset board state but keep scores
      setTimeout(() => softReset(`${winner} wins`), 600)
      return
    }
    if (isDraw(board.value)) {
      disabledBoard.value = true
      updateScoresForResult(null)
      setTimeout(() => softReset('Draw'), 600)
      return
    }

    // Switch turn
    currentPlayer.value = currentPlayer.value === 'X' ? 'O' : 'X'

    // If vs CPU and it's CPU's turn, make AI move
    if (mode.value === 'cpu' && currentPlayer.value === 'O') {
      // Minor delay for UX
      setTimeout(() => {
        const aiIndex = aiMove()
        if (isValidIndex(aiIndex)) {
          placeMark(aiIndex)
        } else {
          handleError('AI failed to make a move')
        }
      }, 180)
    }
  }

  function softReset(reason: string) {
    // Reset board only; do not reset scores
    const before = cloneBoard(board.value)
    board.value = Array<Cell>(9).fill(null)
    currentPlayer.value = 'X'
    disabledBoard.value = false
    logAudit({
      action: 'RESET',
      reason,
      before,
      after: cloneBoard(board.value),
    })
    auditLogs.value = getAuditLogs()
  }

  // PUBLIC_INTERFACE
  function resetGame(reason = 'Reset by user'): void {
    /**
     * Full reset including board and keeping scores (scores persist for session).
     * GxP Critical: Yes
     * Parameters: reason (string)
     * Returns: void
     * Throws: None
     * Audit: RESET action with before/after board snapshots.
     */
    softReset(reason)
  }

  // PUBLIC_INTERFACE
  function setMode(newMode: unknown): void {
    /**
     * Set the gameplay mode with validation and audit logging.
     * GxP Critical: Yes
     * Parameters: newMode: 'pvp' | 'cpu'
     * Returns: void
     * Throws: None
     * Audit: MODE_CHANGE entry.
     */
    if (!isValidMode(newMode)) {
      handleError('Invalid mode selected')
      return
    }
    const before = mode.value
    mode.value = newMode
    logAudit({
      action: 'MODE_CHANGE',
      reason: `Mode changed from ${before} to ${newMode}`,
      details: { from: before, to: newMode }
    })
    auditLogs.value = getAuditLogs()

    // If switched to CPU and it's computer's turn immediately, let AI move
    if (mode.value === 'cpu' && currentPlayer.value === 'O' && !disabledBoard.value) {
      const aiIndex = aiMove()
      if (isValidIndex(aiIndex)) {
        placeMark(aiIndex)
      }
    }
  }

  return {
    // State
    board,
    currentPlayer,
    currentPlayerLabel,
    mode,
    scores,
    disabledBoard,
    errorMessage,
    auditLogs,
    // Actions
    placeMark,
    resetGame,
    setMode,
  }
}

/*
// ============================================================================
// VALIDATION REQUIREMENTS
// ============================================================================
// - Validate input index 0..8
// - Validate mode in {'pvp', 'cpu'}
// - Prevent moves to occupied cells
// - Verify win/draw state after each move
// Expected behavior: Consistent state transitions with audit logging.
// Test protocol reference: TP-LOGIC-001
// ============================================================================
// UNIT TESTS (Scaffolding - to be implemented by Test Agent)
// ============================================================================
// describe('useTicTacToe', () => {
//   test('should allow X to start and place a mark', () => { /* ... * / })
//   test('should detect a win condition', () => { /* ... * / })
//   test('should detect a draw', () => { /* ... * / })
//   test('should prevent invalid index', () => { /* ... * / })
//   test('should block invalid mode setting', () => { /* ... * / })
//   test('should log audit entries for actions', () => { /* ... * / })
// });
// ============================================================================
*/
