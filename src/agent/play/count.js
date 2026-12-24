import { norm } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { wait } from '../pane/session.js';
import { topOf } from './life.js';
import { BOT } from '../../mascot/mascot.js';

/* ---- count the white ones: your eyes do exactly what you asked them to, and nothing else ---- */
const COUNTING = R => {
	const box = document.createElement('div');
	box.className = 'gw ct';
	box.innerHTML = '<canvas role="img"></canvas><p class="qq" aria-live="polite"></p><div class="op"></div>';
	R.r.append(box);
	const cv = box.querySelector('canvas'),
		qq = box.querySelector('.qq'),
		op = box.querySelector('.op'),
		D = Math.min(2, devicePixelRatio || 1),
		cw = box.clientWidth || 330,
		W = cw * D,
		H = Math.round(W * 0.62);
	cv.width = W;
	cv.height = H;
	const x = cv.getContext('2d'),
		DUR = 15.5,
		INK = '#0c0d0f',
		PAPER = '#f4f5f6',
		CW = W * 0.082,
		CH = CW * 1.42;
	let run = 0,
		plan,
		N = 0;
	cv.setAttribute('aria-label', L('White and black cards jumping between places', 'Cartas blancas y negras saltando de sitio'));
	const btns = (l, go) => {
		op.replaceChildren(
			...l.map(t => {
				const b = document.createElement('button');
				b.type = 'button';
				b.textContent = t;
				b.onclick = () => go(t);
				return b;
			}),
		);
	};
	/* nine places, six cards; a card only jumps to a place that is empty */
	const deal = () => {
		const P = [...Array(9).keys()].map(i => [
				(0.17 + 0.33 * (i % 3) + (Math.random() - 0.5) * 0.07) * W,
				(0.2 + 0.3 * ((i / 3) | 0) + (Math.random() - 0.5) * 0.05) * H,
			]),
			at = [0, 2, 7, 1, 5, 6],
			free = new Set([3, 4, 8]),
			J = [];
		/* both colours share the table, so their jumps are planned together in time order */
		const T = [];
		for (const [who, t0] of [
			[[0, 1, 2], 1],
			[[3, 4, 5], 1.4],
		]) {
			let t = t0;
			while (t < DUR - 1.6) {
				T.push([t, who]);
				t += 0.84 + Math.random() * 0.36;
			}
		}
		T.sort((a, b) => a[0] - b[0]);
		const last = {};
		for (const [t, who] of T) {
			const cand = who.filter(c => c !== last[who[0]]),
				c = cand[(Math.random() * cand.length) | 0],
				f = [...free],
				to = f[(Math.random() * f.length) | 0];
			J.push({ c, a: at[c], b: to, t, d: 0.6 });
			free.delete(to);
			free.add(at[c]);
			at[c] = to;
			last[who[0]] = c;
		}
		return { P, J, from: [0, 2, 7, 1, 5, 6], n: J.filter(j => j.c < 3).length };
	};
	const pos = (c, t) => {
		let i = plan.from[c],
			mv = null;
		for (const j of plan.J) {
			if (j.c !== c || j.t > t) continue;
			if (t < j.t + j.d) mv = j;
			else i = j.b;
		}
		const s = k => [plan.P[k][0] + Math.sin(t * 1.3 + k * 2) * W * 0.008, plan.P[k][1] + Math.cos(t * 1.1 + k * 3) * H * 0.012];
		if (!mv) return [...s(i), Math.sin(t + c) * 0.09, 1];
		const u = (t - mv.t) / mv.d,
			e = u * u * (3 - 2 * u),
			a = s(mv.a),
			b = s(mv.b);
		return [
			a[0] + (b[0] - a[0]) * e,
			a[1] + (b[1] - a[1]) * e - Math.sin(Math.PI * u) * H * 0.12,
			Math.sin(t + c) * 0.09 + Math.sin(Math.PI * u) * 0.35,
			1 + Math.sin(Math.PI * u) * 0.16,
		];
	};
	const card = (c, t) => {
		const [X, Y, r, s] = pos(c, t);
		x.save();
		x.translate(X, Y);
		x.rotate(r);
		x.scale(s, s);
		x.fillStyle = c < 3 ? PAPER : INK;
		x.beginPath();
		x.roundRect(-CW / 2, -CH / 2, CW, CH, CW * 0.14);
		x.fill();
		x.strokeStyle = c < 3 ? '#0002' : '#fff1';
		x.lineWidth = D;
		x.stroke();
		x.restore();
	};
	/* Luna walks in from the right, stops halfway, wags, and leaves */
	const dogAt = t => {
		const u = t - 4.2;
		if (u < 0 || u > 8.6) return null;
		const sp = u < 3.3 ? (u / 3.3) * 0.5 : u < 5.1 ? 0.5 : 0.5 + ((u - 5.1) / 3.5) * 0.55,
			walk = u < 3.3 || u > 5.1;
		return { X: W * (1.16 - sp * 1.28), walk, u };
	};
	const dog = (d, a) => {
		const s = H * 0.0031;
		x.save();
		x.globalAlpha = a;
		x.translate(d.X, H * 0.93);
		x.scale(-s, s);
		x.fillStyle = x.strokeStyle = INK;
		x.lineCap = x.lineJoin = 'round';
		const ph = d.u * 9,
			g = d.walk ? Math.sin(ph) * 9 : 0,
			bob = d.walk ? Math.abs(Math.sin(ph)) * -1.6 : 0;
		x.translate(0, bob);
		x.lineWidth = 8;
		for (const [q, k] of [
			[-29, 1],
			[-22, -1],
			[21, -1],
			[28, 1],
		]) {
			x.beginPath();
			x.moveTo(q, -36);
			x.quadraticCurveTo(q + g * k * 0.2, -18, q + g * k, -3 - bob);
			x.lineTo(q + g * k + 4, -3 - bob);
			x.stroke();
		}
		x.beginPath();
		x.ellipse(0, -45, 38, 17, -0.05, 0, 7);
		x.fill();
		x.beginPath();
		x.ellipse(27, -49, 17, 18, 0, 0, 7);
		x.fill();
		x.lineWidth = 15;
		x.beginPath();
		x.moveTo(31, -54);
		x.lineTo(43, -72);
		x.stroke();
		x.beginPath();
		x.ellipse(47, -77, 14, 12.5, 0, 0, 7);
		x.fill();
		x.beginPath();
		x.ellipse(61, -73, 11, 6.6, 0.12, 0, 7);
		x.fill();
		x.beginPath();
		x.ellipse(39, -70, 6.5, 14, 0.22, 0, 7);
		x.fill();
		const w = d.walk ? Math.sin(ph * 0.5) * 0.12 : Math.sin(d.u * 17) * 0.5;
		x.translate(-36, -51);
		x.rotate(w);
		x.lineWidth = 7;
		x.beginPath();
		x.moveTo(0, 0);
		x.quadraticCurveTo(-18, -6, -25, -27);
		x.stroke();
		x.restore();
	};
	const scene = (t, hot) => {
		x.globalAlpha = 1;
		x.fillStyle = '#7d828a';
		x.fillRect(0, 0, W, H);
		const d = dogAt(t);
		if (hot) x.globalAlpha = 0.16;
		for (const c of [3, 4, 5, 0, 1, 2])
			if (c > 2) {
				card(c, t);
			}
		if (d) {
			if (hot) {
				const g = x.createRadialGradient(d.X, H * 0.72, 0, d.X, H * 0.72, H * 0.6);
				g.addColorStop(0, '#fff7');
				g.addColorStop(1, '#fff0');
				x.globalAlpha = 1;
				x.fillStyle = g;
				x.fillRect(0, 0, W, H);
			}
			dog(d, 1);
		}
		x.globalAlpha = hot ? 0.16 : 1;
		for (const c of [0, 1, 2]) card(c, t);
		x.globalAlpha = 1;
	};
	const film = (a, b, rate, hot, id) =>
		new Promise(ok => {
			let t = a,
				last = performance.now();
			const f = n => {
				if (id !== run || !box.isConnected) return;
				t += Math.min(0.05, (n - last) / 1000) * rate;
				last = n;
				scene(Math.min(t, b), hot);
				t < b ? requestAnimationFrame(f) : ok();
			};
			requestAnimationFrame(f);
		});
	const intro = () => {
		run++;
		plan = deal();
		N = plan.n;
		scene(0);
		qq.textContent = L('Count every jump of a white card. Only the white ones.', 'Cuenta cada salto de una carta blanca. Solo las blancas.');
		btns([L('Start', 'Empezar')], go);
	};
	const go = async () => {
		const id = ++run;
		op.replaceChildren();
		topOf(box);
		for (const n of [3, 2, 1]) {
			qq.textContent = L('Only the white ones. ', 'Solo las blancas. ') + n;
			await wait(560);
			if (id !== run) return;
		}
		qq.textContent = L('Counting…', 'Contando…');
		await film(0, DUR, 1, 0, id);
		if (id !== run) return;
		qq.textContent = L('How many?', '¿Cuántas?');
		const k = 1 + ((Math.random() * 3) | 0);
		btns(
			[...Array(5)].map((_, i) => String(N - k + i)),
			v => answer(+v, id),
		);
		topOf(box);
	};
	const answer = (v, id) => {
		const d = Math.abs(v - N);
		qq.textContent = (d ? L(`Close: ${N}. `, `Casi: ${N}. `) : L(`${N}. Exactly right. `, `${N}. Exacto. `)) + L('And the dog?', '¿Y la perra?');
		btns([L('What dog?', '¿Qué perra?'), L('I saw her', 'La he visto')], t => replay(t === L('I saw her', 'La he visto'), id));
	};
	const replay = async (saw, id) => {
		op.replaceChildren();
		qq.textContent = saw
			? L('Good eyes. Here she is again.', 'Buen ojo. Aquí la tienes otra vez.')
			: L('That one. Same film, nothing added.', 'Esa. La misma película, sin añadir nada.');
		topOf(box);
		await film(4.1, 13, 0.9, 1, id);
		if (id !== run) return;
		scene(8.6, 1);
		qq.innerHTML = '';
		const b = document.createElement('b'),
			s = document.createElement('span');
		b.textContent = saw
			? L('You are in the half that sees her.', 'Eres de la mitad que la ve.')
			: L('She even stopped to wag her tail.', 'Hasta se paró a mover el rabo.');
		s.textContent = L(
			'In the original experiment it was a gorilla. About half the people missed it.',
			'En el experimento original era un gorila. Cerca de la mitad no lo vio.',
		);
		qq.append(b, s);
		BOT.trick(saw ? 'spin' : 'wink');
		btns([L('Try it on someone', 'Pruébalo con alguien')], intro);
		topOf(box);
	};
	intro();
	setTimeout(() => topOf(box), 500);
};
export const COUNT_PLAY = c => {
	const n =
			' ' +
			norm(c.text)
				.replace(/[’']/g, '')
				.replace(/[^a-z0-9ñ ]/g, ' ')
				.replace(/ +/g, ' ')
				.trim() +
			' ',
		k = n.split(' ').length - 2,
		t = r => r.test(n);
	if (k > 16) return null;
	if (
		(t(/ (?:count|cuenta|cuentas|contar) /) && t(/ (?:white|blancas|blancos|twelve|doce|fifteen|quince) /)) ||
		t(
			/ (?:attention|atencion|observation|observacion) (?:test|prueba) | (?:prueba|test) (?:de|of) (?:mi )?(?:atencion|attention) | (?:invisible gorilla|gorila invisible|selective attention|atencion selectiva) | (?:am i|how) observant | (?:soy|eres) observador/,
		)
	)
		return {
			k: 'count20',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L('Fifteen seconds. Hardly anyone gets it completely right.', 'Quince segundos. Casi nadie lo clava del todo.'),
			act: R => {
				COUNTING(R);
			},
			next: () => [L('show me a magic trick', 'haz un truco de magia'), L('who is he?', '¿quién es?')],
		};
	return null;
};
