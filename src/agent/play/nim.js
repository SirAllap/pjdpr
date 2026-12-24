import { norm } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { wait } from '../pane/session.js';
import { SKETCH } from './draw-luna.js';
import { topOf } from './life.js';
import { BOT } from '../../mascot/mascot.js';
import { calm } from '../../page/dom.js';

/* ---- twelve dots: whoever takes the last one wins, and he answers so that a multiple of four is always left ---- */
const NIM = R => {
	const box = document.createElement('div');
	box.className = 'gw nm';
	box.innerHTML = '<div class="pp" role="img"></div><p class="qq" aria-live="polite"></p><div class="op"></div>';
	R.r.append(box);
	const pp = box.querySelector('.pp'),
		qq = box.querySelector('.qq'),
		op = box.querySelector('.op');
	let left = 12,
		run = 0,
		secret = 0,
		lost = 0;
	const btns = l =>
			op.replaceChildren(
				...l.map(([t, f, a]) => {
					const b = document.createElement('button');
					b.type = 'button';
					b.textContent = t;
					if (a) b.setAttribute('aria-label', a);
					b.onclick = f;
					return b;
				}),
			),
		two = (a, b) => {
			qq.innerHTML = '';
			const p = document.createElement('b'),
				s = document.createElement('span');
			p.textContent = a;
			s.textContent = b;
			qq.append(p, s);
		};
	const mark = (n, who) => {
		for (let i = 0; i < n; i++) {
			const e = pp.children[--left];
			e.className = who;
			e.style.transitionDelay = i * 70 + 'ms';
		}
		pp.setAttribute('aria-label', L(`${left} dots left`, `Quedan ${left} puntos`));
	};
	const turn = () => btns([1, 2, 3].filter(n => n <= left).map(n => [String(n), () => you(n), L(`Take ${n}`, `Coger ${n}`)]));
	const him = async id => {
		const n = left % 4 || 1 + ((Math.random() * Math.min(2, left - 1)) | 0);
		op.replaceChildren();
		await wait(calm.matches ? 60 : 620);
		if (id !== run) return;
		mark(n, 'he');
		BOT.trick('jump');
		if (!left) return lose();
		qq.textContent = L(`I take ${n}. ${left} left.`, `Yo cojo ${n}. Quedan ${left}.`);
		turn();
	};
	const you = n => {
		const id = run;
		mark(n, 'me');
		if (!left) return win();
		qq.textContent = L(`You take ${n}…`, `Tú coges ${n}…`);
		him(id);
	};
	const lose = () => {
		lost++;
		two(
			L('Mine. The last one is mine.', 'Mío. El último es mío.'),
			secret
				? L('Leave me 8, then 4.', 'Déjame 8, luego 4.')
				: lost > 1
					? L('Again. It’s not luck.', 'Otra vez. No es suerte.')
					: L('It happens to everyone.', 'Le pasa a todo el mundo.'),
		);
		btns([
			[L('Again', 'Otra vez'), () => start(secret)],
			[L('How?', '¿Cómo?'), tellit],
		]);
		topOf(box);
	};
	const tellit = () => {
		secret = 1;
		two(
			L('Always leave a multiple of four.', 'Deja siempre un múltiplo de cuatro.'),
			L(
				'They take 1, you take 3. They take 2, you take 2. It works with coins, and it only works if the other one starts.',
				'Si coge 1, tú 3. Si coge 2, tú 2. Vale con monedas, y solo funciona si empieza el otro.',
			),
		);
		btns([[L('You start, then', 'Pues empieza tú'), () => start(1)]]);
		topOf(box);
	};
	const win = () => {
		BOT.trick('spin');
		two(
			L('Yours. You’ve got it.', 'Tuyo. Ya lo tienes.'),
			L('Now go and win a coffee with twelve sugar packets.', 'Ahora ve a ganarte un café con doce sobres de azúcar.'),
		);
		btns([[L('Again', 'Otra vez'), () => start(1)]]);
		topOf(box);
	};
	const start = he => {
		run++;
		left = 12;
		pp.replaceChildren(...[...Array(12)].map(() => document.createElement('i')));
		pp.setAttribute('aria-label', L('12 dots left', 'Quedan 12 puntos'));
		if (he) {
			qq.textContent = L('Fine, I start.', 'Vale, empiezo yo.');
			him(run);
		} else {
			qq.textContent = L(
				'Take one, two or three. Then me. Whoever takes the last one wins. You start.',
				'Coge uno, dos o tres. Luego yo. Quien coja el último gana. Empiezas tú.',
			);
			turn();
		}
	};
	start(0);
	setTimeout(() => topOf(box), 500);
};
export const SKETCH_PLAY = c => {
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
	if (k > 14) return null;
	if (
		t(/ (?:draw|sketch|paint|dibuja|dibujar|dibujo|pinta|pintar) /) &&
		t(/ (?:luna|dog|the dog|perra|perro|her|without looking|sin mirar|something|algo) /) &&
		!t(/ (?:who|quien|he|david|did|letters?|letras?) /)
	)
		return {
			k: 'draw22',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L('One rule: no looking at the sheet.', 'Una regla: no vale mirar la hoja.'),
			act: R => {
				SKETCH(R);
			},
			next: () => [L('who is Luna?', '¿quién es Luna?'), L('twelve dots', 'doce puntos')],
		};
	if (
		t(
			/ (?:twelve dots|12 dots|doce puntos|12 puntos|nim) | (?:beat|ganar|ganarte|ganas|bet you cant beat) (?:you|me|a algo|a que)? ?| (?:play|juega|jugar|jugamos|jugar) (?:a game|something|with me|conmigo|a algo|algo|contigo|un juego) /,
		) &&
		!t(/ (?:alavera|frogger|cards?|cartas|he|david|record) /) &&
		k < 9
	)
		return {
			k: 'nim22',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L('Twelve dots. I never lose this one.', 'Doce puntos. A este no pierdo nunca.'),
			act: R => {
				NIM(R);
			},
			next: () => [L('draw Luna without looking', 'dibuja a Luna sin mirar'), L('read my mind', 'léeme la mente')],
		};
	return null;
};
