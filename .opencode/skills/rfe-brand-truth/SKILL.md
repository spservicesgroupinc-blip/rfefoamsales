---
name: rfe-brand-truth
description: Authoritative single source of truth for RFE Foam Equipment — strictly separated into LIVE public specs/pricing, INTERNAL quoting & battlecard math, and HOLD compliance guardrails. Load before quoting, writing copy, designing UI, researching competitors, or auditing any asset.
---

# RFE Brand Truth

**Purpose:** One authoritative ledger for every RFE public claim, internal quote calculation, and compliance guardrail. If any asset contradicts this file, the asset is wrong until this file is updated with evidence.

**When to load:** Before quoting a price, writing copy, designing UI, researching competitors, auditing any RFE asset, or pushing anything to `main`.

**Verified source files (repo precedence — newer verified repo docs override baked-in baselines):**

| Source | What it verifies |
|---|---|
| `RFESITEANDRESEARCH/agents/marketing-team/OFFER-FACTS.md` | LIVE/VERIFY/HOLD/NEVER claim ledger for products, service, warranty, company facts |
| `RFESITEANDRESEARCH/MARKET RESEARCH/rig-package-matrix.csv` | 90-row competitor rig package study, captured 2026-12-07 |
| `RFESITEANDRESEARCH/MARKET RESEARCH/competitor-matrix.csv` | 25 companies × 15 columns |
| `RFESITEANDRESEARCH/agents/research/sprayez-rig-packages.md` | All 16 SprayEZ packages, platform specs, warranty fine print |
| `RFESITEANDRESEARCH/agents/research/sprayez-rig-details.json` | Raw scraped body text for all 16 SprayEZ rig pages |
| `RFESITEANDRESEARCH/agents/marketing-team/COMPLIANCE.md` | Evidence tags, claim gates, comparative-advertising, platform policy |
| `RFESITEANDRESEARCH/agents/marketing-team/BRAND-VOICE.md` | Voice pillars, tone by channel, headline and CTA formulas |

Never invent prices, specs, warranties, APRs, SLAs, or testimonials; use `[REQUEST WRITTEN QUOTE]` or `[CONFIRM WITH SHOP FLOOR]`.

---

## Section 1: Truth Tiers & Precedence

| Tier | Name | Rule |
|---|---|---|
| **Tier 1** | **LIVE** | Safe for public website, ads, brochures, and emails. |
| **Tier 2** | **INTERNAL ONLY** | For internal battlecards, margin checks, and quoting prep ONLY. NEVER publish externally unless explicitly marked LIVE by the user. |
| **Tier 3** | **HOLD** | Strictly prohibited in public-facing copy until user confirms live. |

**Repo Precedence:** Newer verified repo docs override baked-in baselines. When a price or spec conflicts between this skill, the site code, and the verified source files, the newest dated verified repo doc wins — and the conflict itself must be surfaced to the user, never silently resolved.

**Known live conflict to surface:** the site hero publishes RH500 at **$18,999**, while `src/data/equipment.ts` still holds `DIRECT_RETAIL.rh500 = 22995` and `airMachine = 10995`. Canonical (OFFER-FACTS.md): RH500 **$18,999**, Air Machine **$7,500**. Any work touching equipment pricing must flag and reconcile this drift before shipping.

---

## Section 2: Brand Identity, Official Visual System & Founder Story (LIVE)

| Item | Value |
|---|---|
| **Company** | RFE Foam Equipment |
| **Tagline** | `INNOVATIVE EQUIPMENT SOLUTIONS` |
| **Contact** | `260-414-9691` · `rfefoamequipment.vercel.app` |
| **Primary CTA** | `"Get a written quote."` |
| **Positioning** | `"Hydraulic performance, direct support"` — capital-efficient direct OEM without corporate dealer markup (NEVER position as "the cheapest"). |

**Founder Story (LIVE):** Nearly 20 years in the spray foam business, personally running and wrench-testing all major equipment brands — founded RFE as a direct family-owned shop so independent business owners get straightforward pricing, honest setup guidance, and direct parts & repair support without corporate markups. Signed on-page: **— Ryan Russell (Owner)**.

**Visual System:**

- **Palette:** Matte Black/Dark Workshop (`#080808`–`#111113`), Safety Red (`#E60012`), Metallic Gold (`#D4AF37`), Crisp White (`#FFFFFF`), thin gold-to-red divider rules.
- **Logo Lockup:** 12-degree forward-slanted red `RFE` badge + bold italic `RFE` with red dot + metallic gold `FOAM EQUIPMENT` + `INNOVATIVE EQUIPMENT SOLUTIONS`. Logo artwork must have a transparent background; no dark bounding box on the header.
- **UI/Voice Rules:** Heavy-duty industrial workshop aesthetic, sharp corners (`rounded-sm`, NOT SaaS `rounded-full` pills), zero marketing fluff ("world-class," "cutting-edge"). Contractors buy on lb/min, PSI, GVWR, included hose length, CFM, uptime, and TCO.

---

## Section 3: Verified RFE Products & Hardware Bundles (TIER 1 — LIVE)

| Product | Price | Verified specs |
|---|---|---|
| **RH500 Hydraulic Proportioner** | **$18,999** | Up to 45 lb/min, 3,000 PSI working pressure, up to 310 ft heated hose capacity, hydraulic 1:1, digital touch display, emergency stop, standard 3,500 PSI hose compatibility, wet-tested under full thermal load. |
| **RFE Air Machine** | **$7,500** | 25 lb/min air-driven proportioner on heavy-duty wheeled frame, simple field-serviceable analog gauges, dual-zone temperature controls. |
| **RFE Air-Purge Spray Gun** | **$985** | Split side-block architecture (isolated bolt-on ISO & Poly blocks, external rear-access 40-mesh filter screens, open flat-face seals, double air piston with 300+ lbs trigger force, replaceable orifice inserts). Zero $235–$275 disposable cartridges. |
| **RFE 100 ft Heated Hose** | **$1,950** | Standard 3,500 PSI rated. (Volume bundle math: 200 ft = $3,900; 300 ft = $5,850.) |

**RH500 Transparent Exclusions (publish upfront):** No cellular gateway, no auto pressure balancing, no proprietary remote telemetry; hose, gun, and transfer pumps priced separately.

**Hardware-Only Upgrade Bundles (Verified Line-Item Math):**

| Bundle | Math | Total |
|---|---|---|
| RH500 + RFE Gun + 200 ft Heated Hose | $18,999 + $985 + $3,900 | **$23,884** |
| Air Machine + RFE Gun + 200 ft Heated Hose | $7,500 + $985 + $3,900 | **$12,385** |

**RFE BYOT (Bring Your Own Truck/Trailer) Drop-In — Starting from $25,995:** Pre-plumbed, wet-tested drop-in skid (Air or RH500), installed in a spec-ready rig or shipped nationwide as a forkliftable skid. Min. vehicle spec: **10,000 lb GVWR (dual 5,200 lb axles), clean box, 3/4" subfloor**.

**Turnkey Rig Partnership (`/launch-partner`, LIVE — owner-confirmed Dec 9, 2026):** Upfront entry **$24,950**; flexible **12–48 month** partnership/payoff term (never state a fixed 12-month term). Includes the complete wet-tested 7×16 V-nose dual-axle trailer rig (Air Machine + R2 gun + 200 ft heated hose + 18 kW EFI generator), multi-day hands-on shop training, and 12–48 month bidding/estimating/launch coaching. "**Not a franchise**": partner's own LLC and company name on the rig, zero permanent royalties. Top-Tier RH500 + full brand/marketing launch: price unpublished — quote on the fit call. The retired fixed "**$48,950 capped total payoff**" figure and any monthly payment math derived from it are NEVER-publish (internal only; removed from all public assets Dec 9, 2026).

**Transfer Pumps:** `[REQUEST WRITTEN QUOTE]` (2:1 transfer pumps available; price NOT published — never invent a price).

---

## Section 4: Target Buyers, Anti-ICP & Q1 Funnel Targets

**Primary Buyer (Independent Hydraulic Contractor):** 3–15 crews, ~$1M–$10M revenue, resi/light commercial + some polyurea/concrete lifting, owns trailer or works with a rig builder, needs 30–50 lb/min, upgrading from air or aging hydraulics. Core skepticism: *"If it is that cheap, what is missing?"*

**Secondary Buyer (Independent Rig Builder):** 5–50 rigs/yr, no proprietary machine line, squeezed by TopBuild/SPI/Intech and IDI/MCC. 1-to-1 pitch: *"We build the machine. You build the rig. Your brand stays on the trailer."* (Do NOT advertise a public channel program until approved.)

**Anti-ICP:** Price-only buyers refusing service, national fleets requiring nationwide on-site coverage, material-first buyers, contractors mandated to run Graco or PMC logos.

**Q1 Targets:** 210 MQLs · 75 written quotes · 22 closes.

---

## Section 5: Internal Quoting & Turnkey Target Math (TIER 2 — INTERNAL ONLY)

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

*Always include capture date + caveat: "Published web list prices captured Dec 7, 2026; excludes tax, freight, and options."*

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
| Financing availability, APR, or monthly payments | HOLD. Do not publish "Commercial Financing Available." | Only if asked: "Ask about financing options." |
| Guaranteed service/dispatch SLAs ("48-Hour Bench Repair Target", "Same-Week Uptime", numeric response times) | HOLD. Do not publish numeric promises without 60 days of measured data. | Use "typical" phrasing, or omit. |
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
- Let the site publish one price while this ledger says another — surface the conflict first.

**Gate rule:** Any copy, pricing, spec, or UI change that introduces a new public number or promise must pass this section before merge.
