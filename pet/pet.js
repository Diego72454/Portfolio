const CSS = `
.pp-root{position:fixed;left:0;top:0;z-index:9999;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab;will-change:transform}
.pp-sprite{width:100%;height:100%}
.pp-img{position:relative;width:100%;height:100%;background:no-repeat 50% 100%/contain;transform-origin:50% 100%;pointer-events:none;transition:filter .4s}
.pp-shadow{position:absolute;left:18%;right:18%;bottom:-2px;height:9%;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.28),transparent)}
.pp-air .pp-shadow,.pp-drag .pp-shadow,.pp-happy .pp-shadow{opacity:0}
.pp-zzz{position:absolute;right:2%;top:4%;pointer-events:none;display:none}
.pp-zzz b{position:absolute;right:0;top:0;font:700 15px system-ui,sans-serif;color:#7a8aa0;opacity:0;animation:pp-zzz 3s ease-in-out infinite}
.pp-zzz b:nth-child(2){animation-delay:1s;font-size:19px}
.pp-zzz b:nth-child(3){animation-delay:2s;font-size:24px}
.pp-sleep .pp-zzz{display:block}
.pp-heart{position:absolute;left:50%;top:25%;font-size:18px;pointer-events:none;animation:pp-heart 1s ease-out forwards}
.pp-boom{position:absolute;left:50%;bottom:-6px;font-size:28px;line-height:1;pointer-events:none;animation:pp-boom .55s ease-out forwards}
.pp-puff{position:absolute;bottom:2px;left:50%;width:22%;aspect-ratio:1;border-radius:50%;background:rgba(214,220,230,.9);pointer-events:none;animation:pp-puff .6s ease-out forwards}
.pp-stars{position:absolute;left:50%;top:14%;width:0;height:0;pointer-events:none;display:none}
.pp-dazed .pp-stars{display:block}
.pp-stars span{position:absolute;left:0;top:0;animation:pp-ox .9s ease-in-out infinite alternate}
.pp-stars span i{display:block;font-style:normal;font-size:17px;line-height:1;margin:-9px 0 0 -9px;animation:pp-oy .9s ease-in-out infinite alternate;animation-delay:-.45s}
.pp-stars span:nth-child(2){animation-delay:-.3s}.pp-stars span:nth-child(2) i{animation-delay:-.75s}
.pp-stars span:nth-child(3){animation-delay:-.6s}.pp-stars span:nth-child(3) i{animation-delay:-1.05s}
.pp-face{position:absolute;left:0;top:0;width:100%;height:100%;display:none}
.pp-dazed .pp-face,.pp-bump .pp-face{display:block}
.pp-f-dazed,.pp-f-bump{display:none}
.pp-dazed .pp-f-dazed,.pp-bump .pp-f-bump{display:block}
.pp-spin{transform-box:fill-box;transform-origin:center;animation:pp-spin .9s linear infinite}
@keyframes pp-waddle{0%,100%{transform:rotate(-6deg) scale(1.03,.96)}50%{transform:rotate(6deg) translateY(-6px) scale(.97,1.04)}}
@keyframes pp-breathe{0%,100%{transform:scale(1,1)}50%{transform:scale(1.02,1.04)}}
@keyframes pp-sleepy{0%,100%{transform:translateY(2%) rotate(7deg) scale(1.04,.9)}50%{transform:translateY(2%) rotate(7deg) scale(1.05,.93)}}
@keyframes pp-squash{0%{transform:scale(1.2,.78)}45%{transform:scale(.94,1.08)}100%{transform:scale(1,1)}}
@keyframes pp-wiggle{0%,100%{transform:rotate(-10deg) scale(1.06,.94)}50%{transform:rotate(10deg) scale(.95,1.08)}}
@keyframes pp-bump{0%{transform:scale(1.3,.7) rotate(-9deg)}35%{transform:scale(.95,1.1) rotate(6deg)}100%{transform:scale(1.06,.86) rotate(0)}}
@keyframes pp-dizzy{0%,100%{transform:scale(1.06,.86) rotate(-7deg)}50%{transform:scale(1.06,.86) rotate(7deg)}}
@keyframes pp-spin{to{transform:rotate(360deg)}}
@keyframes pp-ox{from{transform:translateX(calc(var(--w) * -.36))}to{transform:translateX(calc(var(--w) * .36))}}
@keyframes pp-oy{from{transform:translateY(calc(var(--w) * -.09))}to{transform:translateY(calc(var(--w) * .09))}}
@keyframes pp-zzz{0%{opacity:0;transform:translate(0,8px) scale(.6)}25%{opacity:1}100%{opacity:0;transform:translate(14px,-26px) scale(1.1)}}
@keyframes pp-heart{0%{opacity:0;transform:translate(-50%,0) scale(.4)}20%{opacity:1}100%{opacity:0;transform:translate(calc(-50% + var(--hx)),-70px) scale(1.15)}}
@keyframes pp-boom{0%{opacity:1;transform:translateX(-50%) scale(.4)}60%{opacity:1;transform:translateX(-50%) scale(1.2)}100%{opacity:0;transform:translateX(-50%) scale(1.4)}}
@keyframes pp-puff{0%{opacity:.9;transform:translateX(-50%) scale(.3)}100%{opacity:0;transform:translateX(calc(-50% + var(--dx))) translateY(-14px) scale(1.2)}}
.pp-walk .pp-img{animation:pp-waddle .5s ease-in-out infinite}
.pp-idle .pp-img{animation:pp-breathe 2.4s ease-in-out infinite}
.pp-sleep .pp-img{animation:pp-sleepy 3.6s ease-in-out infinite;filter:brightness(.9)}
.pp-air .pp-img{animation:none;transform:rotate(var(--rot,0deg)) scale(.94,1.1)}
.pp-happy .pp-img{animation:pp-wiggle .3s ease-in-out infinite}
.pp-bump .pp-img{animation:pp-bump .45s ease-out forwards}
.pp-dazed .pp-img{animation:pp-dizzy 1.8s ease-in-out infinite}
.pp-drag .pp-img{animation:none;transform:rotate(var(--rot,0deg))}
.pp-sheet.pp-walk .pp-img,.pp-sheet.pp-happy .pp-img{animation:none}
.pp-root.pp-land .pp-img{animation:pp-squash .32s ease-out}
.pp-drag{cursor:grabbing}
`;
let styled = false;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const spiral = (cx, cy, r) => {
  let d = "";
  for (let i = 0; i <= 40; i++) {
    const a = i * 0.5, rr = (r * i) / 40;
    d += (i ? "L" : "M") + (cx + rr * Math.cos(a)).toFixed(1) + " " + (cy + rr * Math.sin(a)).toFixed(1);
  }
  return d;
};
const FACE = `<svg class="pp-face" viewBox="0 0 214 256" preserveAspectRatio="none">
<g class="pp-f-dazed" fill="none" stroke="#25252f" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
<ellipse cx="71" cy="77" rx="15" ry="10" fill="#f6f6f9" stroke="none"/><ellipse cx="133" cy="74" rx="15" ry="10" fill="#f6f6f9" stroke="none"/>
<ellipse cx="103" cy="100" rx="24" ry="19" fill="#f6f6f9" stroke="none"/>
<g class="pp-spin"><path d="${spiral(71, 77, 9)}"/></g><g class="pp-spin"><path d="${spiral(133, 74, 9)}"/></g>
<path stroke-width="2.6" d="M89 102q4-7 8 0t8 0t8 0t8 0"/></g>
<g class="pp-f-bump" fill="none" stroke="#25252f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
<ellipse cx="71" cy="77" rx="15" ry="10" fill="#f6f6f9" stroke="none"/><ellipse cx="133" cy="74" rx="15" ry="10" fill="#f6f6f9" stroke="none"/>
<path d="M63 69L78 77L63 85"/><path d="M141 66L127 74L141 82"/></g></svg>`;

export class Pet {
  constructor(o = {}) {
    this.size = o.size || 100;
    this.speed = o.speed || 55;
    this.floor = o.floorOffset || 0;
    this.follow = o.follow !== false;
    this.sleepAfter = o.sleepAfter ?? 15000;
    this.happyOn = o.happyOn || "a[href]";
    const sh = o.sheet;
    this.sheet = sh
      ? { src: sh.src, frames: sh.frames || 1, ratio: sh.ratio || 1, fps: sh.fps || 8, anim: sh.anim || {}, face: sh.face !== false }
      : { src: o.src || "pet.png", frames: 1, ratio: 1, fps: 8, anim: {}, face: false };
    this.w = Math.round(this.size * this.sheet.ratio);
    this.reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!styled) {
      const s = document.createElement("style");
      s.textContent = CSS;
      document.head.appendChild(s);
      styled = true;
    }
    const r = (this.el = document.createElement("div"));
    r.className = "pp-root";
    r.setAttribute("aria-hidden", "true");
    r.style.width = this.w + "px";
    r.style.height = this.size + "px";
    r.style.setProperty("--w", this.w + "px");
    if (this.sheet.frames > 1) r.classList.add("pp-sheet");
    r.innerHTML =
      `<div class="pp-shadow"></div><div class="pp-zzz"><b>z</b><b>z</b><b>Z</b></div>` +
      `<div class="pp-stars"><span><i>⭐</i></span><span><i>💫</i></span><span><i>⭐</i></span></div>` +
      `<div class="pp-sprite"><div class="pp-img">${this.sheet.face && this.sheet.frames > 1 ? FACE : ""}</div></div>`;
    document.body.appendChild(r);
    this.sprite = r.querySelector(".pp-sprite");
    this.img = r.querySelector(".pp-img");
    this.img.style.backgroundImage = `url("${this.sheet.src}")`;
    if (this.sheet.frames > 1) this.img.style.backgroundSize = this.sheet.frames * 100 + "% 100%";
    this.animT = 0;
    this.frame = -1;
    this.x = Math.random() * Math.max(0, innerWidth - this.w);
    this.dir = Math.random() < 0.5 ? -1 : 1;
    this.vx = 0; this.vy = 0; this.t = 0; this.rot = 0; this.swing = 0; this.spin = 0; this.happyT = 0;
    this.hist = [];
    this.spawning = !this.reduced;
    this.mouse = null;
    this.drag = null;
    this.lastAct = performance.now();
    this.y = this.reduced ? this.floorY() : -this.size;
    this.set(this.reduced ? "idle" : "air");
    this.onAct = (e) => {
      this.lastAct = performance.now();
      if (e && e.type === "pointermove" && e.pointerType === "mouse" && this.follow)
        this.mouse = { x: e.clientX, y: e.clientY, t: this.lastAct };
      if (this.state === "sleep" && !this.drag) this.wake();
    };
    this.onClick = (e) => {
      if (this.el.contains(e.target)) return;
      const t = e.target;
      if (t && t.closest && t.closest(this.happyOn)) this.happy();
    };
    const opt = { passive: true, capture: true };
    ["pointermove", "pointerdown", "keydown", "scroll", "wheel"].forEach((ev) => addEventListener(ev, this.onAct, opt));
    addEventListener("click", this.onClick, true);
    r.addEventListener("pointerdown", (e) => {
      this.drag = { dx: e.clientX - this.x, dy: e.clientY - this.y, sx: e.clientX, sy: e.clientY, lx: e.clientX, moved: false };
      this.happyT = 0; this.hist = []; this.vx = 0; this.spawning = false;
      r.setPointerCapture(e.pointerId);
      this.set("drag");
    });
    r.addEventListener("pointermove", (e) => {
      const d = this.drag;
      if (!d) return;
      if (Math.hypot(e.clientX - d.sx, e.clientY - d.sy) > 4) d.moved = true;
      this.swing = clamp(this.swing + (e.clientX - d.lx) * 1.2, -28, 28);
      d.lx = e.clientX;
      this.x = e.clientX - d.dx;
      this.y = e.clientY - d.dy;
      const n = performance.now();
      this.hist.push({ x: this.x, y: this.y, t: n });
      while (this.hist.length > 2 && n - this.hist[0].t > 150) this.hist.shift();
      this.render();
    });
    const up = () => {
      const d = this.drag;
      if (!d) return;
      this.drag = null; this.vy = 0; this.vx = 0; this.spin = 0;
      if (!d.moved) {
        this.hearts();
        if (!this.reduced) this.vy = -520;
      } else if (!this.reduced) {
        const n = performance.now();
        const h = this.hist.filter((p) => n - p.t < 110);
        if (h.length >= 2) {
          const a = h[0], b = h[h.length - 1], k = (b.t - a.t) / 1000;
          if (k > 0.005) {
            this.vx = clamp((b.x - a.x) / k, -2400, 2400);
            this.vy = clamp((b.y - a.y) / k, -2400, 2400);
          }
        }
        this.spin = this.rot;
      }
      this.set(this.reduced ? "idle" : "air");
    };
    r.addEventListener("pointerup", up);
    r.addEventListener("pointercancel", up);
    this.last = performance.now();
    this.raf = requestAnimationFrame((t) => this.tick(t));
  }
  floorY() { return innerHeight - this.size - this.floor; }
  set(s) {
    this.state = s;
    this.el.classList.remove("pp-walk", "pp-idle", "pp-air", "pp-drag", "pp-sleep", "pp-happy", "pp-bump", "pp-dazed");
    this.el.classList.add("pp-" + s);
    this.animT = 0;
  }
  hearts(n = 4) {
    for (let i = 0; i < n; i++) {
      const h = document.createElement("span");
      h.className = "pp-heart";
      h.textContent = ["❤", "💖", "✨", "⭐"][i % 4];
      h.style.setProperty("--hx", Math.random() * 70 - 35 + "px");
      h.style.animationDelay = i * 0.07 + "s";
      h.style.marginLeft = Math.random() * 40 - 20 + "px";
      h.addEventListener("animationend", () => h.remove());
      this.el.appendChild(h);
    }
  }
  impactFx() {
    const b = document.createElement("span");
    b.className = "pp-boom";
    b.textContent = "💥";
    b.addEventListener("animationend", () => b.remove());
    this.el.appendChild(b);
    [-1, 1].forEach((sgn) => {
      const p = document.createElement("span");
      p.className = "pp-puff";
      p.style.setProperty("--dx", sgn * this.w * 0.55 + "px");
      p.addEventListener("animationend", () => p.remove());
      this.el.appendChild(p);
    });
  }
  squash() {
    this.el.classList.add("pp-land");
    clearTimeout(this.lt);
    this.lt = setTimeout(() => this.el.classList.remove("pp-land"), 330);
  }
  wake() {
    if (this.reduced) { this.set("idle"); this.t = 1; return; }
    this.vy = -380;
    this.set("air");
  }
  happy() {
    if (this.drag) return;
    this.hearts(8);
    if (this.reduced) return;
    this.happyT = 1.8; this.vy = -480; this.vx = 0;
    this.set("happy");
  }
  bump(impact) {
    this.bumpImpact = impact;
    this.set("bump");
    this.t = 0.45;
    this.impactFx();
  }
  animate(dt) {
    const sh = this.sheet;
    if (sh.frames < 2) return;
    this.animT += dt;
    const list = sh.anim[this.state] || [0];
    let fps = sh.fps;
    if (this.state === "walk" && this.chasing) fps *= 1.8;
    if (this.state === "happy") fps *= 1.6;
    const i = list[Math.floor(this.animT * fps) % list.length];
    if (i !== this.frame) {
      this.frame = i;
      this.img.style.backgroundPosition = (i / (sh.frames - 1)) * 100 + "% 100%";
    }
  }
  render() {
    this.el.style.transform = `translate3d(${this.x}px,${this.y}px,0)`;
    this.sprite.style.transform = `scaleX(${this.dir})`;
  }
  tick(now) {
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    const fy = this.floorY();
    const maxX = Math.max(0, innerWidth - this.w);
    if (this.drag) {
      this.rot += (this.swing - this.rot) * 0.25;
      this.swing *= 0.82;
      this.img.style.setProperty("--rot", this.rot.toFixed(1) + "deg");
    } else if (this.state === "happy") {
      this.happyT -= dt;
      this.vy += 1800 * dt;
      this.y += this.vy * dt;
      if (this.y >= fy) {
        this.y = fy;
        this.squash();
        if (this.happyT > 0) { this.vy = -460; this.hearts(2); }
        else { this.vy = 0; this.set("idle"); this.t = 0.8; }
      }
    } else if (this.state === "air") {
      this.vy += 1800 * dt;
      this.y += this.vy * dt;
      this.x += this.vx * dt;
      if (this.x < 0) { this.x = 0; this.vx = Math.abs(this.vx) * 0.6; }
      else if (this.x > maxX) { this.x = maxX; this.vx = -Math.abs(this.vx) * 0.6; }
      if (this.y < 0 && !this.spawning) { this.y = 0; this.vy = Math.abs(this.vy) * 0.5; }
      if (this.vx) this.spin += this.vx * 0.35 * dt;
      this.img.style.setProperty("--rot", this.spin.toFixed(1) + "deg");
      if (this.y >= fy) {
        const impact = this.vy, first = this.spawning;
        this.y = fy; this.vy = 0; this.spin = 0; this.spawning = false;
        this.img.style.setProperty("--rot", "0deg");
        if (!this.reduced && !first && impact > 700) {
          this.bump(impact);
        } else {
          this.vx = 0; this.set("idle"); this.t = 0.5;
          if (!this.reduced) this.squash();
        }
      }
    } else if (this.state === "bump" || this.state === "dazed") {
      this.y = fy;
      this.x += this.vx * dt;
      this.vx *= Math.pow(0.03, dt);
      if (this.x < 0 || this.x > maxX) this.vx = 0;
      this.t -= dt;
      if (this.t <= 0) {
        if (this.state === "bump") {
          this.set("dazed");
          this.t = 2.2 + clamp((this.bumpImpact - 700) / 800, 0, 1) * 2.3;
        } else {
          this.vx = 0; this.set("idle"); this.t = 0.8; this.squash();
        }
      }
    } else if (this.state === "sleep") {
      this.y = fy;
    } else {
      this.y = fy;
      const m = this.mouse;
      const chase = this.follow && !this.reduced && m && now - m.t < 4000;
      if (chase) {
        this.chasing = true;
        const diff = m.x - this.w / 2 - this.x;
        if (Math.abs(diff) > 14) {
          this.dir = diff < 0 ? -1 : 1;
          if (this.state !== "walk") this.set("walk");
          this.x += this.dir * this.speed * 2 * dt;
        } else {
          if (this.state !== "idle") this.set("idle");
          if (m.y < this.y - this.size * 0.6 && now - (this.lastHop || 0) > 1600) {
            this.lastHop = now; this.vy = -560; this.set("air");
          }
        }
      } else {
        if (this.chasing) { this.chasing = false; this.set("idle"); this.t = 0.6; }
        this.t -= dt;
        if (this.state === "walk") {
          this.x += this.dir * this.speed * dt;
          if (this.x <= 0 || this.x >= maxX) this.dir *= -1;
        }
        if (this.t <= 0) {
          if (this.state === "idle" && !this.reduced && Math.random() < 0.75) {
            this.dir = Math.random() < 0.5 ? -1 : 1;
            this.set("walk");
            this.t = 2 + Math.random() * 4;
          } else {
            this.set("idle");
            this.t = 1.5 + Math.random() * 3;
          }
        }
        if (this.sleepAfter && now - this.lastAct > this.sleepAfter) this.set("sleep");
      }
    }
    if (this.state !== "sleep" || this.drag) this.x = clamp(this.x, 0, maxX);
    this.animate(dt);
    this.render();
    this.raf = requestAnimationFrame((t) => this.tick(t));
  }
  destroy() {
    cancelAnimationFrame(this.raf);
    ["pointermove", "pointerdown", "keydown", "scroll", "wheel"].forEach((ev) => removeEventListener(ev, this.onAct, true));
    removeEventListener("click", this.onClick, true);
    clearTimeout(this.lt);
    this.el.remove();
  }
}