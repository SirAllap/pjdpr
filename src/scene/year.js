import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { late } from './late.js';
import { calm, cam, css, paint, slot } from './stage.js';

/* ---------- 2026: a ring with one block for every day, the taller the more commits. Levels read from the GitHub calendar on 23 December ---------- */
const YEAR =
	'220010010001010001101110011110021101101111121322222344332224133330344443444322234444444422200221122434111044411444441110000010110011101042112342323122021101001212204111123442213334434444234433133234444443324333232244223334233330221311232112100222232243311121233333444344123220022224444121340244444234433210422321333341121333044333301233331000223113322300432';
const yearEl = document.querySelector('[data-slot=year]'),
	ring = { mode: 0, day: -1, a: -0.35, v: 0, drag: null, grow: 0, dirty: 1 };
export const bootYear = () =>
	slot('year', 13.2, g => {
		const R0 = 2.95,
			ROW = 0.47,
			N = 365,
			day0 = 4 /* 1 January 2026 was a Thursday */,
			GAP = 1.5,
			WK = 53,
			H = [0.02, 0.3, 0.66, 1.12, 1.7];
		const geo = new RoundedBoxGeometry(0.2, 0.22, 0.37, 2, 0.055);
		geo.translate(0, 0.11, 0);
		const im = new THREE.InstancedMesh(geo, null, N),
			aH = new Float32Array(N),
			aW = new Float32Array(N),
			aC = new Float32Array(N),
			m4 = new THREE.Matrix4(),
			qt = new THREE.Quaternion(),
			up = new THREE.Vector3(0, 1, 0),
			one = new THREE.Vector3(1, 1, 1);
		const days = [...Array(N)].map((_, i) => {
			const n = i + day0,
				w = (n / 7) | 0,
				d = n % 7,
				r = R0 + d * ROW,
				a = ((w + GAP / 2 + 0.5) / (WK + GAP)) * Math.PI * 2;
			aW[i] = ((r * Math.PI * 2) / (WK + GAP) - 0.075 - 0.2) / 2;
			const p = new THREE.Vector3(Math.sin(a) * r, 0, -Math.cos(a) * r);
			im.setMatrixAt(i, m4.compose(p, qt.setFromAxisAngle(up, -a), one));
			return { p, a, w, d, l: +(YEAR[i] || 0), done: i < YEAR.length, date: new Date(Date.UTC(2026, 0, 1 + i)) };
		});
		for (const [n, a] of [
			['aH', aH],
			['aW', aW],
			['aC', aC],
		])
			geo.setAttribute(n, new THREE.InstancedBufferAttribute(a, 1));
		const uLo = { value: new THREE.Color() },
			uHi = { value: new THREE.Color() },
			mat = new THREE.MeshStandardMaterial({ roughness: 0.5, metalness: 0, envMapIntensity: 0.55 });
		mat.onBeforeCompile = s => {
			s.uniforms.uLo = uLo;
			s.uniforms.uHi = uHi;
			s.vertexShader =
				'attribute float aH, aW, aC; varying float vC, vY;\n' +
				s.vertexShader.replace(
					'#include <begin_vertex>',
					'#include <begin_vertex>\n transformed.x += sign(position.x) * aW; transformed.y += step(.11, position.y) * aH; vC = aC; vY = transformed.y;',
				);
			s.fragmentShader =
				'uniform vec3 uLo, uHi; varying float vC, vY;\n' +
				s.fragmentShader.replace(
					'#include <color_fragment>',
					'#include <color_fragment>\n diffuseColor.rgb = mix(uLo, uHi, vC) * mix(.5, 1., smoothstep(-.05, .75, vY));',
				);
		};
		let TONE = [0, 0.1, 0.25, 0.52, 1];
		paint(() => {
			const lite = css('--bg').getHSL({}).l > 0.5;
			TONE = lite ? [0, 0.16, 0.4, 0.7, 1] : [0, 0.07, 0.2, 0.45, 1];
			ring.dirty = 1;
			uLo.value.copy(lite ? new THREE.Color('#d3d7dd') : new THREE.Color('#34383e'));
			uHi.value.copy(lite ? new THREE.Color('#17181b') : new THREE.Color('#f4f5f6'));
			mat.envMapIntensity = lite ? 0.5 : 0.55;
			uHi.value.multiplyScalar(lite ? 0.45 : 1);
			uLo.value.multiplyScalar(lite ? 1.12 : 1);
		});
		im.material = mat;
		im.frustumCulled = false;
		const disc = new THREE.Group();
		disc.add(im);
		g.add(disc);
		/* which days a button lights */
		const from = Date.UTC(2026, 5, 14),
			to = Date.UTC(2026, 7, 15),
			SEL = [() => 1, d => +d.date >= from && +d.date <= to, d => d.date.getUTCMonth() === 2, d => d.date.getUTCDay() === 5];
		const FACE = [null, 6.5, 2.5, null],
			v3 = new THREE.Vector3(),
			cur = days.map(() => [0, 0]);
		const near = (x, y) => {
			let b = -1,
				q = 26 * 26;
			days.forEach((d, i) => {
				if (!d.done) return;
				v3.copy(d.p);
				v3.y = 0.2 + aH[i];
				im.localToWorld(v3).project(cam);
				const s = (((v3.x + 1) / 2) * innerWidth - x) ** 2 + (((1 - v3.y) / 2) * innerHeight - y) ** 2 + v3.z * 0;
				if (s < q) {
					q = s;
					b = i;
				}
			});
			return b;
		};
		ring.near = near;
		ring.days = days;
		ring.face = m => {
			if (FACE[m] == null) return;
			const a = (FACE[m] / 12) * Math.PI * 2,
				want = a + Math.PI;
			let k = (want - ring.a) % (Math.PI * 2);
			if (k > Math.PI) k -= Math.PI * 2;
			if (k < -Math.PI) k += Math.PI * 2;
			ring.to = ring.a + k;
		};
		return (t, dt, m) => {
			if (ring.grow < 1 && ring.seen) ring.grow = calm.matches ? 1 : Math.min(1, ring.grow + dt / 1.9);
			if (!ring.drag) {
				if (ring.to != null) {
					ring.a += (ring.to - ring.a) * (1 - Math.pow(0.02, dt));
					if (calm.matches) ring.a = ring.to;
					if (Math.abs(ring.to - ring.a) < 0.004) ring.to = null;
				} else {
					ring.a += ring.v * dt;
					ring.v *= Math.pow(0.12, dt);
					if (!calm.matches && !ring.mode && ring.day < 0) ring.a += dt * 0.07;
				}
			}
			disc.rotation.y = ring.a;
			g.rotation.set(late.TOUCH ? 0.86 : 0.86 + m.y * 0.05, late.TOUCH ? 0 : m.x * 0.08, 0);
			g.position.y = -0.35;
			if (ring.dirty || ring.grow < 1) {
				const f = calm.matches || !dt ? 1 : 1 - Math.pow(0.0015, dt),
					sel = SEL[ring.mode];
				let go = 0;
				days.forEach((d, i) => {
					const e = Math.min(1, Math.max(0, ring.grow * 1.5 - (d.w / WK) * 0.5 - d.d * 0.0)),
						k = 1 - (1 - e) ** 3,
						on = sel(d),
						me = i === ring.day,
						h = (on ? H[d.l] : H[d.l] * 0.16) * k + (me ? 0.28 : 0),
						c = me ? 1 : !d.done ? 0 : ring.mode ? (on ? 0.3 + TONE[d.l] * 0.7 : TONE[1] * 0.3) : TONE[d.l];
					const u = cur[i];
					u[0] += (h - u[0]) * f;
					u[1] += (c - u[1]) * f;
					if (Math.abs(h - u[0]) + Math.abs(c - u[1]) > 0.003) go = 1;
					aH[i] = u[0];
					aC[i] = u[1];
				});
				geo.attributes.aH.needsUpdate = geo.attributes.aC.needsUpdate = true;
				ring.dirty = go;
			}
		};
	});
{
	const es = () => document.documentElement.lang === 'es',
		box = document.getElementById('ymode'),
		cap = document.getElementById('ycap'),
		hole = document.getElementById('yhole'),
		redraw = () => calm.matches && late.draw(),
		fmt = (d, o) => new Intl.DateTimeFormat(es() ? 'es' : 'en-GB', { timeZone: 'UTC', ...o }).format(d);
	const NAME = [
		['All year', 'Todo el año'],
		['Streak', 'Racha'],
		['March', 'Marzo'],
		['Fridays', 'Viernes'],
	];
	const SAY = [
		['306 of 357 days, up to 23 December. Turn it, or tap a day.', '306 de 357 días, hasta el 23 de diciembre. Gíralo o toca un día.'],
		[
			'The longest run: 63 days without missing one, from 14 June to 15 August.',
			'La racha más larga: 63 días sin fallar uno, del 14 de junio al 15 de agosto.',
		],
		['The busiest month: commits on 30 of its 31 days.', 'El mes más intenso: commits en 30 de sus 31 días.'],
		['The busiest day of the week.', 'El día más intenso de la semana.'],
	];
	const LV = [
		['no commits', 'sin commits'],
		['a quiet day', 'un día tranquilo'],
		['a normal day', 'un día normal'],
		['a busy day', 'un día movido'],
		['one of the busiest', 'de los más intensos'],
	];
	const say = () => {
		const l = +es();
		box.innerHTML = NAME.map((n, i) => `<button data-y="${i}" aria-pressed="${i === ring.mode}">${n[l]}</button>`).join('');
		caption();
	};
	const caption = () => {
		const l = +es(),
			d = ring.day >= 0 && ring.days?.[ring.day];
		const s = d ? fmt(d.date, { weekday: 'long', day: 'numeric', month: 'long' }) + ': ' + LV[d.l][l] : SAY[ring.mode][l];
		cap.textContent = s[0].toUpperCase() + s.slice(1);
		hole.lastElementChild.textContent = l ? 'días con commits' : 'days with commits';
	};
	const set = m => {
		ring.mode = m;
		ring.day = -1;
		ring.dirty = 1;
		ring.v = 0;
		ring.to = null;
		ring.face?.(m);
		box.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', i === m));
		caption();
		redraw();
	};
	say();
	addEventListener('pagelang', say);
	box.onclick = e => {
		const b = e.target.closest('button');
		if (b) set(+b.dataset.y);
	};
	addEventListener('set-year', e => set(e.detail));
	yearEl.addEventListener('pointerdown', e => {
		ring.drag = { x: e.clientX, x0: e.clientX, y0: e.clientY, t: performance.now(), far: 0 };
		ring.v = 0;
		ring.to = null;
	});
	addEventListener(
		'pointermove',
		e => {
			const d = ring.drag;
			if (!d) return;
			const dx = e.clientX - d.x,
				n = performance.now();
			d.far = Math.max(d.far, Math.abs(e.clientX - d.x0));
			d.up = Math.max(d.up || 0, Math.abs(e.clientY - d.y0));
			if (d.far < 8 || (!d.on && d.up > d.far)) {
				d.x = e.clientX;
				d.t = n;
				return;
			}
			d.on = 1;
			const k = (dx / yearEl.clientWidth) * 3.4;
			ring.a += k;
			ring.v = ring.v * 0.6 + (k / Math.max(0.008, (n - d.t) / 1000)) * 0.4;
			d.x = e.clientX;
			d.t = n;
			redraw();
		},
		{ passive: true },
	);
	addEventListener('pointerup', e => {
		const d = ring.drag;
		if (!d) return;
		ring.drag = null;
		if (!d.on || performance.now() - d.t > 90) ring.v = 0;
		ring.v = Math.max(-5, Math.min(5, ring.v));
		if (d.far < 8 && (d.up || 0) < 8 && ring.near) {
			const i = ring.near(e.clientX, e.clientY);
			ring.day = i === ring.day ? -1 : i;
			ring.dirty = 1;
			caption();
			redraw();
		}
	});
	addEventListener('pointercancel', () => {
		ring.drag = null;
	});
	new IntersectionObserver(
		([x], o) => {
			if (x.isIntersecting) {
				ring.seen = 1;
				ring.dirty = 1;
				o.disconnect();
				redraw();
			}
		},
		{ threshold: 0.35 },
	).observe(yearEl);
}

export { ring };
