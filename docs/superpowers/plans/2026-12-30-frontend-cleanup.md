# Frontend cleanup implementation plan

**Goal** Clear the frontend lint baseline and protect booking-specific state.

**Architecture** Keep forms local to each session. Separate shared helpers from component exports and guard asynchronous work by booking.

**Tech stack** React 19, ESLint, Vite

**Spec** [Frontend cleanup](../specs/2026-12-30-frontend-cleanup-design.md)

## Global constraints

Preserve UI, API contracts and booking rules. Run npm scripts in fe and commit from the root on dev.

## Review focus

Check password visibility after reopening, delayed review loads, QR expiration, notification pagination and booking cancellation.

## Tasks

- [x] Reproduce 39 errors and two warnings with npm run lint.
- [x] Remove unused declarations across fe/src and split theme and button helpers. Check imports and Tailwind configuration.
- [x] Scope authentication, review and QR state to the open dialog. Reset CourtDetailPage by court ID. Use the toast callback in MyBookingsPage and read the latest notification page in AdminLayout.
- [x] Run npm run lint, npm run build and git diff --check. Inspect the staged paths and commit on dev.
