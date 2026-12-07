"use strict";

const Podium = (() => {
  const TAU = Math.PI * 2;
  const reference = PodiumReference;
  const [rear, front] = reference.faces;
  const radius = .70;
  const toeX = -1.73;
  const tailX = 4.45;
  const midpoint = (toeX + tailX) / 2;
  const frontRim = .086;
  const rearRim = -.062;
  const [first, last] = front.boreIndex;
  const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
  const mix = (a, b, t) => a + (b - a) * t;
  const cosine = (t) => (1 - Math.cos(t * Math.PI)) / 2;
  function smooth(a, b, value) {
    const t = clamp((value - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  }

  // The axis ratios and slopes come from the speaker openings in each photo.
  // A circular aperture gives the tilt and yaw independently of its pixel size.
  function calibrate(face, center, major, axisRatio, slope, side) {
    const ellipseRoll = slope * Math.PI / 180;
    const cosYaw = Math.sqrt(Math.cos(ellipseRoll) ** 2 + (axisRatio * Math.sin(ellipseRoll)) ** 2);
    const sinYaw = Math.sign(slope) * side * Math.sqrt(1 - cosYaw ** 2);
    const cosTilt = axisRatio / cosYaw;
    const sinTilt = side * Math.sqrt(1 - cosTilt ** 2);
    const scale = radius / major;
    const from = face.min - center[0];
    const to = from + face.span;
    const width = (skew) => scale * (to / (1 + skew * to) - from / (1 + skew * from));
    const projectedWidth = (tailX - toeX) * cosYaw;
    let lo = -.00032;
    let hi = .00032;
    for (let i = 0; i < 20; i++) {
      const current = (lo + hi) / 2;
      if (width(current) > projectedWidth) lo = current;
      else hi = current;
    }
    return {center, scale, skew: (lo + hi) / 2, cosTilt, along: sinTilt * sinYaw, depth: sinTilt * cosYaw};
  }
  const frontCamera = calibrate(front, [140.63, 146.84], 142.71, .585, -14.38, 1);
  const rearCamera = calibrate(rear, [161.14, 183.19], 126.79, .556, 4.01, -1);

  function texturePoint(face, u, v) {
    const x = face.p[0] + u * face.d[0] + v * face.n[0];
    const y = face.p[1] + u * face.d[1] + v * face.n[1];
    return [(x + .5) / reference.width, (y + .5) / reference.height];
  }

  function station(i) {
    if (i < first) return mix(toeX, -radius, cosine(i / first));
    if (i <= last) return mix(-radius, radius, cosine((i - first) / (last - first)));
    return mix(radius, tailX, cosine((i - last) / (front.rows.length - 1 - last)));
  }

  function projection(camera, [u, ...values], field, x) {
    const corrected = (values[field - 1] - camera.center[1]) * camera.scale /
      (1 + camera.skew * (u - camera.center[0]));
    return corrected - camera.along * x;
  }

  function sharedPoint(i, field) {
    const x = station(i);
    const visible = projection(frontCamera, front.rows[i], field, x);
    const reverse = projection(rearCamera, rear.rows[i], field, x);
    const z = (frontCamera.cosTilt * reverse - rearCamera.cosTilt * visible) /
      (rearCamera.cosTilt * frontCamera.depth - frontCamera.cosTilt * rearCamera.depth);
    const y = (visible + frontCamera.depth * z) / frontCamera.cosTilt;
    return [x, y, z];
  }

  function borePoint(face, i, upper) {
    const x = station(i);
    const y = Math.sqrt(Math.max(0, radius ** 2 - x ** 2)) * (upper ? 1 : -1);
    return [x, y, face === front ? frontRim : rearRim];
  }

  function innerPoint(face, i, upper) {
    if (i >= first && i <= last) return borePoint(face, i, upper);
    const middle = sharedPoint(i, 3);
    const towardOpening = i < first ? smooth(first - 16, first, i) : 1 - smooth(last, last + 19, i);
    return [middle[0], mix(middle[1], 0, towardOpening),
      mix(middle[2], face === front ? frontRim : rearRim, towardOpening)];
  }

  function surfacePoint(face, i, upper, t) {
    const from = innerPoint(face, i, upper);
    const to = sharedPoint(i, upper ? 2 : 1);
    const x = from[0];
    const aperture = smooth(-10, 0, Math.min(i - first, last - i));
    const endTaper = smooth(toeX, toeX + .40, x) * (1 - smooth(tailX - .53, tailX, x));
    const shoulder = mix(1 - smooth(.13, 1, t), Math.sin(Math.PI * t), aperture);
    const bridge = Math.exp(-Math.pow((x - .89) / .16, 2));
    const relief = face === front
      ? mix(.275, .22, smooth(.56, 1.17, x))
      : -.055 - .045 * bridge;
    return [x - midpoint, mix(from[1], to[1], t), mix(from[2], to[2], t) + relief * endTaper * shoulder];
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
        return [...surfacePoint(face, col, upper, t), ...localTexture, 1];
      }, false));
      for (let i = 0; i < columns; i++) {
        if (i < first || i > last) seams.push([halves[0] + i, halves[1] + i]);
      }
    }

    // A circular sleeve joins the two faces, with a bevel at each opening.
    const aperture = [];
    for (let i = last; i >= first; i--) aperture.push([i, true]);
    for (let i = first + 1; i < last; i++) aperture.push([i, false]);
    grid(10, aperture.length, false, (t, col) => {
      const [i, upper] = aperture[col];
      const p = borePoint(front, i, upper);
      const bevel = 1 - .026 * Math.sin(Math.PI * t);
      return [p[0] * bevel - midpoint, p[1] * bevel, mix(p[2], rearRim, t), 0, 0, .25];
    }, true);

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

    const fastener = 2.69;
    const radial = [Math.cos(fastener), Math.sin(fastener)];
    const bolt = [radial[0] * .692 - midpoint, radial[1] * .692, .042];
    const boltAxis = [-.92 * radial[0], -.92 * radial[1], -.39];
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
    vec3 pose(vec3 p) {
      vec3 tilted = rotateX(p, uPart.y);
      tilted.z *= uPart.z;
      return rotateZ(tilted, uPart.x);
    }
    void main() {
      vec3 p = rotateX(rotateY(pose(aPosition) + uOffset, uView.x), uView.y);
      vNormal = rotateX(rotateY(pose(aNormal), uView.x), uView.y);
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

    vec4 repairedTexture(vec2 uv) {
      vec2 dimensions = vec2(1440.0,737.0);
      vec2 px = uv * dimensions;
      vec4 photo = texture2D(uReference,uv);
      // The photographed reflections at the stud are removed from the vinyl.
      // Only the attached piece of geometry supplies moving metallic highlights.
      float rearRepair = 1.0 - smoothstep(.62,1.0,length((px-vec2(288.0,188.0))/vec2(21.0,22.0)));
      float frontRepair = 1.0 - smoothstep(.60,1.0,length((px-vec2(341.0,517.0))/vec2(15.0,18.0)));
      if (rearRepair > .0) {
        vec4 vinyl = texture2D(uReference,(px + vec2(-26.0,12.0))/dimensions);
        photo = mix(photo,vinyl,rearRepair);
      }
      if (frontRepair > .0) {
        vec4 vinyl = texture2D(uReference,(px + vec2(-22.0,11.0))/dimensions);
        photo = mix(photo,vinyl,frontRepair);
      }
      return photo;
    }

    void main() {
      vec3 n = normalize(vNormal);
      vec3 key = normalize(vec3(-.43, .81, .59));
      float side = max(0.0, dot(n, normalize(vec3(.71,-.23,.62))));
      float light = max(0.0, dot(n,key));
      float edge = pow(1.0 - abs(n.z), 3.2);
      if (vFinish < 0.0) {
        float spec = pow(max(0.0, dot(reflect(vec3(0,0,-1),n),key)), 12.0);
        gl_FragColor = vec4(vec3(.39,.41,.42) * (.74 + .44*light + .24*side) + .41*spec, 1.0);
      } else if (vFinish < .5) {
        vec3 sleeve = vec3(.090,.091,.101) * (.61 + .55 * light + .26 * side);
        gl_FragColor = vec4(sleeve + edge * vec3(.016),1.0);
      } else {
        vec4 photo = repairedTexture(vUV);
        vec3 base = mix(vec3(.073,.076,.085), photo.rgb, min(1.0, photo.a * 2.0));
        vec3 lit = base * (.96 + .13 * light + .085 * side) + edge * vec3(.021,.022,.024);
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
      {pose: [.19, -.87, -1], offset: [-.075, 1.15, .39]},
      {pose: [.19, .87, 1], offset: [.075, -1.08, -.37]},
    ];
    function draw(angle, pitch) {
      const {width, height} = canvas;
      const aspect = width / height;
      gl.viewport(0, 0, width, height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform2f(uniform.uSize, Math.max(3.49, 2.56 * aspect), Math.max(2.56, 3.49 / aspect));
      gl.uniform1f(uniform.uZoom, options.zoom || (aspect < 1.5 || canvas.clientWidth < 500 ? .965 : .84));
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
