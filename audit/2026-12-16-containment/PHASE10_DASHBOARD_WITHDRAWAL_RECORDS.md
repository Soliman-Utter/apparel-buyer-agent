# Phase 10. Dashboard decisions 6 and 10: withdrawal records (NOT applied)

Full wording is in `PHASE9_DASHBOARD_RECORDS_6_10.md`. Unchanged in this phase.

- **Decision 6 (manual, approved, 12 Dec):** proposed status `withdrawn`. Note: superseded by the review_required spec. Live effect on rows or workflows: none.
- **Decision 10 (manual, approved, 12 Dec):** proposed status `withdrawn`. Note: not reapplied; existing January copies under review. Live effect: none.

**Status values.** `withdrawn` is not in the documented dashboard vocabulary (`buyer-crm-dashboard/src/types.ts` lists `item_status` values for outbox items, and decision statuses are set in `dashboard_decisions`). **Your decision is needed** on the exact status value for a withdrawn decision. Until it is confirmed, the record is not written.

Decision 11 remains a prerequisite only. Decision 12: nine unverified January rows stay blocked.
