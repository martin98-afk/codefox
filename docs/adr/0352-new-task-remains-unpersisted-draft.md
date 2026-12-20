# ADR 0352: Keep an unsent New Task as an unpersisted renderer draft

- **Status:** Accepted
- **Date:** 2026-12-20
- **Supersedes:** ADR 0113, ADR 0154, ADR 0351
- **Related:** ADR 0084

## Context

ADR 0113 persisted an empty durable session for New Task immediately (or reused
the group's latest empty row), ADR 0154 revealed that slot before host IO, and
ADR 0351 moved the unsent slot across project switches. That produced one
untitled empty session per project in local storage, accumulated durable rows
for conversations that never started, and reopening New Task after visiting
another conversation restored the abandoned composer draft.

## Decision

An ordinary New Task opens an unpersisted home draft. `newSession()` activates
the requested project (or clears to Temporary), clears the active session and
retained panes, leaves `activeSessionId` unset, and creates or reuses no durable
session. The first prompt, or a pasted file, still materializes the draft
through `materializeDraftSession` / `persistSessionAndSelect` and adopts the
home composer draft onto the created session.

Leaving the home draft for an existing conversation keeps that unsent draft in
the `__home__` composer slot, so the next New Task restores it; only
materialization adopts it. Switching projects while composing keeps the same
`__home__` draft without moving a session.

Explicit isolated worktree sessions still create their durable id/worktree at
creation time so the worktree can exist before the first prompt.

Durable empty rows an older build persisted with a placeholder title and zero
messages are hidden from listable sessions (sidebar and search) and deleted on
bootstrap; renamed, worktree, scheduled, remote, and native rows are retained.

## Consequences

- Local history only gains a session once a first input materializes it; no
  per-project untitled empty rows accumulate.
- New Task restores the unsent home draft after visiting another conversation;
  project switches during composition keep the same home draft.
- The composer draft cache keeps the home slot across key transitions and adopts
  it only when a session is materialized from it; the old placeholder rows are
  removed from existing profiles on the next boot.

## Alternatives considered

- Keep the immediate durable slot (ADR 0113): accumulates local empty rows and
  resurrects abandoned drafts.
- Discard the home draft on session switches: the reported surprise is that a
  half-typed New Task vanishes after visiting another conversation.
