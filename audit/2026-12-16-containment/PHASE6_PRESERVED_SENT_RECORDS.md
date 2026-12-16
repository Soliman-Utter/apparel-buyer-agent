# Phase 6. Preserved records (verbatim copies, 16 Dec 2026)

Copied from live outbox reads on 16 Dec 2026. Read-only. The live rows are **unchanged**.
Recipient email addresses are omitted; each row is identified by id and company.

## Row 169 (Kiabi, reply-not-interested)
- status: sent
- sent_at: 2026-12-15T07:30:01.941Z
- send_after: 2026-12-15T07:24:00.000Z
- approve_batch: (empty)
- subject: Re: Bangladesh woven bottoms and denim
- body_text (verbatim):

```
Dear Mr Arif,

Thank you for your kind reply and for telling me about your team. Fifteen years and a team of fifty is a strong setup, and I fully understand that you don't need more sourcing support.

I would like to share two things in case they are useful later. We are working on setting up our own garment production in Bangladesh, and once it is ready you can count us as a direct manufacturer. My partner in China also runs a corduroy and denim fabric mill, so if you ever need fabric, you can work with us as a direct mill.

I hope we can stay in touch, and I wish you and your team a good end to the year.
```

- note (verbatim): "Reply to Arif's answer of 15 Dec 05:29 UTC (no extra sourcing support needed). Wording written by Claude in Claude Duet and approved by Soliman 15 Dec 2026 07:21 UTC (option 2: send through outbox like the Brax reply). Sending from [business mailbox, redacted]. No signature in body; closing Best regards, Soliman dropped because the Sender signature starts with Best regards. Kiabi rows 11 and 70 are replied; no other Kiabi follow ups queued."

Note: the live note contained the business mailbox address; it is redacted here as [business mailbox, redacted] because repo files carry ids and company names only.

## Row 134 (Brax, reply-why-asking)
- status: sent
- sent_at: 2026-12-14T18:00:01.763Z
- send_after: 2026-12-14T17:56:00.000Z
- approve_batch: (empty)
- subject: Re: Raphaela trousers
- body_text (verbatim):

```
Hi Manfred,

Thank you for the quick answer, and it is a fair question. I should have been clearer.

We produce woven trousers through our partner factories in Bangladesh, and our China office handles fabric sourcing and quality control. I am asking because I would like Utter Sourcing to be considered as a full package supplier for Raphaela and Brax pants.

If it helps, we can make a sample of one of your current styles, so you can check the fit, make and price against what you use now. Which style would be best to start with?
```

- note (verbatim): "Reply to Manfred's answer of 14 Dec 17:09 UTC (yes, it does. But why are you asking?). Wording written by Claude in Claude Duet and approved by Soliman 14 Dec 2026 17:55 UTC: queue for now, no wait. Sending from [business mailbox, redacted]. No signature in body, Sender adds it. Brax follow up rows 32, 33, 114, 122 are cancelled_buyer_replied and must stay that way."

Note: rows 32 and 33 are `rejected` and rows 114 and 122 are `cancelled_buyer_replied` in the live read; the note's wording predates decision 17.

## Row 70 (Kiabi, Email 2 follow-up)
- status: replied
- sent_at: 2026-12-15T05:00:04.938Z
- send_after: 2026-12-15T04:35:00.000Z
- approve_batch: (empty)
- body_text (verbatim):

```
Hi Arif,

I'm following up on my note from the end of November about denim and woven bottoms.

Rather than send general information, I wanted to ask whether there is a woven category where another sourcing option would be useful for your team.

Is there a category you'd like me to focus on?
```

- note (verbatim, abridged to the approval claim): "Approved by Soliman 13 Dec 2026 15:05 Dhaka (decision 6). ... 2nd email of max 4 (1st sent 30 Nov, row 11)."

## Row 11 (Kiabi, Email 1)
- status: replied
- sent_at: 2026-11-30T04:30:01.857Z
- approve_batch: (empty)
- note: "APPROVED – final wording approved by ChatGPT and Soliman 28 Nov 2026 (sheet Proposed Outreach row 54). Send Mon 30 Nov 10:30 Dhaka (04:30 UTC)."

## Janie and Jack rows still approved with no approval code (live read, 16 Dec 2026)
| Row | Step | Status | send_after (UTC) | approve_batch | updatedAt |
|---|---|---|---|---|---|
| 27 | reply-out_of_office | approved | 2026-12-22 18:14 | present (oh8t…) | 2026-12-12 08:09:07 |
| 121 | step 2 January copy | approved | 2027-01-05 19:03 | **empty** | 2026-12-14 12:20:00 |
| 132 | step 3 January copy | approved | 2027-01-18 18:29 | **empty** | 2026-12-14 12:20:00 |
| 173 | step 3 "BUYER HOLIDAY MOVE" | approved | 2027-01-20 18:29 | **empty** | 2026-12-15 08:11:32 |
| 200 | step 3 "WORDING FIX" | approved | 2027-01-20 18:29 | **empty** | 2026-12-15 09:10:04 |

**Correction:** the Phase 5 summary said rows 132, 173 and 200 carry approval codes. The live read shows **none of them has an approval code.** Only row 27 has one.
