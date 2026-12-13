# RFE Foam Equipment · Companion app UI specification

**Design direction · December 13, 2026**

**Audience** — Designers and developers building the app alongside the RFE website.

The app should feel like the same shop a contractor just visited online. Use the site’s warm paper surfaces, rounded controls and sentence-case type. Blend equipment imagery into the screen beside the related text. A buyer should be able to read a model, understand a price and reach the shop with one hand.

This is a mobile-first design proposal for a customer-facing app. The visual rules apply across the app. The navigation and screens below illustrate a contractor buying equipment or exploring the partnership. They do not imply that accounts, financing approvals, payment collection or service tracking exist.

**Brand voice.** RFE believes owning a spray foam business should be within reach again. Speak directly to independent contractors. Help them use equipment they own, understand the costs of a job and reach the shop. Keep the starter rig quote separate from the local partnership application. Use plain action labels and factual status messages.

## 1. Refresh the identity

| Keep | Change for the app |
|---|---|
| The transparent RFE logo and the red badge’s 12° lean | Carry that angle into one short red slash beside the active screen title. Leave text, inputs and hit areas upright. |
| Equipment photography and gold lettering | Use a daylight image integrated into the layout on offer and equipment screens. Use warm paper for comparison, reading and data entry. |
| Strong red actions | Reserve solid red for the next action in the current task. Use a text link or an outline for calls, edits and secondary choices. |
| Technical labels | Give product names the strongest type. Align figures on a common baseline and label every figure with its meaning. |
| Direct contact with the family-owned shop | Make “Call the shop” available without opening a marketing page or completing a form. |

**Signature detail.** Use a 3 px gold line above the selected bottom navigation item and a short 12° red cut at the leading edge of a feature heading. Use each once per screen. Use the shared rounded control and panel shapes. Skip decorative gauges, metallic textures, glowing buttons, pill-shaped menus and floating promotional banners.

**Logo.** Use [the original transparent lockup](../public/assets/landing/rfe-logo.png) at its natural 316∶101 ratio. Start at 132 px wide on phones and 156 px on tablets. Allow 12 px clear space. On a detail screen use Back and a readable screen title instead of squeezing the full logo beside controls. For an app icon, use the original red badge artwork if an approved standalone asset is available. Keep the full tagline out of a small icon.

**Photography.** Use the [wrapped trailer](../public/assets/turnkey-trailer-hero.jpg) for the partnership and the [workshop machine](../public/assets/landing/r10-workshop.webp) for equipment. Crop around the machine or trailer, preserving the logo. Put price and text on a solid surface below the photo. If a photo is unavailable, use a labeled diagram or a text-only row. Never substitute a different product.

## 2. Color and type

The base palette comes from [the website theme](../src/index.css). Steel gray is a proposed addition for input boundaries. Ratios below are calculated for opaque color pairs, rounded to two decimals.

| Role | Foreground | Background | Contrast |
|---|---|---|---:|
| Screen header | White `#FFFFFF` | Workshop black `#111113` | 18.86∶1 |
| Active nav, key figures on dark | Metallic Gold `#D4AF37` | Workshop black `#111113` | 8.97∶1 |
| Primary button | White `#FFFFFF` | Safety Red `#E60012` | 4.80∶1 |
| Pressed button | White `#FFFFFF` | Deep red `#B4161E` | 6.83∶1 |
| Body copy | Ink `#141211` | Paper `#F4F0E9` | 16.44∶1 |
| Secondary copy | Warm gray `#615A53` | Paper `#F4F0E9` | 5.97∶1 |
| Error text and focus on light | Oxide `#A81A20` | Paper `#F4F0E9` | 6.52∶1 |
| Input edge | Steel `#756B60` | Paper `#F4F0E9` | 4.59∶1 |

Use `#DFD9D0` for decorative dividers only. Gold on paper measures 1.85∶1 and fails for text. On paper, pair a decorative gold mark with ink text. On dark surfaces use white text for errors with a warning icon and a clear explanation.

| Role | Family | Weight | Size / line height |
|---|---|---:|---:|
| Offer or model title | Public Sans | 700 | 36 / 38 |
| Screen heading | Public Sans | 700 | 28 / 32 |
| Section heading | Public Sans | 700 | 20 / 26 |
| Body, form entry | Public Sans | 400 | 16 / 24 |
| Button, selected row | Public Sans | 700 | 16 / 20 |
| Field label, supporting copy | Public Sans | 600 / 400 | 14 / 20 |
| Model code, reference | IBM Plex Mono | 500 | 13 / 18 |
| Prominent amount | Public Sans, tabular numerals | 700 | 30 / 36 |

Values are CSS-pixel equivalents at default text size. Use relative units on web and scalable type on native platforms. Use sentence case for actions. Keep acronyms and model codes intact. Let long names wrap before shrinking type. Pair a number with its unit or qualifier in the same visual group and accessible name.

## 3. Layout and navigation

Use a 4 px base scale with steps of 4, 8, 12, 16, 24, 32 and 48. Use 10 px corners on controls, 16 px on panels and 1 px rules. Separate rows with lines and spacing. Reserve a bounded panel for a selection, a summary or a distinct offer.

| Available width | Layout |
|---|---|
| 320–374 px | 16 px gutters, one column, stacked price and term, full-width primary action |
| 375–599 px | 20 px gutters, one column, two adjacent facts only when both labels fit |
| 600–899 px | 24 px gutters, centered forms up to 560 px, optional two-column product list |
| 900 px and above | 32 px gutters, up to 1200 px of content, list and detail side by side when useful |

**Suggested destinations.** Use four labeled destinations for a customer app. Keep their order stable. If the app serves a different purpose, retain the component system and replace the example destinations.

| Tab | First useful content | Main action |
|---|---|---|
| Home | One relevant next step, followed by direct links to frequent tasks | Continue the current task, if recoverable |
| Equipment | Search, category filters and product rows | View equipment |
| Partnership | Upfront entry, term, inclusions and what the partner supplies | Apply for the partnership |
| Service | Calibration, repair, rebuild and maintenance choices | Request service |

- Use a 60 px top bar and 64 px bottom bar plus the device safe areas. Allow both to grow for text scaling. Use 22–24 px Lucide-style outline icons with visible tab labels.
- At 390 px, 20 px gutters leave 350 px of usable width. A full-width primary button is 350 × 52 px. Aim for 48 × 48 px touch targets throughout.
- On a focused form, replace bottom navigation with Back and the one relevant action. Hide any redundant sticky action as soon as its destination is visible. Never stack an Apply bar above a tab bar.
- On keyboard open, keep the focused field and its error visible. Let the form scroll. Put the submit action in the form if a fixed footer would obscure content.
- Back restores the previous item, filters, focus and scroll position. A direct link from the site should open the intended screen without an onboarding detour.

## 4. Starter rig and partnership

Lead with the standalone shore power starter rig at $19,985 delivered. Show its equipment and generator exclusion when the customer requests a quote. Let them describe customizations for a separate price. Keep the following application screen specific to the local business financing partnership.

The first question is how much a partner needs upfront. The second is what remains to be discussed. Answer both before requesting contact details.

**Phone layout at 390 px**

The sketch gives reading order. Text wraps and panels grow with the content.

```text
┌──────────────────────────────────────┐
│ ‹ Back                 Call the shop │
├──────────────────────────────────────┤
│       RFE wrapped trailer photo      │
├──────────────────────────────────────┤
│ Core financing partnership           │
│                                      │
│ $24,950 upfront                      │
│ Flexible 12–48 month partnership term │
│ The upfront amount is part of the    │
│ purchase. Review the remaining terms │
│ with the shop.                       │
├──────────────────────────────────────┤
│ What’s included                    + │
│ What you supply                    + │
│ Compare package options            › │
├──────────────────────────────────────┤
│     [ Apply for the partnership ]   │
└──────────────────────────────────────┘
```

Use a 16∶7 photo crop on a typical phone, shortening or removing it on short displays. The amount and “upfront” must stay together. Keep the term and the explanation expanded. The button opens a request form. Submission happens only after review.

| Option | What to show |
|---|---|
| Core partnership | $24,950 upfront and a flexible 12–48 month partnership term. Includes a customizable rig, hands-on training and coaching. Confirm the build and total in writing. |
| Top-Tier RH500 | Show the hydraulic option and branding support. Use “Discuss pricing with the shop.” Keep the Core amount off this selection and its receipt. |
| Help me choose | Show “Discuss both options on a call.” Leave amounts blank. |

**What you supply.** Explain that the partner supplies a tow vehicle, initial foam sets, PPE, commercial insurance and local advertising spend. Keep this list beside the inclusions. Make it easy to review both at once.

**Protect the distinction between offers.** Buying hardware, bringing a truck or trailer, purchasing a turnkey rig and applying for the partnership are separate requests. Label the offer type first. Avoid a common “starting at” price across these paths. Do not calculate a monthly payment, approval likelihood, fixed payoff or savings from an upfront amount.

### Application flow

The business financing partnership is for individuals or groups within 80 miles of Fort Wayne, Indiana who are willing to learn the spray foam business. Collect applicant type, operating location and eligibility confirmation. RFE confirms eligibility during review.

1. **Choose an option.** Show three radio rows with full labels and visible selection marks. Preserve any selection made before entering the form.
2. **Tell us about your setup.** Collect name, email, phone, city and state, capital readiness, and optional trade experience. Use the existing readiness choices. Offer a visible “Still putting capital together” choice. Avoid asking for financial documents or bank details in this flow.
3. **Review and submit.** Group contact and package details under separate Edit links. Show the chosen package in plain English. Use “Submit application” only when delivery is connected. Otherwise use “Create draft” and explain how to contact the shop.
4. **Show the outcome.** Display the reference, selected package and next action. “Application received” means the shop confirmed receipt. It makes no statement about approval. Leave an easy way to call **260-414-9691**.

Keep the current website’s [application fields](../src/components/PartnerApplicationForm.tsx) and [request mapping](../src/utils/appsScriptClient.ts) compatible. Preserve the selected option, readiness and source through review, submission and retry. Track app origin separately if the backend supports it. Never assign the website’s source label to an app submission by default.

## 5. Reusable controls and screens

| Component | Design and behavior |
|---|---|
| Primary action | 52 px minimum height, 16 px horizontal padding, centered label, optional trailing 18 px icon. Keep its width while sending. |
| Secondary action | 48 px minimum height, transparent surface with visible outline or underlined text. Use “Call the shop” or “Edit details.” |
| Equipment row | 72 px minimum height, 56 px thumbnail, full model name, one distinguishing spec and a trailing chevron. Move price below the name when space is tight. |
| Selection row | Entire row activates a native radio or checkbox. Show a check mark, a 2 px edge and the chosen label. Allow text to wrap. |
| Text input | Persistent label above a 52 px minimum field. Use the right keyboard, autofill and inline error text. Mark optional fields directly. |
| Comparison | Row headings on the left, values aligned by unit. Keep “Included hose” and “Maximum hose capacity” separate. On narrow screens stack values under each row heading. |
| Disclosure | Minimum 52 px row, descriptive title and plus/minus. Announce expanded state. Keep essential terms outside disclosures. |
| Status | Pair icon and words. Examples include “Draft only”, “Sending…”, “Request received” and “Delivery unconfirmed”. Keep important feedback visible until the user acts. |

**Equipment.** Use the [catalog](../src/data/equipment.ts) for names and IDs. Open a product detail from one row, with an explicit image zoom control inside the detail. Display confirmed prices with units. For machine, pump and bundle amounts under review, show “Request written quote.” Carry the product into every quote entry point. A general quote starts with “Choose equipment” and includes “Help me choose.”

**Rig packages.** Use one selected configuration and machine across the selector, detail, sticky action, review and receipt. Ask about the customer’s vehicle and installation method only for bring-your-own builds. If the buyer chose a package but no machine, ask which machine they want.

**Service.** Offer proportioner calibration and repair, spray gun and transfer pump rebuilds, and preventive maintenance. Start with “Choose service.” Prefill the model when opened from equipment. Keep calls and service requests available without an emergency tier, dispatch priority or promised turnaround.

## 6. Interaction and recovery

| Situation | What the user sees | What stays available |
|---|---|---|
| No prior activity | “What are you working on?” | Browse equipment, explore partnership, request service |
| No search results | “No equipment matched your search.” | Edit the query or clear filters |
| Invalid input | A specific correction, such as “Enter a phone number with 10 to 15 digits.” | Keep all input and focus the first error |
| Sending | “Sending…” and a progress indicator | Block repeat submissions |
| Delivery uncertain | “We couldn’t confirm delivery. Copy your details before leaving.” | Retry, copy, edit, call |
| Draft only | “This request has not been sent.” | Copy, edit, call |
| Confirmed | “Request received” with the returned reference | Copy reference or return home |

Generate a unique reference for each new request. Reuse it for a retry of the same request. Require duplicate protection from the receiving service before promising that retries cannot create duplicates. Only show “Saved on this device” after a verified persistent save. For an in-memory draft, warn before an action would discard it.

Keep motion short. Allow 120 ms for press feedback and 180–220 ms for a panel transition. Respect reduced motion. Avoid autoplay, timed interruptions, pointer-following effects and swipe-only controls. A keyboard focus ring is 2 px wide with 3 px clearance, gold on dark and oxide on light.

## 7. Acceptance checks

- [ ] At 320, 390, 768 and 1280 px, all task names, amounts and qualifiers remain legible. No page-wide horizontal scrolling.
- [ ] At 200% text size, the term, upfront label and primary action remain reachable. The keyboard never covers the active field or error.
- [ ] A user can distinguish the partnership upfront amount from a full purchase price before opening the form.
- [ ] Core, RH500 and undecided requests keep the right package through every entry point, edit and retry.
- [ ] A failed request preserves the form. Draft, failure and confirmed receipt look and read differently. No application state implies approval.
- [ ] Routine service contains no emergency or dispatch workflow. The phone number remains accessible.
- [ ] Keyboard, screen reader, touch and reduced-motion users can complete each flow. Test real devices before release.
- [ ] Verify current offers against the [RFE brand rules](../.opencode/skills/rfe-brand-truth/SKILL.md) before shipping. Treat the example amounts here as a dated design reference.

**Suggested build order.** Start with the partnership overview, request form, review and receipt. Reuse those controls for product quotes and routine service. Add a returning-user dashboard only when there is real information to show.
