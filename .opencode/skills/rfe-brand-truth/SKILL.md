---
name: rfe-brand-truth
description: Authoritative single source of truth for RFE Foam Equipment — strictly separated into LIVE public specs/pricing, INTERNAL quoting & battlecard math, and HOLD compliance guardrails. Load before quoting, writing copy, designing UI, researching competitors, or auditing any asset.
---

# RFE Brand Truth

**Brand and publication rules updated December 24, 2026.** Applies to the website, companion app and customer communications.

**Purpose:** One authoritative ledger for every RFE public claim, internal quote calculation, and compliance guardrail. If any asset contradicts this file, the asset is wrong until this file is updated with evidence.

**When to load:** Before quoting a price, writing copy, designing UI, researching competitors, auditing any RFE asset, or pushing anything to `main`.

**Reference material**

Check the dated owner decisions below before using an older study. Some external research files may be unavailable in a standalone checkout.

| Source | What it verifies |
|---|---|
| `RFESITEANDRESEARCH/agents/marketing-team/OFFER-FACTS.md` | LIVE/VERIFY/HOLD/NEVER claim ledger for products, service, warranty, company facts |
| `RFESITEANDRESEARCH/MARKET RESEARCH/rig-package-matrix.csv` | 90-row competitor rig package study, captured 2026-12-07 |
| `RFESITEANDRESEARCH/agents/MARKET RESEARCH/competitor-matrix.csv` | 25 companies × 15 columns |
| `RFESITEANDRESEARCH/agents/research/sprayez-rig-packages.md` | All 16 SprayEZ packages, platform specs, warranty fine print |
| `RFESITEANDRESEARCH/agents/research/sprayez-rig-details.json` | Raw scraped body text for all 16 SprayEZ rig pages |
| `RFESITEANDRESEARCH/agents/marketing-team/COMPLIANCE.md` | Evidence tags, claim gates, comparative-advertising, platform policy |
| `RFESITEANDRESEARCH/agents/marketing-team/BRAND-VOICE.md` | Voice pillars, tone by channel, headline and CTA formulas |

Never invent prices, specs, warranties, APRs, SLAs or testimonials. Use [REQUEST WRITTEN QUOTE] or [CONFIRM WITH SHOP FLOOR] in internal drafts. In the interface, offer “Get a written quote” or omit an unconfirmed specification.

---

## Section 1: Truth Tiers & Precedence

| Tier | Name | Rule |
|---|---|---|
| **Tier 1** | **LIVE** | Safe for public website, ads, brochures, and emails. |
| **Tier 2** | **INTERNAL ONLY** | For internal battlecards, margin checks, and quoting prep ONLY. NEVER publish externally unless explicitly marked LIVE by the user. |
| **Tier 3** | **HOLD** | Strictly prohibited in public-facing copy until user confirms live. |

**Resolve conflicts.** Apply the latest explicit owner decision to the specific offer it covers. Use the latest verified source for remaining facts. Surface contradictions and hold the affected public figure until resolved. A value in code, a mockup or historical internal math does not establish approval.

**Machine prices (owner decision, December 26, 2026).** Publish the RH500 at **$18,987** and the Air Machine at **$4,994**, machine only. Hose, gun and transfer pumps are separate. Savings against the dated Graco H-30 PRO and A-25 list prices may be shown when the basis is stated beside them. This replaces the December 12 hold for both machines. Bundle totals stay under review.

**Machine price review · December 12, 2026.** The owner requested continued review. The December 9 offer sheet and earlier catalog disagreed on the RH500 and Air Machine. The current local catalog requests written quotes for both. Keep their figures, related hardware bundle totals, discounts and derived savings out of public material until reconfirmed. This hold does not change the starter rig partnership entry, approved BYOT starting price or individually confirmed gun and hose prices.

---

## Section 2: Brand Identity, Official Visual System & Founder Story (LIVE)

| Item | Value |
|---|---|
| **Company** | RFE Foam Equipment |
| **Tagline** | `INNOVATIVE EQUIPMENT SOLUTIONS` |
| **Contact** | `317-426-6473` · `www.rfefoamequipment.com` |
| **Rig and proportioner action** | Apply to purchase |
| **Parts and accessory action** | Get a written quote |
| **Partnership action** | Apply for the partnership |
| **Service action** | Request service or Call the shop |
| **Positioning** | A family-owned shop where veteran spray foam business owners help independent contractors choose equipment, learn to bid jobs and build businesses under their own names. |

**Founder Story (LIVE):** Nearly 20 years in the spray foam business, personally running and wrench-testing all major equipment brands — founded RFE as a direct family-owned shop so independent business owners get straightforward pricing, honest setup guidance, and direct parts & repair support without corporate markups. Signed on-page: **— Ryan Russell (Owner)**.

**Premium ownership standard (owner decision, December 24, 2026).** Complete rigs and proportioners require an application, RFE approval and training. Committed beginners and experienced operators, including startups and property owners, may apply. Guns, hoses and replacement parts remain available separately. RFE reviews applications individually and handles training participants and arrangements case by case. Keep the public explanation short. Do not publish invented selection criteria, training exemptions, certifications, allocation limits, warranty conditions or promises about equipment uptime or reviews. A receipt confirms delivery only, not approval. Keep ordinary equipment purchase applications distinct from the starter rig partnership and its additional costs.

**Buyer support.** “If we sell it to you, we teach you to run it.” Lead with helping buyers choose equipment, understand operation and maintenance and reach the shop for troubleshooting, parts and repairs. Training requirements for rigs and proportioners follow the December 24 ownership standard above; keep business mentoring specific to the starter rig partnership. Show dedication through concrete examples. Avoid recruitment pitches, invented limited slots, geographic cutoffs and guarantees of success. Keep Ryan’s personal experience attributed to him.

**Brand direction (owner-approved December 13, 2026).** “We believe owning a spray foam business should be within reach again.” RFE works toward that goal one independent contractor at a time. Preserve the logo tagline. Use the mission in the homepage story and show how it works throughout the site, app and customer communications.

**Why RFE exists.** Explain the team’s concern about equipment prices over the past five years and its view that large corporations have too much influence over startup costs. Keep this in the team’s voice. Avoid unsourced market statistics, accusations about specific competitors and promises of savings or earnings.

**Writing for owners.** Connect each decision to the work a contractor does. Show which jobs fit shore power, where existing equipment can be reused, how to compare running costs and how to get parts from the shop. Describe mentoring through actual tasks like estimating materials and pricing a bid. Keep mentoring with the starter rig partnership. Keep forms and receipts factual.

### Visual identity

Use the [site design reference](../../../design) for the shared visual system and the [companion app UI specification](../../../docs/rfe-companion-app-ui.md) for app screens.

- **Mark.** Preserve the original transparent RFE lockup in public/assets/landing/rfe-logo.png. Keep its proportions, forward lean and gold lettering. A single 12° red slash can echo the badge near a heading. Never skew body text or interactive controls.
- **Surfaces.** Workshop black #111113 frames the brand and equipment imagery. Warm paper #F4F0E9 and ink #141211 carry forms, lists and comparisons. White #FFFFFF carries text on Safety Red #E60012. Reserve Metallic Gold #D4AF37 for highlights on dark surfaces or purely decorative light-surface details.
- **RFE in text (owner decision, December 25, 2026).** RFE always appears in the logo lettering, Montserrat Black Italic. The RFE Sans and RFE Mono web fonts do this automatically. When a headline ends in RFE, use the red dot from the logo as its period.
- **Type and structure.** Use Public Sans (served as RFE Sans) throughout, with sentence-case headings at weight 700. Reserve IBM Plex Mono for model codes and references. Align figures and keep units beside values. Use 10 px corners on controls and 16 px on panels. Separate groups with spacing and thin rules.
- **Photography.** Favor bright workshop and jobsite imagery placed directly beside related copy. Use a subtle edge fade where a photo meets a page surface. Label illustrative scenes and preserve equipment identity.
- **Interaction.** One clear primary action per task. Keep the current package and product selected across all entry points. Avoid timed promotional popups and duplicate sticky actions. The one approved exception (owner, December 25, 2026) is the homepage calculator card, which appears after the hero, can be swiped away and stays hidden for 30 days. Show receipt only after successful delivery. Keep drafts and failed requests clearly labeled.
- **Voice.** Lead with the equipment, its use and what the buyer needs next. Use plain language and specific labels. Distinguish included hose from supported length. Avoid superlatives, competitor insults and manufactured urgency.

---

## Section 3: Product facts and offer-specific publication status

| Product | Price | Verified specs |
|---|---|---|
| **RH500 Hydraulic Proportioner** | **$18,987** machine only | Up to 45 lb/min, 3,000 PSI working pressure, up to 310 ft heated hose capacity, hydraulic 1:1, digital touch display, emergency stop, standard 3,500 PSI hose compatibility. Confirm testing for an individual machine before making a blanket wet-test claim. |
| **RFE Air Machine** | **$4,994** machine only | Up to 25 lb/min air-driven proportioner on heavy-duty wheeled frame, simple field-serviceable analog gauges, dual-zone temperature controls. |
| **RFE Air-Purge Spray Gun** | **$985** | Split side-block architecture (isolated bolt-on ISO & Poly blocks, external rear-access 40-mesh filter screens, open flat-face seals, double air piston with 300+ lbs trigger force, replaceable orifice inserts). No sealed disposable cartridge. |
| **RFE 100 ft Heated Hose** | **$1,950** | Standard 3,500 PSI rated. (Volume bundle math: 200 ft = $3,900; 300 ft = $5,850.) |

**RH500 Transparent Exclusions (publish upfront):** The RH500 omits a cellular gateway, automatic pressure balancing and proprietary remote telemetry. Quote the hose, gun and transfer pumps separately.

**Hardware-only upgrades · written quote.** Air Machine or RH500, RFE gun and 200 ft of heated hose. Quote installation separately. Keep the Starter Hydraulic Bundle and other machine-dependent totals under review.

**Public price wording (owner decision, December 25, 2026).** Publish the partnership entry as “Get started for under $20K” with the partnership program. Do not publish the exact figure. Keep both qualifications beside it.

**Shore power starter rig partnership (owner decision, December 16, 2026).** **$19,985 upfront** covers base shore power equipment and rig assembly only. Partnership costs are additional and reviewed with the applicant before commitment. Keep both qualifications next to the price. This supersedes the standalone delivered starter offer and the former tiered partnership. Do not present this figure as a delivered price, total price or ordinary purchase.

Base equipment includes a machine, hose, transfer pumps, air dryer and air compressor. Jobsite power is required. No generator is included. Show components and the exclusion in the application. Confirm the machine model, hose length, electrical requirements, custom changes, delivery and taxes in writing.

**Other standard turnkey sales · written quote.** Trailer-included purchases have their own quote path. Do not transfer the partnership entry amount to an ordinary sale. Never require the buyer to supply a vehicle for a trailer-included build.

**RFE BYOT (Bring Your Own Truck/Trailer) Drop-In — Starting from $25,995:** Pre-plumbed, wet-tested drop-in skid (Air or RH500), installed in a spec-ready rig or shipped nationwide as a forkliftable skid. Min. vehicle spec: **10,000 lb GVWR (dual 5,200 lb axles), clean box, 3/4" subfloor**.

### Starter rig application at `/launch-partner`

**Owner decision, December 16, 2026.** “Tell us about your projects” leads to an application and interview. Individuals and groups may apply from any location. RFE reviews projects and location case by case before agreeing on terms. A receipt confirms delivery only. No geographic cutoff, blanket availability or approval promises.

Ask for property, existing business or new business use, actual or anticipated projects, location, contact details and willingness to train. Invite details about estimates, sold work, power, experience and goals. Every starter rig partner receives hands-on training in operation, maintenance and troubleshooting. Discuss material estimating, crew time, bidding and business setup as appropriate.

Keep all former package tiers, payment amounts beyond the approved entry, schedules, duration, revenue sharing, training fees and on-site training commitments unpublished. Do not guarantee savings, jobs or business success. Keep general financing claims out of public copy. Continue separate written quotes for other turnkey rigs, BYOT and hardware.

### Service and repair

Owner direction on December 12, 2026 removed emergency service. Offer proportioner calibration and repair, gun and transfer pump rebuilds, and preventive maintenance. Omit emergency dispatch, triage, urgency fields, priority flags, response times and turnaround promises in UI, email and generated summaries. Preserve historical records and verified machine emergency-stop specifications.

**Parts promise (owner decision, December 25, 2026).** Every machine, gun and pump RFE sells comes with the parts needed to rebuild it, and the shop stocks every rebuild part for the equipment it sells. RFE does not sell equipment it cannot support with parts. Do not extend this to other brands or turn it into a repair-time guarantee. The website service form is removed for now; direct service requests to the phone.

**Gun story (owner confirmation, December 26, 2026).** The RFE gun follows the GlasCraft Probler design. Publish acquisition and FTC facts from the April 24, 2013 Federal Register notice, and call the pricing and choice claims allegations that Graco settled. Do not say scam, designed to fail or original Probler, and do not claim affiliation or interchangeable parts. Do not publish the exploded parts diagrams: they are Graco/GlasCraft artwork. The Probler P2 list price is $4,630 (Foampak, December 26, 2026).

**Transfer Pumps:** `[REQUEST WRITTEN QUOTE]` (2:1 transfer pumps available; price NOT published — never invent a price).

---

## Section 4: Target Buyers, Anti-ICP & Q1 Funnel Targets (INTERNAL ONLY)

**Primary Buyer (Independent Hydraulic Contractor):** 3–15 crews, ~$1M–$10M revenue, resi/light commercial + some polyurea/concrete lifting, owns trailer or works with a rig builder, needs 30–50 lb/min, upgrading from air or aging hydraulics. Core skepticism: *"If it is that cheap, what is missing?"*

**Secondary Buyer (Independent Rig Builder):** 5–50 rigs/yr, no proprietary machine line, squeezed by TopBuild/SPI/Intech and IDI/MCC. 1-to-1 pitch: *"We build the machine. You build the rig. Your brand stays on the trailer."* (Do NOT advertise a public channel program until approved.)

**Anti-ICP:** Price-only buyers refusing service, national fleets requiring nationwide on-site coverage, material-first buyers, contractors mandated to run Graco or PMC logos.

**Q1 Targets:** 210 MQLs · 75 written quotes · 22 closes.

---

## Section 5: Internal Quoting & Turnkey Target Math (TIER 2 — INTERNAL ONLY)

**Historical planning only.** Machine inputs are under review. Revalidate all inputs before relying on these calculations. Never use this section as a current price list.

**Target 7×16 Turnkey Packages (DO NOT PUBLISH AS LIVE PRICES UNTIL BALANCE-OF-RIG LOCKED):**

| Package | Target price | Known components subtotal | Remaining headroom |
|---|---:|---|---:|
| **RFE Air 7×16** | **$32,995 target** | 7×16 V-nose dual 5,200 lb axles / 10,400 lb GVWR ($7,099 street) + Generac GP18000EFI ($4,399 street) + RFE Air ($7,500) + RFE Gun ($985) + 200 ft hose ($3,900) = $23,883 | **$9,112** for 30 CFM gas compressor, air dryer, 2:1 transfer pumps, wiring/safety kit, and build labor |
| **RFE RH500 7×16** | **$42,995–$44,995 target** | $7,099 trailer + $4,399 generator + $18,999 RH500 + $985 gun + $3,900 200 ft hose = $35,382 | **$7,613** remaining headroom at $42,995 |

**Internal Sales Battlecard Talk Tracks:**

1. **Payload & Hose Advantage:** Dual 5,200 lb axles (10,400 lb GVWR) + 200 ft hose beats 7,000 lb GVWR / 150 ft starter rigs (+3,400 lb GVWR, +50 ft hose).
2. **Gun & Hose Parts Tax:** 3 guns + 300 ft hose = $12,000–$15,000+ hardware gap; competitors routinely mix gun/proportioner brands (kills brand lock-in).
3. **BYOT vs. Equipment-Only Upfits:** SFS charges $82,083–$133,103 for box-truck equipment packages even when the customer supplies the truck.
4. **Spec Transparency Moat:** Always publish Included Hose vs. Max Capacity, Compressor HP + CFM @ PSI, and Air Dryer Model + CFM.
5. **SprayEZ Fine Print:** 12-month warranty limited to SprayEZ-made parts (disclaiming trailer, generator, compressor, Graco/PMC), prepaid return freight, 15% restocking fee.

---

## Section 6: Competitor Benchmarks (Captured Dec 7, 2026 — Published Web List)

Always cite the listing or study, its actual capture date, price basis and exclusions. For the December 7 study use “Published web list prices captured Dec 7, 2026. Excludes tax, freight and options.” The separate SprayEZ package extract in agents/research/sprayez-rig-packages.md was captured December 6. Keep that date on figures taken from the extract. If a referenced matrix is unavailable, identify the source actually used or omit the figure.

**Proportioners (Machine Only):**

| Model | Price |
|---|---:|
| Graco R3 H-50 Pro | $48,040 |
| Graco R3 H-30 Pro | $42,370 |
| Graco R3 E-30 Pro | $39,350 |
| PMC PH-2 | $27,504–$30,797 |
| Boss Hydraulic | $26,750 |
| Graco A-25 Air | $20,970 |
| PMC PK-25 | $18,833 |
| SprayEZ 3000 Air | $16,635 |
| Boss 5/12K Air | $15,750 |

**Guns & Hoses:**

| Item | Price |
|---|---:|
| Graco Probler P2 | $4,630 |
| Graco Fusion FX | $4,150 · $275 cartridges |
| PMC PX-7 | $3,973.50 |
| Graco Fusion PC | $3,870 · $235.50 cartridges |
| Carlisle ST1 | $3,800 |
| Graco Fusion AP | $3,680 |
| PMC AP-2 | $3,202.83 |
| Graco Xcelerator 100 ft internal heated hose | $9,560 |
| SprayEZ 50 ft heated hose | $1,195 / ~$2,390 per 100 ft |

**Complete Rig Packages (90-row Dec 7, 2026 study — source: `RFESITEANDRESEARCH/MARKET RESEARCH/rig-package-matrix.csv`):**

- **SprayEZ:** $35,995 (3000 Starter, 7k GVWR, 150 ft) · $45,540 (A-25, 7k GVWR, 150 ft) · $47,995/$51,995 (PH-2) · $53,995 (3000H) · $64,995 (4500 Insulated, 150 ft) · $67,053 (PH-2 Ins.) · $74,647 (PH-40) · $90,959 (PH-55) · $125,999 (Mach 2, 300 ft). 14 of 15 fixed builds ship 150 ft hose and hide dryer model/CFM.
- **Spray Foam Systems (ProPAK):** $56,600–$199,172 (median $109,048); 400-series 40–45 lb/min hydraulic runs $105,188 (shore power) to $142,604; BXT equipment-only box-truck upfits (no truck) run $82,083–$133,103.
- **Quote-only / call-to-order builders:** Profoam (~$36k–$150k), Intech MAXX-PRO, SprayWorks, Paratus (~$70k–$100k+), Oak Ridge, Foampak, ICAFe.

---

## Section 7: Claim-Safety & Compliance Gate (TIER 3 — HOLD & STRICT RULES)

**HOLD (DO NOT PUBLISH EXTERNALLY UNTIL CONFIRMED LIVE):**

| Claim type | Rule | Fallback |
|---|---|---|
| Specific warranty durations (e.g., "18-month warranty") | HOLD. Requires owner approval, a written policy, and a reserve. | "Ask for written warranty terms with your quote." |
| General financing availability, APR, approval or monthly payments | HOLD. Section 3 permits only the specific partnership structure. | Use the partnership application for that program. |
| Dispatch and service times | Emergency service removed. Numeric service promises remain on hold. | Offer routine shop service. |
| Service radius or "nationwide field service" | HOLD. | Do not publish a radius. |
| Loaner program, service plans (Pro/Fleet), CPO program | HOLD. | Draft internally only. |
| Channel / builder program terms and discounts | HOLD. | 1-to-1 pitch only; no public program ads. |
| Reviews, star ratings, customer logos, installed-base counts | HOLD/MISSING. | Do not state. |
| "Made in USA" | NOT VERIFIED. | Say "built in our shop" only if true and documented. |
| Founded year, years in business, headcount | MISSING. | Do not state. (Founder story's "nearly 20 years" is the approved formulation.) |
| Training price ($495/seat outline) | HOLD. | Say training availability is confirmed with your quote. |

**NEVER:**

- Invent prices, specs, warranties, APRs, SLAs, testimonials, or service boundaries.
- Publish competitor prices without the capture-date caveat and source.
- Call RFE "the cheapest in America" or disparage competitors ("Graco overcharges").
- Publish any Tier 2 target math, headroom figures, or street-cost component prices externally.
- Publish an amount under review or use it to calculate savings. Flag the conflict and use a written quote.

**Gate rule:** Any copy, pricing, spec, or UI change that introduces a new public number or promise must pass this section before merge.
