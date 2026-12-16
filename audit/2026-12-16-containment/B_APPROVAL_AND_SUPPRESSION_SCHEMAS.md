# B. Proposed schemas: buyer_approvals and buyer_suppression (16 Dec 2026)

Status: PROPOSED. **No live table has been created or changed.** Creating these tables needs Soliman's separate approval.

## Common audit fields (both tables)
| Field | Type | Rule |
|---|---|---|
| `record_id` | UUID v4, unique | Generated at insert. Never reused. |
| `created_at` | ISO 8601 UTC | Set once. |
| `created_by` | text | Must be the approver allowlist identity or `system:<workflow>`. |
| `updated_at` | ISO 8601 UTC | Changed only by a new history row (see `buyer_change_log`). |
| `source_evidence` | text, required | URL, row id, or chat message reference. Must exist. |
| `schema_version` | integer | Starts at 1. |

Change history is append-only. No row is edited in place. A change writes a new row that points to the previous `record_id`.

## buyer_approvals
One row per approval event. Only Soliman, using `soliman@uttersourcing.com`, may write an approval (decision 2, 16 Dec 2026).

| Field | Type | Rule |
|---|---|---|
| `approval_id` | UUID, unique | Primary key. |
| `outbox_row_id` | text | The n8n outbox row id. |
| `approve_batch` | text, 32 chars `[A-Za-z0-9]` | Must match the row's code at approval time. |
| `approver_email` | text | Must equal `soliman@uttersourcing.com` (allowlist). |
| `approved_at` | ISO 8601 UTC | Time of the approval. |
| `content_sha256` | hex, 64 chars | Hash of `to_email`, `subject`, `body_text`, `step`. |
| `subject` | text | Stored for audit. |
| `decision` | enum | `APPROVED`, `REVOKED`, `REVIEW_REQUIRED`. |
| `supersedes_approval_id` | UUID, nullable | Set when a later approval replaces an earlier one. |
| `invalidated_at` | ISO 8601 UTC, nullable | Set automatically when `content_sha256` no longer matches the current row. |
| `invalidation_reason` | text, nullable | e.g. `CONTENT CHANGED AFTER APPROVAL`. |

Rules enforced by the Sender, not the table:
- An approval is current only if `decision=APPROVED`, `invalidated_at` is empty, and the current row hash equals `content_sha256`.
- A `status=approved` row with no current approval record is not sendable.
- Re-dating an overdue row creates a new approval. It never reuses the old one.

## buyer_suppression
Central list. The Sender and every other workflow read this table before any send.

| Field | Type | Rule |
|---|---|---|
| `suppression_id` | UUID, unique | Primary key. |
| `scope` | enum | `EMAIL`, `DOMAIN`, `COMPANY_KEY`. |
| `value` | text | Normalised: lowercase email, domain without `www.`, company key per `company_key()`. |
| `reason` | enum | `OPT_OUT`, `NOT_INTERESTED`, `BOUNCE`, `GENUINE_REPLY_STOP`, `LEGAL_HOLD`, `MANUAL_EXCLUSION`. |
| `source_evidence` | text, required | Reply id, URL, or message reference. |
| `effective_from` | ISO 8601 UTC | Must not be in the future for an active block. |
| `expires_at` | ISO 8601 UTC, nullable | Empty means permanent. |
| `set_by` | text | Allowlist identity. |
| `active` | boolean | Changed only by a new row with `supersedes_id`. |
| `supersedes_id` | UUID, nullable | Used to lift a block with evidence. Never deleted. |

Rules:
- A missing or unverified suppression source blocks all sends (fail closed).
- Suppression applies across all campaigns and workflows, not only the Sender.
- A genuine reply sets a `GENUINE_REPLY_STOP` on the buyer's company and cancels follow-ups.

## Proposed entries (not written; need Soliman's approval)
- `DOMAIN` `kiabiasia.com`, reason `NOT_INTERESTED`, evidence: reply row 4 (15 Dec 2026).
- `COMPANY_KEY` for Brax, reason `GENUINE_REPLY_STOP`, evidence: reply row 3 (14 Dec 2026). Subject to Soliman's decision.

## Verification steps before go-live
1. Create the tables as empty tables (after approval).
2. Insert nothing automatically.
3. Test the Sender's reads against a copy of the tables, not live data.
