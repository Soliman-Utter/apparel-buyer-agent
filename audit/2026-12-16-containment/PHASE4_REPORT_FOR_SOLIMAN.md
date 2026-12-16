# Phase 4 report for Soliman (16 Dec 2026)

Status: development and preparation only. **No live table, row, date, status, workflow, task, connector, prompt or credential was changed.** The Sender stays paused and unpublished. No email, LinkedIn message or credit was used. No merge to main or deployment.

Confirmed decisions are applied as **blocks in these documents only**: 10 duplicate rows, 77 unreconciled rows, Brax follow-ups, and Janie and Jack row 27 remain blocked.

## 1. Complete 146-row reconciliation
- Full table: `A_CONTACT_HISTORY_RECONCILIATION_146.csv` (row id, company, step label, history source, decision). Company names and ids only; no email addresses in the repo.
- Summary: 10 duplicate (EXCEL_DATED_CONTACT), 59 with a prior send in the sent table (SENT_HISTORY_ONLY), 77 with no history in any source (NO_HISTORY_FOUND).
- Evidence references: Excel `GlobalBuyerAcquisition_ContactHistoryExcel_2026-12-14_V1.xlsx` (id 1Y2ysUUDIA3_0iag-hjUY7W6olqdgNyJM); sent table (38 rows, 2 TEST); `buyer_replies` (5 rows); `hot_buyers` (0 rows); lead database Sheet1 and Proposed Outreach tab; `dashboard_decisions` (19 rows); `data/buyers.csv` (33 records).
- Status of the 59 SENT_HISTORY_ONLY rows: VERIFIED by the sent table, PARTIALLY VERIFIED overall, because the sent table is not reconciled to the Excel or the lead database.

## 2. The 77 rows lacking history
Full list with missing evidence: `PHASE4_UNRECONCILED_77_EVIDENCE.csv`.
- No record of a first send or contact in: the sent table, the Excel, `buyer_replies`, the lead database Sheet1 email column, or `dashboard_decisions`.
- 75 of the 77 rows have their company in `data/buyers.csv`, but only as **research records** (status `drafted` or `new`; for example, "3 drafts in n8n outbox … NOT REVIEWED"). A research record is not evidence of contact.
- 2 rows (Quelton, ids 67 and 160, both greetings) have no buyers.csv record and no other record.
- Evidence needed for each row: a dated first-send record (outbox sent status, Sender execution id, or Soliman's own sent email with date and recipient), tied to the same person and step.

## 3. Proposed Kiabi suppression record (NOT WRITTEN)
Scope and reason: company-level for the Kiabi Bangladesh sourcing office. Applies to the domain kiabiasia.com only (see the open question below).

```
suppression_id:     <generated at insert; not generated now>
scope:              DOMAIN
value:              kiabiasia.com
reason:             NOT_INTERESTED
source_evidence:    buyer_replies row id 4, received 2026-12-15T05:31:16Z,
                    from the Kiabi Bangladesh country leader (email on file),
                    category NOT_INTERESTED. Reply states the office has 50 sourcing staff
                    and does not need additional sourcing support.
effective_from:     2026-12-15T05:31:16Z
expires_at:         none (permanent) - PROPOSED, Soliman to confirm
set_by:             PENDING Soliman approval
active:             true
supersedes_id:      none
```

Outbound history for the same domain (for the record, not part of the suppression):
- 28 Nov 2026: LinkedIn connection request, sent by Soliman (outreach tab: "SENT", confirmed by Soliman).
- 30 Nov 2026 10:30 Dhaka: Email 1 via n8n Sender (execution 707, success).
- 15 Dec 2026: an outbound row `reply-not-interested` for kiabiasia.com is marked `sent` in the sent table. Its approval record is not found. **UNRESOLVED.**
- 15 Dec 2026 11:00 Dhaka: a follow-up from Soliman appears quoted in the reply thread. It is not in the sent table. **UNRESOLVED.**

Open questions before applying:
1. Should suppression also cover the parent (kiabi.com, purchasing via ITFAS Hong Kong)? The lead database says the Kiabi purchasing entity is ITFAS (Hong Kong). The decline came from the Bangladesh office only.
2. Whether the 15 Dec `reply-not-interested` send was intended and approved, and by whom.

## 4. Brax reply context and blocked rows
- 14 Dec 2026: Manfred Wienken replied "yes, it does. But why are you asking?" (`buyer_replies` row 3 is dated 14 Dec 17:10 UTC, category OTHER).
- The sent table records a reply row `brax.com reply-why-asking`, marked sent on 14 Dec. The buyers.csv record says Soliman answered on 14 Dec 18:00 UTC. The lead database still says "Draft proposed – NOT SENT". **Three sources disagree on Brax's state (CONFLICT).**
- Brax follow-ups stay blocked until you respond personally to Manfred Wienken (your instruction).
- Brax rows in the outbox: 3 drafts (status `draft`) and Brax is not among the 146 approved rows. These drafts must not be approved.

## 5. Janie and Jack row 27: history and verification gap
- Row 27 is `approved`, step label `reply-out_of_office`, scheduled for 22 Dec 2026. Its body was changed by a dashboard decision on 12 Dec ("Smoother wording for Lily's reply"). The decision status shows "done". Your instruction is to keep row 27 on hold.
- History: first email sent 10 Dec 2026 (sent table row 18). Lily Mui's auto-reply (10 Dec) says she is on medical leave until 18 Dec and directs follow-ups to **Tamika**. No Tamika contact is recorded anywhere.
- Contact verification gap: buyers.csv lists lily_mui@janieandjack.com as `valid`, but the title recorded there is "Production Manager (LinkedIn headline: Manager, Global Sourcing and Production)". The buyers.csv record was created 9 Dec with no independent verification of the title. **Verification NOT VERIFIED.**
- The five approved Janie and Jack rows (27, 121, 132, 173, 200) remain blocked. Row 27 stays on hold.

## 6. Company-name mapping
See `PHASE4_COMPANY_NAME_MAPPING_PROPOSAL.md`.
- Strong matches to propose (15 groups), including DXL / Destination XL Group (rows 80, 81, 174, 201; email domain dxlg.com).
- Probable matches needing your decision (5 groups): PME Legend, Quince (single), Jigsaw, Seasalt Cornwall, Molis & Co.
- Not merged: SDV Partners vs SDV (different domains), and all single-domain companies.
- **No merge has been applied.** Limit counts in `H_LIMIT_IMPACT_146.md` are a lower bound until you approve.

## 7. Results of the three read-only source checks
Authorised: `dashboard_decisions`, Buyer Lead Database, `data/buyers.csv`. All read only.

### 7a. dashboard_decisions (19 rows, read)
- Applied decisions (status `done`): reject rows 9, 10 (Molo and Paul Fredrick old versions), 6, 7, 8, 55, 63, 65, 73, 74 (waiting), 133 and 112 (Cotton Traders), 29, 32, 41, 50, 35, 44, 38, 47, 19, 33, 42, 30, 48, 45, 36, 51, 39, 23, 26, 20 (old Christmas-week rows).
- **Approved but NOT applied (`manual`, status `approved`, "Claude will apply in next session")**:
  - Decision 6: Sender fix (the overdue-row fix). Not applied; live Sender still paused.
  - Decision 10: move Christmas-week follow-ups to early January. Not applied.
  - Decision 11: Sender runs only in buyers' sending hours. Not applied.
  - Decision 12: New Year line in January follow-ups. Not applied.
  These are **live changes awaiting your separate approval**, and the Sender must remain paused.
- Decision 16 is `waiting` (reject a copy of Mela's email). Not applied.
- Decision 4 (row 27 wording) is marked `done`, although you have since instructed that row 27 be held. **CONFLICT** between the dashboard state and your instruction. Not changed by me.
- Decision 17 lists row 20 (Mon 18 Jan) as rejected; row 20 is not in the 146 approved rows, which is consistent.

### 7b. Buyer Lead Database (read)
- Tabs: Sheet1 (66 company rows), Proposed Outreach (71 rows), Factory Network, Outstanding Documents, Buyer Factory Files, Review Findings.
- Sheet1 records earlier contact for companies not in the Excel: Lucy & Yak, Wax London and Universal Works (Email 1 on 17 and 18 Nov 2026); Kiabi (Email 1 30 Nov, LinkedIn 28 Nov); Tape à l'oeil, KiK, Mark's, Takko, Perry Ellis, G-III (LinkedIn requests or emails 28–30 Nov).
- Sheet1 gives no contact for the 77 unreconciled rows' companies (no Sheet1 contact matches their domains). Brax and KÜBLER appear in Sheet1 as "not sent".
- Proposed Outreach: 71 rows, mostly "PROPOSED – NOT SENT" or "ON HOLD". It records a Kiabi LinkedIn request and Email 1 as sent.
- **Coverage: Sheet1 and Proposed Outreach read in full. Other tabs NOT READ.**

### 7c. data/buyers.csv (32 records, read)
- 75 of the 77 unreconciled rows have companies here as research records. Not contact evidence.
- Records that disagree with other sources: Brax (buyers.csv "replied"; lead DB "not sent"); Janie and Jack (buyers.csv `valid` email, title not verified).
- `data/do-not-contact.csv` remains header only.

## 8. Remaining production blockers
1. Sender remains paused and unpublished (correct). It needs the gate integrated, `buyer_approvals` and `buyer_suppression` live, and the overdue nodes replaced. None is approved.
2. 10 duplicate rows blocked; 77 unreconciled rows blocked (evidence required).
3. Suppression not complete: `do-not-contact.csv` empty; Kiabi record not written (needs your approval and the open questions in section 3).
4. Brax conflict across three sources; follow-ups blocked until you respond.
5. Janie and Jack row 27: contact not verified; Tamika unknown.
6. Dashboard decisions 6, 10, 11, 12 approved but not applied; decision 4 conflicts with the row 27 hold.
7. Company merges not approved; limit counts are a lower bound.
8. Buyer task permissions (research and daily) unchanged; both still have send-capable connectors and the push-to-main path.
9. Buyer zones not verified for any row; the gate blocks rows without a zone.
10. Excel is incomplete and partly out of date; the lead database and sent table disagree with it.
11. n8n end-to-end test not run (needs a copy; not authorised).
12. ChatGPT reviewer still unavailable (502).

## 9. Permissions, tables and integration test plan (preparation only)
- Buyer-task permission-reduction plan: `D_E_BUYER_TASK_PERMISSIONS_AND_PLAN.md`.
- `buyer_approvals` and `buyer_suppression` schemas: `B_APPROVAL_AND_SUPPRESSION_SCHEMAS.md`. No table created.
- Integration test plan (preparation): (1) copy the outbox and history tables into a test project; (2) run the gate workflow in a copy with the Sender node disabled; (3) feed in the 146 rows plus the 10 duplicate and 77 unreconciled rows; (4) assert zero SEND; (5) add approvals for a single known row and assert SEND only if all checks pass; (6) run the overdue, pause and retry cases; (7) assert the audit log. Not run. Needs your approval to create a test copy.

## 10. Approvals requested
1. Keep the 10 duplicate and 77 unreconciled rows blocked (confirmed).
2. Kiabi: approve record scope (kiabiasia.com only, or also kiabi.com and the ITFAS entity), and whether the 15 Dec outbound `reply-not-interested` send was intended.
3. Brax: respond to Manfred Wienken personally; confirm follow-ups stay stopped.
4. Janie and Jack row 27: confirm hold; provide a verified contact (and whether Tamika should be contacted).
5. Decisions 6, 10, 11, 12: approve, reject, or re-send each for separate implementation.
6. Company merges in `PHASE4_COMPANY_NAME_MAPPING_PROPOSAL.md`, section A (approve) and section B (decide).
7. Create the empty `buyer_approvals` and `buyer_suppression` tables (schemas in B).
8. Approve a test copy for the integration plan.
9. Permission changes to both buyer tasks (`D_E_BUYER_TASK_PERMISSIONS_AND_PLAN.md`).
