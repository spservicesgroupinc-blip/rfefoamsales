# RFE website UI

**Owner preference**  
Keep the look and feel of the current site. I don’t like mechanical, boxy interfaces or hard, squared-off edges. I want this to feel like a family-owned shop where a contractor can see the equipment, understand the offer and talk to a person.

**No dark AI-style backgrounds.** Keep products and people in natural daylight or on a light, neutral surface. This applies to the site, motion previews, alternate images, zoom views and screenshots. Keep the dark header, footer and navigation controls as brand framing. A black machine or trailer belongs in a bright setting.

- Use the daylight handoff and the softly blended blue machine below as references. Keep the equipment’s true shape, color, labels and controls visible.
- Skip dark warehouses, theatrical spotlights, smoky backdrops, black fades, glows and metallic textures. Avoid recreating that look with CSS gradients or video overlays.
- When the only accurate product photo has a dark backdrop, isolate the original product on warm paper or use a light text fallback. Never redraw hardware or substitute a different model.
- For visual interest, use a brief transition between bright images or a small accent near the headline. Check every frame in a rotating gallery, including the mobile version.

Use the homepage as the visual reference for future work. The strongest example is where the handoff scene fades into the warm paper behind the headline. The people, trailer, copy and action share one space. Preserve that relationship when adding new sections.

![Desktop homepage with a daylight rig handoff blending into warm paper beside the headline and quote action](docs/ui/home.png)

## What makes this feel like RFE

| Keep | How to apply it |
| --- | --- |
| Open sections | Group related material with alignment, generous space, a subtle change in background or one thin rule. Start with the content directly on the page. |
| Natural imagery | Show people, equipment and the shop in daylight. Keep the subject clear and soften the edge where the image meets the page. Describe the homepage handoff illustration in alt text only. |
| Readable headings | Use Public Sans, sentence case, weight 700. The homepage uses a line height of 1.13 and letter spacing of −0.04em. Give a headline room to wrap naturally. |
| Soft, familiar controls | Reuse `--radius-control` at 10 px for buttons and fields, and `--radius-panel` at 16 px for larger panels and image frames. Keep buttons upright with readable labels. |
| A clear next step | Give the current task one solid red action. Keep secondary choices as quiet links or outlines. Preserve the selected product or package when opening a form. |
| Restrained branding | Keep the original transparent logo, its proportions and tagline. Let the dark header frame the lighter page. Use IBM Plex Mono sparingly for identifiers and references. |

Use the [shared CSS variables](src/index.css). The main reading surface is warm paper `#F4F0E9`, with ink `#141211`, muted text `#615A53` and fine rules `#DFD9D0`. Use Safety Red `#E60012` for the primary action, oxide `#A81A20` for small accents on paper and Metallic Gold `#D4AF37` for details on dark surfaces.

## Where a panel helps

**The story needs space.** The heading and paragraphs share an open background. One line separates the next topic. Follow this pattern for introductions, explanations and benefits.

![The mission section uses two open columns and a single divider](docs/ui/approach.png)

**The product needs a clear silhouette.** The equipment image sits directly beside the copy. Keep the machine easy to recognize and leave room around it. The small row of links under the action needs no separate cards.

![Equipment introduction with a softly blended machine image and simple text links](docs/ui/equipment.png)

**The form benefits from a boundary.** The quote section uses a single off-white form on warm paper. A fine border groups the fields. Keep labels visible and feedback beside the action. The screenshot shows the local draft state.

![The website quote form groups related fields in one softly rounded panel](docs/ui/quote.png)

## Keep each offer clear

- Lead with the starter rig partnership. Keep the approved upfront amount, its scope and additional partnership costs together.
- Link to the project interview application at `/launch-partner`. Ask about actual or anticipated work and willingness to train. Review locations individually.
- Show a starting price only with the configuration it covers. Keep unrelated prices out of sticky banners, forms and comparisons. Label equipment-only bundles clearly.
- Use short answers for buying questions. Confirm what buyers supply without turning an unverified budget estimate into an apparent fee.

## Phone layouts

<img src="docs/ui/phone.png" alt="Mobile homepage with the handoff scene above the copy and a full-width quote button" width="320">
<img src="docs/ui/catalog.png" alt="Mobile catalog with wrapping filters, a rounded photo area and product details on the paper surface" width="320">

- On the homepage, let the image reach the screen edges and fade into the copy below. Keep the phone and menu easy to reach. At 390 px the text has about 20 px of space on each side.
- Let the primary button span the available width on narrow screens. Keep the secondary link below it. Let filters wrap and place product details directly on the page.
- Keep touch targets at least 44 px, show keyboard focus and respect reduced motion. Keep important information visible without hovering. Avoid stacking sticky bars over form fields.

## What to avoid

- A mechanical dashboard look, especially rows of identical bordered tiles, nested cards, squared-off buttons or a separate box around every fact. Rounding every box still leaves a wall of boxes.
- Heavy uppercase display type, stencil lettering, hazard stripes, metal textures, decorative gauges or grids behind the copy.
- Full-page charcoal backgrounds, floating glass menus, glowing borders, animated price counters and pointer effects that compete with the task.
- Replacing the existing layout, typography or color system during a routine feature change. Reuse the closest existing section first.

## Review a change

1. Compare the new view with the screenshots above at desktop and phone widths. Check 320, 390, 768 and 1280 px for clipping or horizontal scrolling.
2. Ask what each visible boundary groups. If spacing or a single rule works as well, remove the extra container.
3. Check that the product, its qualifiers and the next action are easy to find. Keep the quote, partnership application and service paths distinct.

These screenshots show the local website on December 14, 2026, including the daylight backgrounds and separate starter rig purchase flow. They document appearance only. Verify offer details separately before publishing. See the [site design reference](design), [companion app guidance](docs/rfe-companion-app-ui.md), [homepage styles](src/components/LaunchPartnerPage.css) and [equipment styles](src/components/HeroSection.css).
