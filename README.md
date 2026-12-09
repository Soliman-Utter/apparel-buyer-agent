# Apparel Buyer Agent (Utter Sourcing)

Claude Code agent that finds real buyers for woven, denim, bottoms, kidswear and workwear/uniforms
in USA/Canada, EU/UK and Japan/Korea. It verifies their emails and writes personalized outreach.

## Use
Open this folder in Claude Code, then:

    /find-buyers workwear & uniforms | USA, Canada | 20 | credits=40
    /find-buyers denim brands | Germany, UK, Netherlands | 15
    /find-buyers kidswear | Japan, South Korea | 10
    /follow-up

## Flow
1. buyer-researcher: finds companies (Apollo, Snov.io, trade-show lists) and adds dated buying signals
2. contact-finder: finds sourcing, production and buyer contacts and verifies their emails
3. outreach-writer: writes email 1 and 2 follow-ups, then adds them to the n8n `buyer_outreach_outbox` table as `draft`
4. **You** change rows to `approved`. The n8n Sender sends them on weekdays (max 5 every 30 min) with your signature.
5. n8n Reply Watcher alerts you to replies and cancels that buyer's follow-ups.

## Before the first real run
Fill in certifications, capacity, MOQ, lead time and proof points in `buyer-profile.md`.
The agent will not make these up, so emails are weaker without them.
