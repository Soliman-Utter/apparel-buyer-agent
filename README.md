# Apparel Buyer Agent (Utter Sourcing)

Claude Code agent that finds real buyers for woven, denim, bottoms, kidswear and workwear/uniforms
in USA/Canada, EU/UK and Japan/Korea. It verifies their emails and writes personalized outreach.

## Use
Open this folder in Claude Code, then:

    /find-buyers workwear & uniforms | USA, Canada | 20 | credits=40
    /find-buyers denim brands | Germany, UK, Netherlands | 15
    /find-buyers kidswear | Japan, South Korea | 10
    /follow-up
    /hot-buyers     (buyers who agreed / asked for details / sent their details)
    /daily-run      (what the scheduled job runs every weekday)

## Flow
1. buyer-researcher: finds companies (Apollo, Snov.io, trade-show lists) and adds dated buying signals
2. contact-finder: finds sourcing, production and buyer contacts and verifies their emails
3. outreach-writer: writes email 1 and 2 follow-ups, then adds them to the n8n `buyer_outreach_outbox` table as `draft`
4. **You** change rows to `approved`. The n8n Sender sends them on weekdays (max 5 every 30 min) with your signature.
5. n8n Reply Watcher alerts you to replies and cancels that buyer's follow-ups.

## What emails may say
Only what Soliman's saved Utter Sourcing rules allow (see buyer-profile.md): no certifications,
capacity, MOQ, lead time or prices until Soliman adds current documents there.

## Automatic mode
- **n8n Reply Watcher** (always on): Claude reads every buyer reply. Hot buyers go to the
  `hot_buyers` table and you get a "🔥 HOT BUYER" email straight away.
- **Claude Code scheduled task** (weekdays): runs `/daily-run`. It finds new buyers, adds drafts to
  `buyer_outreach_outbox` as `draft`, writes the hot-buyer report and pushes everything here.
- **You**: open the Claude page **Buyer Email Approvals** (https://claude.ai/artifact/SdCBudPEbZme53UH3ePUJH), tick emails, tap Approve. Also every day at 11:07 (Dhaka) you get an "Approve N buyer email(s)" email. Tap *Review & approve* on your phone or computer, tick the emails, then tap Approve. The Sender emails them between 10:00 and 11:30, Monday to Friday, in the buyer's
  own time zone (if you approve after the window, it goes out at the next Sender run).
