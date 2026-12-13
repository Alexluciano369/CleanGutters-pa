# Project memory

## Product intent & audience

- Google Ads landing page for **CleanGutters**, a gutter cleaning/services business
- Targets homeowners near **North Wales, Pennsylvania**
- Goals: lead capture, lead routing, and conversion tracking
- Live domain: **cleangutters-pa.com**, deployed via **Netlify**
- Source of truth repo: **Alexluciano369/CleanGutters-pa** on GitHub

## Brand personality & voice

- Local, trustworthy, straightforward home-services tone
- Promotional urgency used seasonally (e.g., limited-time offers) — deadlines are time-sensitive and need removal once expired

## Visual design & UX direction

- **vite-react** + **TypeScript** (typecheck part of validation loop); ~96 files in repo
- Page structure includes multiple placement zones:
  - Top announcement bar
  - Offer banner
  - Estimate form
  - Offer portal card
- Seasonal/offer copy may appear in several zones simultaneously; edits must cover all instances

## Decisions, constraints & rationale

- **Project state was reset to GitHub commit `6770945`** (exact byte-for-byte replacement, no edits). Any changes made before that reset that aren't in the commit no longer exist in the working files.
- The commit includes the Dec 1 form-reliability fix: leads save even if the notification email fails. The live backend already runs this code, so no redeploy needed for that.
- A local `.env` file (database connection settings) is kept outside the repo and preserved across resets — never commit or expose its values.
- When removing expired promotional deadlines, remove only the date wording and keep underlying offers/prices intact.
- Assistant cannot publish or redeploy; publishing must be triggered by the user via Bolt (or Netlify). Build/typecheck must pass before handoff.
- After publishing, live-site verification can confirm deployed copy changes.

## Open questions & assumptions

- Assumes offers remain valid after their stated deadlines are removed; no replacement date requested.
- No authoritative `.bolt/prompt` provided; all context is inferred from conversation turns.
- Unclear whether the user wants further local edits after the reset or intends to work directly from the commit state.