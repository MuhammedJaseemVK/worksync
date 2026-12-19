# Functional requirements
IDs below are newly assigned baseline references, not recovered original IDs. Detailed constraints are in business-rules.md; permissions in permissions-matrix.md.

| ID | Requirement |
|---|---|
| FR-01 | Email/password registration, verification, login, password reset, session management; Google OAuth deferred. Exact original onboarding rules need verification. |
| FR-02 | Multiple organizations per user with independent roles; organization creation, switching, identity, slug redirects, ownership transfer, archive and controlled deletion. Original lifecycle details need verification. |
| FR-03 | Membership listing, bulk email invitations with individual roles, explicit acceptance/decline, resend/revoke, role changes, removal and departure. |
| FR-04 | Projects with unique immutable keys, lifecycle, members, overview, settings, search/filter/sort and recovery. |
| FR-05 | Stories, tasks, bugs, single-level subtasks, assignments, workflow, priorities, dates, labels, activity and recovery. |
| FR-06 | Task list, Kanban, route-driven drawer and dedicated page, server filtering and pagination, private/shared saved views. |
| FR-07 | Rich-text comments, mentions and private task attachments. Later flat-comment specification supersedes earlier threaded/reaction proposal, subject to verification. |
| FR-08 | My Work: current organization own assignments, grouped list, personal dashboard and quick actions. |
| FR-09 | Persistent real-time in-app notifications, essential transactional email, preferences, deadline reminders. |
| FR-10 | Organization audit explorer, CSV export, administrative dashboard and read-only organization task overview. |
| FR-11 | Global profile, theme, timezone, password/email changes, sessions and controlled account deletion/recovery. |
| FR-12 | Authenticated real-time subscriptions, optimistic concurrency, reliable events and online-first recovery. |
| FR-13 | Central organization settings, timezone, read-only policies, storage accounting and structured CSV exports. |

## Exclusions
No microservices, custom roles/workflows, billing, offline mutations, CRDT/OT, presence, chat, advanced analytics, import/migration or full backup exports. No new scope without a recorded reason. Approved features may arrive in later releases.
