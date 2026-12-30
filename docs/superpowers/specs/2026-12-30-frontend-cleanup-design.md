# Sports Center frontend cleanup

Keep the existing interface, booking rules and API contracts. Resolve the frontend's 39 ESLint errors and two warnings without relaxing the rules. Check for stale booking data, accidental submissions and notification pagination errors. Verify lint and the production build before committing on dev.

## Approaches

Cleaning only the homepage and admin pages would leave known errors elsewhere. The approved full frontend pass includes shared components, user flows and configuration. Keep changes local to the affected code and leave backend behavior unchanged.
