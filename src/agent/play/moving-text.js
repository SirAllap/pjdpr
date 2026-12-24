import { L } from '../language/language.js';
import { $, calm } from '../../page/dom.js';

/* ---- a line only movement can show: any single frame of it is noise ---- */
export const SECRET = (R, txt) => {
	if (calm.matches) {
		R.tell(
			L(
				`It says: ${txt}. It needs to move to stay hidden, and you asked for less motion.`,
				`Pone: ${txt}. Para esconderse tiene que moverse, y has pedido menos movimiento.`,
			),
		);
		return;
	}
	const box = document.createElement('div');
	box.className = 'hid';
	const cv = document.createElement('canvas');
	box.append(cv);
	R.r.append(box);
	cv.setAttribute('role', 'img');
	cv.setAttribute('aria-label', L('Hidden in moving noise: ', 'Escondido en ruido que se mueve: ') + txt);
	const W = Math.round(Math.min(box.clientWidth || 340, 460)),
		H = Math.round(W * 0.56),
		C = 2.5,
		w = Math.round(W / C),
		h = Math.round(H / C),
		x = cv.getContext('2d');
	cv.width = w;
	cv.height = h;
	cv.style.aspectRatio = W + '/' + H;
	const lines = (() => {
		const q = txt.toUpperCase().split(' '),
			out = [''];
		const cap = Math.max(7, ...q.map(s => s.length));
		for (const s of q) {
			const l = out.at(-1);
			if (l && (l + ' ' + s).length > cap) out.push(s);
			else out[out.length - 1] = l ? l + ' ' + s : s;
		}
		return out;
	})();
	const mk = document.createElement('canvas'),
		m = mk.getContext('2d');
	mk.width = w;
	mk.height = h;
	let fs = (h / lines.length) * 0.92;
	do m.font = `900 ${fs}px Rubik,sans-serif`;
	while (Math.max(...lines.map(l => m.measureText(l).width)) > w * 0.92 && (fs *= 0.95) > 8);
	m.textAlign = 'center';
	m.textBaseline = 'middle';
	m.fillStyle = '#fff';
	lines.forEach((l, i) => m.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * fs * 1.02 + fs * 0.05));
	const M = m.getImageData(0, 0, w, h).data;
	const T = h * 2,
		N = () => Uint8Array.from({ length: w * T }, () => (Math.random() > 0.5 ? 1 : 0)),
		bg = N(),
		fg = N(),
		im = x.createImageData(w, h),
		px = new Uint32Array(im.data.buffer);
	let on = true,
		last = 0,
		t0 = performance.now();
	const frame = now => {
		if (!cv.isConnected) return;
		if (on && now - last > 30) {
			last = now;
			const s = (((now - t0) / 1000) * 13) | 0,
				li = document.documentElement.dataset.mode === 'light',
				a = li ? 0xff26211e : 0xffe9e4e0,
				b = li ? 0xffeae6e3 : 0xff1f1c1a;
			for (let j = 0; j < h; j++) {
				const u = ((j + s) % T) * w,
					d = ((((j - s) % T) + T) % T) * w;
				for (let i = 0; i < w; i++) {
					const k = j * w + i;
					px[k] = (M[k * 4 + 3] > 127 ? fg[d + i] : bg[u + i]) ? a : b;
				}
			}
			x.putImageData(im, 0, 0);
		}
		requestAnimationFrame(frame);
	};
	new IntersectionObserver(([e]) => {
		on = e.isIntersecting;
	}).observe(cv);
	requestAnimationFrame(frame);
	R.acts([
		[
			L('Freeze it', 'Congélalo'),
			b => {
				const go = !box.dataset.f;
				if (go) {
					box.dataset.f = 1;
					on = false;
					b.textContent = L('Let it move', 'Déjalo moverse');
				} else {
					delete box.dataset.f;
					on = true;
					b.textContent = L('Freeze it', 'Congélalo');
				}
			},
		],
	]);
	const s = $('#log');
	setTimeout(() => {
		const t = box.previousElementSibling || box,
			y = t.getBoundingClientRect().top - s.getBoundingClientRect().top - 10;
		s.scrollTo({ top: s.scrollTop + y, behavior: 'smooth' });
	}, 750);
};
