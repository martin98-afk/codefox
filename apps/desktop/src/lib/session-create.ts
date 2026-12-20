import { isAutomationSession } from "./session-origin";

/**
 * Empty-session read shortcut and remote-open reuse (ADR 0352).
 *
 * Ordinary New Task is an unpersisted home draft and neither creates nor
 * reuses a durable slot. These helpers remain for opening a legacy empty row
 * (first-frame reveal without waiting for `session.get`) and for remote
 * project sessions, which still resolve their own host-side slot.
 *
 * Host `messageCount` is the durable empty predicate, but the renderer may
 * already know a row is no longer empty: a prompt can be streaming, live in
 * the transcript cache, or sitting in the submitted-draft map.
 */

export const EMPTY_SESSION_WINDOW = {
  messageStart: 0,
  hasMoreBefore: false,
} as const;

export function sessionIsReusableEmpty(
  session: { messageCount: number; worktree?: unknown; scheduledRun?: boolean },
  options: {
    running?: boolean;
    liveMessageCount?: number;
    submitted?: boolean;
    /** The request asks for an isolated session (ADR 0329). */
    isolated?: boolean;
  } = {},
): boolean {
  // An isolated request always gets its own worktree, and an empty isolated
  // session is never handed out for an ordinary request (ADR 0329).
  if (options.isolated === true || session.worktree) return false;
  // Automation transcripts (scheduled runs) are entered only from their
  // task view and must never be reused as an interactive empty slot (#1684).
  if (isAutomationSession(session)) return false;
  if (session.messageCount > 0) return false;
  if (options.running === true) return false;
  if ((options.liveMessageCount ?? 0) > 0) return false;
  if (options.submitted === true) return false;
  return true;
}
