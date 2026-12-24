import { norm } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { saveAct } from './guess-the-project.js';
import { NAMELIFE, asName, form, topOf } from './life.js';

/* ---- two words in one picture: the fine lines win up close, the soft shapes win from afar ---- */
const TWOWORDS = (R, A, B) => {
	const box = document.createElement('div');
	box.className = 'gw tw';
	box.innerHTML =
		'<div class="fr"><canvas role="img"></canvas></div><input type="range" min="0" max="100" value="0"><p class="qq" aria-live="polite"></p>';
	R.r.append(box);
	const cv = box.querySelector('canvas'),
		rg = box.querySelector('[type=range]'),
		qq = box.querySelector('.qq'),
		W = 1000,
		H = 460;
	cv.width = W;
	cv.height = H;
	const x = cv.getContext('2d', { willReadFrequently: true });
	rg.setAttribute('aria-label', L('Step back', 'Aléjate'));
	let save = null;
	const word = (s, wt) => {
		const c = document.createElement('canvas');
		c.width = W;
		c.height = H;
		const q = c.getContext('2d', { willReadFrequently: true });
		q.fillStyle = '#fff';
		q.font = `${wt} 300px Rubik,Arial,sans-serif`;
		const m = q.measureText(s),
			sx = Math.min(1.9, (W * 0.88) / m.width);
		q.translate(W / 2, H / 2);
		q.scale(sx, 1.28);
		q.textAlign = 'center';
		q.fillText(s, 0, 106);
		const d = q.getImageData(0, 0, W, H).data,
			o = new Float32Array(W * H);
		for (let i = 0; i < o.length; i++) o[i] = d[i * 4 + 3] / 255;
		return o;
	};
	const blur = (a, r) => {
		let s = a,
			o = new Float32Array(a.length);
		const one = (s, o, n, m, sn, sm) => {
			for (let j = 0; j < m; j++) {
				let t = 0;
				const b = j * sm;
				for (let i = -r; i <= r; i++) t += s[b + Math.min(n - 1, Math.max(0, i)) * sn];
				for (let i = 0; i < n; i++) {
					o[b + i * sn] = t / (2 * r + 1);
					t += s[b + Math.min(n - 1, i + r + 1) * sn] - s[b + Math.max(0, i - r) * sn];
				}
			}
		};
		for (let k = 0; k < 3; k++) {
			const p = new Float32Array(a.length);
			one(s, p, W, H, 1, W);
			o = new Float32Array(a.length);
			one(p, o, H, W, W, 1);
			s = o;
		}
		return s;
	};
	const go = async (a, b) => {
		const t = s => asName(s).slice(0, 9);
		a = t(a);
		b = t(b);
		if (!a || !b || a === b) {
			qq.textContent = L('Two different words, please.', 'Dos palabras distintas, por favor.');
			return;
		}
		await document.fonts.load('800 100px Rubik').catch(() => {});
		save?.remove();
		save = null;
		const n = word(a, 800),
			f = word(b, 800),
			nb = blur(n, 6),
			fb = blur(f, 13),
			im = x.createImageData(W, H);
		for (let i = 0; i < n.length; i++) {
			const v = Math.max(0, Math.min(255, 112 + (fb[i] - 0.42) * 96 + (n[i] - nb[i]) * 215));
			im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v;
			im.data[i * 4 + 3] = 255;
		}
		x.putImageData(im, 0, 0);
		cv.setAttribute('aria-label', L(`${a} up close, ${b} from afar`, `${a} de cerca, ${b} de lejos`));
		rg.value = 0;
		size();
		const [lb, act] = await saveAct(R, cv, `${a}-${b}.jpg`.toLowerCase());
		save = document.createElement('button');
		save.type = 'button';
		save.className = 'sv';
		save.textContent = lb;
		save.onclick = act;
		f2.append(save);
		topOf(box);
	};
	const size = () => {
		const u = rg.value / 100;
		cv.style.transform = `scale(${1 - u * (cv.clientWidth < 260 ? 0.72 : 0.84)})`;
		qq.textContent =
			u < 0.2
				? L('Read it. Now walk three steps back, or drag the bar.', 'Léela. Ahora aléjate tres pasos, o mueve la barra.')
				: u < 0.75
					? L('Further.', 'Más lejos.')
					: L('Same picture. Nothing changed but the distance.', 'La misma imagen. Solo ha cambiado la distancia.');
	};
	rg.oninput = size;
	const f2 = form(box, [L('up close', 'de cerca'), L('from afar', 'de lejos')], [A, B], L('Mix', 'Mezclar'), ([a, b]) => go(a, b));
	go(A, B);
};
export const LIFE_PLAY = c => {
	const raw = c.text.trim(),
		n =
			' ' +
			norm(raw)
				.replace(/[’']/g, '')
				.replace(/[^a-z0-9ñ ]/g, ' ')
				.replace(/ +/g, ' ')
				.trim() +
			' ',
		k = n.split(' ').length - 2,
		t = r => r.test(n);
	if (k > 16) return null;
	if (
		t(
			/ (?:how long (?:would|does|will|do) .*(?:live|last|survive)|game of life|juego de la vida|cuanto (?:vive|viviria|dura|duraria|aguanta) (?:mi nombre|el nombre|tu nombre|su nombre)|(?:my|mi|the|el) (?:name|nombre) (?:live|lives|alive|vivo|vive)) /,
		) &&
		(t(/ (?:name|nombre|game|juego) /) || /how long would [A-Z]/.test(raw)) &&
		!t(/ (?:battery|bateria|dog|perra|luna) /)
	) {
		const m = raw.match(
				/(?:name|nombre|for|de|with|con|would|vive|:)\s+(?:is\s+|es\s+)?["“«]?([A-ZÁÉÍÓÚÑ][\p{L}]{1,13})["”»]?\s*(?:live|last|survive)?\s*[?.!]*$/u,
			),
			w = m && !/^(?:Life|Vida|Conway|Name|Nombre|The|La)$/i.test(m[1]) ? m[1] : '';
		return {
			k: 'life19',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: w ? L('Let’s see.', 'A ver.') : L('Longer than you think, or much less.', 'Más de lo que crees, o mucho menos.'),
			act: R => {
				NAMELIFE(R, w);
			},
			next: () => [L('two words in one picture', 'dos palabras en una imagen'), L('thirteen dots', 'trece puntos')],
		};
	}
	if (
		(t(/ (?:two|2|dos) (?:words|palabras) /) && t(/ (?:one|in|picture|image|una|en|imagen|foto) /)) ||
		(t(/ (?:up close|de cerca) /) && t(/ (?:from afar|far away|de lejos|from far) /))
	) {
		const m = raw.match(/:\s*([\p{L}]{2,9})\s*(?:and|y|e|,|\/|\+)\s*([\p{L}]{2,9})/u);
		return {
			k: 'two19',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L('One in your hand, another from across the room.', 'Una en la mano, otra desde la otra punta de la habitación.'),
			act: R => {
				TWOWORDS(R, m ? m[1] : L('HELLO', 'HOLA'), m ? m[2] : 'DAVID');
			},
			next: () => [L('how long does my name live?', '¿cuánto vive mi nombre?'), L('who is he?', '¿quién es?')],
		};
	}
	return null;
};
