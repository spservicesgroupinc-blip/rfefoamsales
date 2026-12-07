# AGENTS.md — RFE Foam Equipment (rfefoamequipment-header)

## Brand truth comes first

Load the **`rfe-brand-truth`** skill before doing any of the following, and treat it as authoritative over memory and code:

- Quoting a price, spec, warranty, SLA, or financing term
- Writing marketing, product, or comparison copy
- Designing or changing any UI that shows prices, specs, or claims
- Researching or citing competitors
- Auditing any RFE asset or page for drift

Skill file: `.opencode/skills/rfe-brand-truth/SKILL.md`

**Key rules from the ledger:**

1. Never invent prices, specs, warranties, APRs, SLAs, or testimonials. Unpublished items are `[REQUEST WRITTEN QUOTE]` or `[CONFIRM WITH SHOP FLOOR]`.
2. LIVE pricing: RH500 **$18,999**, Air Machine **$7,500**, RFE Air-Purge Gun **$985**, 100 ft Heated Hose **$1,950**. If code or copy disagrees, surface the conflict to the user — do not silently pick one.
3. Competitor prices must always carry a capture date and source. The canonical dated study is `RFESITEANDRESEARCH/MARKET RESEARCH/rig-package-matrix.csv` (captured 2026-12-07).
4. HOLD items (warranty durations, APRs, SLAs, channel program, training price) must never appear in public-facing output.
5. Visual system: industrial, sharp corners (no `rounded-full` pill SaaS look), Safety Red `#E60012` for primary CTAs, Metallic Gold `#D4AF37` for accents.

## Repo conventions

- This is the production site repo (Vite + React). The BYOT/research knowledge pack lives in `RFESITEANDRESEARCH/` — read it, do not modify it from here.
- Work lands on `main` via the current branch and CI previews; nothing ships unverified.
- Run `npm run lint` and `npm run build` before pushing.
