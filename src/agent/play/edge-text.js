import { norm } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { saveAct } from './guess-the-project.js';
import { ORACLE } from './oracle.js';
import { calm } from '../../page/dom.js';

/* ---- letters as tall as the screen: a barcode from the front, a sentence from the edge ---- */
const EDGE = (R, words) => {
	const [a, b] = words,
		W = 1080,
		H = 1920,
		cv = document.createElement('canvas');
	cv.width = W;
	cv.height = H;
	const x = cv.getContext('2d');
	const bars = (t, w, h) => {
		const c = document.createElement('canvas');
		c.width = w;
		c.height = h;
		const g = c.getContext('2d');
		g.fillStyle = '#fff';
		g.textBaseline = 'alphabetic';
		g.font = (b ? '400' : '500') + ' 200px Inter,system-ui,sans-serif';
		g.letterSpacing = '26px';
		const m = g.measureText(t),
			up = m.actualBoundingBoxAscent,
			dn = m.actualBoundingBoxDescent,
			tw = m.actualBoundingBoxRight + m.actualBoundingBoxLeft;
		g.setTransform((w * 0.9) / tw, 0, 0, (h * 0.97) / (up + dn), 0, 0);
		g.fillText(t, (w * 0.05) / ((w * 0.9) / tw) + m.actualBoundingBoxLeft, (h * 0.015) / ((h * 0.97) / (up + dn)) + up);
		return c;
	};
	x.fillStyle = '#0b0c0e';
	x.fillRect(0, 0, W, H);
	x.drawImage(bars(a, W, H), 0, 0);
	if (b) {
		x.save();
		x.globalCompositeOperation = 'lighter';
		x.translate(W, 0);
		x.rotate(Math.PI / 2);
		x.drawImage(bars(b, H, W), 0, 0);
		x.restore();
	}
	const open = () => {
		const o = document.createElement('div');
		o.className = 'edge9';
		o.setAttribute('role', 'dialog');
		o.setAttribute('aria-label', L('A message to read from the edge', 'Un mensaje para leer de canto'));
		const i = new Image();
		i.src = cv.toDataURL('image/png');
		i.alt = '';
		const c = document.createElement('button');
		c.type = 'button';
		c.textContent = L('Close', 'Cerrar');
		const h = document.createElement('p');
		h.textContent =
			innerHeight > innerWidth
				? L('Tilt it flat and look along the bottom edge', 'Túmbalo y mira desde el borde de abajo')
				: L('Made for a phone held upright. Save it and send it', 'Es para un móvil en vertical. Guárdalo y mándalo');
		const bye = () => {
				o.remove();
				removeEventListener('keydown', esc, true);
			},
			esc = e => {
				if (e.key === 'Escape') {
					e.stopPropagation();
					bye();
				}
			};
		c.onclick = bye;
		addEventListener('keydown', esc, true);
		o.append(i, h, c);
		document.body.append(o);
		c.focus({ preventScroll: true });
		setTimeout(() => h.classList.add('off'), 3800);
	};
	saveAct(R, cv, 'read-me-along-the-edge.jpg').then(s => {
		R.acts([[L('Open it full screen', 'Ábrelo a pantalla completa'), open], s]);
	});
	if (!calm.matches) setTimeout(open, 900);
};
export const oracle = c => {
	const q =
			' ' +
			norm(c.text)
				.replace(/[^a-z0-9ñ ]/g, ' ')
				.replace(/ +/g, ' ')
				.trim() +
			' ',
		k = c.w.length;
	if (
		k < 12 &&
		(/ (?:am i|soy) (?:\w+ )?(?:predictable|predecible|random|aleatori[oa]) /.test(q) ||
			/ (?:predict|guess|predice|adivina|predecir) (?:me|my|mis?|lo que|what i) (?:\w+ ){0,3}(?:next|tap|taps|key|keys|move|do|voy|hago|tecla|teclas|movimiento|hare|random)/.test(
				q,
			) ||
			/^ (?:predict me|prediceme|be random|let me be random|random game|juego de azar|ser aleatorio|you cant predict me|no puedes predecirme|predictable|predecible) $/.test(
				q,
			))
	)
		return {
			k: 'oracle',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L('Everyone thinks they can be random. Let’s see.', 'Todo el mundo cree que puede ser aleatorio. A ver.'),
			act: R => ORACLE(R),
			next: () => [],
		};
	const m = /^\s*(?:write|escribe|put|pon)?\s*(?:along the edge|on the edge|edge|de canto|canto)\s*[:：]\s*(.+)$/i.exec(c.text.trim());
	if (
		m ||
		(k < 14 &&
			/ (?:along the edge|read it from the edge|de canto|desde el borde|tilt (?:message|text|my phone|the phone)|mensaje inclinado|barcode message) /.test(
				q,
			))
	) {
		let w = (m ? m[1] : L('YOU FOUND IT', 'ME HAS PILLADO'))
			.replace(/["“”«»]/g, '')
			.replace(/\s+/g, ' ')
			.trim()
			.toUpperCase();
		if ([...w].length > 28)
			return {
				k: 'edgelong',
				keep: 1,
				topic: undefined,
				src: 'none',
				tell: L('Shorter: up to 28 letters, or it turns into wallpaper.', 'Más corto: hasta 28 letras, o se queda en papel pintado.'),
				next: () => [L('on the edge: call me', 'de canto: llámame')],
			};
		const p = w.split(' ');
		let best = [w, ''],
			d = 99;
		if ([...w].length > 12)
			for (let i = 1; i < p.length; i++) {
				const a = p.slice(0, i).join(' '),
					b = p.slice(i).join(' '),
					e = Math.abs(a.length - b.length * 0.62);
				if (e < d) {
					d = e;
					best = [a, b];
				}
			}
		return {
			k: 'edge',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: best[1]
				? L(
						'From the front, a barcode. Lay the phone almost flat and look along its bottom edge. Then along its left edge: there’s more.',
						'De frente, un código de barras. Tumba el móvil casi plano y mira desde el borde de abajo. Luego, desde el borde izquierdo: hay más.',
					)
				: L(
						'From the front, a barcode. Lay the phone almost flat, look along its bottom edge, and it speaks.',
						'De frente, un código de barras. Tumba el móvil casi plano, mira desde el borde de abajo, y habla.',
					),
			act: R => EDGE(R, best),
			next: () => [L('on the edge: your own words', 'de canto: tus palabras')],
		};
	}
	return null;
};
