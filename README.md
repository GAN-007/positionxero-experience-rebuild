# Position Xero /experience — rebuild

A from-scratch rebuild of https://www.positionxero.com/experience: the scroll-driven 3D scene, the scroll choreography, the layout, and the phone layout.

**Stack:** Vite · three.js · GSAP ScrollTrigger + SplitText · Lenis. No framework.

```
npm i
npm run dev     # local
npm run build   # dist/
```

## How it is put together

### Render pipeline (`src/gl/engine.js`)
Four scenes render into their own targets every frame, then get composited:

1. **Main scene** – tile wall + construction grid + background wordmark, rendered once *without* the glass, copied to a 512² target, then the glass X is drawn on top sampling that copy (screen-space refraction).
2. **Light scene** – `#EAF2F5` room with a flat dark grid and the X as outlines (depth-only faces + white edges), seen through an orthographic "dive" camera.
3. **Service scene** – its own camera: three panels on a sine-curled wall, a ghost `SERVICES` type band, the Cognexa reel that peels to full screen.
4. **Thumbs** – the project panels, composited last.

Composite: a mix pass (diagonal bottom-left → top-right blade into the light scene, edge softness tracking wipe speed; crossfade to the service scene when the prism's light plane covers the screen) → threshold + separable blur bloom at ¼ res → final pass, which also performs the **loader reveal**: the loader canvas is a texture and the scene ripples open from it.

The camera's projection matrix is lerped from perspective to orthographic through the works outro.

### 3D elements
- **Tile wall** (`wall.js`) – one instanced mesh: a random quadtree of thin boxes bent onto a half cylinder. Faces show one of three noise-driven patterns that swap every 1–2 s, with per-tile UV-shift and black-out glitches, three XERO-wordmark tiling modes, a 16-style "WORKS" type atlas during the work intro, a blurred, saturated glow of the current project that sweeps in from the left, a dot matrix, and box sides that light up in the cursor's velocity wake.
- **Glass X** (`prism.js`) – two extruded halves split along the diagonal. Custom shader: 8-tap chromatic refraction of the scene behind, patchy frost from flow noise, GGX highlight, fresnel reflection of a procedural studio cube map. Pointer flicks spin it; each chapter has its own spin/return behaviour. Before the services the halves part and a holographic light plane in the cut unfolds until it covers the view, then dissolves into the service scene.
- **Project panels** (`panels.js`) – 16:9 LED sheets wrapped on a gentle cylinder, riding a descending spiral one step per project; content sits "behind the glass" (lens-warped RGB, parallax, recess shadow, sheen).
- **Shared textures** (`textures.js`) – simplex flow-noise FBO, pointer velocity ping-pong FBO, studio cube map, blocky lettering, works atlas, and generated project art that is replaced by the real screenshot when it loads (served from positionxero.com with CORS).

### Scroll + overlays (`scroll.js`, `ui.js`, `fx.js`)
- Runway sections with the original heights (kv 100vh, works intro 260, works 630, …, cognexa 190) drive ScrollTrigger progress values, section changes and snapping (one stop per project, weighted stops through the light chapters, vision → services, service cards, Cognexa).
- Fixed overlay layers: hero/stakes copy timed off the work-intro progress, project copy with SplitText character reveals, light-chapter titles drawn as SVG outlines then filled, calculator with blur in/out, service copy, Cognexa frame, chapter rail with sub-progress ticks, news HUD.
- Binary cursor trail (short vertical runs of 0/1 spawned behind pointer motion, palette switches in light chapters), loader (scrambled tagline, construction guides tied to load progress, X traced by arc length; skipped on repeat visits in the same session), and the footer **XERO construction** over glow blobs.
- Fallbacks: no-WebGL mode keeps every overlay readable; tab hidden pauses rendering; context loss handled; `prefers-reduced-motion` skips the loader and smoothing.
