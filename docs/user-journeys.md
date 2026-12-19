# User journeys
New baseline references map to FR IDs; original detailed UC IDs not fully recovered. Each journey requires authorization, validation, loading/error states and appropriate audit/event recording.

| FR | Journey | Acceptance outcome |
|---|---|---|
| 01 | Register → verify → login → workspace; reset password | Verified account and valid session; original onboarding details pending |
| 02 | Create/switch organization → manage identity/lifecycle | Isolated workspace and role; original lifecycle details pending |
| 03 | Invite individually/bulk → accept/decline → manage membership | Atomic membership, no duplicate active invite, revocation clears access |
| 04 | Create project → assign members → update lifecycle → archive/delete/recover | Unique immutable key, correct scope and recovery |
| 05 | Create task/subtask → assign → progress → complete/reopen → delete/recover | Valid transitions and hierarchy, unique ID, historical attribution |
| 06 | Search/filter/list → open drawer → edit → Kanban → save view | URL state retained, conflicts handled, permissions enforced |
| 07 | Comment/mention → upload/download/delete attachment → inspect activity | Authorized collaboration, safe file lifecycle, no duplicate notification |
| 08 | Open My Work → group/filter → quick action → detail | Own assignments only, accurate local-date metrics |
| 09 | Receive notification → read/unread → navigate → change preferences | Durable unread state, safe navigation and deduplication |
| 10 | Open admin dashboard → audit filter/detail → export | Authorized historical data and secure bounded CSV |
| 11 | Edit profile → change password/email → revoke session → delete/recover account | Correct security checks, session revocation, no restored memberships |
| 12 | Concurrent edit → conflict review → reconnect after failure | No silent overwrite, drafts preserved only while authorized, refetch |
| 13 | Change timezone → review quota → export data | Audited settings, atomic reservations, no duplicate reminders, secure export |

Detailed business rules and permission matrix are normative companions. Acceptance tests must include cross-tenant access, stale versions, concurrent claims, quota races, hierarchy races, worker crash, network interruption and cleanup/recovery races.
