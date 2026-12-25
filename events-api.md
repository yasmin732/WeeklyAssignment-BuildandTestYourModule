# Events API contract

Base path: `/api`

| Method | Endpoint | Request | Response | Errors |
|---|---|---|---|---|
| POST | `/events` | `CreateEventDto` | Event | 400 invalid body |
| GET | `/events` | none | Event[] | — |
| GET | `/events/:id` | none | Event | 400 invalid ID, 404 missing |
| POST | `/events/:id/attendees` | `{ "userId": "..." }` | Event | 400 invalid ID/body, 404 missing, 409 duplicate/full |

## Rules to confirm with the team
- Event title must be at least 3 characters.
- Location is required.
- Capacity, when provided, must be a positive integer.
- An attendee may join only once.
- An event cannot exceed capacity.
- Authentication must supply creator/attendee identity in production; do not trust IDs submitted by an unauthenticated client.
