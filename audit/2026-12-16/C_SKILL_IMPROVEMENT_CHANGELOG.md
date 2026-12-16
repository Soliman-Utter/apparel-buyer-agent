# C. Skill improvement changelog

Date: 16 Dec 2026

## Skill inventory (names as listed in this session)

| Audit skill | Skill name found | Status |
|---|---|---|
| 01 Active Buying Signal Research | `utter-active-buying-signal-research` | Found. Content not reviewed in this pass |
| 02 Global Buyer Finder | `global-buyer-finder` | Found. Content not reviewed |
| 03 Decision-Maker Finder | `buyer-decision-maker-finder` | Found. Content not reviewed |
| 04 Buyer Opening Analysis | — | **Not found.** Logged as a gap |
| 05 Product Opportunity | `garment-product-opportunity-finder` | Found. Content not reviewed |
| 06 Outreach Drafting | `personalized-buyer-outreach-writer` | Found. Content not reviewed |
| 07 Buyer Reply Analysis | `buyer-reply-negotiation-assistant` | Found. Content not reviewed |
| 08 Lead Portfolio Audit | `crm-follow-up-manager` (closest match) | Found, not confirmed as the same scope |

Other related Drive files: `SkillUpdates_Batch_2026-12-15_V1/V2/V3.md` (newest is V3, 15 Dec). **Not reviewed in this pass.** It is the most recent skill-change register and should be read before any skill is changed.

## Why no skill was edited
- Skills are held outside this repo, so they could not be diffed or versioned here.
- Editing a skill would change live behaviour for every run. The brief asks for proposals, and the skill files are not in the dev branch.
- Consistency across the 8 skills could not be proven without reading them.

## Changes made in this audit (repo only, dev branch)

| ID | Date | Change | Reason | Test result |
|---|---|---|---|---|
| CH-001 | 16 Dec | Added `.gitignore` (`__pycache__/`, `*.pyc`). Untracked `scripts/__pycache__/send_slot.cpython-313.pyc` | Compiled files were committed | Repo status clean of `.pyc` |
| CH-002 | 16 Dec | `scripts/send_slot.py`: added `check_rows()`. `check` now (a) flags times outside 10:00–11:29 buyer local, (b) normalises step labels (`Email 2` → `2`) and flags unknown labels instead of skipping them, (c) flags missing time zone or country, (d) flags countries with no holiday list, (e) reports unknown holiday years as a problem instead of crashing | Verified defects F-08 | 19 of 19 unit tests pass (see I) |
| CH-003 | 16 Dec | Added `tests/test_send_slot.py` (standard library, 19 tests) | Regression coverage for CH-002 and holiday logic | PASS |
| CH-004 | 16 Dec | Added this audit package under `audit/2026-12-16/` | Required deliverables | Documents only |

No CLAUDE.md, buyer-profile.md, agent or command file was changed. No live workflow, table or task was changed.

## Proposed next changes (need approval)
- P-01: Change the Sender to read a status-based hold and a suppression table, instead of the hard-coded ID list (see G).
- P-02: Make the Sender call holiday and window checks before each send (see G).
- P-03: Normalise step labels in the outbox to `1`, `2`, `3`, `greeting`, `reply`.
- P-04: Add a skill-04 definition, or confirm that its duties are covered by another skill.
- P-05: Reconcile the skill set with `SkillUpdates_Batch_2026-12-15_V3`.
