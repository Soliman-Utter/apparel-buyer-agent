# Buyer Profile (ICP) — edit this file, the agent reads it every run

## About us (the seller) — from Soliman's saved Utter Sourcing rules
- Company: Utter Sourcing, Dhaka, Bangladesh (House#768, Road#10, Avenue#6, Mirpur DOHS) · www.uttersourcing.com
- Sender: Soliman Hossin, Managing Partner
- **Use this wording:** "Utter Sourcing is an apparel sourcing and production partner based in Dhaka,
  Bangladesh. It coordinates woven-garment production through partner factories in Bangladesh, and
  its China office supports fabric sourcing, fabric development and quality control."
- Utter does **not** own factories. Never imply ownership or that every factory makes every product.
  Never call Utter a "buying house" or a US importer of record.

## NEVER claim or imply (no documents on file)
Certifications or compliance status (BSCI/amfori, OEKO-TEX, SMETA/Sedex, WRAP, Accord/RSC, GOTS,
organic/recycled standards), capacity, MOQ, lead time, prices, denim washing, padding, lining,
ripstop, canvas. No generic claims ("high quality", "competitive price", "reliable partner",
"one-stop solution", "trusted by leading brands"). If a buyer asks about any of these →
[SOLIMAN TO CONFIRM: ...]. Update this section only when Soliman gives current documents/facts.

## Confirmed categories (the ONLY ones that may be offered)
1. Denim jeans and bottoms (no washing-led claims)
2. Chino and twill trousers (incl. twill work/uniform trousers — never canvas or ripstop)
3. Corduroy garments
4. Woven jackets (no padded or lined jackets)
5. Women's woven garments (no dresses)
6. Children's woven garments
Not offered: men's woven shirts (not a priority), woven dresses, knitwear, activewear.

## Target markets (priority order)
1. USA, Canada
2. Germany, UK, France, Netherlands, Spain, Italy, Nordics (SE, DK, NO, FI), Poland
3. Japan, South Korea

## Target company types
- Denim, casual and fashion brands that outsource woven production (own brand or private label)
- Retailers & department stores with private-label woven programs
- Kidswear brands and retailers (woven)
- Workwear / uniform companies ONLY for twill or chino trousers (skip canvas/ripstop/hi-vis-led ranges)
- Importers, wholesalers, trading houses (esp. Japan/Korea)

Size filter: 20–5,000 employees (or revenue ≥ $5M). Skip giant retailers that only buy through
buying offices unless we find a named sourcing contact.

## Exclude
- Other sourcing agents or factories; knit-only, activewear, swimwear, lingerie, footwear/accessories-only
- Luxury houses with in-house EU production; buyers whose range depends on unconfirmed capabilities
  (canvas workwear, washing-led denim, padded/lined outerwear, dresses)
- Print-on-demand, dropshipping, single-person Etsy shops
- Companies in `data/do-not-contact.csv`
- Anyone already in `data/buyers.csv` (dedupe by domain + email)

## Decision-maker titles (priority order)
1. Head / Director / VP of Sourcing, Sourcing Manager, Strategic Sourcing
2. Production Manager, Head of Production, Supply Chain Manager
3. Buyer / Senior Buyer (Denim, Bottoms, Kidswear, Workwear, Menswear, Womenswear)
4. Product Development Manager, Technical Manager
5. Procurement Manager / Purchasing Manager (uniforms, workwear)
6. Merchandising Manager / Category Manager
7. Founder / Owner / CEO (only for companies < 100 employees)

## Buying signals (raise the score)
- Hiring sourcing / production / buyer roles now (job postings)
- Diversifying away from China (tariff news, "nearshoring", "new supplier" posts)
- New collection, new store openings, new uniform contract won, funding round
- Imports woven/denim from Asia already (import records, "Made in Bangladesh/Pakistan/Vietnam" on product pages)

## Scoring (0–100)
- Product fit (share of range in the 6 confirmed categories; unconfirmed capabilities don't count): 0–30
- Market fit (target country): 0–15
- Size fit: 0–15
- Contact quality (verified email, right title): 0–20
- Active buying signal (dated, with source): 0–20
Only keep score ≥ 60. Tier A ≥ 80, Tier B 60–79.
