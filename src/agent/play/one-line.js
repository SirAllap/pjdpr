import { L } from '../language/language.js';
import { saveAct } from './guess-the-project.js';
import { topOf } from './life.js';
import { BOT } from '../../mascot/mascot.js';
import { $, calm } from '../../page/dom.js';
import { state } from '../state.js';

/* ---- one line: David and Luna in a single thread that never crosses itself. Pull the loose end ---- */
let threadData = null;
const getThread = () =>
	import('../../data/thread.json').then(m => {
		threadData = m.default;
	});
export const setButtons = (op, l) =>
	op.replaceChildren(
		...l.map(([t, f]) => {
			const b = document.createElement('button');
			b.type = 'button';
			b.textContent = t;
			b.onclick = f;
			return b;
		}),
	);
/* the picture, its line of text and its buttons fit in the panel together */
export const fitPicture = (cv, min, max, rest) => {
	cv.style.height = max(cv.clientWidth) + 'px';
	const lh = $('#log').clientHeight,
		wide = innerHeight <= 500 && innerWidth >= 560;
	cv.style.height = Math.round(Math.max(min, Math.min(max(cv.clientWidth), lh - (wide ? 16 : rest)))) + 'px';
};
export const ONE_LINE = async R => {
	const box = document.createElement('div');
	box.className = 'gw tl';
	box.innerHTML = '<canvas role="img"></canvas><p class="qq" aria-live="polite"></p><div class="op"></div>';
	R.r.append(box);
	const cv = box.querySelector('canvas'),
		qq = box.querySelector('.qq'),
		op = box.querySelector('.op'),
		x = cv.getContext('2d'),
		PAPER = '#f4f1ea',
		INK = '#17181b',
		id = state.run;
	let said = '';
	const tell = t => {
		if (t !== said) qq.textContent = said = t;
	};
	try {
		await getThread();
	} catch {
		box.remove();
		return R.tell(L('The thread didn’t arrive. Try again in a moment.', 'El hilo no ha llegado. Prueba otra vez en un momento.'));
	}
	if (id !== state.run || !box.isConnected) return;
	const [x0, y0, VW, VH, s] = threadData,
		AL = [...Array(92)].map((_, i) => String.fromCharCode(35 + i)).filter(c => c !== '\\' && c !== '`'),
		IX = Object.fromEntries(AL.map((c, i) => [c, i - 45])),
		N = s.length / 2 + 1,
		X = new Float32Array(N),
		Y = new Float32Array(N),
		A = new Float32Array(N);
	X[0] = x0;
	Y[0] = y0;
	for (let i = 1; i < N; i++) {
		const a = IX[s[i * 2 - 2]],
			b = IX[s[i * 2 - 1]];
		X[i] = X[i - 1] + a;
		Y[i] = Y[i - 1] + b;
		A[i] = A[i - 1] + Math.hypot(a, b);
	}
	const ALL = A[N - 1];
	let W = 0,
		H = 0,
		k = 1,
		D = 2;
	const lay = () => {
		D = Math.min(2.5, devicePixelRatio || 1);
		const w = cv.clientWidth;
		if (!w) return;
		fitPicture(cv, 150, w => w * 1.09, 158);
		W = cv.width = Math.round(w * D);
		H = cv.height = Math.round(cv.clientHeight * D);
		k = Math.min(W / (VW + 20), H / (VH + 26));
	};
	const metres = () => {
		const m = ((ALL * k) / D / 96) * 0.0254;
		return L(m.toFixed(1), m.toFixed(1).replace('.', ','));
	};
	/* from: how much thread has gone from the loose end. to: how much has been drawn */
	const cut = l => {
		let a = 0,
			b = N - 1;
		while (a < b) {
			const m = (a + b) >> 1;
			A[m] < l ? (a = m + 1) : (b = m);
		}
		return a;
	};
	const trace = (c, k, ox, oy, from, to, w, wob, t) => {
		const i0 = cut(from),
			i1 = Math.max(i0, to >= ALL ? N - 1 : cut(to));
		c.strokeStyle = INK;
		c.lineWidth = w;
		c.lineCap = c.lineJoin = 'round';
		c.beginPath();
		let px = 0,
			py = 0;
		const at = i => {
			let u = X[i] * k + ox,
				v = Y[i] * k + oy;
			const d = i - i0;
			if (wob && d < 90) {
				const q = (1 - d / 90) ** 2 * wob;
				u += Math.sin(t / 38 + d * 0.55) * q;
				v += Math.cos(t / 31 + d * 0.42) * q;
			}
			return [u, v];
		};
		[px, py] = at(i0);
		const st = [px, py];
		c.moveTo(px, py);
		for (let i = i0 + 1; i <= i1; i++) {
			const [a, b] = at(i);
			c.quadraticCurveTo(px, py, (px + a) / 2, (py + b) / 2);
			px = a;
			py = b;
		}
		c.lineTo(px, py);
		c.stroke();
		return [st, [px, py]];
	};
	let from = 0,
		to = 0,
		ph = 'draw',
		t0 = performance.now(),
		fin = null,
		vel = 0,
		raf = 0,
		last = 0,
		far = 0,
		base = 0,
		ends = 0;
	const ox = () => (W - VW * k) / 2,
		oy = () => H - VH * k - 6 * D,
		yarn = (c, X0, Y0, r, t) => {
			if (r < 2) return;
			c.fillStyle = PAPER;
			c.strokeStyle = INK;
			c.lineWidth = D * 1.1;
			c.beginPath();
			c.arc(X0, Y0, r, 0, 7);
			c.fill();
			c.stroke();
			c.save();
			c.beginPath();
			c.arc(X0, Y0, r, 0, 7);
			c.clip();
			for (let i = -3; i < 4; i++) {
				for (const a of [t, t + 1.9]) {
					c.beginPath();
					c.ellipse(X0 + Math.cos(a) * i * r * 0.28, Y0 + Math.sin(a) * i * r * 0.28, r * 1.05, r * 0.34, a + 1.57, 0, 7);
					c.stroke();
				}
			}
			c.restore();
		};
	const DRAW = calm.matches ? 1 : 4200,
		BACK = calm.matches ? 1 : 1900;
	const paint = n => {
		x.fillStyle = PAPER;
		x.fillRect(0, 0, W, H);
		if (from < ALL - 1 || to < ALL) {
			const [a, b] = trace(
				x,
				k,
				ox(),
				oy(),
				from,
				to,
				Math.max(0.95, (W / VW) * 0.95) * Math.min(1.25, D / 2 + 0.2),
				ph === 'pull' ? (Math.min(4, vel * 0.12) * D) / 2 : 0,
				n,
			);
			if (ph === 'draw') {
				x.fillStyle = INK;
				x.beginPath();
				x.arc(b[0], b[1], 3 * D, 0, 7);
				x.fill();
			} else if (ph === 'pull' && fin) {
				const [u, v] = fin;
				x.strokeStyle = INK;
				x.lineWidth = 1.3 * D;
				x.beginPath();
				x.moveTo(a[0], a[1]);
				const sag = Math.max(0, 1 - vel / 6) * 16 * D;
				x.quadraticCurveTo((a[0] + u) / 2 + Math.sin(n / 40) * Math.min(3, vel * 0.2) * D, (a[1] + v) / 2 + sag, u, v);
				x.stroke();
				yarn(x, u, v, D * (7 + 17 * Math.sqrt(from / ALL)), far / 120);
			} else if (ph === 'rest') {
				/* the loose end, waiting */ const s = Math.sin(n / 380),
					u = a[0] + 30 * D + s * 2 * D,
					v = a[1] - 26 * D + Math.cos(n / 300) * 2 * D;
				x.strokeStyle = INK;
				x.lineWidth = 1.5 * D;
				x.beginPath();
				x.moveTo(a[0], a[1]);
				x.bezierCurveTo(a[0] - 4 * D, a[1] - 16 * D, u - 26 * D, v + 4 * D, u, v);
				x.stroke();
				x.fillStyle = '#e0572f';
				x.beginPath();
				x.arc(u, v, (6.5 + s) * D, 0, 7);
				x.fill();
			}
		} else if (fin) yarn(x, fin[0], fin[1], D * 24, far / 120);
	};
	const loop = n => {
		raf = 0;
		if (!box.isConnected || (id !== state.run && ph === 'rest')) return;
		last = n;
		vel *= 0.86;
		if (ph === 'draw') {
			const u = Math.min(1, (n - t0) / DRAW);
			to = ALL * (u < 0.5 ? 2 * u * u : 1 - (1 - u) ** 2 * 2);
			if (u === 1) {
				to = ALL;
				ph = 'rest';
				tell(L(`One thread, ${metres()} m, no crossings. Pull the loose end.`, `Un solo hilo, ${metres()} m, sin un cruce. Tira del cabo suelto.`));
				act();
			}
		}
		if (ph === 'back') {
			const u = Math.min(1, (n - t0) / BACK);
			from = base * (1 - (u < 0.5 ? 2 * u * u : 1 - (1 - u) ** 2 * 2));
			if (u === 1) {
				from = 0;
				ph = 'rest';
				fin = null;
				tell(ends ? L('Good as new. Don’t tell him.', 'Como nuevo. No se lo digas.') : L('Phew. Again?', 'Uf. ¿Otra vez?'));
			}
		}
		paint(n);
		if (ph !== 'rest' || vis) raf = requestAnimationFrame(loop);
	};
	let vis = 1;
	new IntersectionObserver(([e]) => {
		vis = e.isIntersecting;
		if (vis && !raf) raf = requestAnimationFrame(loop);
	}).observe(cv);
	const at = e => {
		const r = cv.getBoundingClientRect();
		return [(e.clientX - r.left) * D, (e.clientY - r.top) * D];
	};
	cv.onpointerdown = e => {
		if (ph === 'draw') return;
		e.preventDefault();
		try {
			cv.setPointerCapture(e.pointerId);
		} catch {}
		fin = at(e);
		if (ph === 'back') base = from;
		ph = 'pull';
		tell(L('Keep going. The dot is moving.', 'Sigue, sigue, que sale.'));
		if (!raf) raf = requestAnimationFrame(loop);
	};
	cv.onpointermove = e => {
		if (ph !== 'pull') return;
		const p = at(e),
			d = Math.hypot(p[0] - fin[0], p[1] - fin[1]) / D;
		far += d;
		vel = Math.min(40, vel + d * 0.5);
		fin = p;
		const was = from / ALL;
		from = Math.min(ALL, from + (d * ALL) / 2100);
		const u = from / ALL;
		BOT.watch(e.clientX, e.clientY);
		if (u >= 1 && was < 1) {
			ends++;
			ph = 'gone';
			fin = p;
			vel = 0;
			BOT.shock();
			tell(L('There. Now he’s a ball. Shall I put him back?', 'Ya está. Ahora es un ovillo. ¿Lo vuelvo a montar?'));
			setButtons(op, [[L('Put him back', 'Móntalo'), again]]);
			paint(performance.now());
		} else
			for (const [q, t] of [
				[0.12, L('That was the sleeve.', 'Eso era la manga.')],
				[0.35, L('You’re a third of the way through him.', 'Llevas un tercio de David.')],
				[0.6, L('He’s getting lighter.', 'Se está quedando en nada.')],
				[0.85, L('Almost all of him is in your hand.', 'Lo tienes casi entero en la mano.')],
			])
				if (was < q && u >= q) tell(t);
	};
	cv.onpointerup = cv.onpointercancel = () => {
		if (ph === 'pull') {
			base = from;
			t0 = performance.now() + 350;
			ph = 'back';
			tell(L('And back he comes.', 'Y vuelve solo.'));
			t0 = performance.now();
		}
	};
	const again = () => {
		base = ALL;
		from = ALL;
		t0 = performance.now();
		ph = 'back';
		fin = null;
		act();
		raf ||= requestAnimationFrame(loop);
	};
	const act = () => {
		const c = document.createElement('canvas'),
			g = c.getContext('2d');
		c.width = 1080;
		c.height = 1350;
		g.fillStyle = PAPER;
		g.fillRect(0, 0, 1080, 1350);
		trace(g, 1080 / (VW + 20), 12, 1160 - (VH * 1080) / (VW + 20), 0, ALL, 2.1, 0, 0);
		g.fillStyle = INK;
		g.font = '600 42px Rubik,sans-serif';
		g.fillText(L('One line.', 'Una sola línea.'), 50, 1246);
		g.font = '400 30px Rubik,sans-serif';
		g.fillStyle = '#6b6a66';
		g.fillText(L('It never crosses itself.', 'No se cruza nunca.'), 50, 1296);
		g.textAlign = 'right';
		g.fillText('David Pallarés · Luna', 1030, 1296);
		saveAct(R, c, 'one-line.jpg').then(a => {
			if (box.isConnected && ph !== 'gone')
				setButtons(op, [
					a,
					[
						L('Redraw', 'Otra vez'),
						() => {
							from = to = 0;
							ph = 'draw';
							t0 = performance.now();
							raf ||= requestAnimationFrame(loop);
						},
					],
				]);
		});
	};
	cv.setAttribute(
		'aria-label',
		L('David and Luna drawn with a single line. Drag to unravel it.', 'David y Luna dibujados con una sola línea. Arrastra para deshacerla.'),
	);
	lay();
	for (const t of [260, 620])
		setTimeout(() => {
			lay();
			paint(last);
		}, t);
	addEventListener('resize', function f() {
		box.isConnected ? (lay(), paint(last)) : removeEventListener('resize', f);
	});
	tell(L('Watch the dot. It never lifts.', 'Mira el punto. No se levanta nunca.'));
	t0 = performance.now() + 300;
	raf ||= requestAnimationFrame(loop);
	topOf(box);
	setTimeout(() => topOf(box), 500);
};
