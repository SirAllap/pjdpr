import { norm } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { LIAR } from './lie.js';
import { topOf } from './life.js';
import { BOT } from '../../mascot/mascot.js';
import { calm } from '../../page/dom.js';

/* ---- eight shuffles: the portrait is a deck of 52 strips; eight perfect shuffles bring it back by themselves ---- */
const DECK = R => {
	const box = document.createElement('div');
	box.className = 'gw dk';
	box.innerHTML = '<canvas role="img"></canvas><p class="qq" aria-live="polite"></p><div class="op"><button type="button"></button></div>';
	R.r.append(box);
	const cv = box.querySelector('canvas'),
		x = cv.getContext('2d'),
		qq = box.querySelector('.qq'),
		bt = box.querySelector('button'),
		D = Math.min(2, devicePixelRatio || 1),
		W = Math.round((cv.clientWidth || 190) * D),
		im = new Image();
	let o = [...Array(52).keys()],
		n = 0,
		busy = 1,
		H = W;
	cv.setAttribute('aria-label', L('David’s portrait, cut into 52 strips', 'El retrato de David, cortado en 52 tiras'));
	bt.textContent = L('Shuffle', 'Barajar');
	const strip = (s, X, Y) => {
		const iw = im.naturalWidth / 52,
			w = W / 52;
		x.drawImage(im, s * iw, 0, iw, im.naturalHeight, X, Y, w + 0.6, H * 0.9);
	};
	const dots = () => {
		const r = H * 0.012;
		for (let i = 0; i < 8; i++) {
			x.beginPath();
			x.arc(W / 2 + (i - 3.5) * r * 4.4, H * 0.963, r, 0, 7);
			x.globalAlpha = i < n ? 1 : 0.22;
			x.fillStyle = getComputedStyle(cv).color;
			x.fill();
		}
		x.globalAlpha = 1;
	};
	const paint = () => {
		x.clearRect(0, 0, W, H);
		o.forEach((s, i) => strip(s, (i * W) / 52, 0));
		dots();
	};
	const T = () =>
		[
			L('52 strips, like a deck of cards.', '52 tiras, como una baraja.'),
			L('Half and half, one of each. Again.', 'Mitad y mitad, una de cada. Otra vez.'),
			L('They’re still in there somewhere.', 'Siguen ahí dentro, en algún sitio.'),
			L('I didn’t break it. You did.', 'Yo no lo he roto. Has sido tú.'),
			L('Keep going. Trust me.', 'Sigue. Hazme caso.'),
			L('Five. Don’t stop now.', 'Cinco. No pares ahora.'),
			L('Two to go.', 'Quedan dos.'),
			L('One more.', 'Una más.'),
		][n];
	const go = () => {
		if (busy) return;
		busy = 1;
		const from = [...o],
			to = [];
		for (let i = 0; i < 26; i++) to.push(from[i], from[i + 26]);
		const at = new Map(to.map((s, i) => [s, i])),
			t0 = performance.now(),
			ms = calm.matches ? 1 : 820;
		navigator.vibrate?.([6, 30, 6, 30, 6]);
		const f = t => {
			const u = Math.min(1, Math.max(0, (t - t0) / ms));
			x.clearRect(0, 0, W, H);
			from.forEach((s, i) => {
				const d = ((i % 26) / 26) * 0.35,
					k = Math.min(1, Math.max(0, (u - d) / 0.65)),
					e = k * k * (3 - 2 * k),
					X = ((i + (at.get(s) - i) * e) * W) / 52;
				strip(s, X, (i < 26 ? -1 : 1) * Math.sin(Math.PI * k) * H * 0.05 + (i < 26 ? 0 : 0));
			});
			dots();
			if (u < 1) return requestAnimationFrame(f);
			o = to;
			n++;
			paint();
			busy = 0;
			if (n < 8) qq.textContent = T();
			else {
				qq.innerHTML = '';
				const b = document.createElement('b'),
					s = document.createElement('span');
				b.textContent = L('And there they are.', 'Y ahí están.');
				s.textContent = L('Eight perfect shuffles always put 52 cards back in order.', 'Ocho mezclas perfectas siempre ordenan una baraja de 52.');
				qq.append(b, s);
				BOT.trick('spin');
				n = 0;
				bt.textContent = L('Again', 'Otra vez');
				topOf(box);
			}
		};
		requestAnimationFrame(f);
	};
	bt.onclick = go;
	im.onload = () => {
		H = Math.round((W * im.naturalHeight) / im.naturalWidth / 0.9);
		cv.width = W;
		cv.height = H;
		paint();
		busy = 0;
		qq.textContent = T();
		topOf(box);
		setTimeout(() => topOf(box), 500);
	};
	im.src = '/img/me.webp';
};
export const LIE_PLAY = c => {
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
		t(
			/ (?:read|guess) my (?:mind|thoughts?) | (?:lee|leeme|leer|leerme|adivina|adivinas) (?:la mente|el pensamiento|lo que pienso|en que pienso) | (?:let me|can i|may i|i want to|i will|ill) lie | (?:puedo|dejame|quiero|voy a) mentir\w* | lie detector | detector de mentiras | (?:catch|spot) (?:my|me|a) l(?:ie|ying) | (?:pilla|pillame|caza) (?:mi |una |la )?(?:mentira|mintiendo) /,
		) &&
		!t(/ (?:he|david|cv|project|proyecto) /)
	)
		return {
			k: 'lie21',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L('Fine. And you may lie to me, once.', 'Venga. Y puedes mentirme, una vez.'),
			act: R => {
				LIAR(R);
			},
			next: () => [L('shuffle his portrait', 'baraja su retrato'), L('count the white cards', 'cuenta las cartas blancas')],
		};
	if (
		t(/ (?:shuffle|baraja|barajar|barajalo|barajala|mezcla|mezclar) /) &&
		t(/ (?:portrait|photo|picture|him|david|deck|cards?|retrato|foto|baraja|cartas|lo|la|it) | baraja /) &&
		!t(/ (?:alavera|white|blancas|how many|cuantas) /)
	)
		return {
			k: 'deck21',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L('He won’t mind. Much.', 'No le importará. Mucho.'),
			act: R => {
				DECK(R);
			},
			next: () => [L('read my mind', 'léeme la mente'), L('who is Luna?', '¿quién es Luna?')],
		};
	return null;
};
