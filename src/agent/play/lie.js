import { L } from '../language/language.js';
import { wait } from '../pane/session.js';
import { topOf } from './life.js';
import { BOT } from '../../mascot/mascot.js';
import { calm } from '../../page/dom.js';
import { state } from '../state.js';

/* ---- lie to me once: seven questions, one lie allowed. A Hamming(7,4) code finds the project and the lie ---- */
export const LIAR = R => {
	const box = document.createElement('div');
	box.className = 'gw li';
	box.innerHTML = '<div class="g16"></div><p class="qq" aria-live="polite"></p><div class="op"></div>';
	R.r.append(box);
	const g = box.querySelector('.g16'),
		qq = box.querySelector('.qq'),
		op = box.querySelector('.op'),
		N = [
			'agentglass',
			'Alavera',
			'Vecinal',
			'Rumio',
			'Rigset',
			'Fulla',
			'Solfa',
			'Swapkin',
			'PawCook',
			'context-diet',
			'local-review',
			'jev-inbox',
			'accounts',
			'popups',
			'waybar',
			'ccusage',
		];
	let run = 0;
	const mix = a => {
			a = [...a];
			for (let i = a.length - 1; i > 0; i--) {
				const j = (Math.random() * (i + 1)) | 0;
				[a[i], a[j]] = [a[j], a[i]];
			}
			return a;
		},
		btns = l =>
			op.replaceChildren(
				...l.map(([t, f]) => {
					const b = document.createElement('button');
					b.type = 'button';
					b.textContent = t;
					b.onclick = f;
					return b;
				}),
			);
	/* 4 data bits and 3 parity bits; any two of the 16 words differ in at least 3 places, so one wrong answer still points home */
	const word = v => {
		const [a, b, c, d] = [(v >> 3) & 1, (v >> 2) & 1, (v >> 1) & 1, v & 1];
		return [a, b, c, d, a ^ b ^ c, b ^ c ^ d, a ^ b ^ d];
	};
	const start = () => {
		const id = ++run,
			names = mix(N),
			val = mix([...Array(16).keys()]),
			ord = mix([0, 1, 2, 3, 4, 5, 6]),
			flip = ord.map(() => (Math.random() < 0.5 ? 1 : 0)),
			said = [],
			T = names.map(n => {
				const i = document.createElement('span');
				i.textContent = n;
				return i;
			});
		g.className = 'g16';
		g.replaceChildren(...T);
		const lit = (i, q) => word(val[i])[ord[q]] ^ flip[q];
		qq.textContent = L(
			'Choose one, in silence. Seven questions, and you may lie in one.',
			'Elige uno, en silencio. Siete preguntas, y puedes mentir en una.',
		);
		const ask = () => {
			const q = said.length;
			if (q === 7) return done();
			g.classList.add('on');
			T.forEach((e, i) => e.classList.toggle('lit', !!lit(i, q)));
			qq.textContent = `${q + 1}/7 · ` + L('Is yours lit?', '¿El tuyo está encendido?');
			const a = v => {
				said.push(v);
				T.forEach(e => e.classList.remove('lit'));
				setTimeout(() => id === run && ask(), 160);
			};
			btns([
				[L('Yes', 'Sí'), () => a(1)],
				['No', () => a(0)],
			]);
			topOf(box);
		};
		const done = async () => {
			op.replaceChildren();
			qq.textContent = L('Give me a second…', 'Dame un segundo…');
			const miss = names.map((_, i) => said.reduce((s, v, q) => s + (v !== lit(i, q)), 0)),
				k = miss.findIndex(m => m < 2),
				lie = said.findIndex((v, q) => v !== lit(k, q));
			for (const i of mix([...Array(16).keys()].filter(i => i !== k))) {
				T[i].classList.add('off');
				await wait(calm.matches ? 0 : 70);
				if (id !== run) return;
			}
			await wait(260);
			if (id !== run) return;
			T[k].classList.add('it');
			BOT.trick('jump');
			const o = state.es
				? ['primera', 'segunda', 'tercera', 'cuarta', 'quinta', 'sexta', 'séptima']
				: ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh'];
			qq.innerHTML = '';
			const b = document.createElement('b'),
				s = document.createElement('span');
			b.textContent =
				L(`${names[k]}. `, `${names[k]}. `) +
				(lie < 0 ? L('And you didn’t lie.', 'Y no has mentido.') : L(`And you lied on the ${o[lie]}.`, `Y has mentido en la ${o[lie]}.`));
			s.textContent = L(
				'It’s a Hamming code: it also repairs damaged bits in memory.',
				'Es un código de Hamming: también repara bits dañados en memorias.',
			);
			qq.append(b, s);
			btns([
				[L('Again', 'Otra vez'), start],
				[
					L('Not mine', 'No era ese'),
					() => {
						qq.textContent = L(
							'Then you lied twice, or changed your mind. The maths only forgives one.',
							'Entonces has mentido dos veces, o has cambiado de idea. Las cuentas solo perdonan una.',
						);
						btns([[L('Again', 'Otra vez'), start]]);
						topOf(box);
					},
				],
			]);
			topOf(box);
		};
		btns([[L('I have it', 'Ya lo tengo'), ask]]);
	};
	start();
	setTimeout(() => topOf(box), 500);
};
