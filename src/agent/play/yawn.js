import { norm } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { topOf } from './life.js';
import { ONE_LINE, fitPicture, setButtons } from './one-line.js';
import { BOT } from '../../mascot/mascot.js';
import { calm } from '../../page/dom.js';
import { state } from '../state.js';

/* ---- don't yawn: he does it, slowly, and then he asks ---- */
const YAWN = R => {
	const box = document.createElement('div');
	box.className = 'gw yw';
	box.innerHTML = '<canvas role="img"></canvas><p class="qq" aria-live="polite"></p><div class="op"></div>';
	R.r.append(box);
	const cv = box.querySelector('canvas'),
		qq = box.querySelector('.qq'),
		op = box.querySelector('.op'),
		x = cv.getContext('2d'),
		id = state.run;
	let W,
		H,
		D,
		raf = 0,
		t0 = 0,
		n1 = 0,
		slow = 1;
	const lay = () => {
			D = Math.min(2.5, devicePixelRatio || 1);
			fitPicture(cv, 120, () => 230, 150);
			W = cv.width = cv.clientWidth * D;
			H = cv.height = cv.clientHeight * D;
		},
		S = (a, b, u) => {
			u = Math.min(1, Math.max(0, (u - a) / (b - a)));
			return u * u * (3 - 2 * u);
		},
		mix = (a, b, u) => a + (b - a) * u;
	cv.setAttribute('aria-label', L('The cursor, up close, yawning', 'El cursor, de cerca, bostezando'));
	const draw = (t, n) => {
		const dark = document.documentElement.dataset.mode !== 'light',
			c0 = dark ? '#fdf9f4' : '#33363c',
			c1 = dark ? '#d9ccd0' : '#17181b',
			ink = dark ? '#1b1c20' : '#f4f5f6';
		x.clearRect(0, 0, W, H);
		/* seconds: 0 rest, .8 breathing in, 2.6 the top, 3.7 letting go, 5 two smacks */
		const i = S(0.7, 2.7, t),
			o = S(3.7, 4.7, t),
			y = i * (1 - o),
			top = S(2.4, 2.8, t) * (1 - S(3.5, 3.8, t)),
			sm = t > 4.9 && t < 6 ? Math.max(0, Math.sin((t - 4.9) * 11)) * (1 - S(5.6, 6, t)) : 0,
			sl = S(4.4, 4.9, t) * (1 - S(6.1, 6.5, t)),
			br = Math.sin(n / 620) * 0.012;
		const h = H * 0.6,
			w = h * 0.76,
			sx = 1 - 0.1 * y + 0.1 * S(3.8, 4.3, t) * (1 - S(4.4, 5.2, t)) - br,
			sy = 1 + 0.2 * y - 0.12 * S(3.8, 4.3, t) * (1 - S(4.4, 5.2, t)) + br,
			sh = top * Math.sin(n / 17) * D * 1.1;
		x.save();
		x.fillStyle = dark ? '#0006' : '#0002';
		x.beginPath();
		x.ellipse(W / 2, H * 0.93, w * 0.52 * sx, H * 0.028, 0, 0, 7);
		x.fill();
		x.translate(W / 2 + sh, H * 0.93);
		x.rotate(-0.05 * y);
		x.scale(sx, sy);
		const g = x.createLinearGradient(-w / 2, -h, w / 3, 0);
		g.addColorStop(0, c0);
		g.addColorStop(1, c1);
		x.fillStyle = g;
		x.beginPath();
		x.roundRect(-w / 2, -h, w, h, w * 0.33);
		x.fill();
		const ey = -h * (0.62 + 0.09 * y),
			gap = w * 0.2,
			open = 1 - Math.max(S(0.7, 1.5, t) * (1 - S(5.9, 6.5, t)), 0),
			bl = t < 0.7 || t > 6.5 ? (n % 3600 < 130 ? 0.1 : 1) : 1,
			eh = Math.max(0.0, mix(0, h * 0.115, open * bl));
		x.strokeStyle = x.fillStyle = ink;
		x.lineCap = 'round';
		x.lineWidth = w * 0.066;
		for (const s of [-1, 1]) {
			x.beginPath();
			if (eh > h * 0.02) {
				x.lineWidth = w * 0.125;
				x.moveTo(s * gap, ey - eh);
				x.lineTo(s * gap, ey + eh * 0.6);
				x.stroke();
			} else {
				/* squeezed: two little roofs that press down as he breathes in */ const q = y * h * 0.05 - sl * h * 0.035;
				x.moveTo(s * gap - w * 0.095, ey + h * 0.02 + q * (s < 0 ? -0.5 : 0.7));
				x.quadraticCurveTo(s * gap, ey - h * 0.03 - q, s * gap + w * 0.095, ey + h * 0.02 + q * (s < 0 ? 0.7 : -0.5));
				x.stroke();
			}
		}
		const mh = mix(0, h * 0.235, y) + sm * h * 0.022,
			mw = mix(w * 0.05, w * 0.17, y) + sm * w * 0.03;
		if (mh > h * 0.008) {
			const my = -h * 0.35 + h * 0.02 * y;
			x.fillStyle = dark ? '#4a1f2a' : '#0b0c0e';
			x.beginPath();
			x.ellipse(0, my, mw, mh * 0.62, 0, 0, 7);
			x.fill();
			x.save();
			x.clip();
			x.fillStyle = '#f08a9b';
			x.beginPath();
			x.ellipse(0, my + mh * 0.6, mw * 0.72, mh * 0.36, 0, 0, 7);
			x.fill();
			x.restore();
		}
		/* one tear, at the top */ const te = S(2.9, 3.3, t) * (1 - S(4.6, 5.4, t));
		if (te > 0.02) {
			x.globalAlpha = te;
			x.fillStyle = '#8fd0ff';
			x.beginPath();
			x.arc(gap + w * 0.15, ey + h * 0.05 + S(3.3, 5, t) * h * 0.1, w * 0.034, 0, 7);
			x.fill();
			x.globalAlpha = 1;
		}
		x.restore();
	};
	const T = 6.8;
	const ask = () => {
		qq.textContent = [L('You yawned, didn’t you?', 'Has bostezado, ¿a que sí?'), L('And now?', '¿Y ahora?'), L('Come on. Now?', 'Venga. ¿Ahora?')][
			Math.min(2, n1)
		];
		n1++;
		setButtons(op, [
			[L('Yes', 'Sí'), yes],
			[L('No', 'No'), no],
		]);
		topOf(box);
	};
	const yes = () => {
		BOT.trick('jump');
		qq.textContent =
			n1 > 1
				? L('Took me ' + n1 + ' goes. Now show it to someone.', 'Me ha costado ' + n1 + ' intentos. Ahora enséñaselo a alguien.')
				: L('Reading about it is enough for some people. Now show it to someone.', 'A alguna gente le basta con leerlo. Ahora enséñaselo a alguien.');
		setButtons(op, [[L('Again', 'Otra vez'), go]]);
	};
	const no = () => {
		if (n1 > 2) {
			qq.textContent = L(
				'You’re made of stone. It’ll come in five minutes, when I’m not looking.',
				'Eres de piedra. Te saldrá en cinco minutos, cuando no mire.',
			);
			return setButtons(op, [
				[
					L('Again', 'Otra vez'),
					() => {
						n1 = 0;
						slow = 1;
						go();
					},
				],
			]);
		}
		slow = 1.3 + 0.2 * n1;
		qq.textContent = L('Fine. Slower, then. Look at the mouth.', 'Vale. Más despacio, entonces. Mira la boca.');
		go(1);
	};
	let done = 0;
	const loop = n => {
		raf = 0;
		if (!box.isConnected || id !== state.run) return;
		const t = (n - t0) / 1000 / slow;
		draw(Math.min(t, T), n);
		if (t >= T && !done) {
			done = 1;
			ask();
		}
		raf = requestAnimationFrame(loop);
	};
	const go = keep => {
		if (keep !== 1) qq.textContent = L('Just look at him. Try not to yawn.', 'Míralo y ya está. Intenta no bostezar.');
		op.replaceChildren();
		done = 0;
		if (calm.matches) {
			lay();
			draw(3, 0);
			return ask();
		}
		t0 = performance.now() + 500;
		raf ||= requestAnimationFrame(loop);
	};
	lay();
	for (const t of [260, 620]) setTimeout(lay, t);
	addEventListener('resize', function f() {
		box.isConnected ? lay() : removeEventListener('resize', f);
	});
	go();
	topOf(box);
	setTimeout(() => topOf(box), 500);
};
export const LINE_PLAY = c => {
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
	if (k > 12) return null;
	if (
		(t(/ (?:one|single|una sola|un solo|una) (?:line|thread|linea|hilo|trazo) /) &&
			t(/ (?:him|david|portrait|face|draw|draws?|drawn|dibuja\w*|retrato|cara|el|pull|tira|unravel|show|ensena\w*|you) /) &&
			!t(/ (?:sum\w*|resum\w*|about|describe|sobre|bio|code|codigo|project|proyecto|tell|dime) /)) ||
		t(/ (?:unravel|deshilacha|deshaz) (?:him|david|his face|a david|la cara) /)
	)
		return {
			k: 'line23',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L('David and Luna, without lifting the pen.', 'David y Luna, sin levantar el lápiz.'),
			act: R => {
				ONE_LINE(R);
			},
			next: () => [L('don’t yawn', 'no bosteces'), L('draw Luna without looking', 'dibuja a Luna sin mirar')],
		};
	if (t(/ (?:yawn|yawning|yawns|bosteza|bosteces|bostezar|bostezo|bostezas) /) && !t(/ (?:he|why|por que|se puede) /))
		return {
			k: 'yawn23',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L('I haven’t slept since the page loaded.', 'No duermo desde que cargó la página.'),
			act: R => {
				YAWN(R);
			},
			next: () => [L('draw him in one line', 'dibújalo con una sola línea'), L('read my mind', 'léeme la mente')],
		};
	return null;
};
