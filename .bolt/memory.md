# Project memory

## Product intent & audience

- **The Market Arena**: mobile-first, self-contained interactive trading-education web app (Vite + React + Tailwind + Framer Motion).
- Teaches candlestick patterns via scripted 12-candle scenarios, blending education with gamified entertainment.
- Audience: retail traders/learners; plain-language educational content, never predictive of future candles.

## Brand personality & voice

- Sleek, confident, gamified — "arena battle" metaphor makes market dynamics a duel.
- Commentary is educational, explains *why* price moved after the fact; no forecasting.
- Three runtime-selectable entertainment tones: **Anime Battle**, **Sports Broadcast**, **Market Detective**; mode rewrites commentary for every candle.

## Visual design & UX direction

- Dark mode, card-based stacked layout, rounded corners; emerald (bulls) + gold (key levels, progress, accents); red for bearish.
- Top control row: Entertainment Mode pill toggle + Scenario Selector dropdown, above four vertical panels: chart → battle arena → commentary ticker → learning/discipline check.
- Custom SVG candlestick chart with per-scenario gold dashed key level.
- **Per-mode fully drawn SVG characters** (user explicitly wanted distinct, detailed fighters per mode, not generic icons):
  - Anime Battle: armored sword saint (Bull Vanguard, gold spiky hair, great sword) vs horn-haired shadow (Bear Shadow, curved blade, slash trails).
  - Sports Broadcast: athletes in numbered jerseys (9 vs 4) with headbands, sprint poses, speed lines.
  - Market Detective: trench-coat/fedora detective with magnifying glass vs shadowy suspect with glowing eyes and flashlight beam.
- Arena stage is taller with per-mode backgrounds (crimson battle aura / stadium stripes / case-file grid); impact flashes and screen shake on strikes; characters glow on attacks.
- Mode theming extends to arena badge (EPISODE / LIVE MATCH / CASE FILE), fighter titles, ticker title, stage glow, accent colors.
- Sound effects: synthesized via Web Audio (no asset files) — candle steps, lunge charge, counter whoosh-boom, mode-switch zap, scenario page-flip, quiz-unlock fanfare, quiz right/wrong tones. Mute toggle next to mode pills; audio requires first user interaction (browser autoplay policy).
- Controls: Previous / Next / Auto-Play / Reset; quiz unlocks at candle 12, 2 MCQs per scenario; 6-item discipline checklist with gold progress ring.
- Mobile-first responsive; Lucide icons.

## Decisions, constraints & rationale

- Each scenario module owns its 12 candles, key level, animations, per-mode commentary, quiz — single source of truth; no persistence or state library.
- Top-level state: `mode` + `scenarioId` (+ audio muted flag) in App; switching scenario resets `stepIndex`; all panels derive from these + current step.
- Mode switcher originally only changed text/badge (identical fighters across modes) — fixed by moving character art + accent colors + stage styling into mode themes.
- Character art implemented as detailed SVG components per mode; theme carries art, accents, stage styling.
- Audio is synthesized in code (Web Audio) rather than bundled files; sound triggers wired through App into chart, arena, and learning-check callbacks; chart/quiz/arena components are prop-driven, keyed per scenario to reset state.
- Stay within default template stack; Framer Motion is the only added dependency. `@/` path alias for imports. Type-check and build pass after changes.

## Open questions & assumptions

- No persistence: quiz results, checklist, progress, and mute preference reset on reload — assume acceptable.
- Auto-play pacing may need tuning; 9 mode×scenario commentary variants not yet user-verified.
- Sound and screen-shake effects can't be verified by the assistant — user asked to verify in preview; Web Audio requires first tap before sounds play.
- Accessibility (prefers-reduced-motion for shake/animations, audio cues) not yet addressed.
- No authentication, API, or backend involved.