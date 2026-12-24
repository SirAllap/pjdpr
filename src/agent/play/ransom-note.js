import { L } from '../language/language.js';
import { saveAct } from './guess-the-project.js';
import { BOT } from '../../mascot/mascot.js';
import { $, calm } from '../../page/dom.js';

/* ---- a ransom note, cut out of his covers. The words are the visitor's ---- */
export const RANSOM = async (R, txt) => {
	const S = 1080,
		cv = document.createElement('canvas'),
		x = cv.getContext('2d');
	cv.width = cv.height = S;
	cv.className = 'pic note';
	cv.setAttribute('role', 'img');
	cv.setAttribute('aria-label', L('Ransom note: ', 'Nota de rescate: ') + txt);
	let sd = [...txt].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
	const rnd = () => (sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296,
		pic = await Promise.all(
			(window.TEX || []).slice(0, 10).map(
				([, s]) =>
					new Promise(r => {
						const i = new Image();
						i.onload = () => r(i);
						i.onerror = () => r(null);
						i.src = s;
					}),
			),
		).then(a => a.filter(Boolean));
	const paper = document.createElement('canvas'),
		p = paper.getContext('2d');
	paper.width = paper.height = S;
	p.fillStyle = '#1b1d20';
	p.fillRect(0, 0, S, S);
	for (let i = 0; i < 15000; i++) {
		p.fillStyle = rnd() > 0.5 ? 'rgba(255,255,255,.03)' : 'rgba(0,0,0,.1)';
		p.fillRect(rnd() * S, rnd() * S, 1 + rnd() * 3, 1 + rnd() * 2);
	}
	{
		const g = p.createLinearGradient(0, 0, S, S);
		g.addColorStop(0, 'rgba(255,255,255,.06)');
		g.addColorStop(0.5, 'rgba(255,255,255,0)');
		g.addColorStop(1, 'rgba(0,0,0,.25)');
		p.fillStyle = g;
		p.fillRect(0, 0, S, S);
	}
	const words = txt.toUpperCase().split(/\s+/);
	let sz = 210,
		lines;
	for (; sz > 54; sz -= 6) {
		lines = [[]];
		let w = 0;
		for (const q of words) {
			const ww = [...q].length * sz * 0.82;
			if (w && w + ww + sz * 0.45 > S - 130) {
				lines.push([]);
				w = 0;
			}
			lines.at(-1).push(q);
			w += ww + sz * 0.45;
		}
		if (lines.length * sz * 1.22 < S - 210 && Math.max(...words.map(q => [...q].length)) * sz * 0.82 < S - 130) break;
	}
	const FONT = [
			'900 {}px Rubik',
			'800 {}px "JetBrains Mono"',
			'700 {}px Georgia,serif',
			'900 {}px Impact,"Arial Narrow",sans-serif',
			'italic 700 {}px Georgia,serif',
		],
		FLAT = [
			['#f1f2f4', '#17191c'],
			['#17191c', '#f1f2f4'],
			['#ffc34d', '#1c1406'],
			['#e9e2d2', '#2a1c10'],
			['#8f7bff', '#120c2e'],
			['#ff7a59', '#2a0b04'],
		],
		tiles = [];
	const y0 = (S - 40 - lines.length * sz * 1.22) / 2 + sz * 0.61;
	lines.forEach((ln, r) => {
		const tw = ln.reduce((a, q) => a + [...q].length * sz * 0.82, 0) + (ln.length - 1) * sz * 0.45;
		let cx = (S - tw) / 2;
		for (const q of ln) {
			for (const ch of q) {
				tiles.push({
					ch: rnd() > 0.62 ? ch.toLowerCase() : ch,
					x: cx + sz * 0.41,
					y: y0 + r * sz * 1.22 + (rnd() - 0.5) * sz * 0.14,
					a: (rnd() - 0.5) * 0.26,
					w: sz * (0.78 + rnd() * 0.16),
					h: sz * (0.98 + rnd() * 0.16),
					f: FONT[(rnd() * FONT.length) | 0],
					c: FLAT[(rnd() * FLAT.length) | 0],
					im: rnd() > 0.55 && pic.length ? pic[(rnd() * pic.length) | 0] : null,
					u: rnd(),
					v: rnd(),
					j: Array.from({ length: 8 }, () => (rnd() - 0.5) * sz * 0.07),
					dx: (rnd() - 0.5) * 700,
					dy: -600 - rnd() * 500,
				});
				cx += sz * 0.82;
			}
			cx += sz * 0.45;
		}
	});
	const one = (g, t, k) => {
		g.save();
		g.translate(t.x + t.dx * (1 - k), t.y + t.dy * (1 - k));
		g.rotate(t.a + (1 - k) * 3);
		const { w, h, j } = t;
		g.beginPath();
		g.moveTo(-w / 2 + j[0], -h / 2 + j[1]);
		g.lineTo(w / 2 + j[2], -h / 2 + j[3]);
		g.lineTo(w / 2 + j[4], h / 2 + j[5]);
		g.lineTo(-w / 2 + j[6], h / 2 + j[7]);
		g.closePath();
		g.shadowColor = 'rgba(0,0,0,.55)';
		g.shadowBlur = 18;
		g.shadowOffsetY = 8;
		g.fillStyle = t.c[0];
		g.fill();
		g.shadowColor = 'transparent';
		let ink = t.c[1];
		if (t.im) {
			g.save();
			g.clip();
			const z = Math.max(w, h) * 2.6,
				iw = t.im.width,
				s = iw * 0.42;
			g.drawImage(t.im, t.u * (iw - s), t.v * Math.max(0, t.im.height - s), s, s, (-z / 2) * 0.6, (-z / 2) * 0.6, z * 0.6, z * 0.6);
			g.fillStyle = 'rgba(10,11,14,.42)';
			g.fillRect(-w, -h, w * 2, h * 2);
			g.restore();
			ink = '#fff';
		}
		g.fillStyle = ink;
		g.textAlign = 'center';
		g.textBaseline = 'middle';
		let fs = h * 0.86;
		g.font = t.f.replace('{}', fs | 0);
		const mw = g.measureText(t.ch).width;
		if (mw > w * 0.84) {
			fs *= (w * 0.84) / mw;
			g.font = t.f.replace('{}', fs | 0);
		}
		g.fillText(t.ch, 0, h * 0.05);
		g.restore();
	};
	const foot = () => {
		x.fillStyle = '#9aa0a8';
		x.font = '500 25px "JetBrains Mono",monospace';
		x.textAlign = 'center';
		x.fillText("words by a visitor, cut out of David Pallarés's projects", S / 2, S - 52);
	};
	R.r.append(cv);
	const s = $('#log'),
		down = () => {
			s.scrollTop = s.scrollHeight;
		};
	x.drawImage(paper, 0, 0);
	down();
	if (calm.matches) tiles.forEach(t => one(x, t, 1));
	else
		await new Promise(done => {
			const t0 = performance.now(),
				gap = Math.min(70, 1500 / tiles.length);
			let laid = 0;
			const f = now => {
				while (laid < tiles.length && now - t0 - laid * gap > 420) one(p, tiles[laid++], 1);
				x.drawImage(paper, 0, 0);
				for (let i = laid; i < tiles.length; i++) {
					const k = Math.max(0, Math.min(1, (now - t0 - i * gap) / 420));
					if (k > 0) one(x, tiles[i], 1 - (1 - k) ** 3);
				}
				laid < tiles.length ? requestAnimationFrame(f) : done();
			};
			requestAnimationFrame(f);
		});
	foot();
	BOT.trick('wink');
	R.acts([await saveAct(R, cv, 'ransom-note.jpg')]);
	setTimeout(() => s.scrollTo({ top: s.scrollHeight, behavior: calm.matches ? 'auto' : 'smooth' }), 700);
};
