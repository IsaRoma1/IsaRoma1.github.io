"use strict";

const Podium = (() => {
  const TAU = Math.PI * 2;
  const speaker = { x: -1.79, y: .07, radius: .72 };
  const mounts = [
    { x: -2.40, y: -.59, radius: .09 },
    { x: -.04, y: -.495, radius: .079 },
    { x: 2.45, y: -.266, radius: .068 },
  ];
  // Outline traced in proportion to the photographs, with a tighter turn at the rear tip.
  const outline = [
    [3.04, .72], [2.91, .71], [2.83, .55], [2.54, .424],
    [1.93, .374], [1.27, .376], [.52, .452], [-.10, .567],
    [-.77, .716], [-1.40, .922], [-1.84, 1.013], [-2.27, .904],
    [-2.62, .618], [-2.86, .187], [-3.03, -.349], [-3.06, -.619],
    [-2.91, -.811], [-2.57, -.863], [-2.15, -.84], [-1.64, -.752],
    [-.91, -.64], [-.05, -.594], [.79, -.521], [1.65, -.446],
    [2.34, -.367], [2.78, -.264], [2.99, -.123], [3.065, .18], [3.064, .53],
  ];
  const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
  const mix = (a, b, t) => a + (b - a) * t;
  const smooth = (a, b, x) => {
    const t = clamp((x - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  };
  function softenedMinimum(a, b, width) {
    const blend = Math.max(0, width - Math.abs(a - b)) / width;
    return Math.min(a, b) - blend * blend * width / 4;
  }

  function spline(a, b, c, d, t) {
    return b + .5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
  }

  const contour = outline.flatMap((point, i, points) => {
    const at = (offset) => points[(i + offset + points.length) % points.length];
    return Array.from({length: 9}, (_, j) =>
      point.map((_, axis) => spline(at(-1)[axis], point[axis], at(1)[axis], at(2)[axis], j / 9)));
  });

  function skirt(x, y) {
    return -.087 - .035 * y + .33 * smooth(2.45, 3.08, x) + .032 * smooth(-2.2, -3.1, x);
  }

  const boundary = contour.map(([x, y], i) => {
    const next = contour[(i + 1) % contour.length];
    const dx = next[0] - x;
    const dy = next[1] - y;
    return {x, y, dx, dy, inverseLength: 1 / (dx * dx + dy * dy)};
  });

  function distanceToFlange(x, y) {
    let squared = Infinity;
    for (const edge of boundary) {
      const px = x - edge.x;
      const py = y - edge.y;
      const t = clamp((px * edge.dx + py * edge.dy) * edge.inverseLength, 0, 1);
      const dx = px - t * edge.dx;
      const dy = py - t * edge.dy;
      squared = Math.min(squared, dx * dx + dy * dy);
    }
    return Math.sqrt(squared);
  }

  function borePlane(x, y) {
    return .831 - .085 * (x - speaker.x) - .176 * (y - speaker.y);
  }

  function faceHeight(x, y, radius, margin) {
    const fromBore = radius - speaker.radius;
    const rimRoll = smooth(.018, .22, margin);
    const boreLand = 1 - smooth(.027, .187, fromBore);
    const cone = Math.exp(-Math.pow(Math.max(0, fromBore - .046) / .58, 1.12));
    const arm = smooth(-1.49, -.09, x) * (1 - smooth(2.36, 3.13, x));
    const spine = Math.exp(-Math.pow((y - .1 - .016 * x) / .62, 2));
    const base = skirt(x, y) + .077 + (.68 * cone + .395 * arm * spine) * (.19 + .81 * rimRoll);
    const shoulder = mix(base, borePlane(x, y), boreLand);
    const dimples = mounts.reduce((depth, screw) => depth + .038 * Math.exp(
      -2 * ((x - screw.x) ** 2 + (y - screw.y) ** 2) / screw.radius ** 2), 0);
    return shoulder - dimples * smooth(.095, .25, fromBore);
  }

  function rearHeight(x, y, radius, margin) {
    const fromBore = radius - speaker.radius;
    const lip = skirt(x, y) - .015;
    const inside = smooth(.084, .305, margin);
    const bridge = Math.exp(-Math.pow((x + .63) / .19, 2));
    const tray = smooth(-.61, -.34, x) * (1 - smooth(2.69, 3.08, x));
    const speakerChamber = 1 - smooth(-.86, -.57, x);
    const lowerBowl = inside * (.355 * tray + .215 * speakerChamber);
    const seat = (.555 - .045 * (x - speaker.x) - .095 * (y - speaker.y)) *
      (1 - smooth(.026, .285, fromBore));
    const divider = -inside * .075 * bridge;
    const underside = mix(lip, lip + lowerBowl + divider + seat, smooth(.025, .14, margin));
    return softenedMinimum(underside, faceHeight(x, y, radius, margin) - .083, .15);
  }

  function geometry(detailed) {
    const vertices = [];
    const indices = [];
    function grid(steps, count, reverse, sample, closed = true) {
      const start = vertices.length;
      for (let row = 0; row <= steps; row++) {
        for (let col = 0; col < count; col++) vertices.push(sample(row / steps, col));
      }
      for (let row = 0; row < steps; row++) {
        for (let col = 0; col < count - Number(!closed); col++) {
          const a = start + row * count + col;
          const b = start + row * count + (col + 1) % count;
          const c = a + count;
          const d = b + count;
          if (reverse) indices.push(a, c, b, b, c, d);
          else indices.push(a, b, c, b, d, c);
        }
      }
      return start;
    }

    // Sample matching cross-sections along the full molding, including its narrow tail.
    // The upper and lower surfaces meet outside the speaker opening.
    const minX = Math.min(...contour.map(([x]) => x));
    const maxX = Math.max(...contour.map(([x]) => x));
    const boreLeft = speaker.x - speaker.radius;
    const boreRight = speaker.x + speaker.radius;
    const sections = [];
    function addSections(start, end, steps, throughBore) {
      for (let i = sections.length ? 1 : 0; i <= steps; i++) {
        const spacing = (1 - Math.cos(Math.PI * i / steps)) / 2;
        const x = mix(start, end, spacing);
        let lower = Infinity;
        let upper = -Infinity;
        for (const edge of boundary) {
          if (Math.abs(edge.dx) < 1e-10) continue;
          const t = (x - edge.x) / edge.dx;
          if (t < -1e-8 || t > 1 + 1e-8) continue;
          const y = edge.y + edge.dy * clamp(t, 0, 1);
          lower = Math.min(lower, y);
          upper = Math.max(upper, y);
        }
        const opening = throughBore ? Math.sqrt(Math.max(0, speaker.radius ** 2 - (x - speaker.x) ** 2)) : 0;
        sections.push({x, lower, upper, center: clamp(speaker.y, lower, upper), opening});
      }
    }
    addSections(minX, boreLeft, detailed ? 53 : 39, false);
    addSections(boreLeft, boreRight, detailed ? 105 : 82, true);
    addSections(boreRight, maxX, detailed ? 155 : 102, false);

    const seam = [];
    function shell(rear) {
      const height = rear ? rearHeight : faceHeight;
      const strips = [true, false].map((upper) => grid(detailed ? 34 : 24, sections.length, upper === rear, (t, col) => {
        const column = sections[col];
        const from = column.center + (upper ? column.opening : -column.opening);
        const outer = upper ? column.upper : column.lower;
        const x = column.x;
        const y = mix(from, outer, (1 - Math.cos(t * Math.PI)) / 2);
        const radius = Math.hypot(x - speaker.x, y - speaker.y);
        const margin = distanceToFlange(x, y);
        const material = rear ? .34 + .17 * smooth(.11, .38, margin) : 0;
        return [x, y, height(x, y, radius, margin), material];
      }, false));
      sections.forEach((column, i) => {
        if (column.opening < 1e-6) seam.push([strips[0] + i, strips[1] + i]);
      });
    }
    shell(false);
    shell(true);

    const bore = sections.filter(({x}) => x >= boreLeft - 1e-6 && x <= boreRight + 1e-6);
    const opening = [
      ...bore.slice().reverse().map(({x, opening}) => [x, speaker.y + opening]),
      ...bore.slice(1, -1).map(({x, opening}) => [x, speaker.y - opening]),
    ];
    grid(14, opening.length, false, (t, col) => {
      const [x, y] = opening[col];
      const radius = speaker.radius;
      const margin = distanceToFlange(x, y);
      const z = mix(faceHeight(x, y, radius, margin), rearHeight(x, y, radius, margin), t);
      const widening = .017 * Math.sin(t * Math.PI) / radius;
      return [x + (x - speaker.x) * widening, y + (y - speaker.y) * widening, z, .34];
    });

    const rim = [
      ...sections.slice().reverse().map(({x, upper}) => [x, upper]),
      ...sections.slice(1, -1).map(({x, lower}) => [x, lower]),
    ];
    grid(9, rim.length, true, (t, col) => {
      const [x, y] = rim[col];
      const radius = Math.hypot(x - speaker.x, y - speaker.y);
      const z = mix(faceHeight(x, y, radius, 0), rearHeight(x, y, radius, 0), t);
      const before = rim[(col - 1 + rim.length) % rim.length];
      const after = rim[(col + 1) % rim.length];
      const dx = after[0] - before[0];
      const dy = after[1] - before[1];
      const roll = Math.sin(t * Math.PI) * .027 / (Math.hypot(dx, dy) || 1);
      return [x + dy * roll, y - dx * roll, z, .12 + .2 * t];
    });

    function fastenerSurface(origin, axis, rings, segments, material, sides = 0, threads = 0) {
      const normal = axis.map((n) => n / Math.hypot(...axis));
      const tangentLength = Math.hypot(normal[2], normal[0]);
      const tangent = [normal[2] / tangentLength, 0, -normal[0] / tangentLength];
      const bitangent = [
        normal[1] * tangent[2], normal[2] * tangent[0] - normal[0] * tangent[2], -normal[1] * tangent[0],
      ];
      grid(rings.length - 1, segments, false, (t, col) => {
        const [distance, baseRadius] = rings[Math.round(t * (rings.length - 1))];
        const angle = col * TAU / segments;
        const sector = sides ? TAU / sides : 0;
        const hexagon = sides ? Math.cos(sector / 2) / Math.cos(angle % sector - sector / 2) : 1;
        const ridges = threads ? Math.cos(TAU * threads * t - angle) * .0032 * Math.sin(t * Math.PI) : 0;
        const radius = (baseRadius + ridges) * hexagon;
        return [...origin.map((coord, index) => coord + distance * normal[index] +
          radius * (Math.cos(angle) * tangent[index] + Math.sin(angle) * bitangent[index])), material];
      });
    }

    for (const {x, y, radius} of mounts) {
      const r = Math.hypot(x - speaker.x, y - speaker.y);
      const z = rearHeight(x, y, r, distanceToFlange(x, y));
      const origin = [x, y, z];
      const axis = [0, 0, -1];
      fastenerSurface(origin, axis, [
        [-.025, radius], [.027, radius * .90], [.042, radius * .68],
        [.042, radius * .40], [.008, radius * .38], [.007, .001],
      ], 28, .52);
      fastenerSurface(origin, axis, [
        [.009, radius * .38], [.009, .001],
      ], 16, .83);
    }

    // M6 stud fixed to the inner shoulder beside the speaker opening.
    const pinX = -2.57;
    const pinY = -.115;
    const pinRadius = Math.hypot(pinX - speaker.x, pinY - speaker.y);
    const pinZ = rearHeight(pinX, pinY, pinRadius, distanceToFlange(pinX, pinY));
    const pin = [pinX, pinY, pinZ + .018];
    const pinAxis = [.46, -.09, -.88];
    fastenerSurface(pin, pinAxis, [
      [-.011, .062], [.013, .066], [.024, .061], [.028, .035], [.025, .024],
    ], 36, .96);
    fastenerSurface(pin, pinAxis, [
      [.025, .042], [.035, .063], [.074, .063], [.087, .054], [.087, .032],
    ], 48, 1, 6);
    fastenerSurface(pin, pinAxis, [
      ...Array.from({length: 55}, (_, i) => [.063 + i * .00205, .0275]),
      [.176, .022], [.178, .004],
    ], 36, .98, 0, 7);

    // Keep smooth normals at the curved grid joins, leaving the molded rims distinct.
    const normals = vertices.map(() => [0, 0, 0]);
    for (let i = 0; i < indices.length; i += 3) {
      const a = indices[i];
      const b = indices[i + 1];
      const c = indices[i + 2];
      const u = vertices[a].map((n, k) => vertices[b][k] - n);
      const v = vertices[a].map((n, k) => vertices[c][k] - n);
      const face = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
      for (const index of [a, b, c]) {
        for (let k = 0; k < 3; k++) normals[index][k] += face[k];
      }
    }
    for (const [upper, lower] of seam) {
      const joined = normals[upper].map((value, i) => value + normals[lower][i]);
      normals[upper] = joined;
      normals[lower] = joined;
    }
    const data = new Float32Array(vertices.length * 7);
    vertices.forEach((v, i) => {
      const normal = normals[i];
      const length = Math.hypot(...normal) || 1;
      data.set([v[0], v[1], v[2], normal[0] / length, normal[1] / length, normal[2] / length, v[3]], i * 7);
    });
    return {data, indices: new Uint16Array(indices)};
  }

  const vertexSource = `
    attribute vec3 aPosition;
    attribute vec3 aNormal;
    attribute float aFinish;
    uniform vec3 uPart;
    uniform vec3 uOffset;
    uniform vec2 uView;
    uniform vec2 uSize;
    uniform float uZoom;
    varying vec3 vNormal;
    varying vec3 vWorld;
    varying vec3 vLocal;
    varying float vFinish;

    vec3 rotateX(vec3 p, float a) {
      return vec3(p.x, p.y*cos(a)-p.z*sin(a), p.y*sin(a)+p.z*cos(a));
    }
    vec3 rotateY(vec3 p, float a) {
      return vec3(p.x*cos(a)+p.z*sin(a), p.y, -p.x*sin(a)+p.z*cos(a));
    }
    vec3 rotateZ(vec3 p, float a) {
      return vec3(p.x*cos(a)-p.y*sin(a), p.x*sin(a)+p.y*cos(a), p.z);
    }
    vec3 part(vec3 p) {
      return rotateZ(rotateY(vec3(p.x, uPart.z*p.y, p.z), uPart.x), uPart.y);
    }
    void main() {
      vec3 p = rotateX(rotateY(part(aPosition) + uOffset, uView.x), uView.y);
      vNormal = rotateX(rotateY(part(aNormal), uView.x), uView.y);
      vLocal = aPosition;
      vWorld = p;
      vFinish = aFinish;
      gl_Position = vec4(p.xy * uZoom / uSize, -.115*p.z, 1.0 - .06*p.z);
    }
  `;

  const fragmentSource = `
    precision highp float;
    varying vec3 vNormal;
    varying vec3 vWorld;
    varying vec3 vLocal;
    varying float vFinish;

    float noise(vec3 p) {
      vec3 i = floor(p);
      vec3 f = fract(p);
      f = f*f*(3.0-2.0*f);
      vec4 v = dot(i, vec3(127.1,311.7,74.7)) + vec4(0.0,127.1,311.7,438.8);
      vec4 low = fract(sin(v) * 43758.5453);
      vec4 high = fract(sin(v + 74.7) * 43758.5453);
      vec4 n = mix(low, high, f.z);
      return mix(mix(n.x,n.y,f.x), mix(n.z,n.w,f.x), f.y);
    }

    void main() {
      vec3 n = normalize(vNormal);
      vec3 view = normalize(vec3(0.0, 0.0, 13.0) - vWorld);
      vec3 ref = reflect(-view, n);
      vec3 key = normalize(vec3(-.43, .81, .59));
      vec3 fill = normalize(vec3(.71, -.23, .62));
      float side = max(0.0, dot(n, fill));
      float top = max(0.0, dot(n, key));
      float broad = pow(max(0.0, dot(ref, normalize(vec3(-.28,.6,.81)))), 5.0);
      float strip = pow(max(0.0, ref.y*.926 + ref.z*.376), 20.0) * smoothstep(-.86,-.05,ref.x);
      float lower = pow(max(0.0, dot(ref, normalize(vec3(.4,-.78,.57)))), 9.0);
      float rim = pow(1.0 - abs(dot(n,view)), 2.2);
      float pebbles = noise(vLocal*142.0) - .5;
      float fleck = noise(vLocal*239.0) - .5;
      vec3 vinyl = vec3(.024,.027,.032) * (.8 + .85*top + .45*side + .22*n.y);
      vinyl += broad * vec3(.053,.060,.069) + lower * vec3(.036,.043,.053);
      vinyl += strip * vec3(.052,.053,.054) + rim * vec3(.038,.054,.072) * (.31 + .48*top + .24*side);
      vinyl *= 1.0 + pebbles*.20 + fleck*.083;
      vinyl *= mix(1.0, .67, smoothstep(.1,.52,vFinish));
      vinyl *= 1.0 - smoothstep(.72,.86,vFinish)*.82;
      vec3 hardware = vec3(.13,.15,.17)*(.64 + .65*side + .48*top) + vec3(.53)*pow(max(0.0, dot(ref,key)), 11.0) + vec3(.06)*rim;
      vinyl = mix(vinyl, hardware, smoothstep(.91,1.0,vFinish));
      gl_FragColor = vec4(pow(max(vinyl, vec3(0.0)), vec3(.49)),1.0);
    }
  `;

  function create(canvas, options = {}) {
    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      preserveDrawingBuffer: !!options.snapshot,
    });
    if (!gl) return null;
    const program = gl.createProgram();
    function attach(type, source) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    attach(gl.VERTEX_SHADER, vertexSource);
    attach(gl.FRAGMENT_SHADER, fragmentSource);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);

    const mesh = geometry(options.snapshot);
    const vertices = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vertices);
    gl.bufferData(gl.ARRAY_BUFFER, mesh.data, gl.STATIC_DRAW);
    const elements = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, elements);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW);
    for (const [name, size, offset] of [["aPosition", 3, 0], ["aNormal", 3, 12], ["aFinish", 1, 24]]) {
      const location = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, size, gl.FLOAT, false, 28, offset);
    }
    const uniform = Object.fromEntries(["uPart", "uOffset", "uView", "uSize", "uZoom"].map(
      (name) => [name, gl.getUniformLocation(program, name)]));
    gl.enable(gl.DEPTH_TEST);
    gl.clearColor(0, 0, 0, 0);

    const parts = [
      {pose: [-.27, .23, 1], offset: [-.07, 1.17, -.22]},
      {pose: [2.61, .23, -1], offset: [.08, -1.02, .22]},
    ];
    function draw(angle, pitch) {
      const {width, height} = canvas;
      const aspect = width / height;
      gl.viewport(0, 0, width, height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform2f(uniform.uSize, Math.max(3.63, 2.62 * aspect), Math.max(2.62, 3.63 / aspect));
      const compact = aspect < 1.5 || canvas.clientWidth < 500;
      gl.uniform1f(uniform.uZoom, options.zoom || (compact ? .99 : .88));
      gl.uniform2f(uniform.uView, angle, pitch);
      for (const {pose, offset} of parts) {
        gl.uniform3fv(uniform.uPart, pose);
        gl.uniform3fv(uniform.uOffset, offset);
        gl.drawElements(gl.TRIANGLES, mesh.indices.length, gl.UNSIGNED_SHORT, 0);
      }
    }
    return {draw};
  }

  const angles = [0, 1.08, Math.PI, 4.24];
  const pitch = .21;
  return {create, angles, pitch};
})();
