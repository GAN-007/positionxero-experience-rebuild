# Position Xero /experience — rebuild

A from-scratch rebuild of https://www.positionxero.com/experience: the scroll-driven 3D scene, the scroll choreography, the layout and the phone layout.

**Stack:** Vite · three.js · Lenis (smooth scroll). No frameworks.

## What's in it
- **Glass X** — `ExtrudeGeometry` of the logo mark with `MeshPhysicalMaterial` (transmission, iridescence, dispersion, clearcoat) lit by a PMREM environment built from coloured light bars, plus a scan-line shimmer injected via `onBeforeCompile`.
- **Tunnel** — inside of a vertical cylinder with a procedural grid / lit-cell / ghost-word shader, a floor bowl and floating `+` markers.
- **Works ring** — seven curved panels on a ring that orbit to the front one at a time as you scroll, with the HUD card swapping in sync.
- **Scroll model** — each chapter is a tall `.runway` section with a sticky HUD. Every frame, section progress is mapped to scene targets (keyframes in `targets()`), which are damped toward, so the 3D and the copy stay locked to the scrollbar.
- **Light chapters** — Position zero, the revenue calculator and the 90-day method fade to a light veil (WebGL stops rendering behind it).
- **Phone** — portrait camera FOV, scene shifted up so the HUD sits in a bottom gradient sheet, scrollable chapter rail, lower DPR and cheaper glass (no dispersion).
- Loader line drawing, binary cursor trail, chapter rail with progress, `prefers-reduced-motion` support.

Project screenshots are loaded from positionxero.com (served with CORS); if they fail, drawn fallbacks are used.

```
npm i
npm run dev     # local
npm run build   # dist/
```

## Release improvements
Adaptive device pixel ratio, corrected GLSL fade edges, bounded loader, keyboard-operable portfolio navigation, reduced-motion and WebGL-loss static layouts, live calculator outputs, real outbound navigation, and a Vercel build gate (`npm test && npm run build`). The demonstration is marked noindex and is not the official Position Xero site. External portfolio assets remain best-effort with canvas fallbacks.

```sh
npm ci
npm test
npm run build
```

## Reference parity pass
Browser inspection identified the mobile navigation, linked portfolio, calculator ranges, pricing presentation, markets, blog links, footer and independent canvas outro as gaps. These are now implemented. The USD display uses an illustrative fixed 0.10 multiplier matching the reference pricing convention, not a live FX rate. Blog illustrations and outro are independently drawn, not copied from the original bundle. Analytics identifiers are intentionally not replicated. GPU visual parity still requires a WebGL2-enabled browser.

The supplied browser-saved HTML establishes a 100 × 88 header/fallback polygon and a 237 × 206 closing polygon, with different notch coordinates. The shared geometry module models both, with automated checks. The initial statement now fades into a claim and then a stakes beat. Original external CSS/JS files and binary assets are not included in that single HTML file; the three.js scene remains an independent approximation.
