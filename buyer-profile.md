# Buyer Profile (ICP) — edit this file, the agent reads it every run

## About us (the seller) — FILL IN
- Company name: Utter Sourcing
- Country / city: Dhaka, Bangladesh (House#768, Road#10, Avenue#6, Mirpur DOHS)
- Website: https://www.uttersourcing.com
- Sender name & title: Soliman Hossin, Managing Partner
- Certifications: <e.g. BSCI, WRAP, OEKO-TEX, GOTS, ISO 9001, Sedex>
- Capacity: <e.g. 300,000 pcs/month>
- MOQ: <e.g. 1,000 pcs per style / 500 per color>
- Lead time: <e.g. 60–75 days after PP approval>
- Proof points: <e.g. "supply 3 EU uniform brands since 2019", in-house wash plant, laser finishing>

## Products we sell
1. Woven: shirts, blouses, chinos, cargo, trousers
2. Denim: jeans, jackets, shorts, skirts (incl. washes/laser finishing)
3. Bottoms: trousers, shorts, joggers (woven)
4. Kidswear: woven and denim for kids/baby
5. Workwear & uniforms: work trousers, coveralls, hi-vis, corporate/hospitality/school uniforms

## Target markets (priority order)
1. USA, Canada
2. Germany, UK, France, Netherlands, Spain, Italy, Nordics (SE, DK, NO, FI), Poland
3. Japan, South Korea

## Target company types
- Fashion / denim brands that outsource production (private label or own brand)
- Retailers & department stores with private-label programs
- Kidswear brands and retailers
- Workwear brands, uniform suppliers, corporate-wear / PPE distributors
- Importers, wholesalers, sourcing agents, trading houses (esp. Japan/Korea)

Size filter: 20–5,000 employees (or revenue ≥ $5M). Skip giant retailers that only buy through
buying offices unless we find a named sourcing contact.

## Exclude
- Other manufacturers / factories in Asia (competitors), unless they are a trading/sourcing office in the target market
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
- Product fit (sells woven/denim/bottoms/kids/workwear): 0–30
- Market fit (target country): 0–15
- Size fit: 0–15
- Contact quality (verified email, right title): 0–20
- Active buying signal (dated, with source): 0–20
Only keep score ≥ 60. Tier A ≥ 80, Tier B 60–79.
