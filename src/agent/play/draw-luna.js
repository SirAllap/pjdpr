import { L } from '../language/language.js';
import { saveAct } from './guess-the-project.js';
import { topOf } from './life.js';
import { BOT } from '../../mascot/mascot.js';
import { calm } from '../../page/dom.js';

/* ---- draw Luna without looking: twenty seconds, one finger, and the line stays hidden until the end ---- */
export const SKETCH = R => {
	const box = document.createElement('div');
	box.className = 'gw dr';
	box.innerHTML =
		'<div class="pr"><canvas class="lu" role="img"></canvas><canvas class="sh" role="img"></canvas></div><p class="qq" aria-live="polite"></p><div class="op"></div>';
	R.r.append(box);
	const lu = box.querySelector('.lu'),
		sh = box.querySelector('.sh'),
		qq = box.querySelector('.qq'),
		op = box.querySelector('.op'),
		D = 2,
		W = Math.round((sh.clientWidth || 160) * D),
		im = new Image(),
		x = sh.getContext('2d'),
		PAPER = '#f4f1ea',
		INK = '#17181b',
		MS = 20000;
	let lines = [],
		t0 = 0,
		on = 0,
		over = 0,
		said = '';
	lu.width = lu.height = sh.width = sh.height = W;
	lu.setAttribute('aria-label', L('Luna, in the portrait', 'Luna, en el retrato'));
	sh.setAttribute('aria-label', L('A blank sheet to draw on', 'Una hoja en blanco para dibujar'));
	const crop = (c, X, Y, S) => {
			const w = im.naturalWidth * 0.4;
			c.drawImage(im, im.naturalWidth * 0.6, im.naturalHeight * 0.5, w, w, X, Y, S, S);
		},
		tell = t => {
			if (t !== said) qq.textContent = said = t;
		};
	const paper = u => {
		x.fillStyle = PAPER;
		x.fillRect(0, 0, W, W);
		if (!t0) {
			x.fillStyle = '#17181b8c';
			x.font = `600 ${W * 0.075}px Rubik,sans-serif`;
			x.textAlign = 'center';
			x.fillText(L('draw here', 'dibuja aquí'), W / 2, W * 0.53);
		}
		if (t0 && !over) {
			x.fillStyle = INK;
			x.fillRect(0, W - (6 * D) / 2, W * (1 - u), (6 * D) / 2);
		}
	};
	/* strokes are kept as fractions of the sheet, so the saved picture is drawn again, sharp */
	const ink = (c, X, Y, S, upTo = 1e9) => {
		let n = 0;
		c.strokeStyle = INK;
		c.lineWidth = S * 0.014;
		c.lineCap = c.lineJoin = 'round';
		for (const l of lines) {
			c.beginPath();
			l.forEach(([a, b], i) => {
				if (n++ > upTo) return;
				i ? c.lineTo(X + a * S, Y + b * S) : c.moveTo(X + a * S, Y + b * S);
			});
			if (l.length === 1 && n <= upTo) c.lineTo(X + l[0][0] * S + 0.1, Y + l[0][1] * S);
			c.stroke();
		}
	};
	const btns = l =>
		op.replaceChildren(
			...l.map(([t, f]) => {
				const b = document.createElement('button');
				b.type = 'button';
				b.textContent = t;
				b.onclick = f;
				return b;
			}),
		);
	const T = () => [
		[0, L('Eyes on her. Not on the sheet.', 'Mírala a ella. A la hoja no.')],
		[5, L('Don’t forget the ear.', 'No te olvides de la oreja.')],
		[9, L('That’s… brave.', 'Qué… valiente.')],
		[13, L('Keep going. I’m not saying anything.', 'Sigue. Yo no digo nada.')],
		[17, L('Three seconds. The flowers!', 'Tres segundos. ¡Las flores!')],
	];
	const loop = n => {
		if (over || !box.isConnected) return;
		const u = (n - t0) / MS;
		paper(Math.min(1, u));
		let m = '';
		for (const [s, t] of T()) if (u * 20 >= s) m = t;
		tell(m);
		if (u >= 1) return end();
		requestAnimationFrame(loop);
	};
	const at = e => {
		const r = sh.getBoundingClientRect(),
			c = v => Math.min(1, Math.max(0, v));
		return [c((e.clientX - r.left) / r.width), c((e.clientY - r.top) / r.height)];
	};
	sh.onpointerdown = e => {
		if (over || !im.naturalWidth) return;
		e.preventDefault();
		try {
			sh.setPointerCapture(e.pointerId);
		} catch {}
		if (!t0) {
			t0 = performance.now();
			box.classList.add('on');
			btns([[L('Done', 'Ya está'), () => end()]]);
			requestAnimationFrame(loop);
		}
		on = 1;
		lines.push([at(e)]);
	};
	sh.onpointermove = e => {
		if (!on || over) return;
		for (const q of e.getCoalescedEvents?.() || [e]) lines.at(-1).push(at(q));
		BOT.watch(e.clientX, e.clientY);
	};
	sh.onpointerup = sh.onpointercancel = () => {
		on = 0;
	};
	const end = () => {
		if (over) return;
		over = 1;
		on = 0;
		box.classList.remove('on');
		op.replaceChildren();
		BOT.shock();
		tell(L('Ready? This is her.', 'A ver… Aquí la tienes.'));
		const N = lines.reduce((s, l) => s + l.length, 0),
			a = performance.now(),
			ms = calm.matches ? 1 : Math.min(2600, 700 + N * 4);
		const f = n => {
			const u = Math.min(1, Math.max(0, (n - a) / ms));
			paper();
			ink(x, 0, 0, W, u * N);
			if (u < 1) return requestAnimationFrame(f);
			paper();
			ink(x, 0, 0, W);
			const long = lines.reduce((s, l) => {
				for (let i = 1; i < l.length; i++) s += Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]);
				return s;
			}, 0);
			tell(
				long < 0.6
					? L('Minimalist. She has fewer legs than I remember.', 'Minimalista. La recordaba con más perro.')
					: [
							L('I’d know her anywhere. Not here, but anywhere.', 'La reconocería en cualquier parte. Aquí no, pero en cualquier parte.'),
							L('Two eyes, I think. Or three.', 'Dos ojos, creo. O tres.'),
							L('She’s asleep, so she hasn’t seen it. Good.', 'Está dormida, así que no lo ha visto. Mejor.'),
						][(SKETCH.n = ((SKETCH.n ?? -1) + 1) % 3)],
			);
			btns([[L('Again', 'Otra vez'), reset]]);
			const c = document.createElement('canvas'),
				g = c.getContext('2d');
			c.width = 1200;
			c.height = 760;
			g.fillStyle = '#141518';
			g.fillRect(0, 0, 1200, 760);
			crop(g, 50, 60, 530);
			g.fillStyle = PAPER;
			g.fillRect(620, 60, 530, 530);
			g.save();
			g.beginPath();
			g.rect(620, 60, 530, 530);
			g.clip();
			ink(g, 620, 60, 530);
			g.restore();
			g.fillStyle = '#fff';
			g.font = '600 40px Rubik,sans-serif';
			g.fillText('Luna', 50, 668);
			g.fillText(L('Luna, drawn without looking', 'Luna, dibujada sin mirar'), 620, 668);
			g.fillStyle = '#9a9ca3';
			g.font = '400 26px Rubik,sans-serif';
			g.fillText(L('Twenty seconds, eyes on the dog.', 'Veinte segundos, la vista en la perra.'), 620, 710);
			g.fillText('David Pallarés', 50, 710);
			saveAct(R, c, 'luna.jpg').then(a => {
				if (over) btns([a, [L('Again', 'Otra vez'), reset]]);
			});
			topOf(box);
		};
		requestAnimationFrame(f);
	};
	const reset = () => {
		lines = [];
		t0 = on = over = 0;
		said = '';
		tell(
			L(
				'Look at her, not at the sheet. One finger, twenty seconds. You’ll see the line at the end.',
				'Mírala a ella, no a la hoja. Un dedo, veinte segundos. La línea la verás al final.',
			),
		);
		op.replaceChildren();
		paper();
	};
	im.onload = () => {
		const c = lu.getContext('2d');
		crop(c, 0, 0, W);
		reset();
		topOf(box);
		setTimeout(() => topOf(box), 500);
	};
	im.src = '/img/me.webp';
};
