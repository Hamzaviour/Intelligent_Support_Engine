# ISE brand guide

## Name
**ISE**, short for Intelligent Support Engine. In running text and the wordmark it's written lowercase: `ise`. Use the full name once per page (hero eyebrow, footer, metadata), and "ISE" everywhere else.

## Idea: the dispatch desk
ISE should feel like a well-run support desk, not a sci-fi AI. The look is warm paper, ink, hairline rules and a single signal colour. It stays calm, competent and plain-spoken.

## Mark: "the dial"
Ten ticks around a ring, one for each agent, with a solid centre that stands for the customer. The tick at twelve o'clock is longer and fully inked: that's the agent holding the message right now.

- Component: `frontend/src/components/brand/Logo.tsx` (`<Logo />` for the wordmark lockup, `<LogoMark />` for the mark alone)
- `variant="solid"`: accent tile with paper ticks. This is the default (app icon, avatars, navbar).
- `variant="line"`: ink ticks with an accent centre, for watermarks and large decorative use.
- `spinning`: the active tick steps round the dial. It replaces generic spinners and typing dots. It respects `prefers-reduced-motion`.
- Favicon: `frontend/src/app/icon.svg`. OG image: `frontend/src/app/opengraph-image.tsx`.
- Keep clear space of at least ¼ of the mark's width. Don't recolour the ticks individually, add gradients or glows, or rotate the mark.

## Colour
| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg-base` | `#f2eee5` | `#14120e` | page |
| `--bg-surface` | `#f9f6ef` | `#1b1813` | bars, panels |
| `--text-primary` | `#1e1a13` | `#f1ece0` | ink |
| `--accent-primary` (Signal) | `#c63f15` | `#e05a30` | one action per view, the active tick |
| `--ok / --warn / --bad / --info` | green / ochre / red / slate-blue | lifted | status only |

Alternate accents (Harbor, Ochre, Ink) live in `globals.css` under `[data-theme]`. Signal is the brand default and the only one used in marketing.

## Type
- **Fraunces**: display headings and the wordmark. Use the italic with `'SOFT' 100, 'WONK' 1` for at most one emphasised phrase per headline.
- **Instrument Sans**: UI and body text.
- **JetBrains Mono**: IDs, agent traces, eyebrows (`.eyebrow`) and keyboard hints (`kbd.ise-kbd`).

## Voice
- Talk like a senior support lead: specific, calm and brief. "Ten agents on every ticket. A human one click away."
- Name the agents by their job (Intent, Refund, Escalation) rather than "AI magic".
- Never invent metrics in marketing copy. Facts only (10 agents, 4 stages, 1 click to a human).
- Don't use emoji, exclamation marks or "Welcome to the future of…".

## Motion
Motion is short (150–500 ms) and eased with `[0.16, 1, 0.3, 1]`. It reveals things once and never loops just for show. The only things that loop are the dial and the landing-page dispatch replay, and both stop under reduced motion.
