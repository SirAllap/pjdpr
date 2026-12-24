import { L } from '../language/language.js';
import { BOT } from '../../mascot/mascot.js';
import { $ } from '../../page/dom.js';

/* ---- thirteen dots: nothing until they move, then a man and a small dog ---- */
export const DOTS = R => {
	const box = document.createElement('div');
	box.className = 'gw td';
	box.innerHTML = '<canvas role="img"></canvas><p class="qq" aria-live="polite"></p>';
	R.r.append(box);
	const cv = box.querySelector('canvas'),
		x = cv.getContext('2d'),
		qq = box.querySelector('.qq'),
		W = box.clientWidth || 330,
		H = innerHeight < 500 && innerWidth > 559 ? 170 : Math.min(250, W * 0.72),
		D = Math.min(2, devicePixelRatio || 1);
	cv.width = W * D;
	cv.height = H * D;
	cv.style.height = H + 'px';
	cv.setAttribute('aria-label', L('Dots that turn into a man walking his dog', 'Puntos que se convierten en un hombre paseando a su perra'));
	const say = (e, s) => {
			qq.textContent = L(e, s);
			const l = $('#log');
			l.scrollTop = l.scrollHeight;
		},
		TAU = Math.PI * 2,
		r = a => (a * Math.PI) / 180,
		g = (p, m, s) => {
			let d = ((((p - m) % 1) + 1.5) % 1) - 0.5;
			return Math.exp((-d * d) / (2 * s * s));
		};
	const leg = (p, h) => {
		const hip = r(9 + 21 * Math.cos(TAU * (p - 0.02))),
			knee = r(5 + 14 * g(p, 0.14, 0.055) + 57 * g(p, 0.72, 0.085)),
			a = [Math.sin(hip) * 0.245, -Math.cos(hip) * 0.245],
			s = hip - knee;
		return [a, [a[0] + Math.sin(s) * 0.246, a[1] - Math.cos(s) * 0.246]];
	};
	/* one step is one half of the cycle; every point is [forward, up, side] in heights of the walker */
	const man = p => {
		const o = [],
			y = 0.53 - 0.014 * Math.cos(2 * TAU * p),
			sw = 0.014 * Math.sin(TAU * p),
			tw = r(6) * Math.cos(TAU * p);
		o.push([0.035, y + 0.415, sw * 0.6]);
		for (const s of [1, -1]) {
			const q = p + (s > 0 ? 0 : 0.5),
				sh = [Math.sin(-tw) * s * 0.115 + 0.005, y + 0.285, s * 0.115 + sw * 0.8],
				hp = [Math.sin(tw) * s * 0.062, y, s * 0.058 + sw],
				[k, a] = leg(q),
				up = r(-2 - 19 * Math.cos(TAU * q)),
				fl = r(24 - 14 * Math.cos(TAU * (q - 0.06))),
				e = [sh[0] + Math.sin(up) * 0.172, sh[1] - Math.cos(up) * 0.172, sh[2] + s * 0.022],
				w = [e[0] + Math.sin(up + fl) * 0.15, e[1] - Math.cos(up + fl) * 0.15, e[2] - s * 0.006];
			o.push(sh, e, w, hp, [hp[0] + k[0], hp[1] + k[1], hp[2]], [hp[0] + a[0], hp[1] + a[1], hp[2]]);
		}
		return o;
	};
	const dog = p => {
		const o = [],
			y = 0.2 + 0.008 * Math.cos(2 * TAU * p),
			X = 0.5,
			Z = -0.26,
			l = 0.21;
		o.push(
			[X + l / 2 + 0.115, y + 0.125 + 0.006 * Math.sin(2 * TAU * p), Z],
			[X + l / 2 + 0.06, y + 0.15 + 0.006 * Math.sin(2 * TAU * p), Z],
			[X + l / 2, y + 0.03, Z],
			[X - l / 2, y + 0.03, Z],
			[X - l / 2 - 0.075, y + 0.12, Z + 0.045 * Math.sin(TAU * p * 2.5)],
		);
		for (const f of [1, -1])
			for (const s of [1, -1]) {
				const q = p + (f * s > 0 ? 0 : 0.5),
					a = r((f > 0 ? 2 : -4) + 24 * Math.cos(TAU * q)),
					b = r(8 + 58 * g(q, 0.74, 0.1)) * (f > 0 ? 1 : 0.85),
					lx = X + (f * l) / 2,
					ly = y - 0.0,
					kx = lx + Math.sin(a + (f > 0 ? -0.25 : 0.35)) * 0.1,
					ky = ly - Math.cos(a + (f > 0 ? -0.25 : 0.35)) * 0.1;
				o.push(
					[kx, ky, Z + s * 0.035],
					[
						kx + Math.sin(a - b + (f > 0 ? 0.2 : -0.25)) * 0.098,
						Math.max(0.006, ky - Math.cos(a - b + (f > 0 ? 0.2 : -0.25)) * 0.098),
						Z + s * 0.035,
					],
				);
			}
		return o;
	};
	const rn = i => {
			const v = Math.sin(i * 127.1 + 3.7) * 43758.5453;
			return v - Math.floor(v);
		},
		N = 420,
		cloud = Array.from({ length: N }, (_, i) => [(rn(i) - 0.5) * W * 1.02, (rn(i + N) - 0.5) * H * 1.02, rn(i + 2 * N)]);
	let yaw = -0.42,
		yv = 0,
		hold = false,
		t = 0,
		ph = 0,
		stage = 0,
		last = performance.now(),
		drag = null;
	const K = 13;
	const pr = (P, cx) => {
		const c = Math.cos(yaw),
			s = Math.sin(yaw),
			X = (P[0] - cx) * c + P[2] * s,
			Zz = -(P[0] - cx) * s + P[2] * c,
			f = 3.4 / (3.4 - Zz);
		return [W / 2 + X * H * 0.86 * f, H * 0.955 - P[1] * H * 0.86 * f, f];
	};
	const frame = n => {
		if (!box.isConnected) return;
		const d = Math.min(0.05, (n - last) / 1000);
		last = n;
		if (!hold) t += d;
		const go = t > 4.1;
		if (go && !hold) ph += d / 1.12;
		if (!drag) {
			yaw += yv * d;
			yv *= Math.exp(-d * 2.2);
		}
		x.setTransform(D, 0, 0, D, 0, 0);
		x.clearRect(0, 0, W, H);
		x.fillStyle = getComputedStyle(cv).color;
		const dot = (a, b, s, o) => {
				x.globalAlpha = o;
				x.beginPath();
				x.arc(a, b, s, 0, TAU);
				x.fill();
			},
			R0 = Math.max(2.6, H * 0.0155);
		const both = Math.max(0, Math.min(1, (t - 7.6) / 0.9)),
			cx = 0.26 * both * both * (3 - 2 * both);
		if (t < 2.4)
			for (let i = K; i < N; i++) {
				const c = cloud[i],
					k = Math.max(0, 1 - Math.max(0, t - 0.5 - c[2] * 1.1) / 0.35);
				if (k > 0) dot(W / 2 + c[0], H / 2 + c[1] + (1 - k) * (1 - k) * 40, R0 * (0.3 + 0.3 * c[2]) * k, 0.8 * k);
			}
		const m = man(go ? 0.13 + ph : 0.13),
			e = Math.max(0, Math.min(1, (t - 1) / 1.3)),
			ez = e * e * (3 - 2 * e);
		m.forEach((P, i) => {
			const q = pr(P, cx),
				c = cloud[i];
			dot(W / 2 + c[0] + (q[0] - W / 2 - c[0]) * ez, H / 2 + c[1] + (q[1] - H / 2 - c[1]) * ez, R0 * (0.6 + 0.4 * ez) * q[2], 1);
		});
		if (both > 0)
			dog(ph * 1.9).forEach((P, i) => {
				const q = pr(P, cx);
				dot(q[0], q[1], R0 * 0.8 * q[2] * Math.min(1, both * 1.6), Math.min(1, both * 2));
			});
		if (stage === 0 && t > 2.4) {
			stage = 1;
			say('Thirteen dots. They mean nothing.', 'Trece puntos. No significan nada.');
		}
		if (stage === 1 && t > 5.6) {
			stage = 2;
			say('Now they walk.', 'Ahora caminan.');
			BOT.trick('wink');
		}
		if (stage === 2 && t > 8.8) {
			stage = 3;
			say('And that’s Luna. Hold to freeze them. Drag to walk around them.', 'Y esa es Luna. Mantén pulsado y se congelan. Arrastra para rodearlos.');
		}
		if (box.getBoundingClientRect().bottom > 0) requestAnimationFrame(frame);
		else
			setTimeout(() => {
				last = performance.now();
				frame(last);
			}, 500);
	};
	cv.onpointerdown = e => {
		drag = { x: e.clientX, y: yaw, t: performance.now() };
		hold = true;
		try {
			cv.setPointerCapture(e.pointerId);
		} catch {}
	};
	cv.onpointermove = e => {
		if (!drag) return;
		const d = e.clientX - drag.x;
		if (Math.abs(d) > 6) hold = false;
		if (!hold) {
			const y = drag.y + d * 0.012;
			yv = (y - yaw) * 20;
			yaw = y;
		}
	};
	cv.onpointerup = cv.onpointercancel = () => {
		drag = null;
		hold = false;
	};
	requestAnimationFrame(frame);
	cv._t = v => {
		t = v;
	};
	return box;
};
