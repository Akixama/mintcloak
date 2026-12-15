// Small UI kit: seeded randomness, token art, keyhole-coin badges and formatting.

export function hashSeed(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const MINT = '#5ad19a';
export const INK = '#08080a';

/** The logo's keyhole, scaled to a coin of radius r centred on (cx, cy), as an SVG path. */
export function keyholePath(cx: number, cy: number, r: number) {
  const hr = r * 0.25, hy = cy - r * 0.214;
  const f = (n: number) => n.toFixed(2);
  return `M${f(cx - hr)} ${f(hy)}a${f(hr)} ${f(hr)} 0 1 1 ${f(hr * 2)} 0a${f(hr)} ${f(hr)} 0 1 1 ${f(-hr * 2)} 0Z` +
    `M${f(cx - r * 0.143)} ${f(cy - r * 0.071)}L${f(cx + r * 0.143)} ${f(cy - r * 0.071)}L${f(cx + r * 0.232)} ${f(cy + r * 0.5)}L${f(cx - r * 0.232)} ${f(cy + r * 0.5)}Z`;
}

/** Whether a point (in coin radii from the centre) falls inside the keyhole. */
export function inKeyhole(dx: number, dy: number) {
  if (dx * dx + (dy + 0.214) ** 2 < 0.0625) return true;
  if (dy < -0.071 || dy > 0.5) return false;
  return Math.abs(dx) < 0.143 + ((dy + 0.071) / 0.571) * 0.089;
}

/** Clockwise arc from the top covering fraction p of a circle, as an SVG path. */
export function arcPath(cx: number, cy: number, r: number, p: number) {
  const q = Math.min(0.9999, Math.max(0, p));
  const a = -Math.PI / 2 + q * Math.PI * 2;
  return `M${cx} ${cy - r}A${r} ${r} 0 ${q > 0.5 ? 1 : 0} 1 ${(cx + Math.cos(a) * r).toFixed(2)} ${(cy + Math.sin(a) * r).toFixed(2)}`;
}

/**
 * A launch as a keyhole coin, in SVG: the ring fills with curve progress and at
 * graduation (p = 1) the coin locks into the logo, solid mint with a dark keyhole.
 */
export function lockMark(cx: number, cy: number, r: number, p: number) {
  if (p >= 0.999) return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${MINT}"/><circle cx="${cx}" cy="${cy}" r="${r * 0.79}" fill="none" stroke="${INK}" stroke-opacity=".25" stroke-width="${Math.max(0.8, r * 0.07)}"/><path d="${keyholePath(cx, cy, r)}" fill="${INK}"/>`;
  const w = Math.max(1.4, Math.min(r * 0.16, 5));
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#0c0c0f" stroke="rgba(244,242,233,.3)"/>${p > 0.01 ? `<path d="${arcPath(cx, cy, r - w / 2, p)}" fill="none" stroke="${MINT}" stroke-width="${w}" stroke-linecap="round"/>` : ''}<path d="${keyholePath(cx, cy, r)}" fill="#f4f2e9" fill-opacity="${(0.4 + p * 0.45).toFixed(2)}"/>`;
}

/** Small keyhole coin for badges, drawn in the badge's own colour. */
export function lockIcon(p: number, size = 12) {
  const c = size / 2, r = c - 1;
  return `<svg viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="1"/>${p > 0.01 ? `<path d="${arcPath(c, c, r, p)}" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>` : ''}<path d="${keyholePath(c, c, r * 1.05)}" fill="currentColor"/></svg>`;
}

/** The same keyhole coin on a canvas, for the page scenes and the hero. */
export function drawLock(c: CanvasRenderingContext2D, x: number, y: number, r: number, p: number, alpha = 1) {
  c.globalAlpha = alpha;
  const locked = p >= 0.999;
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  c.fillStyle = locked ? MINT : '#0c0c0f'; c.fill();
  if (locked) {
    c.strokeStyle = 'rgba(8,8,10,.25)'; c.lineWidth = Math.max(0.8, r * 0.07);
    c.beginPath(); c.arc(x, y, r * 0.79, 0, Math.PI * 2); c.stroke();
  } else {
    c.strokeStyle = 'rgba(244,242,233,.3)'; c.lineWidth = 1; c.stroke();
    if (p > 0.01) {
      const w = Math.max(1.4, Math.min(r * 0.16, 5));
      c.strokeStyle = MINT; c.lineWidth = w; c.lineCap = 'round';
      c.beginPath(); c.arc(x, y, r - w / 2, -Math.PI / 2, -Math.PI / 2 + p * Math.PI * 2); c.stroke();
      c.lineCap = 'butt';
    }
  }
  if (r >= 4.5) {
    c.fillStyle = locked ? INK : `rgba(244,242,233,${0.4 + p * 0.45})`;
    c.fill(new Path2D(keyholePath(x, y, r)));
  }
  c.globalAlpha = 1;
}

const hues = [8, 22, 34, 44, 196, 208, 222, 338, 352, 186];

/** Deterministic token art from a seed. No text, so it is safe to inline. */
export function tokenArt(seed: string) {
  const random = rng(hashSeed(seed));
  const hue = hues[Math.floor(random() * hues.length)];
  const motif = Math.floor(random() * 4);
  const id = `a${hashSeed(seed).toString(36)}`;
  const sat = 30 + Math.round(random() * 28);
  const glowX = 30 + Math.round(random() * 40);
  const glowY = 25 + Math.round(random() * 40);
  const ink = `hsl(${hue} ${sat}% 74%)`;
  const deep = `hsl(${hue} ${sat}% 16%)`;
  let shape = '';
  if (motif === 0) {
    const p = 0.18 + random() * 0.5;
    shape = `<circle cx="100" cy="62" r="34" fill="${deep}" stroke="${ink}" stroke-opacity=".3"/><path d="${arcPath(100, 62, 31, p)}" fill="none" stroke="${ink}" stroke-width="6" stroke-linecap="round" opacity=".92"/><path d="${keyholePath(100, 62, 34)}" fill="${ink}" opacity=".92"/>`;
  } else if (motif === 1) {
    for (let i = 0; i < 7; i++) shape += `<circle cx="${70 + random() * 60}" cy="${50 + random() * 30}" r="${10 + i * 9}" fill="none" stroke="${ink}" stroke-opacity="${0.75 - i * 0.09}" stroke-width="${1.6 - i * 0.12}"/>`;
  } else if (motif === 2) {
    shape = `<circle cx="100" cy="86" r="40" fill="${ink}" opacity=".9"/>`;
    for (let i = 0; i < 6; i++) shape += `<rect x="0" y="${88 + i * 7}" width="200" height="${2 + i * 0.6}" fill="#08080a"/>`;
    shape += `<rect x="0" y="126" width="200" height="12" fill="#08080a"/>`;
  } else {
    shape = `<ellipse cx="100" cy="62" rx="70" ry="20" fill="none" stroke="${ink}" stroke-opacity=".5" transform="rotate(${-20 + random() * 40} 100 62)"/><ellipse cx="100" cy="62" rx="46" ry="13" fill="none" stroke="${ink}" stroke-opacity=".35" transform="rotate(${-30 + random() * 60} 100 62)"/><circle cx="100" cy="62" r="16" fill="${ink}"/><circle cx="${40 + random() * 120}" cy="${30 + random() * 60}" r="3" fill="${ink}"/>`;
  }
  let stars = '';
  for (let i = 0; i < 14; i++) stars += `<circle cx="${(random() * 200).toFixed(1)}" cy="${(random() * 125).toFixed(1)}" r="${(0.4 + random() * 0.8).toFixed(2)}" fill="#fff" opacity="${(0.15 + random() * 0.45).toFixed(2)}"/>`;
  return `<svg class="art" viewBox="0 0 200 125" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="${id}" cx="${glowX}%" cy="${glowY}%" r="75%"><stop offset="0" stop-color="hsl(${hue} ${sat}% 24%)"/><stop offset="1" stop-color="#0a0a0c"/></radialGradient></defs><rect width="200" height="125" fill="url(#${id})"/>${stars}${shape}</svg>`;
}

export function artSquare(seed: string, image?: string) {
  if (image) return `<img class="art" src="${encodeURI(image)}" alt="" style="object-fit: cover; background: #111" />`;
  return tokenArt(seed).replace('viewBox="0 0 200 125"', 'viewBox="37 0 125 125"');
}

export type BadgeKind = 'live' | 'curve' | 'graduated' | 'new' | 'sample' | 'loading' | 'planned' | 'gated' | 'built';

export function badge(kind: BadgeKind, label: string, progress = 0) {
  const el = document.createElement('span');
  el.className = `badge${kind === 'sample' ? ' sample' : kind === 'planned' || kind === 'gated' ? ' quiet' : ''}`;
  let icon = '';
  if (kind === 'live' || kind === 'new') icon = '<span class="radar" aria-hidden="true"></span>';
  else if (kind === 'curve') icon = lockIcon(progress);
  else if (kind === 'graduated' || kind === 'built') icon = `<svg viewBox="0 0 12 12" aria-hidden="true" class="check-draw"><circle cx="6" cy="6" r="5.5" fill="currentColor" opacity=".9"/><path d="M3.4 6.2 5.2 8l3.4-3.8" fill="none" stroke="#08080a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  else if (kind === 'loading') icon = '<span class="spin" aria-hidden="true"></span>';
  else if (kind === 'sample') icon = '<svg viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="4.5" fill="none" stroke="currentColor" stroke-dasharray="2 2"/></svg>';
  else if (kind === 'planned') icon = '<svg viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="4.5" fill="none" stroke="currentColor"/></svg>';
  else if (kind === 'gated') icon = '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="2.5" y="5.5" width="7" height="5" rx="1" fill="none" stroke="currentColor"/><path d="M4 5.5V4a2 2 0 0 1 4 0v1.5" fill="none" stroke="currentColor"/></svg>';
  el.innerHTML = icon;
  el.append(label);
  return el;
}

export function ago(ms: number, now = Date.now()) {
  const s = Math.max(0, Math.round((now - ms) / 1000));
  if (s < 60) return `${s}s ago`;
  const m = Math.round(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.round(m / 60);
  if (h < 48) return `${h}h ago`;
  return `${Math.round(h / 24)}d ago`;
}

export function fmt(value: number, maxDigits?: number) {
  const abs = Math.abs(value);
  const digits = maxDigits ?? (abs >= 1000 ? 0 : abs >= 100 ? 1 : abs >= 1 ? 2 : abs >= 0.01 ? 3 : 4);
  return value.toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: 0 });
}

export function compact(value: number) {
  return new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: value >= 1e6 ? 1 : 0 }).format(value);
}

const subscripts = '₀₁₂₃₄₅₆₇₈₉';
/** 0.00000004444 → 0.0₇4444, the way trading screens show tiny token prices. */
export function tiny(p: number) {
  if (!isFinite(p) || p <= 0) return '0';
  if (p >= 1) return p.toLocaleString('en-US', { maximumFractionDigits: 2 });
  if (p >= 0.01) return p.toFixed(4);
  let zeros = Math.floor(-Math.log10(p));
  let sig = Math.round(p * 10 ** (zeros + 4));
  if (sig >= 10_000) { zeros -= 1; sig = Math.round(sig / 10); }
  const digits = String(sig).padStart(4, '0');
  if (zeros < 3) return `0.${'0'.repeat(zeros)}${digits}`;
  return `0.0${String(zeros).split('').map((d) => subscripts[+d]).join('')}${digits}`;
}

/** Dollar amounts the way trading screens show them: $131.7K, $12.34, $0.0₅1234. */
export function usd(v: number) {
  const abs = Math.abs(v);
  if (abs >= 1e9) return `$${(v / 1e9).toFixed(2)}B`;
  if (abs >= 1e6) return `$${(v / 1e6).toFixed(2)}M`;
  if (abs >= 1e4) return `$${(v / 1e3).toFixed(1)}K`;
  if (abs >= 1e3) return `$${(v / 1e3).toFixed(2)}K`;
  if (abs >= 0.01) return `$${v.toFixed(2)}`;
  return `$${tiny(v)}`;
}

/** Compact token or SOL amounts: 31.87K, 2.05M, 0.068. */
export function amount(v: number) {
  const abs = Math.abs(v);
  if (abs >= 1e9) return `${(v / 1e9).toFixed(2)}B`;
  if (abs >= 1e6) return `${(v / 1e6).toFixed(2)}M`;
  if (abs >= 1e3) return `${(v / 1e3).toFixed(2)}K`;
  if (abs >= 1) return v.toFixed(2);
  if (abs >= 0.001) return v.toFixed(3);
  return tiny(v);
}

export function short(address: string) {
  return address.length > 12 ? `${address.slice(0, 4)}…${address.slice(-4)}` : address;
}

/** Count-up for figures. Ported from React Bits' CountUp (MIT + Commons Clause). */
export function countUp(el: HTMLElement, to: number, format: (n: number) => string, duration = 1400) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const from = Number(el.dataset.value || 0);
  el.dataset.value = String(to);
  if (reduce || from === to) { el.textContent = format(to); return; }
  const start = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
    el.textContent = format(from + (to - from) * eased);
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export function toast(html: string, timeout = 5200) {
  const host = document.getElementById('toasts');
  if (!host) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = html;
  host.append(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 400); }, timeout);
}

export const escapeHtml = (text: string) => text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));

/** The hue a token's generated art uses, so its card can carry the same colour. */
export function tokenHue(seed: string) {
  const random = rng(hashSeed(seed));
  return hues[Math.floor(random() * hues.length)];
}

/** Small bonding curve with the token's position on it. */
export function miniCurve(progress: number, migrated: boolean) {
  const W = 280, H = 64, L = 6, R = 10, T = 10, B = 8;
  const k = 0.25, p = (s: number) => Math.pow(1 + k * s, 2), p0 = p(0), p10 = p(10);
  const X = (s: number) => L + (s / 10) * (W - L - R);
  const Y = (s: number) => T + (1 - (p(s) - p0) / (p10 - p0)) * (H - T - B);
  const raised = migrated ? 10 : Math.min(10, Math.max(0, progress * 10));
  const pts = (to: number) => Array.from({ length: 41 }, (_, i) => (i / 40) * to).map((s) => `${X(s).toFixed(1)},${Y(s).toFixed(1)}`).join(' ');
  const mx = X(raised), my = Y(raised), id = `mc${Math.round(progress * 1000)}${migrated ? 'g' : ''}`;
  return `<svg class="lc-curve" viewBox="0 0 ${W} ${H}" aria-hidden="true">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5ad19a" stop-opacity=".24"/><stop offset="1" stop-color="#5ad19a" stop-opacity="0"/></linearGradient></defs>
    <line x1="${L}" y1="${H - B}" x2="${W - R}" y2="${H - B}" stroke="rgba(240,239,234,.1)"/>
    <line x1="${X(10)}" y1="${T - 4}" x2="${X(10)}" y2="${H - B}" stroke="rgba(240,239,234,.18)" stroke-dasharray="2 3"/>
    <polyline points="${pts(10)}" fill="none" stroke="rgba(240,239,234,.2)" stroke-dasharray="2 4"/>
    ${raised > 0 ? `<polygon points="${X(0)},${H - B} ${pts(raised)} ${mx},${H - B}" fill="url(#${id})"/><polyline points="${pts(raised)}" fill="none" stroke="#5ad19a" stroke-width="1.6" stroke-linecap="round"/>` : ''}
    <circle class="lc-dot-halo" cx="${mx}" cy="${my}" r="9" fill="rgba(90,209,154,.16)"/>
    <circle cx="${mx}" cy="${my}" r="4" fill="#5ad19a"/>
  </svg>`;
}
