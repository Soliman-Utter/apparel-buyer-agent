# Phase 12. Documentation-only conflict note: decision 4 and row 27

**Facts (verified by reading dashboard_decisions and outbox row 27, 16 Dec 2026):**
- Decision 4 (`set_body`, target row 27) was approved and applied on 12 Dec 2026 08:09 UTC. Its result reads "Email text replaced".
- Row 27 now holds the replacement text. Its `status` is `approved`, its approval code is present, and `sent_at` is null.
- Your later instruction (Phase 3, Phase 5, Phase 6 and Phase 11 decisions) placed row 27 on hold because Tamika is not independently verified.

**Conflict:** decision 4 changed row 27's text before the hold. Decision 4 is marked `done`, which conflicts with the hold.

**Precedence:** the hold takes precedence. Row 27 must not be sent, rewritten, approved, rejected, re-dated or otherwise modified without separate explicit written authorisation from Soliman.

**Not done:** row 27 was not changed. Decision 4 was not changed. This note is documentation only.

**Proposed correction (needs approval):** record in a new decision row that decision 4 conflicts with the row 27 hold, and that the hold governs. Alternatively, Soliman records it himself.
