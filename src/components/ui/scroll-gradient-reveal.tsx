"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";

/**
 * Scroll Gradient Reveal by Cycloto (https://cycloto.com), ported from the
 * 21st.dev component to Marici's plain CSS (styles: .sgr in sections.css).
 *
 * A scroll-driven "rising hill" gradient. The stage starts as one calm colour
 * and stays pinned while a soft hill of colour rises from the bottom until it
 * fills the screen. The `before` content fades out as it starts; the `after`
 * content fades in once it is complete.
 *
 * Changes from the source:
 * - `before` and `after` take any content (a real h1, a lead, links) instead
 *   of two fixed text lines, and sit inside the site container.
 * - Colours may be CSS variables (var(--color-brand)); they are resolved
 *   from the stage's computed style before they reach WebGL.
 * - `peek` shows a small glow at the bottom before any scrolling, so the
 *   first scroll visibly lifts it (as in the reference).
 * - The after layer only takes clicks once visible. Focusing into it with
 *   the keyboard scrolls to the end of the reveal, so a focused link is
 *   never invisible.
 *
 * Drawn with WebGL (with film grain against colour banding). Without WebGL it
 * falls back to a simple colour fade.
 */

export interface ScrollGradientRevealProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  /** Colour before the reveal. Any CSS colour or var(--token). */
  beforeColor?: string;
  /** The coloured edge of the hill, from light to dark (up to 6 colours). */
  gradient?: string[];
  /** Colour after the reveal (inside the hill). */
  afterColor?: string;
  /** How many screens of scrolling the reveal lasts (1.5 or more). */
  scrollLength?: number;
  /** Hill height (0 = flat, 1.5 = very tall). */
  waveHeight?: number;
  /** Hill width (0.05 = narrow spike, 1 = wide dome). */
  waveWidth?: number;
  /** How much of the hill shows before any scrolling (0 = none, 0.15 = a clear glow). */
  peek?: number;
  /** Hill position: 0 = left edge, 0.5 = middle, 1 = right edge. */
  wavePosition?: number;
  /** How wide the coloured edge is (0.05 to 1). */
  softness?: number;
  /** Film grain, also hides colour banding (0 to 20). */
  grain?: number;
  /** How gently it follows your scrolling (0 = instantly, 0.95 = very floaty). */
  smoothness?: number;
  /** Shown before the reveal. */
  before?: React.ReactNode;
  /** Shown once the reveal is complete. */
  after?: React.ReactNode;
}

const MAX_COLORS = 8; // before + up to 6 gradient colours + after

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
function smooth(a: number, b: number, v: number) {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
}
// The gradient uses the first 85% of the scroll; the last 15% is a calm hold
// on the after colour so the after content can be read.
const revealOf = (raw: number) => clamp01(raw / 0.85);

// Turn any CSS colour (or a var() read from `scope`) into [r, g, b] between 0 and 1.
let colorCtx: CanvasRenderingContext2D | null = null;
function toRGB(input: string, scope: Element): [number, number, number] {
  let str = String(input || "#000").trim();
  const v = str.match(/^var\(\s*(--[\w-]+)\s*(?:,\s*(.+))?\)$/);
  if (v) str = getComputedStyle(scope).getPropertyValue(v[1]).trim() || v[2] || "#000";
  if (!colorCtx) colorCtx = document.createElement("canvas").getContext("2d");
  if (colorCtx) {
    colorCtx.fillStyle = "#000";
    colorCtx.fillStyle = str;
    str = String(colorCtx.fillStyle);
  }
  if (str[0] === "#") {
    const n = parseInt(str.slice(1, 7), 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }
  const nums = str.match(/[\d.]+/g);
  if (nums && nums.length >= 3) return [+nums[0] / 255, +nums[1] / 255, +nums[2] / 255];
  return [0, 0, 0];
}

// ---------- WebGL ----------

const VERT = "attribute vec2 aPos; void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }";
const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uP;
uniform vec3 uCol[${MAX_COLORS}];
uniform float uCount;
uniform float uAmp;
uniform float uWidth;
uniform float uCenter;
uniform float uBand;
uniform float uGrain;
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
// Walk through the colour list: 0 = before colour, 1 = after colour.
vec3 ramp(float t){
  float seg = t * (uCount - 1.0);
  vec3 c = uCol[0];
  for (int i = 1; i < ${MAX_COLORS}; i++) {
    if (float(i) < uCount) {
      float k = clamp(seg - float(i - 1), 0.0, 1.0);
      c = mix(c, uCol[i], k);
    }
  }
  return c;
}
void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  float p = clamp(uP, 0.0, 1.0);
  // The hill grows quickly at first (one scroll click shows a glow)...
  float g = clamp(p / 0.5, 0.0, 1.0);
  float grow = 1.0 - (1.0 - g) * (1.0 - g);
  // ...while the whole thing rises slowly, then faster, to cover the screen.
  float rise = p * p * (3.0 - 2.0 * p);
  rise = pow(rise, 1.35);
  // On tall (portrait) screens, widen the hill so it doesn't look like a spike.
  float aspect = uRes.x / uRes.y;
  float w = uWidth * clamp(1.6 / aspect, 1.0, 1.9);
  float a = (uv.x - uCenter) / max(w, 0.01);
  float bell = exp(-a * a);
  float edge = rise * (1.0 + uBand + 0.02) + uAmp * grow * bell;
  float t = clamp((edge - uv.y) / max(uBand, 0.001), 0.0, 1.0);
  t = t * t * (3.0 - 2.0 * t);
  vec3 col = ramp(t);
  col += (hash(gl_FragCoord.xy + fract(uP * 97.0)) - 0.5) * (uGrain / 255.0);
  gl_FragColor = vec4(col, 1.0);
}
`;

interface GLState {
  gl: WebGLRenderingContext;
  prog: WebGLProgram;
  vs: WebGLShader;
  fs: WebGLShader;
  buf: WebGLBuffer;
  u: Record<string, WebGLUniformLocation | null>;
}

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

// Frees everything the GPU holds. Safe with missing parts.
function freeGL(
  gl: WebGLRenderingContext,
  p: { prog?: WebGLProgram | null; vs?: WebGLShader | null; fs?: WebGLShader | null; buf?: WebGLBuffer | null },
) {
  if (gl.isContextLost()) return;
  gl.useProgram(null);
  if (p.prog) {
    if (p.vs) gl.detachShader(p.prog, p.vs);
    if (p.fs) gl.detachShader(p.prog, p.fs);
    gl.deleteProgram(p.prog);
  }
  if (p.vs) gl.deleteShader(p.vs);
  if (p.fs) gl.deleteShader(p.fs);
  if (p.buf) gl.deleteBuffer(p.buf);
}

function initGL(canvas: HTMLCanvasElement): GLState | null {
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, premultipliedAlpha: false });
  if (!gl) return null;
  const vs = compile(gl, gl.VERTEX_SHADER, VERT);
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
  const prog = vs && fs ? gl.createProgram() : null;
  if (!vs || !fs || !prog) {
    freeGL(gl, { vs, fs, prog });
    return null;
  }
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    freeGL(gl, { vs, fs, prog });
    return null;
  }
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  if (!buf) {
    freeGL(gl, { vs, fs, prog });
    return null;
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  // One big triangle that covers the screen.
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "aPos");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const u: Record<string, WebGLUniformLocation | null> = {};
  ["uRes", "uP", "uCol", "uCount", "uAmp", "uWidth", "uCenter", "uBand", "uGrain"].forEach(
    (n) => (u[n] = gl.getUniformLocation(prog, n)),
  );
  return { gl, prog, vs, fs, buf, u };
}

export function ScrollGradientReveal({
  beforeColor = "#F7F3F0",
  gradient = ["#F1E3DC", "#D9A48C", "#B0603F", "#5E2A1B"],
  afterColor = "#120A07",
  scrollLength = 3,
  waveHeight = 0.6,
  waveWidth = 0.25,
  wavePosition = 0.5,
  peek = 0,
  softness = 0.38,
  grain = 4,
  smoothness = 0.12,
  before,
  after,
  className = "",
  style,
  ...rest
}: ScrollGradientRevealProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const beforeRef = useRef<HTMLDivElement>(null);
  const afterRef = useRef<HTMLDivElement>(null);
  const [noGL, setNoGL] = useState(false);

  const colorList = [beforeColor, ...gradient.filter(Boolean).slice(0, MAX_COLORS - 2), afterColor];
  const colorKey = colorList.join("|");

  // Everything the frame loop reads, refreshed on every render.
  const settings = { colorKey, colorList, peek, waveHeight, waveWidth, wavePosition, softness, grain, smoothness };
  const settingsRef = useRef(settings);
  settingsRef.current = settings;
  const redrawRef = useRef<(() => void) | null>(null);
  useEffect(() => {
    if (redrawRef.current) redrawRef.current();
  });

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!track || !stage || !canvas) return;

    let gl = initGL(canvas);
    if (!gl) setNoGL(true);
    let shown = 0; // progress currently drawn
    let target = 0; // progress the scroll position asks for
    let raf = 0;
    let visible = true;
    let colorsFor = "";
    let colors = new Float32Array(MAX_COLORS * 3);
    const mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;

    const draw = () => {
      const s = settingsRef.current;
      const reveal = revealOf(shown);
      if (!gl && fadeRef.current) fadeRef.current.style.opacity = String(reveal);
      if (!gl) return;
      if (colorsFor !== s.colorKey) {
        colors = new Float32Array(MAX_COLORS * 3);
        s.colorList.forEach((c, i) => colors.set(toRGB(c, stage), i * 3));
        colorsFor = s.colorKey;
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      const { gl: c, u } = gl;
      c.viewport(0, 0, w, h);
      c.uniform2f(u.uRes, w, h);
      // The drawn hill starts `peek` of the way up; the text timing still uses the raw reveal.
      const peekAt = clamp01(s.peek);
      c.uniform1f(u.uP, peekAt + reveal * (1 - peekAt));
      c.uniform3fv(u.uCol, colors);
      c.uniform1f(u.uCount, s.colorList.length);
      c.uniform1f(u.uAmp, s.waveHeight);
      c.uniform1f(u.uWidth, s.waveWidth);
      c.uniform1f(u.uCenter, s.wavePosition);
      c.uniform1f(u.uBand, Math.max(0.02, s.softness));
      c.uniform1f(u.uGrain, s.grain);
      c.drawArrays(c.TRIANGLES, 0, 3);
    };

    // Fade and slide the two content layers.
    const place = (el: HTMLDivElement | null, opacity: number, shift: number, blur: number) => {
      if (!el) return;
      el.style.opacity = String(opacity);
      el.style.transform = `translateY(${shift}px)`;
      el.style.filter = blur > 0.05 ? `blur(${blur}px)` : "none";
      el.style.pointerEvents = opacity > 0.6 ? "auto" : "none";
    };
    const moveText = () => {
      const reveal = revealOf(shown);
      const out = smooth(0.12, 0.45, reveal);
      const inn = smooth(0.78, 1.0, reveal);
      place(beforeRef.current, 1 - out, -out * 24, out * 6);
      place(afterRef.current, inn, (1 - inn) * 24, (1 - inn) * 6);
      stage.dataset.revealed = inn > 0.5 ? "true" : "false";
    };

    // How far through the section the page has scrolled.
    const read = () => {
      const rect = track.getBoundingClientRect();
      const total = rect.height - stage.offsetHeight;
      target = total > 0 ? clamp01(-rect.top / total) : 0;
    };
    const tick = () => {
      raf = 0;
      // Ease the drawn value toward the real scroll value.
      const k = mq && mq.matches ? 1 : 1 - clamp01(settingsRef.current.smoothness) * 0.9;
      const diff = target - shown;
      shown = Math.abs(diff) < 0.0005 ? target : shown + diff * k;
      draw();
      moveText();
      if (shown !== target) raf = requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!visible) return;
      read();
      if (!raf) raf = requestAnimationFrame(tick);
    };
    redrawRef.current = () => {
      draw();
      moveText();
    };

    // Keyboard: focusing a link in the after layer scrolls to the end of the reveal.
    const afterEl = afterRef.current;
    const onFocusIn = () => {
      const rect = track.getBoundingClientRect();
      const end = window.scrollY + rect.top + rect.height - stage.offsetHeight;
      if (Math.abs(window.scrollY - end) < 2) return;
      if (window.__lenis) window.__lenis.scrollTo(end, { immediate: true, force: true });
      else window.scrollTo({ top: end, behavior: "instant" as ScrollBehavior });
      read();
      shown = target;
      draw();
      moveText();
    };
    afterEl?.addEventListener("focusin", onFocusIn);

    // Only do work while the section is on screen.
    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (visible) kick();
      });
      io.observe(track);
    }
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => {
        draw();
        kick();
      });
      ro.observe(stage);
    }
    const onLost = (e: Event) => {
      e.preventDefault();
      gl = null;
      setNoGL(true);
    };
    canvas.addEventListener("webglcontextlost", onLost);
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    read();
    shown = target;
    tick();

    return () => {
      redrawRef.current = null;
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      afterEl?.removeEventListener("focusin", onFocusIn);
      canvas.removeEventListener("webglcontextlost", onLost);
      if (io) io.disconnect();
      if (ro) ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
      if (gl) freeGL(gl.gl, gl); // free GPU memory on unmount
      gl = null;
    };
  }, []);

  return (
    <section {...rest} className={`sgr ${className}`.trim()} style={style}>
      <div ref={trackRef} className="sgr__track" style={{ height: `${Math.max(1.5, scrollLength) * 100}vh` }}>
        <div ref={stageRef} className="sgr__stage" style={{ background: beforeColor }} data-revealed="false">
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="sgr__canvas"
            style={{ display: noGL ? "none" : "block" }}
          />
          {/* Fallback without WebGL: a plain fade to the after colour. */}
          <div
            ref={fadeRef}
            aria-hidden="true"
            className="sgr__fade"
            style={{ background: afterColor, opacity: 0, display: noGL ? "block" : "none" }}
          />
          {before ? (
            <div ref={beforeRef} className="sgr__layer sgr__layer--before">
              {before}
            </div>
          ) : null}
          {after ? (
            <div ref={afterRef} className="sgr__layer sgr__layer--after" style={{ opacity: 0, pointerEvents: "none" }}>
              {after}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export default ScrollGradientReveal;
