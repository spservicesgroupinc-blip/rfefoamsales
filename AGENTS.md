# RFE Foam Equipment · rfefoamsales

## Start here

Load the [rfe-brand-truth skill](.opencode/skills/rfe-brand-truth/SKILL.md) before quoting prices, specifications, warranty or financing terms, writing product or marketing copy, designing claim-bearing UI, researching competitors, auditing RFE assets or pushing to main. It owns claim status. Report contradictions to the owner and keep disputed values out of public output pending review.

For app or website design, read the [companion app UI specification](docs/rfe-companion-app-ui.md). It defines the refreshed visual direction and recommends interaction patterns. Its example screens do not establish new offers or backend capabilities.

## Brand and offer rules

- Use the original transparent RFE lockup, warm paper surfaces and Public Sans sentence-case headings. Use the shared 10 px control radius and 16 px panel radius. Blend photography into the page. Safety Red `#E60012` marks the primary action, and Metallic Gold `#D4AF37` highlights key information on dark surfaces. See the [site design reference](design).
- Keep partnership entry, outright turnkey purchase, bring-your-own builds and hardware-only quotes distinct. State “upfront” next to any partnership entry figure. Only the specific approved partnership structure is public. Keep general financing claims, APRs, monthly calculations, fixed payoff totals and approval promises out of public copy.
- Machine and bundle amounts under review require a written quote. Do not derive discounts or savings from them. Read the skill for current pricing status instead of maintaining a second price table here.
- Offer routine repair, calibration, rebuild and maintenance service. Omit emergency dispatch, priority callbacks and turnaround promises. Preserve verified equipment safety specifications.
- Never invent claims, specifications, prices, testimonials, warranty periods, availability or training fees. For competitor prices, name the source, actual capture date, price basis and exclusions. Compare equivalent configurations.
- Retain chosen products and packages through forms. Distinguish drafts, uncertain delivery and confirmed receipt. The business financing partnership requires an application. RFE reviews applications for eligibility before agreeing on terms.
- Keep internal studies, target economics and unapproved offers out of the public site, app, metadata and outbound messages.

## Repository conventions

- Check the checkout and branch before editing. This repository contains the Vite + React site and its Apps Script source. The surrounding RFESITEANDRESEARCH knowledge pack is read-only from here.
- Work lands on main through the current branch and CI previews. Run `npm run lint` and `npm run build` before pushing. For request changes, run `node --import tsx --test src/utils/*.test.ts` and exercise affected flows with synthetic data.
- Verify the deployed site and Apps Script separately. A Git commit or push alone proves neither deployment nor live request delivery.
