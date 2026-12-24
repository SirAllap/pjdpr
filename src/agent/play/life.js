import { L } from '../language/language.js';
import { wait } from '../pane/session.js';
import { saveAct } from './guess-the-project.js';
import { BOT } from '../../mascot/mascot.js';
import { $, calm } from '../../page/dom.js';
import { state } from '../state.js';

/* ---- how long does your name live? Conway's Game of Life, same letters and same count on every phone ---- */
const LIFE = (() => {
	const W = 96,
		H = 52,
		F =
			'0E11111F111111 1E11111E11111E 0E11101010110E 1E11111111111E 1F10101E10101F 1F10101E101010 0E11101711110F 1111111F111111 0E04040404040E 0702020202120C 11121418141211 1010101010101F 111B1515111111 11191513111111 0E11111111110E 1E11111E101010 0E11111115120D 1E11111E141211 0F10100E01011E 1F040404040404 1111111111110E 11111111110A04 111111151 51B11 11110A040A1111 11110A04040404 1F01020408101F'
				.replace('151 51B', '15151B')
				.split(' ');
	const seed = s => {
		const a = new Uint8Array(W * H),
			w = s.length * 6 - 1,
			x0 = (W - w) >> 1,
			y0 = (H - 7) >> 1;
		[...s].forEach((c, i) => {
			const g = F[c.charCodeAt(0) - 65];
			if (g)
				for (let r = 0; r < 7; r++) {
					const b = parseInt(g.substr(r * 2, 2), 16);
					for (let k = 0; k < 5; k++) if ((b >> (4 - k)) & 1) a[(y0 + r) * W + x0 + i * 6 + k] = 1;
				}
		});
		return a;
	};
	const step = (a, b) => {
		for (let y = 0; y < H; y++) {
			const u = (y ? y - 1 : H - 1) * W,
				m = y * W,
				d = (y < H - 1 ? y + 1 : 0) * W;
			for (let x = 0; x < W; x++) {
				const l = x ? x - 1 : W - 1,
					r = x < W - 1 ? x + 1 : 0,
					n = a[u + l] + a[u + x] + a[u + r] + a[m + l] + a[m + r] + a[d + l] + a[d + x] + a[d + r];
				b[m + x] = n === 3 || (n === 2 && a[m + x]) ? 1 : 0;
			}
		}
		return b;
	};
	const hash = a => {
		let h = 2166136261,
			g = 5381;
		for (let i = 0; i < a.length; i++)
			if (a[i]) {
				h = Math.imul(h ^ i, 16777619);
				g = Math.imul(g, 33) ^ (i * 2654435761);
			}
		return (h >>> 0) * 4096 + ((g >>> 0) & 4095);
	};
	/* its life ends when a whole picture comes back: from there on it only repeats */
	const span = async s => {
		let a = seed(s),
			b = new Uint8Array(W * H);
		const M = new Map([[hash(a), 0]]);
		let t = performance.now();
		for (let g = 1; g < 20000; g++) {
			step(a, b);
			[a, b] = [b, a];
			const h = hash(a),
				p = M.get(h);
			if (p !== undefined) return { n: p, left: a.reduce((x, y) => x + y, 0), loop: g - p };
			M.set(h, g);
			if (performance.now() - t > 9) {
				await new Promise(r => setTimeout(r));
				t = performance.now();
			}
		}
		return { n: 20000, left: 1, loop: 0 };
	};
	return { W, H, seed, step, span };
})();
export const asName = s =>
	s
		.normalize('NFD')
		.replace(/[^A-Za-z ]/g, '')
		.trim()
		.split(/\s+/)[0]
		.toUpperCase()
		.slice(0, 14);
export const form = (box, labels, vals, btn, go) => {
	const f = document.createElement('form');
	f.className = 'ff';
	labels.forEach((l, i) => {
		const n = document.createElement('input');
		n.type = 'text';
		n.autocomplete = 'off';
		n.autocapitalize = 'characters';
		n.spellcheck = false;
		n.maxLength = 14;
		n.setAttribute('aria-label', l);
		n.placeholder = l;
		n.value = vals[i] || '';
		f.append(n);
	});
	const b = document.createElement('button');
	b.textContent = btn;
	f.append(b);
	f.onsubmit = e => {
		e.preventDefault();
		document.activeElement?.blur();
		go([...f.querySelectorAll('input')].map(i => i.value));
	};
	box.append(f);
	return f;
};
export const topOf = box => {
	const l = $('#log');
	l.scrollTop += box.getBoundingClientRect().top - l.getBoundingClientRect().top - 10;
};
export const NAMELIFE = (R, name) => {
	const { W, H, seed, step, span } = LIFE,
		box = document.createElement('div');
	box.className = 'gw lf';
	box.innerHTML = '<canvas role="img"></canvas><p class="qq" aria-live="polite"></p>';
	R.r.append(box);
	const cv = box.querySelector('canvas'),
		x = cv.getContext('2d'),
		qq = box.querySelector('.qq'),
		cw = box.clientWidth || 330,
		D = Math.min(2, devicePixelRatio || 1),
		Z = (cw * D) / W;
	cv.width = cw * D;
	cv.height = Math.round((cw * D * H) / W);
	let run = 0,
		me = null,
		save = null;
	cv.setAttribute('aria-label', L('Cells of the Game of Life', 'Células del Juego de la Vida'));
	const paint = (c, z, a, tr, ox = 0, oy = 0, col) => {
		c.fillStyle = col || getComputedStyle(cv).color;
		const s = z * 0.82,
			o = z * 0.09;
		if (tr)
			for (let i = 0; i < tr.length; i++)
				if (!a[i] && tr[i] > 0.04) {
					c.globalAlpha = tr[i] * 0.5;
					c.fillRect(ox + (i % W) * z + o, oy + ((i / W) | 0) * z + o, s, s);
				}
		c.globalAlpha = 1;
		for (let i = 0; i < a.length; i++) if (a[i]) c.fillRect(ox + (i % W) * z + o, oy + ((i / W) | 0) * z + o, s, s);
	};
	const start = async raw => {
		const nm = asName(raw),
			id = ++run;
		if (!nm) {
			qq.textContent = L('I need letters: a first name is enough.', 'Necesito letras: con el nombre basta.');
			return;
		}
		save?.remove();
		save = null;
		let a = seed(nm),
			b = new Uint8Array(W * H);
		const tr = new Float32Array(W * H),
			t0 = performance.now(),
			shots = [a.slice()];
		x.clearRect(0, 0, cv.width, cv.height);
		paint(x, Z, a);
		qq.textContent = L('Each square lives or dies by its neighbours. Go.', 'Cada cuadro vive o muere según sus vecinos. Vamos.');
		topOf(box);
		const v = await span(nm);
		me ??= nm === 'DAVID' ? v : null;
		const N = v.n,
			T = Math.min(15, 3.5 + N / 70),
			k = Math.max(0.2, Math.log(Math.max(2, N / 24)));
		await wait(Math.max(0, 1500 - (performance.now() - t0)));
		if (id !== run || !box.isConnected) return;
		let g = 0,
			el = 0,
			last = performance.now();
		const fin = async () => {
			shots.push(a.slice());
			const d = nm === 'DAVID' ? null : (me ??= await span('DAVID'));
			if (id !== run) return;
			const f = n => n.toLocaleString(state.es ? 'es-ES' : 'en-GB'),
				end = !v.left
					? L('Then nothing was left.', 'Después no quedó nada.')
					: v.loop === 1
						? L('What is left will never move again.', 'Lo que queda no volverá a moverse.')
						: L('What is left only repeats itself.', 'Lo que queda solo se repite.');
			qq.innerHTML = '';
			const s1 = document.createElement('b'),
				s2 = document.createElement('span');
			s1.textContent =
				N === 0
					? L(`${nm} was already at peace.`, `${nm} ya estaba en paz.`)
					: L(`${nm} lived ${f(N)} generation${N > 1 ? 's' : ''}.`, `${nm} vivió ${f(N)} generaci${N > 1 ? 'ones' : 'ón'}.`);
			s2.textContent = end + (d ? L(` DAVID lasted ${f(d.n)}.`, ` DAVID duró ${f(d.n)}.`) : '');
			qq.append(s1, s2);
			BOT.trick(d && N > d.n ? 'spin' : 'wink');
			const c = document.createElement('canvas'),
				S = 1080,
				z = (S / W) * 0.9;
			c.width = S;
			c.height = 1250;
			const q = c.getContext('2d');
			q.fillStyle = '#141517';
			q.fillRect(0, 0, S, c.height);
			paint(q, z, shots[0].slice((H / 2 - 8) * W, (H / 2 + 8) * W), null, S * 0.05, 70, '#f4f5f6');
			q.globalAlpha = 0.25;
			q.fillStyle = '#f4f5f6';
			q.fillRect(S * 0.05, 290, S * 0.9, 2);
			q.globalAlpha = 1;
			paint(q, z, shots.at(-1), null, S * 0.05, 340, '#f4f5f6');
			q.fillStyle = '#f4f5f6';
			q.font = '700 60px Rubik,sans-serif';
			q.fillText(s1.textContent, S * 0.05, 1000, S * 0.9);
			q.font = '400 32px Rubik,sans-serif';
			q.fillStyle = '#a6abb1';
			q.fillText(
				L('Conway’s Game of Life, on David Pallarés’s portfolio', 'El Juego de la Vida, en el portfolio de David Pallarés'),
				S * 0.05,
				1070,
				S * 0.9,
			);
			const [lb, act] = await saveAct(R, c, `${nm.toLowerCase()}-life.jpg`);
			if (id !== run) return;
			save = document.createElement('button');
			save.type = 'button';
			save.className = 'sv';
			save.textContent = lb;
			save.onclick = act;
			f1.append(save);
			topOf(box);
		};
		const loop = n => {
			if (id !== run || !box.isConnected) return;
			el += Math.min(0.05, (n - last) / 1000);
			last = n;
			const u = Math.min(1, el / T),
				to = calm.matches ? N : Math.min(N, Math.ceil((N * (Math.exp(k * u) - 1)) / (Math.exp(k) - 1)));
			const t1 = performance.now();
			while (g < to && performance.now() - t1 < 24) {
				for (let i = 0; i < tr.length; i++) tr[i] = a[i] ? 1 : tr[i] * 0.8;
				step(a, b);
				[a, b] = [b, a];
				g++;
			}
			x.clearRect(0, 0, cv.width, cv.height);
			paint(x, Z, a, tr);
			if (N) qq.textContent = L('generation ', 'generación ') + g.toLocaleString(state.es ? 'es-ES' : 'en-GB');
			if (g >= N && u >= Math.min(1, N / 40)) {
				fin();
				let e = 0;
				const idle = () => {
					if (id !== run || !box.isConnected || e++ > 400) return;
					step(a, b);
					[a, b] = [b, a];
					x.clearRect(0, 0, cv.width, cv.height);
					paint(x, Z, a);
					setTimeout(idle, 220);
				};
				if (v.left && !calm.matches) setTimeout(idle, 220);
				return;
			}
			requestAnimationFrame(loop);
		};
		requestAnimationFrame(loop);
	};
	const f1 = form(box, [L('a name', 'un nombre')], [name], L('Live', 'Vivir'), ([v]) => start(v));
	if (name) start(name);
	else {
		const a = seed('HELLO');
		paint(x, Z, a);
		qq.textContent = L(
			'Type a name. The rules never change, so neither does its count.',
			'Escribe un nombre. Las reglas no cambian, así que su cuenta tampoco.',
		);
		setTimeout(() => topOf(box), 500);
	}
};
