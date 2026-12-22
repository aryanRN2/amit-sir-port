export interface ParticleShape {
  pos: Float32Array;
  nor: Float32Array;
}

export type ParticleForm =
  | "bust"
  | "research"
  | "projects"
  | "publications"
  | "teaching"
  | "awards"
  | "contact";

type Vec3 = [number, number, number];

function mulberry(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function normalize(v: Vec3): Vec3 {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
}

function collect(count: number, each: (i: number) => [Vec3, Vec3]): ParticleShape {
  const pos = new Float32Array(count * 3);
  const nor = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const [p, n] = each(i);
    pos.set(p, i * 3);
    nor.set(n, i * 3);
  }
  return { pos, nor };
}

/** 3D cylindrical/tapered tube between p0 and p1 with outward radial normals (crisp rim lines). */
function sampleTube(
  rand: () => number,
  p0: Vec3,
  p1: Vec3,
  r0: number,
  r1: number,
): [Vec3, Vec3] {
  const dx = p1[0] - p0[0];
  const dy = p1[1] - p0[1];
  const dz = p1[2] - p0[2];
  const len = Math.hypot(dx, dy, dz) || 1;
  const dir: Vec3 = [dx / len, dy / len, dz / len];

  // Build orthonormal basis (u, v) perpendicular to dir
  const ref: Vec3 = Math.abs(dir[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
  const u = normalize([
    dir[1] * ref[2] - dir[2] * ref[1],
    dir[2] * ref[0] - dir[0] * ref[2],
    dir[0] * ref[1] - dir[1] * ref[0],
  ]);
  const v: Vec3 = [
    dir[1] * u[2] - dir[2] * u[1],
    dir[2] * u[0] - dir[0] * u[2],
    dir[0] * u[1] - dir[1] * u[0],
  ];

  const t = rand();
  const phi = rand() * Math.PI * 2;
  const c = Math.cos(phi);
  const s = Math.sin(phi);
  const r = r0 + (r1 - r0) * t;
  const nx = u[0] * c + v[0] * s;
  const ny = u[1] * c + v[1] * s;
  const nz = u[2] * c + v[2] * s;

  return [
    [p0[0] + dx * t + nx * r, p0[1] + dy * t + ny * r, p0[2] + dz * t + nz * r],
    normalize([nx, ny, nz]),
  ];
}

/** 3D torus ring facing the viewer (z axis) with outward torus normals. */
function sampleTorus(
  rand: () => number,
  cx: number,
  cy: number,
  cz: number,
  majorR: number,
  minorR: number,
): [Vec3, Vec3] {
  const theta = rand() * Math.PI * 2;
  const phi = rand() * Math.PI * 2;
  const ct = Math.cos(theta);
  const st = Math.sin(theta);
  const cp = Math.cos(phi);
  const sp = Math.sin(phi);
  const ring = majorR + minorR * cp;
  return [
    [cx + ring * ct, cy + ring * st, cz + minorR * sp],
    normalize([cp * ct, cp * st, sp]),
  ];
}

/** Subtle stippled flat face in XY plane (front/back). */
function sampleRectFace(
  rand: () => number,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  depth: number,
): [Vec3, Vec3] {
  const x = x0 + (x1 - x0) * rand();
  const y = y0 + (y1 - y0) * rand();
  const side = rand() < 0.5 ? 1 : -1;
  return [[x, y, side * depth], [0, 0, side]];
}

/** Rounded rectangle frame drawn with thick cylindrical tube edges & corners. */
function sampleRoundedFrame(
  rand: () => number,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  cornerR: number,
  tubeR: number,
  z = 0,
): [Vec3, Vec3] {
  const w = Math.max(0.01, x1 - x0 - 2 * cornerR);
  const h = Math.max(0.01, y1 - y0 - 2 * cornerR);
  const arc = (Math.PI / 2) * cornerR;
  const total = 2 * w + 2 * h + 4 * arc;
  const pick = rand() * total;

  if (pick < w) {
    return sampleTube(rand, [x0 + cornerR, y1, z], [x1 - cornerR, y1, z], tubeR, tubeR);
  }
  if (pick < 2 * w) {
    return sampleTube(rand, [x0 + cornerR, y0, z], [x1 - cornerR, y0, z], tubeR, tubeR);
  }
  if (pick < 2 * w + h) {
    return sampleTube(rand, [x0, y0 + cornerR, z], [x0, y1 - cornerR, z], tubeR, tubeR);
  }
  if (pick < 2 * w + 2 * h) {
    return sampleTube(rand, [x1, y0 + cornerR, z], [x1, y1 - cornerR, z], tubeR, tubeR);
  }

  // Four rounded corners
  const cornerPick = Math.floor(rand() * 4);
  const baseAngle = cornerPick * (Math.PI / 2);
  const a = baseAngle + rand() * (Math.PI / 2);
  const cx = cornerPick === 0 || cornerPick === 3 ? x1 - cornerR : x0 + cornerR;
  const cy = cornerPick === 0 || cornerPick === 1 ? y1 - cornerR : y0 + cornerR;
  const phi = rand() * Math.PI * 2;
  const ct = Math.cos(a);
  const st = Math.sin(a);
  const cp = Math.cos(phi);
  const sp = Math.sin(phi);
  const rr = cornerR + tubeR * cp;
  return [
    [cx + rr * ct, cy + rr * st, z + tubeR * sp],
    normalize([cp * ct, cp * st, sp]),
  ];
}

/** 1. Research — 3D Magnifying Glass over a Latitude/Longitude Globe */
function buildResearchLogo(count: number): ParticleShape {
  const rand = mulberry(101);
  const cx = -0.14;
  const cy = 0.16;
  const R = 0.46;
  const innerR = 0.41;

  return collect(count, () => {
    const p = rand();

    // Bold magnifying glass bezel ring (40%)
    if (p < 0.4) {
      return sampleTorus(rand, cx, cy, 0, R, 0.052);
    }

    // Subtle secondary rim ring for crisp optical depth (8%)
    if (p < 0.48) {
      return sampleTorus(rand, cx, cy, 0.02, R - 0.055, 0.016);
    }

    // Angled bold handle + collar (26%)
    if (p < 0.74) {
      const q = (p - 0.48) / 0.26;
      if (q < 0.16) {
        return sampleTube(rand, [cx + 0.31, cy - 0.31, 0], [cx + 0.4, cy - 0.4, 0], 0.048, 0.064);
      }
      return sampleTube(rand, [cx + 0.39, cy - 0.39, 0], [cx + 0.8, cy - 0.8, 0], 0.068, 0.058);
    }

    // Latitude & longitude globe lines etched inside the lens (20%)
    if (p < 0.94) {
      const lineIdx = Math.floor(rand() * 6);
      const t = rand() * Math.PI * 2;
      const thick = 0.012;
      const phi = rand() * Math.PI * 2;
      const off = thick * Math.cos(phi);
      const oz = thick * Math.sin(phi);

      if (lineIdx < 3) {
        // Vertical longitude meridians
        const rx = innerR * [0.001, 0.42, 0.76][lineIdx];
        const x = cx + rx * Math.cos(t);
        const y = cy + innerR * Math.sin(t);
        const n = normalize([Math.cos(phi), Math.sin(phi) * 0.2, Math.sin(phi)]);
        return [[x + off * 0.8, y, oz + 0.015], n];
      }
      // Horizontal latitude parallels (equator + upper/lower tropics)
      const latY = [-0.46, 0, 0.46][lineIdx - 3] * innerR;
      const halfW = Math.sqrt(Math.max(0.01, innerR * innerR - latY * latY));
      const u = rand() * 2 - 1;
      return [
        [cx + u * halfW, cy + latY + off * 0.8, oz + 0.015],
        normalize([0, Math.cos(phi), Math.sin(phi)]),
      ];
    }

    // Soft glass lens sheen (6%)
    const a = rand() * Math.PI * 2;
    const rad = Math.sqrt(rand()) * (innerR - 0.01);
    const side = rand() < 0.5 ? 1 : -1;
    return [[cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, side * 0.03], [0, 0, side]];
  });
}

/** 2. Projects — 3D Folder with Tab & 3 Rising Project Bars */
function buildProjectsLogo(count: number): ParticleShape {
  const rand = mulberry(202);
  const x0 = -0.66;
  const x1 = 0.66;
  const y0 = -0.48;
  const y1 = 0.34;
  const tabTop = 0.49;

  return collect(count, () => {
    const p = rand();

    // Unified crisp outer folder contour (48%)
    if (p < 0.48) {
      const seg = rand();
      // Left edge (straight up to tab)
      if (seg < 0.19) return sampleTube(rand, [x0, y0 + 0.06, 0], [x0, tabTop - 0.05, 0], 0.032, 0.032);
      // Tab top edge
      if (seg < 0.31) return sampleTube(rand, [x0 + 0.04, tabTop, 0], [-0.15, tabTop, 0], 0.032, 0.032);
      // Tab angled shoulder down into top edge
      if (seg < 0.38) return sampleTube(rand, [-0.15, tabTop, 0], [-0.01, y1, 0], 0.03, 0.03);
      // Top right edge
      if (seg < 0.54) return sampleTube(rand, [-0.01, y1, 0], [x1 - 0.06, y1, 0], 0.032, 0.032);
      // Right edge
      if (seg < 0.72) return sampleTube(rand, [x1, y1 - 0.06, 0], [x1, y0 + 0.06, 0], 0.032, 0.032);
      // Bottom edge
      if (seg < 0.94) return sampleTube(rand, [x0 + 0.06, y0, 0], [x1 - 0.06, y0, 0], 0.032, 0.032);
      // Rounded bottom/right corners
      const corner = Math.floor(rand() * 4);
      const a0 = corner === 0 ? Math.PI : corner === 1 ? -Math.PI / 2 : corner === 2 ? 0 : Math.PI / 2;
      const cx = corner === 0 || corner === 3 ? x0 + 0.06 : x1 - 0.06;
      const cy = corner === 0 || corner === 1 ? y0 + 0.06 : corner === 2 ? y1 - 0.06 : tabTop - 0.05;
      const a = a0 + rand() * (Math.PI / 2);
      const phi = rand() * Math.PI * 2;
      const rr = 0.06 + 0.032 * Math.cos(phi);
      return [
        [cx + rr * Math.cos(a), cy + rr * Math.sin(a), 0.032 * Math.sin(phi)],
        normalize([Math.cos(phi) * Math.cos(a), Math.cos(phi) * Math.sin(a), Math.sin(phi)]),
      ];
    }

    // Crisp horizontal divider seam below header (8%)
    if (p < 0.56) {
      return sampleTube(rand, [x0 + 0.03, 0.18, 0.02], [x1 - 0.03, 0.18, 0.02], 0.017, 0.017);
    }

    // Three vertical bar/kanban columns inside the folder (30%)
    if (p < 0.86) {
      const idx = Math.floor(rand() * 3);
      const bx0 = [-0.46, -0.1, 0.26][idx];
      const bx1 = bx0 + 0.2;
      const by0 = -0.34;
      const by1 = [-0.04, 0.08, 0.01][idx];
      if (rand() < 0.68) {
        return sampleRoundedFrame(rand, bx0, by0, bx1, by1, 0.025, 0.022, 0.03);
      }
      return sampleRectFace(rand, bx0, by0, bx1, by1, 0.025);
    }

    // Subtle translucent folder body fill (14%)
    return sampleRectFace(rand, x0 + 0.02, y0 + 0.02, x1 - 0.02, y1 - 0.02, 0.035);
  });
}

/** 3. Publications — 3D Open Book with Curved Pages & Etched Lines */
function buildPublicationsLogo(count: number): ParticleShape {
  const rand = mulberry(303);
  const pageW = 0.68;
  const pageBot = -0.44;
  const pageTop = 0.44;

  const pageArch = (u: number) => 0.1 * Math.sin(u * Math.PI);
  const pageLift = (u: number) => 0.06 * Math.sin(u * Math.PI * 0.85);

  return collect(count, () => {
    const p = rand();

    // Central spine (10%)
    if (p < 0.1) {
      return sampleTube(rand, [0, pageBot - 0.04, -0.02], [0, pageTop - 0.03, -0.02], 0.03, 0.03);
    }

    const side = rand() < 0.5 ? -1 : 1;

    // Bold top, bottom & outer page edges (34%)
    if (p < 0.44) {
      const edge = rand();
      const u = rand();
      const x = side * u * pageW;
      const z = pageArch(u);
      const lift = pageLift(u);
      const phi = rand() * Math.PI * 2;
      const tr = 0.024;
      if (edge < 0.35) {
        return [
          [x, pageTop + lift + tr * Math.cos(phi), z + tr * Math.sin(phi)],
          normalize([0, Math.cos(phi), Math.sin(phi)]),
        ];
      }
      if (edge < 0.72) {
        return [
          [x, pageBot + lift * 0.6 + tr * Math.cos(phi), z + tr * Math.sin(phi)],
          normalize([0, Math.cos(phi), Math.sin(phi)]),
        ];
      }
      // Outer vertical page edge
      const v = rand();
      const outerY = pageBot + 0.02 + v * (pageTop - pageBot);
      const thickZ = (rand() - 0.5) * 0.08;
      return [
        [side * pageW + tr * Math.cos(phi), outerY, thickZ + tr * Math.sin(phi)],
        normalize([side * Math.cos(phi), 0, Math.sin(phi)]),
      ];
    }

    // Crisp horizontal text lines etched onto both open pages (30%)
    if (p < 0.74) {
      const row = Math.floor(rand() * 6);
      const uStart = 0.14;
      const lineLen = [0.68, 0.62, 0.7, 0.58, 0.66, 0.44][row];
      const u = uStart + rand() * lineLen;
      const rowY = 0.28 - row * 0.105;
      const x = side * u * pageW;
      const z = pageArch(u) + 0.022;
      const y = rowY + pageLift(u) * 0.85;
      const phi = rand() * Math.PI * 2;
      const r = 0.011;
      return [
        [x, y + r * Math.cos(phi), z + r * Math.sin(phi)],
        normalize([0, Math.cos(phi), Math.sin(phi)]),
      ];
    }

    // Subtle arched page surfaces (26%)
    const u = rand();
    const v = rand();
    const lift = pageLift(u);
    const y = (pageBot + lift * 0.6) + v * (pageTop - pageBot + lift * 0.4);
    const x = side * u * pageW;
    const z = pageArch(u);
    const fz = rand() < 0.5 ? 1 : -1;
    return [[x, y, z + fz * 0.01], normalize([-side * 0.15 * Math.cos(u * Math.PI), 0, fz])];
  });
}

/** 4. Teaching — 3D Graduation Cap (Mortarboard) with Tassel */
function buildTeachingLogo(count: number): ParticleShape {
  const rand = mulberry(404);
  const top: Vec3 = [0, 0.54, -0.02];
  const right: Vec3 = [0.76, 0.26, 0.06];
  const bottom: Vec3 = [0, -0.02, 0.14];
  const left: Vec3 = [-0.76, 0.26, 0.06];

  return collect(count, () => {
    const p = rand();

    // Bold mortarboard diamond rim edges (36%)
    if (p < 0.36) {
      const e = Math.floor(rand() * 4);
      if (e === 0) return sampleTube(rand, top, right, 0.028, 0.028);
      if (e === 1) return sampleTube(rand, right, bottom, 0.03, 0.03);
      if (e === 2) return sampleTube(rand, bottom, left, 0.03, 0.03);
      return sampleTube(rand, left, top, 0.028, 0.028);
    }

    // Mortarboard top translucent diamond surface (18%)
    if (p < 0.54) {
      let u = rand();
      let v = rand();
      if (u + v > 1) {
        u = 1 - u;
        v = 1 - v;
      }
      const w = 1 - u - v;
      const tri = rand() < 0.5;
      const a = tri ? top : bottom;
      const x = a[0] * w + left[0] * u + right[0] * v;
      const y = a[1] * w + left[1] * u + right[1] * v;
      const z = a[2] * w + left[2] * u + right[2] * v;
      return [[x, y, z], normalize([0, 0.9, 0.43])];
    }

    // Sculpted cylindrical/domed cap underneath with horizontal XZ bottom rim (28%)
    if (p < 0.82) {
      const theta = rand() * Math.PI * 2;
      const t = rand();
      const capR = 0.42;
      const yTop = 0.1;
      const yBot = -0.28;
      const ct = Math.cos(theta);
      const st = Math.sin(theta);
      // Slight gentle bow downward on the front edge so it reads as a 3D skullcap
      const bow = st > 0 ? -0.055 * st : 0.025 * st;
      if (t < 0.24) {
        // Horizontal band rim circling the cap in the XZ plane (fixed orientation!)
        const phi = rand() * Math.PI * 2;
        const rr = capR + 0.022 * Math.cos(phi);
        return [
          [rr * ct, yBot + bow + 0.022 * Math.sin(phi), rr * st],
          normalize([ct * Math.cos(phi), Math.sin(phi), st * Math.cos(phi)]),
        ];
      }
      const u = (t - 0.24) / 0.76;
      const y = yBot + bow + u * (yTop - yBot);
      const r = capR * (0.98 + 0.03 * Math.sin(u * Math.PI));
      return [[r * ct, y, r * st], normalize([ct, 0.05, st])];
    }

    // Center button + side tassel cord & flared tuft (18%)
    const q = rand();
    if (q < 0.16) {
      return sampleTorus(rand, 0, 0.27, 0.07, 0.045, 0.02);
    }
    if (q < 0.42) {
      return sampleTube(rand, [0, 0.27, 0.07], [0.64, 0.23, 0.08], 0.015, 0.015);
    }
    if (q < 0.72) {
      return sampleTube(rand, [0.64, 0.23, 0.08], [0.64, -0.22, 0.08], 0.018, 0.018);
    }
    // Flared tassel tuft
    return sampleTube(rand, [0.64, -0.22, 0.08], [0.64, -0.38, 0.08], 0.025, 0.058);
  });
}

/** 5. Awards — 3D Rosette Medal with Star & V-Notched Ribbons */
function buildAwardsLogo(count: number): ParticleShape {
  const rand = mulberry(505);
  const cy = 0.22;
  const R = 0.38;

  return collect(count, () => {
    const p = rand();

    // Bold outer medallion ring (30%)
    if (p < 0.3) {
      return sampleTorus(rand, 0, cy, 0, R, 0.038);
    }

    // Inner concentric ring (14%)
    if (p < 0.44) {
      return sampleTorus(rand, 0, cy, 0.015, R * 0.72, 0.018);
    }

    // Crisp 5-pointed star inside the medal (22%)
    if (p < 0.66) {
      const idx = Math.floor(rand() * 10);
      const a0 = Math.PI / 2 + (idx * Math.PI) / 5;
      const a1 = Math.PI / 2 + ((idx + 1) * Math.PI) / 5;
      const r0 = idx % 2 === 0 ? 0.21 : 0.09;
      const r1 = idx % 2 === 0 ? 0.09 : 0.21;
      return sampleTube(
        rand,
        [Math.cos(a0) * r0, cy + Math.sin(a0) * r0, 0.02],
        [Math.cos(a1) * r1, cy + Math.sin(a1) * r1, 0.02],
        0.017,
        0.017,
      );
    }

    // Two clean downward ribbon tails with V-notched ends (24%)
    if (p < 0.9) {
      const side = rand() < 0.5 ? -1 : 1;
      const seg = rand();
      const topIn: Vec3 = [side * 0.09, -0.1, -0.02];
      const topOut: Vec3 = [side * 0.25, -0.06, -0.02];
      const botIn: Vec3 = [side * 0.14, -0.66, -0.02];
      const notch: Vec3 = [side * 0.26, -0.52, -0.02];
      const botOut: Vec3 = [side * 0.36, -0.66, -0.02];
      if (seg < 0.28) return sampleTube(rand, topIn, botIn, 0.022, 0.022);
      if (seg < 0.56) return sampleTube(rand, topOut, botOut, 0.022, 0.022);
      if (seg < 0.78) return sampleTube(rand, botIn, notch, 0.02, 0.02);
      return sampleTube(rand, notch, botOut, 0.02, 0.02);
    }

    // Soft medal face fill (10%)
    const a = rand() * Math.PI * 2;
    const rad = Math.sqrt(rand()) * (R - 0.03);
    const fz = rand() < 0.5 ? 1 : -1;
    return [[Math.cos(a) * rad, cy + Math.sin(a) * rad, fz * 0.025], [0, 0, fz]];
  });
}

/** 6. Contact — 3D Envelope with Crisp Flap & Fold Seams */
function buildContactLogo(count: number): ParticleShape {
  const rand = mulberry(606);
  const x0 = -0.66;
  const x1 = 0.66;
  const y0 = -0.42;
  const y1 = 0.42;

  return collect(count, () => {
    const p = rand();

    // Outer envelope rounded frame (40%)
    if (p < 0.4) {
      return sampleRoundedFrame(rand, x0, y0, x1, y1, 0.06, 0.032);
    }

    // Iconic V-shaped top flap fold (26%)
    if (p < 0.66) {
      const side = rand() < 0.5 ? -1 : 1;
      return sampleTube(rand, [side * 0.62, y1 - 0.03, 0.025], [0, -0.04, 0.03], 0.026, 0.026);
    }

    // Subtle lower diagonal fold seams (14%)
    if (p < 0.8) {
      const side = rand() < 0.5 ? -1 : 1;
      return sampleTube(rand, [side * 0.62, y0 + 0.03, 0.02], [side * 0.19, 0.1, 0.02], 0.017, 0.017);
    }

    // Translucent envelope face fill (20%)
    return sampleRectFace(rand, x0 + 0.02, y0 + 0.02, x1 - 0.02, y1 - 0.02, 0.032);
  });
}

export function buildLogoShape(form: Exclude<ParticleForm, "bust">, count: number): ParticleShape {
  switch (form) {
    case "research":
      return buildResearchLogo(count);
    case "projects":
      return buildProjectsLogo(count);
    case "publications":
      return buildPublicationsLogo(count);
    case "teaching":
      return buildTeachingLogo(count);
    case "awards":
      return buildAwardsLogo(count);
    case "contact":
      return buildContactLogo(count);
  }
}
