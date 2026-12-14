import * as THREE from 'three';

const ASSET = 'https://www.positionxero.com/img/works/';

export const WORKS = [
  { img: 'cognexa.jpg', kicker: 'AI systems', sub: 'Automation + custom builds', name: 'Cognexa',
    desc: 'Our own AI company: the automation and custom AI builds behind the AI-search work that ships with every engagement here.',
    tags: ['automation', 'ai-search', 'custom-ai'], accent: '#3b4dff', bg: '#07080f' },
  { img: 'kv-01.jpg', kicker: 'Online quotes', sub: 'Configurator + paid search', name: 'Tiny Homes SA',
    desc: 'Prefab homes specced, priced and enquired for without a showroom visit.',
    tags: ['lead-gen', 'e-commerce', 'paid-ads'], accent: '#c2452a', bg: '#1a120d' },
  { img: 'otaku-kulture.jpg', kicker: 'Online orders', sub: 'Store + social demand', name: 'Otaku Kulture',
    desc: 'Anime and car-culture merch sold to a fandom that scrolls first and checks out fast.',
    tags: ['e-commerce', 'paid-ads', 'seo'], accent: '#ff2d6f', bg: '#0b0d1f' },
  { img: 'cajee-botes.jpg', kicker: 'WhatsApp bookings', sub: 'Local SEO + booking', name: 'Cajee Botes',
    desc: 'Orthotics, prosthetics and compression care: assessments booked on WhatsApp, found locally.',
    tags: ['healthcare', 'local-seo', 'booking'], accent: '#1fa38a', bg: '#f1f5f4' },
  { img: 'vital-socks.jpg', kicker: 'Online store', sub: 'Custom Shopify + SEO', name: 'Vital Socks',
    desc: 'Compression socks for nurses, runners and long office days, with a fit finder that sizes every pair by the ankle.',
    tags: ['e-commerce', 'web-design', 'seo'], accent: '#2f6bff', bg: '#eef2fb' },
  { img: 'austek-engineering.jpg', kicker: 'Quote requests', sub: 'Industrial site + local SEO', name: 'Austek Engineering',
    desc: 'Coded welding and stainless steel fabrication for Gauteng’s production plants, with every service set out and a quote request one click away.',
    tags: ['industrial', 'web-design', 'local-seo'], accent: '#2f5bff', bg: '#0b0f17' },
  { img: 'peak-leads.jpg', kicker: 'Booked calls', sub: '3D site + SEO', name: 'Peak Leads',
    desc: 'Lead generation for South African trades: a scroll-driven 3D site, a page for every service and a call booking flow.',
    tags: ['lead-gen', 'web-design', 'seo'], accent: '#ffb020', bg: '#0a0a0a' },
];

/* ------------------------------------------------------------------ helpers */
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

function fallbackCard(w) {
  return canvasTex(1024, 640, (g, W, H) => {
    g.fillStyle = w.bg; g.fillRect(0, 0, W, H);
    const dark = parseInt(w.bg.slice(1, 3), 16) < 128;
    g.fillStyle = dark ? 'rgba(255,255,255,.08)' : 'rgba(0,0,0,.06)'; g.fillRect(0, 0, W, 56);
    g.fillStyle = dark ? '#fff' : '#111'; g.font = '600 22px Archivo'; g.fillText(w.name, 40, 36);
    g.font = '700 74px Archivo'; g.fillText(w.kicker, 60, 280);
    g.fillStyle = w.accent; g.fillText(w.name.split(' ')[0] + '.', 60, 360);
    g.fillStyle = dark ? 'rgba(255,255,255,.6)' : 'rgba(0,0,0,.6)'; g.font = '400 24px Inter';
    g.fillText(w.sub, 62, 410);
    g.fillStyle = w.accent; g.beginPath(); g.roundRect(60, 460, 220, 58, 29); g.fill();
    g.fillStyle = '#fff'; g.font = '600 20px Inter'; g.fillText('Get a quote →', 96, 496);
  });
}

function mockWeb() { // service 01 fallback
  return canvasTex(1024, 680, (g, W, H) => {
    g.fillStyle = '#0b0f17'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#151b26'; g.fillRect(0, 0, W, 40);
    g.fillStyle = '#2a3342'; g.beginPath(); g.roundRect(20, 12, 420, 16, 8); g.fill();
    g.fillStyle = '#fff'; g.font = '700 86px Archivo'; g.fillText('Welds that', 60, 220); g.fillText('hold.', 60, 310);
    g.fillStyle = '#2f5bff'; g.fillRect(60, 380, 170, 46);
    g.fillStyle = '#9aa4b2'; g.font = '400 18px Inter'; g.fillText('Stainless fabrication for production plants', 60, 350);
    g.fillStyle = '#0f1520'; g.strokeStyle = '#2a3342'; g.lineWidth = 3;
    g.beginPath(); g.roundRect(700, 120, 240, 480, 30); g.fill(); g.stroke();
    g.fillStyle = '#fff'; g.font = '700 34px Archivo'; g.fillText('Welds that', 724, 220); g.fillText('hold', 724, 260);
    g.fillStyle = '#2f5bff'; g.fillRect(724, 300, 160, 36);
  });
}
function mockSearch() { // service 02 fallback
  return canvasTex(1024, 680, (g, W, H) => {
    g.fillStyle = '#04080c'; g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(46,230,255,.5)'; g.lineWidth = 2;
    g.beginPath(); g.roundRect(80, 60, 860, 54, 27); g.stroke();
    g.fillStyle = '#cfe9ef'; g.font = '400 22px "IBM Plex Mono"'; g.fillText('emergency plumber near me', 130, 95);
    g.strokeStyle = 'rgba(46,230,255,.35)'; g.strokeRect(80, 150, 860, 300);
    g.fillStyle = '#2EE6FF'; g.font = '400 16px "IBM Plex Mono"'; g.fillText('✦ AI ANSWER', 110, 190);
    g.fillStyle = 'rgba(255,255,255,.18)';
    for (let i = 0; i < 5; i++) g.fillRect(110, 220 + i * 30, 380 - i * 30, 10);
    g.strokeStyle = '#2EE6FF'; g.beginPath(); g.roundRect(110, 380, 250, 44, 22); g.stroke();
    g.fillStyle = '#2EE6FF'; g.fillText('● YOUR BUSINESS', 140, 408);
    g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(80, 500, 420, 12); g.fillRect(80, 530, 300, 12);
  });
}

function loadTex(url, fallback, mgr) {
  const tex = fallback;
  const l = new THREE.ImageLoader(mgr); l.setCrossOrigin('anonymous');
  l.load(url, (img) => { tex.image = img; tex.needsUpdate = true; tex.userData.real = true; }, undefined, () => {});
  return tex;
}

/* X logo outline (from the 32-unit SVG mark) */
function xShape(size) {
  const p = [[4,4],[12,4],[16,10],[20,4],[28,4],[20,16],[28,28],[20,28],[16,22],[12,28],[4,28],[12,16]];
  const s = size / 24, sh = new THREE.Shape();
  p.forEach(([x, y], i) => { const X = (x - 16) * s, Y = (16 - y) * s; i ? sh.lineTo(X, Y) : sh.moveTo(X, Y); });
  sh.closePath();
  return sh;
}

/* ------------------------------------------------------------------ scene */
export function createScene(canvas, { mobile, onProgress }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.setClearColor(0x000000, 1);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x000000, 0.018);
  const camera = new THREE.PerspectiveCamera(mobile ? 50 : 38, 1, 0.1, 200);
  camera.position.set(0, 0, 11);

  const mgr = new THREE.LoadingManager();
  mgr.onProgress = (_, l, t) => onProgress?.(l / t); // fires on success and on error

  /* --- environment for the glass: dark room with coloured light bars --- */
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.add(new THREE.Mesh(new THREE.SphereGeometry(20, 32, 16), new THREE.MeshBasicMaterial({ color: 0x05070a, side: THREE.BackSide })));
  const bar = (color, w, h, pos, rot = 0, k = 1) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(...pos); m.lookAt(0, 0, 0); m.rotateZ(rot); envScene.add(m);
  };
  bar(0x2ee6ff, 2.2, 14, [-9, 2, 6], 0, 3);
  bar(0x3046ff, 4, 16, [9, 0, 3], 0.2, 2.4);
  bar(0xffffff, 1.2, 18, [0, 0, 12], 0, 4);
  bar(0xff6a1f, 2, 10, [6, -5, -9], 0.6, 2.2);
  bar(0x9b5cff, 3, 12, [-7, 6, -10], -0.4, 1.6);
  bar(0xffffff, 16, .6, [0, 12, 2], 0, 2.5);
  const env = pmrem.fromScene(envScene, 0.02).texture;
  pmrem.dispose(); envScene.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } });
  scene.environment = env;

  /* --- tunnel: vertical cylinder with grid, cells and ghost words --- */
  const words = canvasTex(2048, 512, (g, W, H) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
    g.font = '700 300px Archivo'; g.textBaseline = 'middle';
    g.strokeStyle = '#fff'; g.lineWidth = 6;
    const list = ['WORK', 'SEO', 'LEADS', 'AI'];
    let x = 40; list.forEach((w) => { g.strokeText(w, x, H / 2); x += g.measureText(w).width + 140; });
  });
  words.wrapS = words.wrapT = THREE.RepeatWrapping; words.colorSpace = THREE.NoColorSpace;

  const tunnelMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, transparent: false, fog: false,
    uniforms: { uTime: { value: 0 }, uScroll: { value: 0 }, uTint: { value: new THREE.Color(0x0b2a33) },
      uWords: { value: words }, uWordAmt: { value: 1 }, uBright: { value: 1 } },
    vertexShader: `varying vec2 vUv; varying vec3 vPos; void main(){ vUv=uv; vPos=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `
      uniform float uTime,uScroll,uWordAmt,uBright; uniform vec3 uTint; uniform sampler2D uWords;
      varying vec2 vUv; varying vec3 vPos;
      float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float gridLine(vec2 g, float w){ vec2 d=abs(fract(g)-.5); vec2 fw=fwidth(g); vec2 l=smoothstep(vec2(.5)-fw*w,vec2(.5),d); return max(l.x,l.y); }
      void main(){
        vec2 uv=vec2(vUv.x, vUv.y*1.6 + uScroll);
        vec2 g=uv*vec2(96.,60.);
        float fine=gridLine(g,1.2);
        float major=gridLine(uv*vec2(12.,7.5),1.6);
        vec2 cell=floor(uv*vec2(12.,7.5));
        float h=hash(cell);
        float lit=step(.72,h)*(.5+.5*sin(uTime*.6+h*30.));
        vec3 col=uTint*lit*.55;
        col+=vec3(.55,.62,.66)*fine*.32 + vec3(.6,.7,.74)*major*.25;
        vec2 wuv=vec2(vUv.x*2.,uv.y*1.4+.2);
        float w=texture2D(uWords,wuv).r;
        col+=vec3(.75,.8,.85)*w*.075*uWordAmt;
        float fadeY=smoothstep(0.,.25,vUv.y)*(1.-smoothstep(.75,1.,vUv.y));
        gl_FragColor=vec4(col*fadeY*uBright,1.);
      }`,
  });
  const tunnel = new THREE.Mesh(new THREE.CylinderGeometry(16, 16, 46, mobile ? 64 : 128, 1, true), tunnelMat);
  tunnel.position.z = -4;
  scene.add(tunnel);

  /* floor bowl grid */
  const floor = new THREE.Mesh(new THREE.CircleGeometry(16, 64), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { uBright: tunnelMat.uniforms.uBright },
    vertexShader: `varying vec2 vP; void main(){ vP=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `uniform float uBright; varying vec2 vP; void main(){ float r=length(vP); float a=atan(vP.y,vP.x);
      float ring=(1.-smoothstep(0.,.04,abs(fract(r*.9)-.5)-.46)); float sp=(1.-smoothstep(0.,.02,abs(fract(a*12./6.2832)-.5)-.48));
      gl_FragColor=vec4(vec3(.5,.6,.65)*(ring+sp)*.22*(1.-smoothstep(4.,16.,r))*uBright, 1.); }`,
  }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, -9, -4);
  scene.add(floor);

  /* plus markers */
  const PN = mobile ? 70 : 140, pp = new Float32Array(PN * 3);
  for (let i = 0; i < PN; i++) { const a = Math.random() * Math.PI * 2, r = 6 + Math.random() * 9; pp.set([Math.cos(a) * r, (Math.random() - .5) * 18, Math.sin(a) * r - 4], i * 3); }
  const pGeo = new THREE.BufferGeometry(); pGeo.setAttribute('position', new THREE.BufferAttribute(pp, 3));
  const plus = new THREE.Points(pGeo, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { uPx: { value: renderer.getPixelRatio() }, uA: { value: 1 } },
    vertexShader: `uniform float uPx; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=14.*uPx; gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `uniform float uA; void main(){ vec2 p=abs(gl_PointCoord-.5); float c=max(step(p.x,.04)*step(p.y,.42),step(p.y,.04)*step(p.x,.42)); if(c<.5)discard; gl_FragColor=vec4(vec3(.8,.86,.9),.55*uA); }`,
  }));
  scene.add(plus);

  /* --- the glass X --- */
  const xGeo = new THREE.ExtrudeGeometry(xShape(5.2), { depth: 1.15, bevelEnabled: true, bevelThickness: .1, bevelSize: .07, bevelSegments: mobile ? 2 : 4, curveSegments: 1 });
  xGeo.center();
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0xffffff, metalness: 0.05, roughness: 0.12, transmission: 1, thickness: 1.4, ior: 1.6,
    iridescence: 1, iridescenceIOR: 1.35, iridescenceThicknessRange: [180, 820], dispersion: mobile ? 0 : .65,
    clearcoat: 1, clearcoatRoughness: .08, envMapIntensity: 1.6, attenuationColor: new THREE.Color(0xc8d2e6), attenuationDistance: 4.5,
    specularIntensity: 1,
  });
  // scanline shimmer for the "glitched glass" look
  glass.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = { value: 0 }; glass.userData.sh = sh;
    sh.fragmentShader = 'uniform float uTime;\n' + sh.fragmentShader.replace('#include <dithering_fragment>',
      `#include <dithering_fragment>
       float sl = sin(gl_FragCoord.y*1.3 + uTime*14.)*.5+.5;
       float band = step(.985, fract(gl_FragCoord.y*.004 + uTime*.11));
       gl_FragColor.rgb += vec3(.035)*sl + vec3(.10,.14,.2)*band;`);
  };
  const X = new THREE.Mesh(xGeo, glass);
  const xGroup = new THREE.Group(); xGroup.add(X); scene.add(xGroup);

  /* blue core inside X for the hero (gives the transmission something to bend) */
  const core = new THREE.Mesh(new THREE.ShapeGeometry(xShape(4.6)), new THREE.MeshBasicMaterial({ color: 0x1b2cff, transparent: true, opacity: .45, depthWrite: false }));
  core.position.z = -1.4; xGroup.add(core);

  /* --- XERO wordmark --- */
  const wm = canvasTex(2048, 600, (g, W, H) => {
    g.clearRect(0, 0, W, H); g.font = '700 470px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.shadowColor = 'rgba(140,190,255,.95)'; g.shadowBlur = 60; g.fillStyle = '#fff';
    g.fillText('XERO', W / 2, H / 2 + 20); g.shadowBlur = 0; g.fillText('XERO', W / 2, H / 2 + 20);
  });
  const wordmark = new THREE.Mesh(new THREE.PlaneGeometry(9, 9 * 600 / 2048), new THREE.MeshBasicMaterial({ map: wm, transparent: true, depthWrite: false, toneMapped: false }));
  wordmark.position.z = 1.4; scene.add(wordmark);

  /* --- works ring --- */
  const R = 4.3, step = (Math.PI * 2) / 9, theta = 0.78, ph = 2.05;
  const ring = new THREE.Group(); scene.add(ring);
  const panels = WORKS.map((w, i) => {
    const tex = loadTex(ASSET + w.img, fallbackCard(w), mgr);
    const geo = new THREE.CylinderGeometry(R, R, ph, 32, 1, true, -theta / 2, theta);
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, side: THREE.DoubleSide, toneMapped: false, depthWrite: false });
    const m = new THREE.Mesh(geo, mat); m.rotation.y = i * step; m.renderOrder = 5;
    // thin frame
    const edge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.CylinderGeometry(R + .01, R + .01, ph, 16, 1, true, -theta / 2, theta), 30),
      new THREE.LineBasicMaterial({ color: 0x9fb0bb, transparent: true, opacity: 0 }));
    edge.rotation.y = i * step;
    ring.add(m, edge); m.userData.edge = edge;
    return m;
  });

  /* --- service screens --- */
  const svcGroup = new THREE.Group(); scene.add(svcGroup);
  const svcPanels = [['service-web.jpg', mockWeb()], ['service-search.jpg', mockSearch()]].map(([f, fb], i) => {
    const tex = loadTex(ASSET + f, fb, mgr);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2.9), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, toneMapped: false, depthWrite: false }));
    const frame = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(4.45, 2.95)), new THREE.LineBasicMaterial({ color: i ? 0x2ee6ff : 0xff6a1f, transparent: true, opacity: 0 }));
    m.add(frame); m.userData.frame = frame; svcGroup.add(m); return m;
  });

  /* ------------------------------------------------------------------ state */
  const S = { // damped current values
    xX: 0, xY: 0, xZ: 0, xS: 1, xRy: -.35, xRx: .12, wm: 1, ring: 0, ringA: 0, tint: 0, words: 1, bright: 1, svc: 0, svcA: 0, core: 1, camZ: 11, sceneX: 0, sceneY: 0,
  };
  const T = { ...S };
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  addEventListener('pointermove', (e) => { pointer.x = e.clientX / innerWidth - .5; pointer.y = e.clientY / innerHeight - .5; }, { passive: true });

  function resize() {
    const w = innerWidth, h = Math.max(innerHeight, document.documentElement.clientHeight);
    renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.fov = w / h < .8 ? 56 : 38; camera.updateProjectionMatrix();
  }
  resize(); addEventListener('resize', resize);

  const clock = new THREE.Clock();
  let slow = 0, fast = 0;
  let quality = Math.min(devicePixelRatio, mobile ? 1.5 : 2);

  function render(scrollY, targets, visible) {
    const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
    Object.assign(T, targets);
    const k = 1 - Math.exp(-dt * 6);
    for (const key in S) S[key] += (T[key] - S[key]) * (key === 'ring' ? 1 - Math.exp(-dt * 5) : k);
    pointer.sx += (pointer.x - pointer.sx) * k; pointer.sy += (pointer.y - pointer.sy) * k;
    if (!visible) return;
    slow = dt > .026 ? slow + 1 : 0; fast = dt < .019 ? fast + 1 : 0;
    if (slow > 45 && quality > 1) { quality = Math.max(1, quality - .25); renderer.setPixelRatio(quality); plus.material.uniforms.uPx.value = quality; slow = 0; }
    if (fast > 240 && quality < Math.min(devicePixelRatio, mobile ? 1.5 : 2)) { quality = Math.min(quality + .25, devicePixelRatio, mobile ? 1.5 : 2); renderer.setPixelRatio(quality); plus.material.uniforms.uPx.value = quality; fast = 0; }

    const portrait = camera.aspect < .8;
    tunnelMat.uniforms.uTime.value = t;
    tunnelMat.uniforms.uScroll.value = scrollY * 0.00006;
    tunnelMat.uniforms.uWordAmt.value = S.words;
    tunnelMat.uniforms.uBright.value = S.bright;
    tunnelMat.uniforms.uTint.value.setRGB(0.04 + .05 * S.tint, 0.17 - .05 * S.tint, 0.21 + .12 * S.tint);
    tunnel.rotation.y = scrollY * 0.00012 + pointer.sx * .05;
    plus.rotation.y = tunnel.rotation.y * .7;
    plus.material.uniforms.uA.value = S.bright;
    if (glass.userData.sh) glass.userData.sh.uniforms.uTime.value = t;

    // X
    xGroup.position.set(S.xX + S.sceneX, S.xY + S.sceneY + Math.sin(t * .8) * .06, S.xZ);
    const sc = S.xS * (portrait ? .78 : 1); xGroup.scale.setScalar(sc);
    xGroup.rotation.set(S.xRx + pointer.sy * .25, S.xRy + pointer.sx * .45 + Math.sin(t * .35) * .06, 0);
    core.material.opacity = .55 * S.core;
    wordmark.material.opacity = S.wm; wordmark.visible = S.wm > .01;
    wordmark.position.set(S.sceneX, S.sceneY + (portrait ? .2 : 0), 1.6 + (1 - S.wm) * 1.2);
    wordmark.scale.setScalar(portrait ? .62 : 1);

    // ring
    ring.position.set(S.sceneX + (portrait ? 0 : .6), S.sceneY + (portrait ? .9 : .1), 0);
    ring.rotation.y = -S.ring * step;
    ring.visible = S.ringA > .01;
    panels.forEach((m, i) => {
      const d = Math.abs(i - S.ring);
      const a = S.ringA * Math.max(0, 1 - Math.max(0, d - .6) * .55);
      m.material.opacity = a;
      const f = Math.max(0, 1 - d); // active brightness
      m.material.color.setScalar(.45 + .55 * f);
      m.userData.edge.material.opacity = a * .35;
    });
    ring.scale.setScalar(portrait ? .72 : 1);

    // service screens
    svcGroup.position.set(portrait ? 0 : 2.6, portrait ? 1.5 : .35, 1);
    svcGroup.scale.setScalar(portrait ? .72 : 1);
    svcPanels.forEach((m, i) => {
      const d = S.svc - i, a = S.svcA * Math.max(0, 1 - Math.abs(d) * 1.6);
      m.material.opacity = a; m.userData.frame.material.opacity = a * .6; m.visible = a > .01;
      m.position.set(-d * 1.2, 0, -Math.abs(d) * 2);
      m.rotation.y = -.32 + d * .5 + pointer.sx * .12; m.rotation.x = pointer.sy * .06;
    });

    camera.position.set(pointer.sx * .35, -pointer.sy * .2, S.camZ);
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
    return S.ring;
  }

  return { render, resize, manager: mgr, count: WORKS.length };
}
