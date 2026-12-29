# Etytomic website release

Keep website and iPhone product behavior synchronized. The canonical mentorship implementation is packages/etytomic-shared/mentorship.js. The sibling etytomic-shared workspace facade imports it for the iPhone application; do not maintain separate report copies. For a local workspace with both apps, run node scripts/check-etytomic.mjs from the parent. Website-only builds work with npm install and npm run build.

Preserve original assessment scoring, branding, theology, authenticated data ownership, and billing. New guest assessments must not upload individual answers or save to an account without the user's choice. Mentorship sharing requires an active subscription and explicit consent. Never include journal entries or raw answers in a mentor report.

Do not claim an installed phone app updates automatically with website publishing. Confirm both deployment/installation statuses separately. Production publishing is permitted only when requested; keep database migrations, subscriptions, and policies outside routine UI releases.
