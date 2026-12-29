# Guest assessments and Premium mentorship

Implemented in the separate local checkout `etytomic-web`, branch `codex/guest-survey-mentorship`, based on the unchanged website repository. Nothing was pushed or deployed; production data and subscriptions were not changed.

Visitors now reach the branded home and all 44 assessment questions without registering. Results display immediately. A separate invitation offers account creation/login and an explicit Save results action. Guests can return without saving. Browser drafts expire after 30 days and can be cleared without deleting account history. Auth-bound drafts do not restore for a different account. Confirming email can return to the locally retained assessment.

Existing accounts retain the website's authentication and database integration. Existing logged-in assessment completion continues saving normally. Saving a guest assessment uses a stable UUID, owner binding, and retry verification; only the snapshot is sent, never individual answers. No database migrations are required. Original billing integrations remain in place. Guest checkout routes to authentication. Developer Premium display no longer grants Premium results to guests; mentorship sending always requires the profile's active subscription.

Premium overview and results both offer Mentorship settings. The user chooses one assessment and an email, previews a minimal report, and confirms consent. Open email draft requires an authenticated active Premium account. Sending happens in the user's email application. Etytomic neither sends automatically nor claims delivery. Email snapshots cannot be revoked and contain no journals, raw answers, user IDs, or credentials. Secure ongoing mentor access remains separate backend work; see the mobile project's docs/MENTORSHIP.md.

## Local review

Run `npm install` then `npm run dev -- --host 127.0.0.1 --port 5180`. Preview: http://127.0.0.1:5180/ . The main website client is disabled outside etytomic.com/www.etytomic.com so localhost and unapproved preview domains cannot contact the embedded production backend. Existing font and Tailwind CDN resources remain as before. Admin code is unchanged and is outside this guest preview workflow.

`npm test`: 3 passing tests for draft validation/expiry, snapshot-only ownership enforcement, and mentor consent/recipient validation.

With the local server running, `npm run test:e2e`: 2 passing browser tests. One completes every guest question and checks results, reload, account invitation, mentor preview, paid gating and mobile width. The second intercepts all production-domain app and Supabase requests with local assets and fake responses: login preserves the guest result, saving is explicit, stable identity and minimized payload are verified, and Premium sharing requires consent. These tests create no real accounts and write no real database records.

`npm run build`: passes. The existing large-bundle warning remains. Original assessment/scoring functions were retained. Live email confirmation, real-account saving under current RLS, email composer delivery, and production deployment have not been tested. Before publishing, review this branch and confirm staging/live account integration. No schema or payment changes are included.

The upstream repository contains compiled application source and tracks generated dist and node_modules files. This change keeps new logic in src/features and edits only the relevant original app/root UI logic. The added ignore file avoids new dependency/build-cache clutter; previously tracked dependencies are not removed in this change.

Report expansion: includes score-band explanations and original 50/30/20 domain weighting, all available allowlisted category scores, ties-aware strengths/growth areas, and original Etytomic growth guidance/Beatitude/Scripture/next step when all 11 categories are available. No trend or missing category data is inferred. Consent and preview cover this expanded report; journals and raw answers remain excluded. Email client handling of the longer draft still needs real-device testing.

Shared maintenance: both clients now import report generation and guidance adaptation from ../etytomic-shared/mentorship.js. Keep all three sibling directories in the build checkout. Run node scripts/check-etytomic.mjs from their parent; the parity check compares both clients across all 64 scoring fixtures. Product changes must be applied and checked together; website publishing and signed iPhone installation remain separate release steps. See ../etytomic-shared/README.md and parent AGENTS.md.

Release packaging: canonical report code now ships at packages/etytomic-shared/mentorship.js inside this repository. The sibling etytomic-shared/mentorship.js facade re-exports it to the app. The website builds independently from its GitHub checkout; there is still only one report implementation.

Placement refinement: mentorship is integrated inside the Premium Growth Path card rather than appended as a separate page section. Results expose mentorship as a compact action near the heading. Existing account settings access remains. No report scope, consent, or subscription rules changed.
