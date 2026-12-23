import { useEffect, useRef } from 'react';

interface SiriWaveProps {
  /** Raises wave energy slightly while the assistant is thinking/responding */
  active?: boolean;
  /** Reduces visual intensity once conversation text fills the screen */
  dimmed?: boolean;
  /** Background surface mode ('light' renders optical-glass colors on pure #FFFFFF) */
  theme?: 'dark' | 'light';
  className?: string;
}

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

// Raw WebGL GLSL fragment shader rendering the Siri Wave on either #000000 (dark)
// or pure #FFFFFF (light) using optical-glass lobe blending and chromatic aberration.
// All smoothstep() edges are strictly ascending for WebGL 1.0 / Metal safety.
const FRAG = `
precision highp float;

varying vec2 vUv;
uniform vec2 uRes;
uniform float uTime;
uniform float uEnergy;
uniform float uLight;

float lobeEnv(float x) {
  float c = clamp(abs(x), 0.0, 1.0);
  return pow(max(0.0, cos(c * 1.5707963)), 2.25);
}

float lobeMask(vec2 p, float t, float freq, float speed, float phase,
               float amp, float signDir, float xShift, float widthScale,
               out float rimOut, out float haloOut) {
  float x = (p.x - xShift) / widthScale;
  float env = lobeEnv(x);
  float harmonic =
    0.88 +
    0.08 * sin(x * freq * 3.14159 - t * speed + phase) +
    0.04 * cos(x * (freq * 1.6) * 3.14159 + t * (speed * 0.7) + phase * 1.3);
  float h = amp * env * harmonic;

  float seamEnv = lobeEnv(p.x / 0.78);
  float seam = sin(p.x * 4.4 - t * 1.15 + phase * 0.15) * 0.046 * seamEnv;
  float d = (p.y - seam) * signDir;

  float bottomEdge = smoothstep(-0.085, 0.040, d);
  float topEdge = 1.0 - smoothstep(max(0.0, h - 0.065), h + 0.018, d);
  float inside = bottomEdge * topEdge;
  float fillT = clamp(d / max(h, 0.004), 0.0, 1.0);
  float body = inside * (0.28 + 0.70 * pow(fillT, 0.85)) * env;

  float edgeDist = d - h;
  rimOut = exp(-edgeDist * edgeDist * 640.0) * env;

  haloOut =
    exp(-max(0.0, edgeDist) * 7.8) *
    (1.0 - smoothstep(h, h + 0.44, d)) *
    smoothstep(-0.18, 0.03, d) *
    env;

  return body;
}

float softCoreRibbon(vec2 p, float t, float freq, float speed, float phase, float amp, float widthBase) {
  float env = pow(max(0.0, cos(clamp(abs(p.x / 0.72), 0.0, 1.0) * 1.5707963)), 2.5);
  float yCurve = sin(p.x * freq - t * speed + phase) * amp * env;
  float dist = abs(p.y - yCurve);
  float w = widthBase * (0.14 + 0.86 * env);
  return exp(-(dist * dist) / max(0.000012, w * w)) * env + exp(-dist * 10.5) * env * 0.36;
}

vec3 sampleWaveDark(vec2 p, float t, float energy) {
  vec3 col = vec3(0.0);
  float rim, halo;

  float bOrange = lobeMask(p, t, 1.15, 0.90, 0.2, 0.42 * energy, 1.0, -0.02, 0.56, rim, halo);
  float warmMix = smoothstep(-0.22, 0.22, p.x);
  vec3 orangeCol = vec3(1.00, mix(0.68, 0.36, warmMix), mix(0.14, 0.08, warmMix));
  vec3 orangeRim = vec3(1.00, mix(0.84, 0.54, warmMix), mix(0.32, 0.20, warmMix));
  col += orangeCol * (bOrange * 1.02 + halo * 0.42) + orangeRim * (rim * 0.66);

  float bGreen = lobeMask(p, t, 1.12, 0.85, 2.1, 0.40 * energy, -1.0, 0.01, 0.56, rim, halo);
  col += vec3(0.10, 0.86, 0.24) * (bGreen * 1.04 + halo * 0.42);
  col += vec3(0.38, 1.00, 0.48) * (rim * 0.62);

  float bCyan = lobeMask(p, t, 1.50, 1.20, 0.9, 0.23 * energy, -1.0, -0.17, 0.34, rim, halo);
  col += vec3(0.06, 0.58, 1.00) * (bCyan * 1.32 + halo * 0.44);
  col += vec3(0.42, 0.86, 1.00) * (rim * 0.70);

  float bMagenta = lobeMask(p, t, 1.45, 1.15, 3.2, 0.24 * energy, 1.0, 0.17, 0.35, rim, halo);
  col += vec3(0.96, 0.22, 1.00) * (bMagenta * 1.22 + halo * 0.42);
  col += vec3(1.00, 0.62, 1.00) * (rim * 0.66);

  float w1 = softCoreRibbon(p, t, 5.1, 1.15, 0.1, 0.088 * energy, 0.088);
  float w2 = softCoreRibbon(p, t, 4.6, 1.02, 2.85, 0.082 * energy, 0.078);
  float wCenter = softCoreRibbon(p, t, 4.8, 1.08, 1.2, 0.042 * energy, 0.042);
  float sideTint = smoothstep(-0.28, 0.28, p.x);
  vec3 coreTint = vec3(mix(0.74, 1.0, sideTint), mix(0.92, 0.80, sideTint), mix(1.0, 0.98, sideTint));
  col += coreTint * (w1 * 0.74 + w2 * 0.68);
  col += vec3(1.0) * (wCenter * 0.52);

  float tailEnv = pow(max(0.0, cos(clamp(abs(p.x / 0.82), 0.0, 1.0) * 1.5707963)), 3.2);
  float tailW = 0.032 * (0.25 + 0.75 * tailEnv);
  float tailGlow = exp(-(p.y * p.y) / max(0.00004, tailW * tailW)) * tailEnv;
  col += vec3(mix(0.65, 0.85, sideTint), mix(0.78, 0.68, sideTint), mix(0.90, 0.85, sideTint)) * (tailGlow * 0.34);

  return col;
}

vec3 sampleWaveLight(vec2 p, float t, float energy) {
  vec3 col = vec3(1.0);
  float rim, halo;
  float fade = 1.0 - smoothstep(0.62, 0.88, abs(p.x));

  // 1. Broad golden-amber / orange upper dome
  float bOrange = lobeMask(p, t, 1.15, 0.90, 0.2, 0.42 * energy, 1.0, -0.02, 0.56, rim, halo);
  float warmMix = smoothstep(-0.22, 0.22, p.x);
  col = mix(col, vec3(1.0, mix(0.58, 0.30, warmMix), mix(0.06, 0.04, warmMix)), clamp((bOrange * 0.78 + halo * 0.24) * fade, 0.0, 1.0));
  col = mix(col, vec3(1.0, mix(0.74, 0.44, warmMix), 0.14), clamp(rim * 0.38 * fade, 0.0, 1.0));

  // 2. Vibrant emerald green lower dome
  float bGreen = lobeMask(p, t, 1.12, 0.85, 2.1, 0.40 * energy, -1.0, 0.01, 0.56, rim, halo);
  col = mix(col, vec3(0.04, 0.76, 0.22), clamp((bGreen * 0.82 + halo * 0.24) * fade, 0.0, 1.0));
  col = mix(col, vec3(0.18, 0.88, 0.36), clamp(rim * 0.34 * fade, 0.0, 1.0));

  // 3. Electric cyan / sky-blue inner-left wing
  float bCyan = lobeMask(p, t, 1.50, 1.20, 0.9, 0.23 * energy, -1.0, -0.17, 0.34, rim, halo);
  col = mix(col, vec3(0.0, 0.54, 0.98), clamp((bCyan * 0.88 + halo * 0.24) * fade, 0.0, 1.0));
  col = mix(col, vec3(0.28, 0.78, 1.0), clamp(rim * 0.38 * fade, 0.0, 1.0));

  // 4. Orchid magenta / pink-violet inner-right wing
  float bMagenta = lobeMask(p, t, 1.45, 1.15, 3.2, 0.24 * energy, 1.0, 0.17, 0.35, rim, halo);
  col = mix(col, vec3(0.88, 0.16, 0.92), clamp((bMagenta * 0.82 + halo * 0.24) * fade, 0.0, 1.0));
  col = mix(col, vec3(0.96, 0.48, 1.0), clamp(rim * 0.36 * fade, 0.0, 1.0));

  // 5. Silky frosted pearl-white X-core ribbons
  float w1 = softCoreRibbon(p, t, 5.1, 1.15, 0.1, 0.088 * energy, 0.082);
  float w2 = softCoreRibbon(p, t, 4.6, 1.02, 2.85, 0.082 * energy, 0.072);
  float wCenter = softCoreRibbon(p, t, 4.8, 1.08, 1.2, 0.042 * energy, 0.036);
  col = mix(col, vec3(1.0), clamp((w1 * 0.48 + w2 * 0.44 + wCenter * 0.58) * fade, 0.0, 0.94));

  // 6. Delicate pastel tail shimmer vanishing cleanly to pure white
  float tailEnv = pow(max(0.0, cos(clamp(abs(p.x / 0.82), 0.0, 1.0) * 1.5707963)), 3.2);
  float tailW = 0.026 * (0.25 + 0.75 * tailEnv);
  float tailGlow = exp(-(p.y * p.y) / max(0.00004, tailW * tailW)) * tailEnv * fade;
  float sideTint = smoothstep(-0.28, 0.28, p.x);
  col = mix(col, vec3(mix(0.45, 0.82, sideTint), mix(0.70, 0.48, sideTint), 0.96), clamp(tailGlow * 0.22, 0.0, 1.0));

  return col;
}

void main() {
  float aspect = uRes.x / max(1.0, uRes.y);
  vec2 p = vUv * 2.0 - 1.0;
  p.x *= aspect * 0.44;
  p.y *= 1.02;

  float narrowBoost = max(1.0, 0.84 / max(0.32, aspect * 0.44));
  p.x *= narrowBoost;
  p.y *= mix(1.0, narrowBoost * 0.84, step(1.01, narrowBoost));

  vec2 caShift = vec2(uLight > 0.5 ? 0.0055 : 0.0062, uLight > 0.5 ? 0.0024 : 0.0028) * (0.65 + 0.35 * uEnergy);

  vec3 col;
  if (uLight > 0.5) {
    float r = sampleWaveLight(p + caShift, uTime, uEnergy).r;
    float g = sampleWaveLight(p, uTime, uEnergy).g;
    float b = sampleWaveLight(p - caShift, uTime, uEnergy).b;
    col = clamp(vec3(r, g, b), 0.0, 1.0);
  } else {
    float r = sampleWaveDark(p + caShift, uTime, uEnergy).r;
    float g = sampleWaveDark(p, uTime, uEnergy).g;
    float b = sampleWaveDark(p - caShift, uTime, uEnergy).b;
    float fade = 1.0 - smoothstep(0.62, 0.88, abs(p.x));
    col = vec3(1.0) - exp(-vec3(r, g, b) * fade * 1.18);
  }

  gl_FragColor = vec4(col, 1.0);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function SiriWave({
  active = false,
  dimmed = false,
  theme = 'light',
  className = '',
}: SiriWaveProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  const themeRef = useRef(theme);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: true,
      premultipliedAlpha: false,
      powerPreference: 'low-power',
    });
    if (!gl) return;

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERT);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vert || !frag) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }
    gl.useProgram(program);

    const quad = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, quad, gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(program, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, 'uRes');
    const uTime = gl.getUniformLocation(program, 'uTime');
    const uEnergy = gl.getUniformLocation(program, 'uEnergy');
    const uLight = gl.getUniformLocation(program, 'uLight');

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let time = 0.8;
    let energy = activeRef.current ? 1.18 : 0.98;
    let lastTs = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uRes, w, h);
    };

    const draw = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;

      const targetEnergy = activeRef.current ? 1.24 : 0.98;
      energy += (targetEnergy - energy) * Math.min(1, dt * 3.0);
      time += dt * (activeRef.current ? 2.1 : 0.95);

      gl.uniform1f(uTime, time);
      gl.uniform1f(uEnergy, energy);
      gl.uniform1f(uLight, themeRef.current === 'light' ? 1.0 : 0.0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const tick = (now: number) => {
      if (document.hidden) {
        lastTs = now;
        rafId = requestAnimationFrame(tick);
        return;
      }
      draw(now);
      rafId = requestAnimationFrame(tick);
    };

    resize();
    draw(performance.now());
    if (!prefersReduced) {
      rafId = requestAnimationFrame(tick);
    }

    const onResize = () => {
      resize();
      if (prefersReduced) draw(performance.now());
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      gl.deleteBuffer(buf);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none transition-opacity duration-700 ease-out ${
        dimmed ? 'opacity-20' : 'opacity-100'
      } ${className}`}
    />
  );
}
