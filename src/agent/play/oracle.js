import { L } from '../language/language.js';
import { late } from '../late.js';
import { BOT } from '../../mascot/mascot.js';
import { $, calm } from '../../page/dom.js';

/* ---- "be random": he guesses which of two keys comes next, from your own habits. Votes from the last 1 to 5 taps, and whoever has been right lately speaks louder ---- */
export const ORACLE = R => {
	const N = 50,
		H = [],
		mem = [...Array(6)].map(() => new Map()),
		W = Array(6).fill(1),
		box = document.createElement('div');
	box.className = 'gw or';
	box.innerHTML = `<div class="dots">${'<i></i>'.repeat(N)}</div><p class="qq" aria-live="polite"></p><div class="yn"><button type="button">0</button><button type="button">1</button></div>`;
	R.r.append(box);
	const D = [...box.querySelectorAll('.dots i')],
		qq = box.querySelector('.qq'),
		B = [...box.querySelectorAll('.yn button')];
	let hit = 0,
		over = 0;
	const key = k => (k ? H.slice(-k).join('') : ''),
		vote = k => {
			if (H.length < k) return 0;
			const m = mem[k].get(key(k));
			return m ? (m[1] - m[0]) / (m[0] + m[1] + 0.6) : 0;
		};
	const guess = () => {
		let s = 0;
		for (let k = 0; k < 6; k++) s += W[k] * vote(k);
		if (Math.abs(s) < 0.02) return H.length ? 1 - H.at(-1) : Math.random() < 0.5 ? 0 : 1;
		return s > 0 ? 1 : 0;
	};
	let g = guess();
	const tap = v => {
		if (over) return;
		for (let k = 0; k < 6; k++) {
			if (H.length < k) continue;
			const q = vote(k);
			if (q) W[k] *= q > 0 === !!v ? 1.18 : 0.8;
			const a = key(k),
				m = mem[k].get(a) || [0, 0];
			m[v]++;
			m[1 - v] *= 0.94;
			mem[k].set(a, m);
		}
		const s = W.reduce((a, b) => a + b);
		W.forEach((w, k) => (W[k] = Math.max(0.04, (w / s) * 6)));
		const ok = g === v,
			i = H.length;
		hit += ok;
		H.push(v);
		D[i].className = ok ? 'hit' : 'miss';
		if (!calm.matches) D[i].animate([{ transform: 'scale(.2)' }, { transform: 'scale(1.5)' }, { transform: 'none' }], 260);
		navigator.vibrate?.(ok ? 12 : 4);
		if (H.length === N) return done();
		qq.textContent =
			H.length < 8
				? L(`${N - H.length} to go. I’m still learning you.`, `Quedan ${N - H.length}. Todavía te estoy conociendo.`)
				: L(`I called ${hit} of ${H.length}.`, `He acertado ${hit} de ${H.length}.`);
		if (H.length % 10 === 0) BOT.trick(ok ? 'spin' : 'jump');
		g = guess();
	};
	const done = () => {
		over = 1;
		setTimeout(() => box.querySelector('.yn').remove());
		const run = H.reduce((a, v, i) => a + (i && v !== H[i - 1] ? 1 : 0), 0),
			pc = Math.round((run / 49) * 100);
		let best = 1,
			c = 1;
		for (let i = 1; i < N; i++) {
			c = H[i] === H[i - 1] ? c + 1 : 1;
			best = Math.max(best, c);
		}
		qq.textContent =
			hit > 29
				? L(`I called ${hit} of 50. A coin gets 25. You have habits.`, `He acertado ${hit} de 50. Una moneda acierta 25. Tienes costumbres.`)
				: hit > 24
					? L(`I called ${hit} of 50. A coin gets 25. Call it a draw.`, `He acertado ${hit} de 50. Una moneda acierta 25. Lo dejamos en tablas.`)
					: L(
							`I only called ${hit} of 50. You beat me, and I'm not taking it well.`,
							`Solo he acertado ${hit} de 50. Me has ganado, y no lo llevo bien.`,
						);
		BOT.trick(hit > 29 ? 'dance' : hit > 24 ? 'wink' : 'flat');
		R.tell(
			L(
				`What gave you away: you switched keys ${pc}% of the time, and a coin switches about half. Your longest run of the same key was ${best}; in 50 throws a coin usually reaches 5 or 6.`,
				`Lo que te delata: has cambiado de tecla el ${pc}% de las veces, y una moneda cambia más o menos la mitad. Tu racha más larga fue de ${best}; en 50 tiradas, una moneda suele llegar a 5 o 6.`,
			),
		);
		R.acts([
			[L('Again', 'Otra vez'), () => late.ask(L('am I predictable?', '¿soy predecible?'))],
			[
				L('How do you do it?', '¿Cómo lo haces?'),
				b => {
					b.disabled = true;
					R.tell(
						L(
							'I count what you did after your last one to five taps, and bet you will do it again. No model, a table and some patience. Nothing leaves this page.',
							'Cuento lo que hiciste después de tus últimas una a cinco pulsaciones y apuesto a que lo repites. Ni modelo ni nada: una tabla y paciencia. Nada sale de esta página.',
						),
					);
				},
			],
		]);
		const l = $('#log');
		setTimeout(() => l.scrollTo({ top: l.scrollHeight, behavior: calm.matches ? 'auto' : 'smooth' }), 80);
	};
	qq.textContent = L(
		'Two keys, fifty taps. Be random. I bet before every one.',
		'Dos teclas, cincuenta toques. Sé aleatorio. Yo apuesto antes de cada uno.',
	);
	B.forEach((b, v) => {
		b.onpointerdown = e => {
			e.preventDefault();
			tap(v);
		};
		b.onkeydown = e => {
			if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
				e.preventDefault();
				tap(v);
			}
		};
	});
	box.addEventListener('keydown', e => {
		if (e.key === '0' || e.key === '1') {
			e.preventDefault();
			e.stopPropagation();
			tap(+e.key);
		}
	});
	setTimeout(() => {
		const l = $('#log');
		l.scrollTo({
			top: l.scrollTop + box.getBoundingClientRect().top - l.getBoundingClientRect().top - 8,
			behavior: calm.matches ? 'auto' : 'smooth',
		});
	}, 80);
};
