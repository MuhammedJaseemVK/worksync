# Permissions matrix
Owner is protected; Admin/Manager/Developer roles are organization-scoped. All operations require active membership and applicable lifecycle constraints.

| Capability | Owner/Admin | Manager | Developer |
|---|---|---|---|
| Org settings, audit, storage, member export | Yes | No | No |
| Project access | All | Assigned | Assigned |
| Create project | Yes | Yes | No |
| Project edit/lifecycle | Yes | Assigned | No |
| Project delete/recover | Yes | No | No |
| Project membership management | All eligible | Developers in assigned projects | View only |
| Task create | Yes | Assigned | Assigned |
| Task management fields | Yes | Assigned | Initial creation only |
| Task assignment | Any eligible | Any eligible in assigned | Claim unassigned/release own |
| Task status | All valid transitions | All valid in assigned | Own assigned progress except done/cancel/reopen |
| Task delete/recover/reparent | Yes | Assigned | No |
| Comments | Own edit/delete; moderate delete | Same in assigned | Own edit/delete |
| Attachments | Own upload/delete; moderate delete | Same in assigned | Own upload/delete |
| Labels administration | Yes | No | No |
| Shared saved view management | Yes | Assigned | Apply/duplicate private |
| Task export | Yes | Assigned | No |
| Private saved views | Own only | Own only | Own only |

Developer reporter may edit title/description/labels; assignee description/labels and allowed progress; cumulative. Initial creation permits type/priority/dates/parent and self-assignment or unassigned. Owner alone transfers ownership, archives/deletes organization. Role changes cannot target self/equal/higher authority; exact original invitation role-grant matrix requires verification. Backend enforces every operation, including sockets and downloads. Completed project comments/member/detail edits allowed; attachments read-only. Archived project read-only except authorized lifecycle actions.
