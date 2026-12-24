import * as THREE from 'three';
import { late } from './late.js';
import { calm, cam, paint, renderer, slot } from './stage.js';
import { state } from './state.js';

/* ---------- hero: the DPR mark in particles over a moving row of projects ---------- */
export const hits = [],
	ray = new THREE.Raycaster(),
	mouse = { x: 0, y: 0 },
	soft = { x: 0, y: 0, px: 0, py: 0, on: 0 };
let fly = null,
	crewApi = null,
	amt = 0;
const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0),
	tmp = new THREE.Vector3(),
	tmp2 = new THREE.Vector3(),
	ndc2 = new THREE.Vector2();
const MOB = innerWidth < 861;
export const rest = () => new Promise(r => setTimeout(r, 0));
await document.fonts.ready;
await document.fonts.load('600 40px Rubik').catch(() => {});
await rest();
slot('mark', MOB ? 10.4 : 11.6, g => {
	/* His own liquid logo, made of tens of thousands of particles. Each one has a home inside the drawing, a spring that calls it back and a slow current that carries it; the front of the D lets go for good and flows back in. Position and speed live in a texture, so the phone's own GPU does the work. */
	const BW = 12.4,
		BH = 6.2;
	const field = (draw, R = 64) => {
		const w = Math.round(BW * R),
			h = Math.round(BH * R),
			c = document.createElement('canvas');
		c.width = w;
		c.height = h;
		const x = c.getContext('2d', { willReadFrequently: true });
		x.setTransform(R, 0, 0, R, w / 2, h / 2);
		draw(x);
		const a = x.getImageData(0, 0, w, h).data,
			NP = w * h,
			O = new Float64Array(NP),
			I = new Float64Array(NP);
		for (let i = 0; i < NP; i++) {
			const v = ((a[i * 4 + 3] / 255) * a[i * 4]) / 255;
			O[i] = v === 1 ? 0 : v === 0 ? 1e20 : Math.max(0, 0.5 - v) ** 2;
			I[i] = v === 1 ? 1e20 : v === 0 ? 0 : Math.max(0, v - 0.5) ** 2;
		}
		const m = Math.max(w, h),
			f = new Float64Array(m),
			z = new Float64Array(m + 1),
			v = new Uint16Array(m),
			one = (g, o, s, n) => {
				v[0] = 0;
				z[0] = -1e20;
				z[1] = 1e20;
				f[0] = g[o];
				for (let q = 1, k = 0, S = 0; q < n; q++) {
					f[q] = g[o + q * s];
					const q2 = q * q;
					do {
						const r = v[k];
						S = (f[q] - f[r] + q2 - r * r) / (q - r) / 2;
					} while (S <= z[k] && --k > -1);
					k++;
					v[k] = q;
					z[k] = S;
					z[k + 1] = 1e20;
				}
				for (let q = 0, k = 0; q < n; q++) {
					while (z[k + 1] < q) k++;
					const r = v[k],
						d = q - r;
					g[o + q * s] = f[r] + d * d;
				}
			},
			edt = g => {
				for (let i = 0; i < w; i++) one(g, i, w, h);
				for (let j = 0; j < h; j++) one(g, j * w, 1, w);
			};
		edt(O);
		edt(I);
		let d = new Float32Array(NP),
			e = new Float32Array(NP);
		for (let i = 0; i < NP; i++) d[i] = (Math.sqrt(O[i]) - Math.sqrt(I[i])) / R;
		for (let k = 0; k < 9; k++) {
			for (let j = 0; j < h; j++)
				for (let i = 0; i < w; i++) {
					const n = j * w + i,
						l = i ? n - 1 : n,
						r = i < w - 1 ? n + 1 : n;
					e[n] = (d[l] + 2 * d[n] + d[r]) / 4;
				}
			for (let j = 0; j < h; j++)
				for (let i = 0; i < w; i++) {
					const n = j * w + i,
						u = j ? n - w : n,
						b = j < h - 1 ? n + w : n;
					d[n] = (e[u] + 2 * e[n] + e[b]) / 4;
				}
		}
		return { d, w, h };
	};
	const art = new Image(),
		K = 242,
		drawOwn = x => {
			x.imageSmoothingQuality = 'high';
			x.drawImage(art, -1023 / K, -561 / K, 2048 / K, 1144 / K);
		};
	/* a visitor's initials take the same room */
	const drawTheirs = txt => x => {
		if (!txt) return;
		const fam = getComputedStyle(document.querySelector('h1')).fontFamily;
		x.font = `800 200px ${fam}`;
		const ch = [...txt],
			ms = ch.map(c => {
				const m = x.measureText(c);
				return [m.actualBoundingBoxLeft, m.actualBoundingBoxRight + m.actualBoundingBoxLeft];
			}),
			cap = x.measureText('H').actualBoundingBoxAscent,
			gap = 0.26,
			sy = 4.2 / cap,
			sum = ms.reduce((a, m) => a + m[1], 0),
			sx = Math.min(sy * 1.1, (7.6 - gap * (ch.length - 1)) / sum),
			full = sum * sx + gap * (ch.length - 1);
		let px = -full / 2;
		const cuts = [];
		x.fillStyle = '#fff';
		ch.forEach((c, i) => {
			x.save();
			x.translate(px + ms[i][0] * sx, 2.1);
			x.scale(sx, sy);
			x.fillText(c, 0, 0);
			x.restore();
			px += ms[i][1] * sx + gap;
			if (i < ch.length - 1) cuts.push(px - gap / 2);
		});
		drawTheirs.cuts = cuts;
		x.globalCompositeOperation = 'destination-out';
		x.lineCap = 'round';
		for (const [y, a, b, w, s] of [
			[-0.55, -4.6, 5, 0.17, 0.2],
			[0.72, -4.6, 5, 0.2, 1.7],
			[1.42, -4.6, 1.2, 0.13, 3],
		]) {
			x.lineWidth = w;
			x.beginPath();
			for (let i = 0; i <= 60; i++) {
				const X = a + ((b - a) * i) / 60,
					Y = y + Math.sin(X * 1.35 + s) * 0.2 + Math.sin(X * 2.7 + s) * 0.06;
				i ? x.lineTo(X, Y) : x.moveTo(X, Y);
			}
			x.stroke();
		}
		x.globalCompositeOperation = 'source-over';
	};
	const TW = MOB ? 256 : 384,
		TH = MOB ? 208 : 288,
		NP = TW * TH;
	/* an even scatter: a triangular grid, nudged, that fits the drawing exactly */
	const homes = (draw, R = 64) => {
		const { d, w, h } = field(draw, R),
			at = (x, y) => {
				const u = Math.min(w - 1.01, Math.max(0, (x / BW + 0.5) * w - 0.5)),
					v = Math.min(h - 1.01, Math.max(0, (0.5 - y / BH) * h - 0.5)),
					i = u | 0,
					j = v | 0,
					a = u - i,
					b = v - j,
					n = j * w + i;
				return (d[n] * (1 - a) + d[n + 1] * a) * (1 - b) + (d[n + w] * (1 - a) + d[n + w + 1] * a) * b;
			};
		let area = 0;
		for (let i = 0; i < d.length; i++) if (d[i] < -0.012) area++;
		area /= R * R;
		let s = Math.sqrt(area / NP / 0.866) * 1.004,
			P = [];
		const rnd = (i => () => ((i = (Math.imul(i ^ (i >>> 15), 1 | i) + 0x6d2b79f5) | 0), ((i ^ (i >>> 14)) >>> 0) / 4294967296))(7);
		for (let j = 0, y = -BH / 2; y < BH / 2; y += s * 0.866, j++)
			for (let x = -BW / 2 + ((j & 1) * s) / 2; x < BW / 2; x += s) {
				const X = x + (rnd() - 0.5) * s * 0.5,
					Y = y + (rnd() - 0.5) * s * 0.5,
					e = at(X, Y);
				if (e < -0.012) P.push([X, Y, e]);
			}
		for (let i = P.length - 1; i > 0; i--) {
			const j = (rnd() * (i + 1)) | 0;
			[P[i], P[j]] = [P[j], P[i]];
		}
		while (P.length < NP) P.push(P[(rnd() * P.length) | 0]);
		P.length = NP;
		P.sort((a, b) => ((a[0] * 2) | 0) - ((b[0] * 2) | 0));
		const o = new Float32Array(NP * 4);
		P.forEach((p, i) => {
			o.set(p, i * 4);
			o[i * 4 + 3] = rnd();
		});
		const t = new THREE.DataTexture(o, TW, TH, THREE.RGBAFormat, THREE.FloatType);
		t.needsUpdate = true;
		return t;
	};
	const NOISE = `vec3 hh(vec3 p){ p = fract(p * vec3(.1031,.1030,.0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
    float ns(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.-15.)+10.); vec2 e = vec2(0.,1.);
      return mix(mix(mix(hh(i).x,hh(i+e.yxx).x,f.x),mix(hh(i+e.xyx).x,hh(i+e.yyx).x,f.x),f.y),mix(mix(hh(i+e.xxy).x,hh(i+e.yxy).x,f.x),mix(hh(i+e.xyy).x,hh(i+e.yyy).x,f.x),f.y),f.z); }
    vec2 curl(vec2 p, float t){ const float e = .12; float a = ns(vec3(p.x,p.y+e,t)), b = ns(vec3(p.x,p.y-e,t)), c = ns(vec3(p.x+e,p.y,t)), d = ns(vec3(p.x-e,p.y,t)); return vec2(a-b, d-c) / (2.*e); }
    float of3(vec3 v, vec2 k, float x){ return x < k.x ? v.x : x < k.y ? v.y : v.z; }
    vec4 home(vec4 a, vec4 b, float q){ float k = smoothstep(a.w*.4, a.w*.4+.6, q); vec4 h = mix(a, b, k); h.xy += vec2(sin(a.w*40.), cos(a.w*57.)) * sin(k*3.1416) * .55 * smoothstep(1.2, 2.4, distance(a.xy, b.xy)); return h; }`;
	const CUT = [-1.27, 1.31],
		none = new THREE.DataTexture(new Float32Array(4), 1, 1, THREE.RGBAFormat, THREE.FloatType);
	none.needsUpdate = true;
	const rt = () =>
		new THREE.WebGLRenderTarget(TW, TH, {
			type: THREE.HalfFloatType,
			format: THREE.RGBAFormat,
			minFilter: THREE.NearestFilter,
			magFilter: THREE.NearestFilter,
			depthBuffer: false,
			generateMipmaps: false,
		});
	let A = rt(),
		B = rt();
	const G = {
		uA: { value: none },
		uB: { value: none },
		uS: { value: null },
		uMix: { value: 0 },
		uT: { value: 0 },
		uCut: { value: new THREE.Vector2(...CUT) },
		uMelt: { value: new THREE.Vector3() },
		uGleam: { value: new THREE.Vector3() },
		uTint: { value: new THREE.Vector4(1, 1, 1, 0) },
		uAmt: { value: 0 },
		uInk: { value: 0 },
	};
	paint(() => {
		G.uInk.value = document.documentElement.dataset.mode === 'light' ? 1 : 0;
	});
	const SU = {
		...G,
		uDt: { value: 0 },
		uSeed: { value: 0 },
		uFrom: { value: new THREE.Vector3() },
		uP: { value: new THREE.Vector4() },
		uPV: { value: new THREE.Vector2() },
		uHold: { value: 0 },
		uFist: { value: 0 },
		uR: { value: [0, 1, 2].map(() => new THREE.Vector3(0, 0, 9)) },
	};
	const simS = new THREE.Scene(),
		simC = new THREE.Camera(),
		sim = new THREE.Mesh(
			new THREE.PlaneGeometry(2, 2),
			new THREE.ShaderMaterial({
				uniforms: SU,
				depthTest: false,
				depthWrite: false,
				vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0., 1.); }',
				fragmentShader: `precision highp float; precision highp sampler2D; varying vec2 vU; uniform sampler2D uA, uB, uS; uniform float uMix, uT, uDt, uSeed, uHold, uFist, uAmt; uniform vec4 uP; uniform vec2 uPV, uCut; uniform vec3 uMelt, uFrom, uR[3]; ${NOISE}
    void main(){ vec4 a = texture2D(uA, vU), h = home(a, texture2D(uB, vU), uMix), s = texture2D(uS, vU); vec2 o = s.xy, v = s.zw;
      if (uSeed > .5) { float q = a.w * 6.283 * 7.; if (uFrom.z > .5) { vec2 to = h.xy - uFrom.xy, d = vec2(cos(q), sin(q)); float r = fract(a.w * 91.); gl_FragColor = vec4(d * .34 * sqrt(r) - to, d * (2. + 13. * r) + to * (1. + 3.6 * fract(a.w * 53.)) + vec2(0., 3.)); return; } gl_FragColor = vec4(vec2(cos(q), sin(q)) * (.7 + 1.5 * fract(a.w * 91.)) + vec2(-1.5, .4), 0., 0.); return; }
      vec2 p = h.xy + o; float front = smoothstep(-1.5, -3.9, h.x), me = of3(uMelt, uCut, h.x), k = mix(34., 17. + 26. * uFrom.z, front) * (1. - me * .55) * (1. + 1.7 * uFrom.z);
      vec2 f = -k * o - v * (mix(7.5, 4.2, front) + uFrom.z * mix(14., 19., front));   // on arrival it settles into place instead of swinging past the edges
      f += curl(p * .62 + vec2(uT * .10, 0.), uT * .16) * mix(1.1, 2.3, front) * (1. + uAmt * .8) + curl(p * 1.9, uT * .23 + 9.) * mix(.12, .5, front);      // the current
      f.y -= me * k * (h.y + 2.16 - .34 * fract(a.w * 13.)) * .9; f.x += me * k * (fract(a.w * 71.) - .5) * .5;                                           // a no: the letter pours out
      vec2 d = p - uP.xy; float g = exp(-dot(d, d) / (uP.z * uP.z + 1e-4)) * uP.w; f += g * (uPV * 15. + normalize(d + 1e-4) * mix(17., -30., uHold) + vec2(-d.y, d.x) * uHold * 60.);   // a finger through water
      for (int i = 0; i < 3; i++) { vec3 r = uR[i]; vec2 e = p - r.xy; float l = length(e) + 1e-3, w = l - r.z * 5.2; f += e / l * exp(-w * w * 7.) * exp(-r.z * 2.1) * 62. * step(r.z, 2.); }
      float fk = smoothstep(fract(a.w * 37.) * .55, fract(a.w * 37.) * .55 + .45, uFist);                                                                          // held long enough, all of it fits in a fist
      if (fk > 0.) { float q = a.w * 6283. + uT * (1.4 + fract(a.w * 19.)); vec2 to = uP.xy + vec2(cos(q), sin(q)) * .46 * sqrt(fract(a.w * 211.)); f = mix(f, (to - p) * 70. - v * 13., fk); }
      v += f * uDt; v *= min(1., (16. + 40. * uFrom.z) / (length(v) + 1e-3)); o += v * uDt; gl_FragColor = vec4(clamp(o, -18., 18.), v); }`,
			}),
		);
	sim.frustumCulled = false;
	simS.add(sim);
	const RU = { ...G, uPx: { value: 1 }, uSize: { value: 0.05 } },
		geo = new THREE.BufferGeometry();
	{
		const p = new Float32Array(NP * 3);
		for (let i = 0; i < NP; i++) {
			p[i * 3] = ((i % TW) + 0.5) / TW;
			p[i * 3 + 1] = (((i / TW) | 0) + 0.5) / TH;
		}
		geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
	}
	const drops = new THREE.Points(
		geo,
		new THREE.ShaderMaterial({
			uniforms: RU,
			transparent: true,
			depthWrite: false,
			depthTest: false,
			vertexShader: `precision highp float; precision highp sampler2D; uniform sampler2D uA, uB, uS; uniform float uMix, uT, uPx, uSize; uniform vec2 uCut; uniform vec3 uMelt, uGleam; uniform vec4 uTint; uniform float uInk; varying vec4 vC; varying float vR; ${NOISE}
    float hgt(vec2 p){ return ns(vec3(p * .8 + vec2(uT * .13, -uT * .05), uT * .17)) * .68 + ns(vec3(p * 2.1 - vec2(uT * .11, uT * .07), uT * .26)) * .32; }
    void main(){ vec2 u = position.xy; vec4 a = texture2D(uA, u), h = home(a, texture2D(uB, u), uMix), s = texture2D(uS, u); vec2 p = h.xy + s.xy; float r1 = a.w, r2 = fract(a.w * 57.3), r3 = fract(a.w * 311.7), al = 1., sz = .82 + r2 * .36, z = 0.;
      float near = smoothstep(-1.2, -3.8, h.x) * (1. - uMix * (1. - uMix) * 4.);
      if (r3 < .19 * near) { float q = fract(uT / (4.6 + r1 * 4.) + r2), go = q * q * (3. - 2. * q); p += vec2(-go * (.5 + 1.75 * r1 * r1), (r2 - .5) * go * .8) + curl(h.xy * .8 + vec2(uT * .12, r1), uT * .1) * go * .42; al = smoothstep(0., .12, q) * smoothstep(1., .55, q); sz *= mix(1., .55 + r2 * .9, go); z += go * (r1 - .4) * .9; }      // these let go of the D
      float e = .09, H = hgt(p), hx = hgt(p + vec2(e, 0.)) - H, hy = hgt(p + vec2(0., e)) - H; z += (H - .5) * .55 + min(length(s.xy), 1.5) * (r2 - .3) * .8;
      float lit = smoothstep(-.62, .62, (hy * .8 - hx * .55) / e) * .30 + .62 + .10 * smoothstep(-2.2, 1.6, p.y); lit = mix(lit, 1., smoothstep(.9, 5., length(s.zw)) * .5) * (.90 + .16 * r3); lit = mix(lit, min(1., lit + .12), smoothstep(-.06, -.01, h.z));
      float gl = of3(uGleam, uCut, h.x), me = of3(uMelt, uCut, h.x); lit = mix(lit, 1., gl * .8) * (1. - me * .45);
      vec3 c = mix(vec3(.40,.425,.47), vec3(.965,.97,.98), lit); c = mix(c, mix(vec3(.50,.53,.58), vec3(.055,.062,.075), lit), uInk); c = mix(c, uTint.rgb * (.45 + .75 * lit), uTint.a); vC = vec4(c, al);
      vec4 m = modelViewMatrix * vec4(p, z, 1.); gl_Position = projectionMatrix * m; float S = uSize * sz * mix(.62, 1., smoothstep(-.012, -.06, h.z)) * uPx / -m.z; vR = S; gl_PointSize = S + 1.2; }`,
			fragmentShader: `precision highp float; varying vec4 vC; varying float vR; void main(){ float d = length(gl_PointCoord - .5) * (vR + 1.2), a = clamp(vR * .5 - d + .5, 0., 1.) * vC.a; if (a < .01) discard; gl_FragColor = vec4(vC.rgb, a); }`,
		}),
	);
	drops.frustumCulled = false;
	drops.renderOrder = 5;
	drops.visible = false;
	const bs = new THREE.Vector2();
	drops.onBeforeRender = (r, _, c) => {
		r.getDrawingBufferSize(bs);
		RU.uPx.value = ((bs.y * c.projectionMatrix.elements[5]) / 2) * mark.getWorldScale(tmp).x;
	};
	const mark = new THREE.Group();
	mark.add(drops);
	g.add(mark);
	mark.scale.setScalar(MOB ? 0.98 : 1.1);
	mark.position.set(MOB ? 0.3 : 0.5, MOB ? 2.2 : 1.6, 0);
	let own = null,
		seed = 1;
	art.onload = () => {
		own = homes(drawOwn);
		G.uA.value = G.uB.value = own;
		drops.visible = true;
		const s = Math.sqrt(16.4 / NP);
		RU.uSize.value = s * 1.52;
		if (calm.matches) late.draw();
	};
	art.src =
		'data:image/png;base64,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';
	/* the entrance: every grain leaves from where he lands */
	addEventListener('born', e => {
		mark.updateWorldMatrix(true, false);
		ndc2.set((e.detail.x / innerWidth) * 2 - 1, 1 - (e.detail.y / innerHeight) * 2);
		ray.setFromCamera(ndc2, cam);
		plane.constant = -mark.getWorldPosition(new THREE.Vector3()).z;
		const hit = ray.ray.intersectPlane(plane, new THREE.Vector3());
		if (hit) {
			mark.worldToLocal(hit);
			SU.uFrom.value.set(hit.x, hit.y, 1);
			seed = 1;
		}
	});
	addEventListener('metal', e => {
		if (e.detail) {
			const c = new THREE.Color(e.detail);
			c.convertLinearToSRGB();
			G.uTint.value.set(c.r, c.g, c.b, 1);
		} else G.uTint.value.w = 0;
		if (calm.matches) late.draw();
	});
	let mor = null,
		guest = false,
		turn = 0,
		held = false,
		kick = 0,
		fist = 0;
	const lerp = (a, b, k) => a + (b - a) * k,
		P = { x: 0, y: 0, vx: 0, vy: 0, w: 0 },
		look = { x: 0, y: 0 };
	/* tap a project and the letters pour into its symbol */
	const TAU = Math.PI * 2,
		SYM = {
			agentglass: x => {
				x.beginPath();
				x.arc(0, -0.05, 1.62, 0, TAU);
				x.fill();
				x.save();
				x.rotate(-0.34);
				x.globalCompositeOperation = 'destination-out';
				x.lineWidth = 0.66;
				x.beginPath();
				x.ellipse(0, 0, 2.95, 0.72, 0, 0.02, Math.PI - 0.02);
				x.stroke();
				x.globalCompositeOperation = 'source-over';
				x.lineWidth = 0.34;
				x.beginPath();
				x.ellipse(0, 0, 2.95, 0.72, 0, -0.42, Math.PI + 0.42);
				x.stroke();
				x.restore();
			},
			alavera: x =>
				[-1, 1, 0].forEach(i => {
					x.save();
					x.translate(i * 1.35, 0.1 + Math.abs(i) * 0.25);
					x.rotate(i * 0.24);
					x.globalCompositeOperation = 'destination-out';
					x.beginPath();
					x.roundRect(-1.17, -1.87, 2.34, 3.74, 0.3);
					x.fill();
					x.globalCompositeOperation = 'source-over';
					x.beginPath();
					x.roundRect(-1, -1.7, 2, 3.4, 0.2);
					x.fill();
					if (!i) {
						x.globalCompositeOperation = 'destination-out';
						x.beginPath();
						x.moveTo(0, -0.78);
						x.lineTo(0.52, 0);
						x.lineTo(0, 0.78);
						x.lineTo(-0.52, 0);
						x.fill();
						x.globalCompositeOperation = 'source-over';
					}
					x.restore();
				}),
			vecinal: x => {
				x.beginPath();
				x.roundRect(-1.75, -2.05, 3.5, 4.1, 0.16);
				x.fill();
				x.globalCompositeOperation = 'destination-out';
				for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) x.fillRect(-1.28 + i * 0.98, -1.6 + j * 0.98, 0.6, 0.6);
				x.fillRect(-0.36, 1.3, 0.72, 0.8);
				x.globalCompositeOperation = 'source-over';
			},
			rumio: x => {
				x.beginPath();
				x.arc(0, -0.62, 1.42, Math.PI * 0.86, Math.PI * 0.14);
				x.quadraticCurveTo(0.95, 0.95, 0, 2.1);
				x.quadraticCurveTo(-0.95, 0.95, -1.31, 0.03);
				x.fill();
				x.globalCompositeOperation = 'destination-out';
				x.beginPath();
				x.arc(0, -0.62, 0.56, 0, TAU);
				x.fill();
				x.globalCompositeOperation = 'source-over';
			},
			rigset: x => {
				x.beginPath();
				x.roundRect(-1.3, -2.05, 2.6, 4.1, 1.3);
				x.fill();
				x.globalCompositeOperation = 'destination-out';
				x.lineWidth = 0.15;
				x.beginPath();
				x.moveTo(0, -2.1);
				x.lineTo(0, -0.25);
				x.moveTo(-1.4, -0.25);
				x.lineTo(1.4, -0.25);
				x.stroke();
				x.beginPath();
				x.roundRect(-0.34, -1.6, 0.68, 1.06, 0.34);
				x.fill();
				x.globalCompositeOperation = 'source-over';
				x.beginPath();
				x.roundRect(-0.18, -1.44, 0.36, 0.74, 0.18);
				x.fill();
			},
			fulla: x => {
				x.lineWidth = 0.3;
				x.beginPath();
				x.arc(0, 0, 1.9, 0, TAU);
				x.stroke();
				x.save();
				x.beginPath();
				x.arc(0, 0, 1.52, 0, TAU);
				x.clip();
				x.beginPath();
				x.moveTo(-2, 2);
				for (let i = 0; i <= 40; i++) x.lineTo(-2 + i / 10, 0.05 + Math.sin((i / 10) * 2.4) * 0.24);
				x.lineTo(2, 2);
				x.fill();
				x.restore();
			},
			solfa: x => {
				for (const s of [-1, 1]) {
					x.save();
					x.translate(s * 1.15 - 0.3, 1.42 - s * 0.16);
					x.rotate(-0.36);
					x.beginPath();
					x.ellipse(0, 0, 0.74, 0.54, 0, 0, TAU);
					x.fill();
					x.restore();
					x.fillRect(s * 1.15 + 0.12, -1.6 - s * 0.16, 0.28, 3);
				}
				x.beginPath();
				x.moveTo(-1.03, -2);
				x.lineTo(1.55, -2.36);
				x.lineTo(1.55, -1.5);
				x.lineTo(-1.03, -1.14);
				x.fill();
			},
			swapkin: x => {
				for (const s of [1, -1]) {
					x.save();
					x.scale(s, s);
					x.beginPath();
					x.moveTo(-2.1, -1.18);
					x.lineTo(0.8, -1.18);
					x.lineTo(0.8, -1.85);
					x.lineTo(2.15, -0.84);
					x.lineTo(0.8, 0.02);
					x.lineTo(0.8, -0.52);
					x.lineTo(-2.1, -0.52);
					x.fill();
					x.restore();
				}
			},
			pawcook: x => {
				x.beginPath();
				x.moveTo(0, -0.22);
				x.bezierCurveTo(1, -0.22, 1.75, 1, 1.42, 1.62);
				x.bezierCurveTo(1.05, 2.2, 0.5, 1.72, 0, 1.72);
				x.bezierCurveTo(-0.5, 1.72, -1.05, 2.2, -1.42, 1.62);
				x.bezierCurveTo(-1.75, 1, -1, -0.22, 0, -0.22);
				x.fill();
				for (const [a, b, r] of [
					[-1.68, -0.35, -0.5],
					[-0.64, -1.35, -0.12],
					[0.64, -1.35, 0.12],
					[1.68, -0.35, 0.5],
				]) {
					x.beginPath();
					x.ellipse(a, b, 0.46, 0.68, r, 0, TAU);
					x.fill();
				}
			},
			face: x => {
				x.beginPath();
				x.roundRect(-1.42, -2.02, 2.84, 4.04, 0.5);
				x.fill();
				x.globalCompositeOperation = 'destination-out';
				for (const s of [-1, 1]) {
					x.beginPath();
					x.roundRect(s * 0.52 - 0.19, -0.62, 0.38, 0.98, 0.19);
					x.fill();
				}
				x.globalCompositeOperation = 'source-over';
			},
			'context-diet': x =>
				[3.8, 2.7, 1.7, 0.9].forEach((w, i) => {
					x.beginPath();
					x.roundRect(-1.9, -1.85 + i * 1.02, w, 0.64, 0.2);
					x.fill();
				}),
		};
	/* any emoji: what stands out inside it becomes a hole, the rest is particles */
	const EMO = ch => {
		const c = document.createElement('canvas'),
			n = 288;
		c.width = c.height = n;
		const x = c.getContext('2d', { willReadFrequently: true });
		x.font = '200px sans-serif';
		x.textAlign = 'center';
		x.textBaseline = 'middle';
		x.fillStyle = '#fff';
		x.fillText(ch, n / 2, n / 2 + 8);
		const im = x.getImageData(0, 0, n, n),
			a = im.data,
			H = new Float64Array(64);
		let N = 0,
			S = 0,
			x0 = n,
			x1 = 0,
			y0 = n,
			y1 = 0;
		for (let i = 0; i < n * n; i++)
			if (a[i * 4 + 3] > 127) {
				const l = ((a[i * 4] * 0.3 + a[i * 4 + 1] * 0.59 + a[i * 4 + 2] * 0.11) / 4) | 0;
				H[Math.min(63, l)]++;
				N++;
				S += l;
				const X = i % n,
					Y = (i / n) | 0;
				x0 = Math.min(x0, X);
				x1 = Math.max(x1, X);
				y0 = Math.min(y0, Y);
				y1 = Math.max(y1, Y);
			}
		if (N < 200) return null;
		let nb = 0,
			sb = 0,
			best = 0,
			th = -1,
			gap = 0;
		for (let t = 0; t < 63; t++) {
			nb += H[t];
			sb += t * H[t];
			const nf = N - nb;
			if (!nb || !nf) continue;
			const mb = sb / nb,
				mf = (S - sb) / nf,
				v = nb * nf * (mb - mf) ** 2;
			if (v > best) {
				best = v;
				th = t;
				gap = mf - mb;
			}
		}
		nb = 0;
		for (let t = 0; t <= th; t++) nb += H[t];
		const cut = gap > 13,
			dark = nb < N / 2,
			M = new Uint8Array(n * n);
		for (let i = 0; i < n * n; i++)
			if (a[i * 4 + 3] > 127)
				M[i] = cut && Math.min(63, ((a[i * 4] * 0.3 + a[i * 4 + 1] * 0.59 + a[i * 4 + 2] * 0.11) / 4) | 0) <= th === dark ? 2 : 1;
		/* a hole has to be inside: whatever reaches the outline stays */
		const Q = [];
		for (let i = n; i < n * n - n; i++)
			if (M[i] === 2 && (!M[i - 1] || !M[i + 1] || !M[i - n] || !M[i + n])) {
				M[i] = 1;
				Q.push(i);
			}
		while (Q.length) {
			const i = Q.pop();
			for (const j of [i - 1, i + 1, i - n, i + n])
				if (M[j] === 2) {
					M[j] = 1;
					Q.push(j);
				}
		}
		for (let i = 0; i < n * n; i++) {
			const on = M[i] === 1;
			a[i * 4] = a[i * 4 + 1] = a[i * 4 + 2] = 255;
			a[i * 4 + 3] = on ? 255 : 0;
		}
		x.putImageData(im, 0, 0);
		return { c, x0, y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
	};
	const MOONR = 1.95,
		HOLES = [
			[-0.7, -0.7, 0.34],
			[0.45, -1.05, 0.2],
			[0.75, 0.1, 0.4],
			[-0.35, 0.55, 0.26],
			[-1.15, 0.3, 0.16],
			[0.2, 1.2, 0.3],
			[0.1, -0.25, 0.13],
		];
	const moonDraw = (x, ears) => {
		const f = window.MOON?.f ?? 0.5,
			lit = p => {
				const wax = f < 0.5,
					k = Math.cos(f * TAU) * MOONR;
				x.beginPath();
				x.arc(0, 0, MOONR, -Math.PI / 2, Math.PI / 2, !wax);
				x.ellipse(0, 0, Math.abs(k), MOONR, 0, Math.PI / 2, -Math.PI / 2, wax ? k > 0 : k < 0);
				x.fill();
			};
		if (ears)
			for (const s of [-1, 1]) {
				x.save();
				x.translate(s * 1.25, -1.35);
				x.rotate(s * 0.5);
				x.beginPath();
				x.moveTo(-0.72, 0.5);
				x.quadraticCurveTo(-0.5, -0.9, s * 0.1, -1.35);
				x.quadraticCurveTo(0.6, -0.8, 0.72, 0.5);
				x.fill();
				x.restore();
			}
		if (ears) {
			x.beginPath();
			x.arc(0, 0.1, 1.8, 0, TAU);
			x.fill();
			x.globalCompositeOperation = 'destination-out';
			for (const s of [-1, 1]) {
				x.beginPath();
				x.ellipse(s * 0.68, -0.15, 0.2, 0.28, 0, 0, TAU);
				x.fill();
			}
			x.beginPath();
			x.ellipse(0, 0.62, 0.34, 0.24, 0, 0, TAU);
			x.fill();
			x.lineWidth = 0.13;
			x.lineCap = 'round';
			x.beginPath();
			x.arc(-0.3, 0.95, 0.3, 0, Math.PI * 0.8);
			x.moveTo(0.6, 0.95);
			x.arc(0.3, 0.95, 0.3, 0, Math.PI * 0.8);
			x.stroke();
			x.globalCompositeOperation = 'source-over';
			return;
		}
		lit();
		x.globalCompositeOperation = 'destination-out';
		for (const [a, b, r] of HOLES) {
			x.beginPath();
			x.arc(a, b, r, 0, TAU);
			x.fill();
		}
		x.globalCompositeOperation = 'source-over';
		x.lineWidth = 0.09;
		x.beginPath();
		x.arc(0, 0, MOONR, 0, TAU);
		x.stroke();
	};
	SYM.moon = x => moonDraw(x, 0);
	SYM.luna = x => moonDraw(x, 1);
	let shape = '';
	const poured = {},
		pour = id => {
			if (!own || mor) return false;
			if (!SYM[id] && id[0] === '~') {
				const e = EMO(id.slice(1));
				if (!e) return false;
				const k = 4.3 / Math.max(e.h, e.w * 0.82);
				SYM[id] = x => {
					x.imageSmoothingQuality = 'high';
					x.drawImage(e.c, e.x0, e.y0, e.w, e.h, (-e.w * k) / 2, (-e.h * k) / 2, e.w * k, e.h * k);
				};
			}
			if (!SYM[id]) return false;
			shape = id;
			guest = true;
			const T = (poured[id] ||= homes(
				x => {
					x.fillStyle = x.strokeStyle = '#fff';
					SYM[id](x);
				},
				id[0] === '~' ? 48 : 32,
			));
			mor = { t: 0, T, c: [99, 99], s: 0.62 };
			G.uB.value = T;
			G.uMix.value = 0;
			return true;
		};
	/* sixty seconds of sand: every grain knows its place above and its place below, and which moment it falls */
	let GL = null;
	const glass = f => {
		if (!own || mor) return false;
		if (!GL) {
			let q = 11;
			const rnd = () => {
					q = (Math.imul(q ^ (q >>> 15), 1 | q) + 0x6d2b79f5) | 0;
					return ((q ^ (q >>> 14)) >>> 0) / 4294967296;
				},
				W = y => 0.085 + 1.38 * Math.sin((Math.min(1, Math.abs(y) / 1.5) * Math.PI) / 2) ** 1.7,
				R = [],
				nS = (NP * 0.6) | 0,
				nJ = (NP * 0.012) | 0,
				up = [],
				dn = [];
			while (up.length < nS) {
				const y = 0.04 + rnd() * 1.36,
					x = (rnd() * 2 - 1) * 1.4;
				if (Math.abs(x) < W(y) - 0.13 + (y < 0.3 ? 0.06 : 0)) up.push([x, y, y - Math.abs(x) * 0.34 + rnd() * 0.05]);
			}

			let lo = -1.93,
				cut = lo;
			{
				let a = 0,
					b = 0;
				const st = 0.01;
				for (let y = 0.04; y < 1.4; y += st) a += Math.max(0, W(y) - 0.13) * st;
				for (cut = lo; b < a && cut < -0.1; cut += st) b += Math.max(0, W(cut) - 0.13) * st;
			}
			while (dn.length < nS) {
				const y = lo + rnd() * (cut + 0.3 - lo),
					x = (rnd() * 2 - 1) * 1.4;
				if (Math.abs(x) < W(y) - 0.13 && y < cut + 0.26 - Math.abs(x) * 0.42) dn.push([x, y, y + Math.abs(x) * 0.42 + rnd() * 0.05]);
			}
			up.sort((a, b) => b[2] - a[2]);
			dn.sort((a, b) => a[2] - b[2]);
			up.forEach((p, i) => R.push({ x: p[0], y: p[1], X: dn[i][0], Y: dn[i][1], t: (i + 1) / nS, w: rnd() }));
			for (let i = 0; i < nJ; i++) R.push({ x: (rnd() - 0.5) * 0.05, j: rnd(), w: rnd() });
			while (R.length < NP) {
				if (rnd() < 0.5) {
					const s = rnd() < 0.5 ? -1 : 1;
					R.push({ x: (rnd() * 2 - 1) * 1.78, y: s * (2.0 + rnd() * 0.2), w: rnd() });
				} else {
					const y = (rnd() * 2 - 1) * 1.98,
						s = rnd() < 0.5 ? -1 : 1;
					R.push({ x: s * (W(y) - 0.02 + rnd() * 0.085), y, w: rnd() });
				}
			}
			R.sort((a, b) => ((a.x * 2) | 0) - ((b.x * 2) | 0));
			const mk = () => {
				const t = new THREE.DataTexture(new Float32Array(NP * 4), TW, TH, THREE.RGBAFormat, THREE.FloatType);
				return t;
			};
			GL = { R, a: mk(), b: mk(), dn };
			poured._a = GL.a;
			poured._b = GL.b;
		}
		const T = G.uA.value === GL.a ? GL.b : GL.a,
			o = T.image.data,
			top = GL.dn[Math.min(GL.dn.length - 1, (f * GL.dn.length) | 0)][2];
		GL.R.forEach((p, i) => {
			const k = i * 4,
				d = p.t !== undefined && p.t <= f;
			o[k] = d ? p.X : p.x;
			o[k + 1] = p.j !== undefined ? (f >= 1 ? -1.9 + p.j * 0.1 : 0.05 + (top - 0.05) * p.j) : d ? p.Y : p.y;
			o[k + 2] = -0.12;
			o[k + 3] = p.w;
		});
		T.needsUpdate = true;
		const first = shape !== 'glass' || !guest;
		shape = 'glass';
		guest = true;
		mor = { t: 0, T, c: [99, 99], s: first ? 1.1 : 0.85 };
		G.uB.value = T;
		G.uMix.value = 0;
		return true;
	};
	const swap = txt => {
		window.VOTE = null;
		if (!own || (!txt && !guest)) return;
		guest = !!txt;
		const d = drawTheirs(txt),
			T = txt ? homes(d) : own,
			c = txt ? drawTheirs.cuts : CUT;
		if (mor) {
			G.uA.value = mor.T;
		}
		mor = { t: 0, T, c: [c[0] ?? 99, c[1] ?? 99] };
		G.uB.value = T;
		G.uMix.value = 0;
	};
	const ring = (x, y) => {
		SU.uR.value[turn].set(x, y, 0);
		turn = (turn + 1) % 3;
	};
	crewApi = {
		over: v => {
			const p = mark.worldToLocal(v.clone());
			return Math.abs(p.x) < 4.4 && Math.abs(p.y) < 2.4;
		},
		swap,
		pour,
		glass,
		busy: () => !!mor,
		guest: () => guest,
		shape: () => (guest ? shape : ''),
		mark,
		shock: v => {
			const p = mark.worldToLocal(v.clone());
			ring(p.x, p.y);
			kick = 1;
			navigator.vibrate?.(8);
		},
		hold: v => {
			if (mor || held) return false;
			const p = mark.worldToLocal(v.clone());
			held = true;
			P.x = p.x;
			P.y = p.y;
			return true;
		},
		free: () => {
			if (!held) return;
			held = false;
			if (fist > 0.92 && !guest && pour('face')) {
				kick = 1;
				navigator.vibrate?.([12, 30, 24]);
				dispatchEvent(new Event('faced'));
				setTimeout(() => guest && swap(null), 2300);
				return;
			}
			ring(P.x, P.y);
			kick = 1;
			navigator.vibrate?.([12, 30, 24]);
		},
	};
	const pass = (dt, first) => {
		const was = renderer.getRenderTarget();
		SU.uDt.value = dt;
		SU.uSeed.value = first ? 1 : 0;
		G.uS.value = A.texture;
		renderer.setRenderTarget(B);
		renderer.render(simS, simC);
		renderer.setRenderTarget(was);
		[A, B] = [B, A];
		G.uS.value = A.texture;
	};
	const step1 = (t, dt, m) => {
		const still = calm.matches;
		if (!own) return;
		if (still) {
			G.uT.value = 4;
			for (let i = 0; i < (seed ? 90 : 0); i++) {
				if (seed) {
					pass(0, true);
					seed = 0;
				}
				pass(0.03);
			}
			if (mor) {
				G.uA.value = G.uB.value = mor.T;
				G.uMix.value = 0;
				G.uCut.value.set(...mor.c);
				mor = null;
			}
			return;
		}
		if (seed) {
			pass(0, true);
			seed = 0;
			SU.uFrom.value.z = SU.uFrom.value.z > 0.5 ? 0.49 : 0;
		} else if (SU.uFrom.value.z) SU.uFrom.value.z = Math.max(0, SU.uFrom.value.z - dt * 0.4);
		G.uT.value += dt * (1 + amt * 1.6);
		G.uAmt.value = amt;
		kick = Math.max(0, kick - dt);
		if (mor) {
			mor.t += dt;
			const q = Math.min(1, mor.t / (mor.s || 1.7));
			G.uMix.value = q;
			if (q > 0.5) G.uCut.value.set(...mor.c);
			if (q === 1) {
				const o = G.uA.value;
				G.uA.value = mor.T;
				if (o !== own && o !== mor.T && !Object.values(poured).includes(o)) o.dispose();
				G.uMix.value = 0;
				mor = null;
			}
		}
		const VT = window.VOTE;
		if (VT && !guest) {
			if (VT.t === null) VT.t = 0;
			VT.t += dt;
			if (VT.t > 4.8) window.VOTE = null;
		}
		for (let i = 0; i < 3; i++) {
			let me = 0,
				gl = 0;
			if (VT && VT.t !== null) {
				const e = VT.t - 0.7 - i * 0.75;
				if (VT.t < 4.1 && (e > 0 || VT.v[0] === 2)) {
					if (VT.v[0] === 2) me = 0.5;
					else if (VT.v[i]) gl = 1;
					else me = 1;
				}
			}
			const a = 'xyz'[i];
			G.uMelt.value[a] = lerp(G.uMelt.value[a], me, 1 - Math.exp(-dt * (me ? 4 : 6)));
			G.uGleam.value[a] = lerp(G.uGleam.value[a], gl, 1 - Math.exp(-dt * 9));
		}
		for (const r of SU.uR.value) r.z += dt;
		ndc2.set(m.px, m.py);
		ray.setFromCamera(ndc2, cam);
		plane.constant = -mark.getWorldPosition(tmp).z;
		const hit = soft.on && ray.ray.intersectPlane(plane, tmp2),
			p = hit && mark.worldToLocal(tmp2),
			near = p && Math.abs(p.x) < 5.6 && Math.abs(p.y) < 2.9;
		if (p && (held || near)) {
			const fresh = P.w < 0.02;
			const vx = fresh ? 0 : (p.x - P.x) / Math.max(dt, 0.008),
				vy = fresh ? 0 : (p.y - P.y) / Math.max(dt, 0.008),
				k = 1 - Math.exp(-dt * 18);
			P.vx = lerp(P.vx, Math.max(-14, Math.min(14, vx)), k);
			P.vy = lerp(P.vy, Math.max(-14, Math.min(14, vy)), k);
			P.x = p.x;
			P.y = p.y;
		} else {
			P.vx *= 0.9;
			P.vy *= 0.9;
		}
		const mv = Math.min(1, Math.hypot(P.vx, P.vy) * 0.5);
		P.w = lerp(P.w, held ? 1 : near ? 0.12 + mv * 0.88 : 0, 1 - Math.exp(-dt * (held || near ? 10 : 5)));
		SU.uP.value.set(P.x, P.y, held ? 1.35 : 0.62, P.w);
		SU.uPV.value.set(P.vx, P.vy);
		fist = held ? Math.min(1, fist + dt / 1.5) : Math.max(0, fist - dt * 7);
		SU.uFist.value = held ? Math.max(0, fist * 1.35 - 0.35) : fist * 0.6;
		SU.uHold.value = lerp(SU.uHold.value, held ? 1 : 0, 1 - Math.exp(-dt * 9));
		const h = Math.min(dt, 0.034) / 2;
		pass(h);
		pass(h);
		look.x = lerp(look.x, (soft.on ? m.x * 0.22 : 0) + Math.sin(t * 0.4) * 0.1, 1 - Math.exp(-dt * 3));
		look.y = lerp(look.y, (soft.on ? m.y * 0.1 : 0) + Math.sin(t * 0.31) * 0.04, 1 - Math.exp(-dt * 3));
		mark.rotation.set(look.y, look.x, 0);
	};
	const rr = new THREE.Shape(),
		w = MOB ? 2.1 : 1.92,
		h = MOB ? 2.41 : 1.2,
		r = 0.11;
	rr.moveTo(-w / 2 + r, -h / 2);
	rr.lineTo(w / 2 - r, -h / 2);
	rr.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
	rr.lineTo(w / 2, h / 2 - r);
	rr.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
	rr.lineTo(-w / 2 + r, h / 2);
	rr.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
	rr.lineTo(-w / 2, -h / 2 + r);
	rr.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
	const face = new THREE.ShapeGeometry(rr, 6),
		uv = face.attributes.uv,
		ps = face.attributes.position;
	for (let i = 0; i < uv.count; i++) uv.setXY(i, ps.getX(i) / w + 0.5, ps.getY(i) / h + 0.5);
	const grad = (() => {
		const c = document.createElement('canvas');
		c.width = 4;
		c.height = 64;
		const x = c.getContext('2d'),
			k = x.createLinearGradient(0, 64, 0, 0);
		k.addColorStop(0, '#666');
		k.addColorStop(MOB ? 0.22 : 0.7, '#000');
		x.fillStyle = k;
		x.fillRect(0, 0, 4, 64);
		return new THREE.CanvasTexture(c);
	})();
	const GAP = MOB ? 3.1 : 2.75,
		N = TILES.ids.length,
		SPAN = N * GAP;
	/* off to the side its one colour is quiet; in the middle it comes on. The ink never fades */
	const BG = { value: new THREE.Color() },
		dye = (mt, hue) => {
			mt.onBeforeCompile = s => {
				s.uniforms.uHue = hue;
				s.uniforms.uBg = BG;
				s.fragmentShader = s.fragmentShader.replace('void main() {', 'uniform float uHue; uniform vec3 uBg;\nvoid main() {').replace(
					'#include <map_fragment>',
					`#include <map_fragment>
    { float y = dot(diffuseColor.rgb, vec3(.24, .66, .10)); diffuseColor.rgb = mix(mix(vec3(y), uBg, .02), diffuseColor.rgb, .6 + .4 * uHue); }`,
				);
			};
			mt.customProgramCacheKey = () => 'dye2';
			return mt;
		};
	const cards = TILES.ids.map((id, i) => {
		const cv = document.createElement('canvas');
		cv.width = MOB ? 440 : 512;
		cv.height = MOB ? 505 : 320;
		const t = new THREE.CanvasTexture(cv);
		t.colorSpace = THREE.SRGBColorSpace;
		t.anisotropy = 8;
		const c = new THREE.Group(),
			hue = { value: 0 },
			f = new THREE.Mesh(face, dye(new THREE.MeshBasicMaterial({ map: t, toneMapped: false, transparent: true }), hue));
		const m = new THREE.Mesh(
			face,
			dye(
				new THREE.MeshBasicMaterial({ map: t, alphaMap: grad, toneMapped: false, transparent: true, side: THREE.DoubleSide, depthWrite: false }),
				hue,
			),
		);
		m.scale.y = -1;
		m.position.y = -h - 0.06;
		f.userData.id = id;
		c.add(f, m);
		g.add(c);
		hits.push(f);
		return { c, f, m, id, i, s: 1, l: 1, hue, cv, t, k: 1, was: false };
	});
	const redo = () => {
		const p = TILES.read();
		BG.value.setRGB(...p.bg.map(v => v / 255), THREE.SRGBColorSpace);
		for (const k of cards) {
			TILES.draw(k.cv, k.id, k.k);
			k.t.needsUpdate = true;
		}
	};
	paint(redo);
	addEventListener('tint', () => {
		redo();
		if (calm.matches) late.draw();
	});
	let off = 0,
		goal = null,
		done = null,
		hold = 0;
	fly = (id, cb) => {
		const k = cards.find(k => k.id === id);
		if (!k) return cb && cb();
		const to = k.i * GAP;
		goal = to + Math.round((off - to) / SPAN) * SPAN;
		done = cb;
		if (calm.matches) {
			off = goal;
			goal = null;
			late.draw();
			cb && cb();
		}
	};
	return (t, dt, m) => {
		amt += ((state.busy ? 1 : 0) - amt) * Math.min(1, dt * 3);
		step1(t, dt, m);
		if (goal !== null) {
			off += (goal - off) * Math.min(1, dt * 6);
			if (Math.abs(goal - off) < 0.04) {
				off = goal;
				goal = null;
				hold = 1.5;
				const f = done;
				done = null;
				f && f();
			}
		} else if (hold > 0) hold -= dt;
		else if (!state.hover && !state.busy) off += dt * 0.42;
		for (const k of cards) {
			let x = (k.i * GAP - off) % SPAN;
			if (x > SPAN / 2) x -= SPAN;
			if (x < -SPAN / 2) x += SPAN;
			const d = Math.abs(x),
				on = state.hover === k.id || state.lights.includes(k.id),
				a = THREE.MathUtils.clamp(((!MOB && x < 0 ? 5.3 : 6.6) - d) / (!MOB && x < 0 ? 0.6 : 0.9), 0, 1);
			k.c.visible = a > 0;
			k.c.position.set(MOB ? x * (1 + d * 0.035) : x * (1 + d * 0.035) * 0.93 - 0.22, MOB ? -2.12 : -3.05, -d * d * 0.06);
			k.c.rotation.y = x * -0.1;
			k.s += ((on ? 1.45 : 1.28) - k.s) * 0.14;
			k.c.scale.setScalar(k.s);
			k.l += (((state.lights.length || state.hover) && !on ? 0.5 : 1) - k.l) * 0.12;
			{
				const u = Math.max(0, 1 - Math.abs(x - (MOB ? 0 : 0.2)) / (GAP * 0.62));
				k.hue.value += ((on ? 1 : state.lights.length || state.hover ? 0 : u * u * (3 - 2 * u)) - k.hue.value) * (calm.matches ? 1 : 0.1);
			}
			/* a small gesture when it reaches the middle or you touch it, then it is still again */
			{
				const mid = a > 0 && (on || (goal === null && !state.hover && Math.abs(x - (MOB ? 0 : 0.2)) < GAP * 0.3));
				if (mid && !k.was && !calm.matches) k.k = 0;
				k.was = mid;
				if (k.k < 1) {
					k.k = Math.min(1, k.k + dt / 1.5);
					TILES.draw(k.cv, k.id, k.k);
					k.t.needsUpdate = true;
				}
			}
			k.f.material.opacity = a;
			k.f.material.color.setScalar(k.l);
			k.m.material.opacity = a * (MOB ? 0.2 : 0.5);
			k.m.material.color.setScalar(k.l);
		}
	};
});

export { fly, crewApi, plane };
