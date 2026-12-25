# Events Module Starter (Full-Stack / PLP)

This is a starter module pack for the Events assignment. It is **not yet wired into your team's shared core**, because the repository you shared currently contains only `README.md`.

## Assumptions used
- Backend: NestJS + Mongoose (MongoDB).
- Frontend: React + TypeScript.
- Event fields: `title`, `description`, `startsAt`, `location`, `capacity`, `createdBy`.
- Initial API: create event, list events, get one event, join an event.
- Joining is rejected when the event is full or the user has already joined.

Confirm these rules with your team/frontend lead before merging. Your brief may require different fields, permissions, event status rules, or core event names.

## Folder placement
Copy the backend files into `apps/api/src/modules/events/` and the frontend files into `apps/web/src/modules/events/` in your team's actual monorepo. Adjust import paths and module registration to match the shared core.

## API contract
| Method | Route | Body | Success |
|---|---|---|---|
| POST | `/api/events` | `{ title, description?, startsAt, location, capacity?, createdBy }` | 201 Event |
| GET | `/api/events` | — | 200 Event[] |
| GET | `/api/events/:id` | — | 200 Event |
| POST | `/api/events/:id/attendees` | `{ userId }` | 201 Event |

Expected errors: 400 invalid input/ID, 404 event not found, 409 duplicate attendee or event full.

## Before submission
1. Confirm the API table and rules with your team.
2. Add your team's required `manifest.ts` shape and register it in the actual module catalogue.
3. Connect the team's authentication/current-user method instead of trusting `createdBy` / `userId` from clients.
4. Run unit and e2e tests in the real monorepo.
5. Build the real Events pages using the shared API helper and route conventions.
6. Open a pull request into `main`; do not push directly unless your team instructs you to.
