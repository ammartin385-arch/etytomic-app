# Shared mentorship growth plans

## Rollout status, January 1, 2027

The owner authorized the feature to go live on both website and phone. The production backend is deployed. Website release commit `05078c4` is prepared but **not published**: pushing to the existing GitHub main branch requires a working GitHub connection. No website deployment is inferred from the backend rollout.

Production-connected iOS **1.0.1 build 6** archived successfully, passed deep/strict signature verification and installed on the owner's authorized iPhone as `com.etytomic.alignment`. Distribution export and App Store Connect upload succeeded. Apple shows version 1.0.1 build 6 **Processing**, January 1 at 2:04 PM. It is not submitted for public review or publicly available. The first release, 1.0 build 5, remains Waiting for Review with its subscription and group; that submission was not cancelled or replaced. The installed build and frozen archives are unaffected by restoring offline development web assets.

## What participants can do

Either verified participant in an accepted mentorship connection can propose one growth focus, one practical next step and a follow-up date. Explicit sharing consent is required. The other person must agree independently before updates can be posted. Only the mentee marks their step complete; either participant may close the plan. At most one proposed or active plan exists per connection.

Mentees share reflections tagged Practicing this step, I would like support or Ready to discuss. Mentors share encouragement. Both can read the content they deliberately share. Assessment answers, scores and journal entries are never automatically copied into a plan. Closing or completing preserves the plan history while the connection is active; revoking the connection deletes stored plans and updates. External copies cannot be recalled. No diagnoses, spiritual worth scores or streak penalties are added.

The fictional sample remains available at Mentorship → Explore sample mentor dashboard. People I mentor shows the mentor experience; My sharing shows the mentee experience. Sample changes stay in memory and never save to real accounts.

## Shared implementation and backend

Canonical UI, validation, client adapter and sample: `packages/etytomic-shared/growthPlans.js`. The website and mobile app import the same implementation through the shared dashboard; the sibling workspace supplies a facade, not another report implementation. The existing assessment, KJV scripture, branding and subscriptions are preserved. Connected release builds explicitly enable `VITE_MENTOR_GROWTH_PLANS_ENABLED`; ordinary development defaults offline/disabled for real connections.

Formal backend migration: `supabase/migrations/20270101183220_shared_mentorship_growth_plans.sql`, created using Supabase CLI 3.8.0. The old review draft now points to this canonical migration. The identical migration is deployed in isolated staging and production.

Private plan/update tables use RLS and no direct client table grants. The public RPC `mentorship_growth_plans(action,payload)` is security invoker; its narrow private service checks confirmed identity, active Auth session, accepted connection membership and the mentee's server Premium entitlement. Authorship is derived from the session. Stale versions reject concurrent writes. Connection locks serialize writes with revocation; a trigger clears plans even when an older client revokes. Account deletion cascades. Premium lapse hides plans from mentors and prevents updates; mentees retain own read/close access.

No additional service or recurring expense was added. Follow-up dates are visible in plans; plan-specific email/push reminders and automatic calendar scheduling are not implemented.

## Verification and preservation

- Paired root `node scripts/check-etytomic.mjs --browser`: 52 unit tests, both builds, six mobile browser flows and three website browser flows passed.
- Local PostgreSQL suite passed using the formal migration: consent, roles, versions, cross-account isolation, Premium lapse, revocation, deletion cascades, payload allowlisting and private grants.
- Real staging integration passed **29 checks** with four disposable verified accounts. All four were deleted; fixture users, plans and updates were verified zero. The temporary staging probe was replaced by a disabled authenticated endpoint. Results: `GROWTH-PLAN-STAGING-RESULTS.json`.
- Staging and production advisors found no new growth-plan security warnings. Private-table RLS-without-policies information is intentional deny-by-default; existing unrelated password/admin notices were not changed.
- Production counts before and after migration matched: 16 users/profiles, 12 assessments, 32 journals, zero existing connections. No existing profile, billing, saved result or journal values were rewritten by this additive migration. An optional profile-fingerprint check was rejected by automatic approval review; it was replaced with aggregate counts, and no fingerprint was collected.
- Production anonymous API request rejected with 401. Plan tables deny direct authenticated reads/inserts; public wrapper is security invoker with anonymous execute denied.
- Physical installation is verified; the owner's visual confirmation and an actual production mentor/mentee pairing remain distinct from the completed staging checks.

## Remaining publication work

Connect GitHub for `ammartin385-arch/etytomic-app`, publish the prepared source and verify the deployed website bundle and privacy policy. Once Apple permits a new version after the first release, finish the 1.0.1 listing/review using processed build 6. Do not claim a public App Store update from an upload alone, and do not cancel the first submission simply to match the website timing.

## January 1, 7:29 PM: corrected Apple resubmission

Apple issued an automated missing-EULA-description rejection for the original submission. The sole localized English (U.S.) description now includes the functional standard Apple EULA URL. Owner explicitly selected updated 1.0.1 build 6. Version/build selection, compliance and review notes were saved; Apple now shows all three items Waiting for Review, resubmitted at 7:29 PM under the same submission ID. Build 5 is no longer selected, but its archive is preserved. This supersedes the earlier next-update plan; Apple approval/public availability remain pending. Website publishing remains a separate workflow.
