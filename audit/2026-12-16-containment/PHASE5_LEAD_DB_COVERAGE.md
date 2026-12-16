# Phase 5. Buyer Lead Database: source coverage (16 Dec 2026)

Read-only. Spreadsheet id as used in earlier phases. No writes.

| Tab | Read | Rows read | Contains contact history for the 146 rows | Approvals | Replies | Exclusions / suppression | Notes |
|---|---|---|---|---|---|---|---|
| Sheet1 | Full | 66 | Partial: company status notes only; some entries stale ("NOT SENT") | No | No | Kiabi and Brax notes | Stale after 14 Dec |
| Proposed Outreach | Full | 71 | Partial: planned dates, "PROPOSED" or "SENT" notes | No | No | No | Stale after 14 Dec |
| Review Findings | Full (A1:H60) | 37 findings (F01–F37) | No | No | No | F20: Kappahl and Boden excluded (not in the 146) | F36 notes the n8n connection (read access verified; write not tested) |
| Outstanding Documents | Full (A1:J60) | Factory document list | No | No | No | No | Factory documents are INTERNAL ONLY |
| Buyer Factory Files | Full (A1:J60) | Per-buyer factory matches | No | No | No | No | Not a contact source |
| Factory Network | Full (A1:Z200) | Factories F1–F6 | No | No | No | "Avoid pitching this factory to its existing buyers" lists existing clients not in the pipeline | F5 Simba: do not contact (commercially confidential) |

## Result
- **Coverage:** all six tabs are now read. Nothing in the last four tabs is contact history, an approval, a reply, or an exclusion for the 146 rows.
- **Inaccessible data:** none for these tabs. The n8n data tables were read through their own tools, not through this sheet.
- **Limit:** the sheet is a planning record. It is not evidence of contact history on its own. Its "PROPOSED" and "SENT" entries have not all been reconciled to the outbox.
