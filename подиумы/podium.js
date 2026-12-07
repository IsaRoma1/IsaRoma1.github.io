"use strict";

const Podium = (() => {
  const TAU = Math.PI * 2;
  const LENGTH = 6.18;
  const reference = PodiumReference;
  const [rear, front] = reference.faces;
  const rearTilt = -.49;
  const frontTilt = .645;
  const planes = new Map([
    [rear, {cos: Math.cos(rearTilt), sin: Math.sin(rearTilt)}],
    [front, {cos: Math.cos(frontTilt), sin: Math.sin(frontTilt)}],
  ]);
  const rearPlane = planes.get(rear);
  const frontPlane = planes.get(front);
  const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
  const mix = (a, b, t) => a + (b - a) * t;
  function smooth(a, b, value) {
    const t = clamp((value - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  }
  const photographX = (face, u) => LENGTH * ((u - face.min) / face.span - .5);
  const photographY = (face, v) => LENGTH * v / face.span;

  function texturePoint(face, u, v) {
    const x = face.p[0] + u * face.d[0] + v * face.n[0];
    const y = face.p[1] + u * face.d[1] + v * face.n[1];
    return [(x + .5) / reference.width, (y + .5) / reference.height];
  }

  function pointOnPhoto(face, x, v, depth) {
    const {cos, sin} = planes.get(face);
    return [x, (photographY(face, v) + sin * depth) / cos, depth];
  }

  function sharedDepth(col, field) {
    const frontV = photographY(front, front.rows[col][field]);
    const rearV = photographY(rear, rear.rows[col][field]);
    return (frontPlane.cos * rearV - rearPlane.cos * frontV) /
      (rearPlane.cos * frontPlane.sin - frontPlane.cos * rearPlane.sin);
  }

  function sliceDepth(face, col, upper, t) {
    const inside = sharedDepth(col, upper ? 4 : 3);
    const outside = sharedDepth(col, upper ? 2 : 1);
    const [first, last] = face.boreIndex;
    const aperture = smooth(-10, 0, Math.min(col - first, last - col));
    const x = mix(photographX(rear, rear.rows[col][0]), photographX(front, front.rows[col][0]), .5);
    const toe = smooth(-3.09, -2.63, x);
    const tip = 1 - smooth(2.49, 3.09, x);
    const shelf = mix(1 - smooth(.15, 1, t), Math.sin(Math.PI * t), aperture);
    const body = mix(.35, .29, smooth(-.82, -.31, x));
    const partition = Math.exp(-Math.pow((x + .55) / .16, 2));
    const relief = face === front ? body : .054 - .065 * partition;
    const proposed = mix(inside, outside, t) + relief * toe * tip * shelf;
    if (t === 1 || (t === 0 && aperture === 1)) return proposed;

    // Intersect the two silhouette projections. The hidden face cannot stick
    // out beyond the photographed rim or intrude into the through opening.
    const other = face === front ? rear : front;
    const thisPlane = planes.get(face);
    const otherPlane = planes.get(other);
    const factor = otherPlane.cos / thisPlane.cos;
    const slope = factor * thisPlane.sin - otherPlane.sin;
    const row = face.rows[col];
    const from = other.rows[col];
    const v = mix(row[upper ? 4 : 3], row[upper ? 2 : 1], t);
    const projectedBase = factor * photographY(face, v);
    const boundLow = photographY(other, from[aperture === 1 && upper ? 4 : 1]);
    const boundHigh = photographY(other, from[aperture === 1 && !upper ? 3 : 2]);
    const low = (boundLow - projectedBase) / slope;
    const high = (boundHigh - projectedBase) / slope;
    return clamp(proposed, Math.min(low, high), Math.max(low, high));
  }

  function geometry(detailed) {
    const vertices = [];
    const indices = [];
    const seams = [];

    function grid(steps, count, reverse, sample, closed) {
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

    for (const face of [front, rear]) {
      const columns = face.rows.length;
      const [first, last] = face.boreIndex;
      const halves = [true, false].map((upper) => grid(detailed ? 36 : 24, columns, upper === (face === rear), (position, col) => {
        const [u, lo, hi, mouthLo, mouthHi] = face.rows[col];
        const from = upper ? mouthHi : mouthLo;
        const to = upper ? hi : lo;
        const t = (1 - Math.cos(position * Math.PI)) / 2;
        const v = mix(from, to, t);
        const inward = upper ? -1 : 1;
        const atMouth = col >= first && col <= last ? (1 - smooth(0, .06, t)) * 1.2 : 0;
        const atRim = smooth(.96, 1, t) * 1.2;
        const localTexture = texturePoint(face, u, v + inward * (atRim - atMouth));
        const other = face === front ? rear : front;
        const x = mix(photographX(face, u), photographX(other, other.rows[col][0]), .5);
        return [...pointOnPhoto(face, x, v, sliceDepth(face, col, upper, t)), ...localTexture, 1];
      }, false));
      for (let i = 0; i < columns; i++) {
        if (i < first || i > last) seams.push([halves[0] + i, halves[1] + i]);
      }
    }

    // The front and rear photographs meet on one physical rim and one speaker aperture.
    // The surfaces lift away from those shared contours to form the shell and its cavities.
    function hardware(origin, axis, rings, segments, finish, hex = false, thread = 0) {
      const length = Math.hypot(...axis);
      const normal = axis.map((n) => n / length);
      const tangentLength = Math.hypot(normal[2], normal[0]);
      const tangent = [normal[2] / tangentLength, 0, -normal[0] / tangentLength];
      const bitangent = [
        normal[1] * tangent[2], normal[2] * tangent[0] - normal[0] * tangent[2], -normal[1] * tangent[0],
      ];
      grid(rings.length - 1, segments, false, (t, col) => {
        const [distance, baseRadius] = rings[Math.round(t * (rings.length - 1))];
        const angle = col * TAU / segments;
        const sector = TAU / 6;
        const factor = hex ? Math.cos(sector / 2) / Math.cos(angle % sector - sector / 2) : 1;
        const ridges = thread ? Math.cos(TAU * thread * t - angle) * .0025 * Math.sin(t * Math.PI) : 0;
        const radius = (baseRadius + ridges) * factor;
        const point = origin.map((coord, index) => coord + distance * normal[index] +
          radius * (Math.cos(angle) * tangent[index] + Math.sin(angle) * bitangent[index]));
        return [...point, 0, 0, finish];
      }, true);
    }

    const boltPixel = [287, 180];
    const offset = boltPixel.map((n, i) => n - rear.p[i]);
    const u = offset[0] * rear.d[0] + offset[1] * rear.d[1];
    const v = offset[0] * rear.n[0] + offset[1] * rear.n[1];
    const section = rear.rows.reduce((best, row, i) =>
      Math.abs(u - row[0]) < Math.abs(u - rear.rows[best][0]) ? i : best, rear.boreIndex[0]);
    const boltX = mix(photographX(rear, u), photographX(front, front.rows[section][0]), .5);
    const bolt = pointOnPhoto(rear, boltX, v, sliceDepth(rear, section, false, .03) + .016);
    const boltAxis = [.078, .43, -.90];
    hardware(bolt, boltAxis, [[-.011, .058], [.009, .063], [.022, .058], [.022, .032]], 28, -.9);
    hardware(bolt, boltAxis, [[.022, .037], [.031, .049], [.061, .049], [.075, .039], [.075, .024]], 30, -1, true);
    hardware(bolt, boltAxis, [
      ...Array.from({length: 33}, (_, i) => [.067 + i * .0021, .023]),
      [.137, .018], [.139, .002],
    ], 24, -.97, false, 5);

    // Combine the normals where the two strips meet away from the aperture.
    const normals = vertices.map(() => [0, 0, 0]);
    for (let i = 0; i < indices.length; i += 3) {
      const a = indices[i];
      const b = indices[i + 1];
      const c = indices[i + 2];
      const u = vertices[a].map((n, k) => vertices[b][k] - n);
      const v = vertices[a].map((n, k) => vertices[c][k] - n);
      const normal = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
      for (const index of [a, b, c]) {
        for (let k = 0; k < 3; k++) normals[index][k] += normal[k];
      }
    }
    for (const [upper, lower] of seams) {
      const joined = normals[upper].map((value, i) => value + normals[lower][i]);
      normals[upper] = joined;
      normals[lower] = joined;
    }
    const data = new Float32Array(vertices.length * 9);
    vertices.forEach((v, i) => {
      const normal = normals[i];
      const length = Math.hypot(...normal) || 1;
      data.set([v[0], v[1], v[2], normal[0] / length, normal[1] / length, normal[2] / length, v[3], v[4], v[5]], i * 9);
    });
    return {data, indices: new Uint16Array(indices)};
  }

  const vertexSource = `
    attribute vec3 aPosition;
    attribute vec3 aNormal;
    attribute vec2 aUV;
    attribute float aFinish;
    uniform vec3 uPart;
    uniform vec3 uOffset;
    uniform vec2 uView;
    uniform vec2 uSize;
    uniform float uZoom;
    varying vec3 vNormal;
    varying vec2 vUV;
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
    vec3 pose(vec3 p, bool point) {
      vec3 tilted = rotateX(p, uPart.y);
      tilted.z *= uPart.z;
      if (point) tilted.y -= .72;
      return rotateZ(tilted, uPart.x);
    }
    void main() {
      vec3 p = rotateX(rotateY(pose(aPosition, true) + uOffset, uView.x), uView.y);
      vNormal = rotateX(rotateY(pose(aNormal, false), uView.x), uView.y);
      vUV = aUV;
      vFinish = aFinish;
      gl_Position = vec4(p.xy * uZoom / uSize, -.115*p.z, 1.0);
    }
  `;

  const fragmentSource = `
    precision mediump float;
    uniform sampler2D uReference;
    varying vec3 vNormal;
    varying vec2 vUV;
    varying float vFinish;

    void main() {
      vec3 n = normalize(vNormal);
      vec3 key = normalize(vec3(-.43, .81, .59));
      float side = max(0.0, dot(n, normalize(vec3(.71,-.23,.62))));
      float light = max(0.0, dot(n,key));
      float edge = pow(1.0 - abs(n.z), 3.2);
      if (vFinish < 0.0) {
        float spec = pow(max(0.0, dot(reflect(vec3(0,0,-1),n),key)), 12.0);
        gl_FragColor = vec4(vec3(.31,.33,.34) * (.72 + .46*light + .25*side) + .37*spec, 1.0);
      } else {
        vec4 photo = texture2D(uReference,vUV);
        vec3 base = mix(vec3(.073,.076,.085), photo.rgb, min(1.0, photo.a * 2.0));
        vec3 lit = base * (.94 + .14 * light + .085 * side) + edge * vec3(.005,.011,.016);
        gl_FragColor = vec4(lit,1.0);
      }
    }
  `;

  function create(canvas, options) {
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
    for (const [name, size, offset] of [["aPosition", 3, 0], ["aNormal", 3, 12], ["aUV", 2, 24], ["aFinish", 1, 32]]) {
      const location = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, size, gl.FLOAT, false, 36, offset);
    }
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, options.reference);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const uniform = Object.fromEntries(["uPart", "uOffset", "uView", "uSize", "uZoom", "uReference"].map(
      (name) => [name, gl.getUniformLocation(program, name)]));
    gl.uniform1i(uniform.uReference, 0);
    gl.enable(gl.DEPTH_TEST);
    gl.clearColor(0, 0, 0, 0);

    const parts = [
      {pose: [rear.roll, rearTilt, -1], offset: [-.13, 1.02, .39]},
      {pose: [front.roll, frontTilt, 1], offset: [.13, -.86, -.37]},
    ];
    function draw(angle, pitch) {
      const {width, height} = canvas;
      const aspect = width / height;
      gl.viewport(0, 0, width, height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform2f(uniform.uSize, Math.max(3.49, 2.56 * aspect), Math.max(2.56, 3.49 / aspect));
      gl.uniform1f(uniform.uZoom, options.zoom || (aspect < 1.5 || canvas.clientWidth < 500 ? .98 : .865));
      gl.uniform2f(uniform.uView, angle, pitch);
      for (const {pose, offset} of parts) {
        gl.uniform3fv(uniform.uPart, pose);
        gl.uniform3fv(uniform.uOffset, offset);
        gl.drawElements(gl.TRIANGLES, mesh.indices.length, gl.UNSIGNED_SHORT, 0);
      }
    }
    return {draw};
  }

  const angles = [0, .82, Math.PI, 5.36];
  return {create, angles, pitch: 0};
})();
