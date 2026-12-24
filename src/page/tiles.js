/* ---- the row under the logo: one small drawing per project, made of the page's own colours, so it is never out of tune with the theme ---- */
window.TILES = (() => {
	const HUE = {
			agentglass: '#a48cff',
			alavera: '#f2b648',
			vecinal: '#7d9bf6',
			rumio: '#56c98a',
			rigset: '#f084b0',
			fulla: '#4cc4b4',
			solfa: '#ff8d5e',
			swapkin: '#5fb6f2',
			pawcook: '#ee7462',
		},
		NAME = {
			agentglass: 'agentglass',
			alavera: 'Alavera',
			vecinal: 'Vecinal',
			rumio: 'Rumio',
			rigset: 'Rigset',
			fulla: 'Fulla',
			solfa: 'Solfa',
			swapkin: 'Swapkin',
			pawcook: 'PawCook',
		},
		T = Math.PI * 2;
	const px = document.createElement('canvas').getContext('2d', { willReadFrequently: true }),
		rgb = v => {
			px.clearRect(0, 0, 1, 1);
			px.fillStyle = '#000';
			px.fillStyle = v;
			px.fillRect(0, 0, 1, 1);
			return [...px.getImageData(0, 0, 1, 1).data].slice(0, 3);
		};
	const mix = (a, b, k) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join()})`;
	let C = null;
	const read = () => {
		const g = getComputedStyle(document.documentElement),
			v = n => rgb(g.getPropertyValue(n).trim()),
			day = document.documentElement.dataset.mode === 'light';
		const pane = v('--pane'),
			ink = v('--acc'),
			bg = v('--bg');
		return (C = {
			day,
			bg,
			pane: mix(pane, pane, 0),
			line: mix(pane, ink, day ? 0.24 : 0.24),
			ink: mix(ink, pane, day ? 0.04 : 0.05),
			soft: mix(pane, ink, day ? 0.22 : 0.26),
			mid: mix(pane, ink, day ? 0.36 : 0.46),
			txt: mix(v('--txt'), pane, 0.04),
		});
	};
	const E = t => 1 - (1 - Math.max(0, Math.min(1, t))) ** 3,
		S = (t, a, b) => E((t - a) / (b - a)),
		back = t => {
			t = Math.max(0, Math.min(1, t));
			return 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;
		};
	/* every drawing lives in a square from -1 to 1. One ink, one soft tone, one touch of colour. t: 0 to 1, a small gesture that ends at rest */
	const D = {
		agentglass: (x, c, a, t) => {
			const R = -0.5,
				ring = (f, g, w, s) => {
					x.save();
					x.rotate(R);
					x.beginPath();
					x.ellipse(0, 0, 1, 0.31, 0, f, g);
					x.lineWidth = w;
					x.strokeStyle = s;
					x.stroke();
					x.restore();
				};
			ring(Math.PI, T, 0.085, c.mid);
			x.fillStyle = c.ink;
			x.beginPath();
			x.arc(0, 0, 0.56, 0, T);
			x.fill();
			ring(-0.02, Math.PI + 0.02, 0.21, c.pane);
			ring(-0.05, Math.PI + 0.05, 0.085, c.mid);
			const an = 0.62 + (1 - E(t)) * T,
				f = Math.sin(an) >= 0,
				X = Math.cos(an),
				Y = Math.sin(an) * 0.31,
				q = [X * Math.cos(R) - Y * Math.sin(R), X * Math.sin(R) + Y * Math.cos(R)];
			if (f || Math.hypot(...q) > 0.62) {
				x.fillStyle = c.pane;
				x.beginPath();
				x.arc(...q, 0.215, 0, T);
				x.fill();
				x.fillStyle = a;
				x.beginPath();
				x.arc(...q, 0.145, 0, T);
				x.fill();
			}
		},
		alavera: (x, c, a, t) => {
			const k = back(t);
			[
				[-0.36, c.soft],
				[0.36, c.soft],
				[0, c.ink],
			].forEach(([r, f], i) => {
				x.save();
				x.translate(0, 1.15);
				x.rotate(r * k);
				x.translate(0, -1.15);
				const o = i < 2 ? 0 : -0.03;
				x.beginPath();
				x.roundRect(-0.42, -0.74 + o, 0.84, 1.34, 0.11);
				x.fillStyle = f;
				x.fill();
				x.lineWidth = 0.07;
				x.strokeStyle = c.pane;
				x.stroke();
				if (i === 2) {
					x.fillStyle = a;
					x.beginPath();
					x.moveTo(0, -0.4 + o);
					x.lineTo(0.21, -0.07 + o);
					x.lineTo(0, 0.26 + o);
					x.lineTo(-0.21, -0.07 + o);
					x.closePath();
					x.fill();
					x.fillStyle = c.pane;
					for (const s of [-1, 1]) {
						x.beginPath();
						x.arc(0.27 * s, 0.44 * s - 0.07 + o, 0.045, 0, T);
						x.fill();
					}
				}
				x.restore();
			});
		},
		vecinal: (x, c, a, t) => {
			x.fillStyle = c.ink;
			x.beginPath();
			x.roundRect(-0.62, -0.9, 1.24, 1.76, [0.12, 0.12, 0.03, 0.03]);
			x.fill();
			for (let j = 0; j < 4; j++)
				for (let i = 0; i < 3; i++) {
					if (j === 3 && i === 1) {
						x.fillStyle = c.pane;
						x.beginPath();
						x.roundRect(-0.13, 0.5, 0.26, 0.37, [0.13, 0.13, 0, 0]);
						x.fill();
						continue;
					}
					const n = (j * 3 + i * 2) % 11,
						lit = t < 1 && t * 14 > n && t * 14 < n + 4,
						me = j === 1 && i === 2;
					x.fillStyle = me ? (t > 0.55 ? a : c.pane) : lit ? c.soft : c.pane;
					x.beginPath();
					x.roundRect(-0.44 + i * 0.32, -0.7 + j * 0.36, 0.24, 0.24, 0.045);
					x.fill();
				}
		},
		rumio: (x, c, a, t) => {
			const P = new Path2D();
			P.moveTo(-0.74, 0.72);
			P.bezierCurveTo(-0.1, 0.95, 0.5, 0.62, 0.12, 0.24);
			P.bezierCurveTo(-0.2, -0.08, -0.82, 0.08, -0.62, -0.32);
			P.bezierCurveTo(-0.46, -0.62, 0.1, -0.42, 0.42, -0.2);
			const L = 3.6;
			x.lineCap = 'round';
			x.lineWidth = 0.15;
			x.strokeStyle = c.soft;
			x.stroke(P);
			x.strokeStyle = c.ink;
			x.setLineDash([L * E(t / 0.8) + 0.001, 9]);
			x.stroke(P);
			x.setLineDash([]);
			x.fillStyle = c.pane;
			x.beginPath();
			x.arc(-0.74, 0.72, 0.2, 0, T);
			x.fill();
			x.fillStyle = c.ink;
			x.beginPath();
			x.arc(-0.74, 0.72, 0.125, 0, T);
			x.fill();
			const y = -0.24 - (1 - back((t - 0.55) / 0.45)) * 0.5;
			x.globalAlpha = Math.min(1, Math.max(0, (t - 0.5) * 6));
			x.beginPath();
			x.arc(0.46, y - 0.42, 0.3, Math.PI * 0.86, Math.PI * 0.14);
			x.lineTo(0.46, y + 0.08);
			x.closePath();
			x.lineWidth = 0.14;
			x.strokeStyle = c.pane;
			x.lineJoin = 'round';
			x.stroke();
			x.fillStyle = a;
			x.fill();
			x.fillStyle = c.pane;
			x.beginPath();
			x.arc(0.46, y - 0.42, 0.11, 0, T);
			x.fill();
			x.globalAlpha = 1;
		},
		rigset: (x, c, a, t) => {
			x.fillStyle = c.ink;
			x.beginPath();
			x.moveTo(0, -0.92);
			x.bezierCurveTo(0.44, -0.92, 0.58, -0.62, 0.57, -0.2);
			x.bezierCurveTo(0.56, 0.05, 0.64, 0.2, 0.62, 0.42);
			x.bezierCurveTo(0.58, 0.76, 0.34, 0.92, 0, 0.92);
			x.bezierCurveTo(-0.34, 0.92, -0.58, 0.76, -0.62, 0.42);
			x.bezierCurveTo(-0.64, 0.2, -0.56, 0.05, -0.57, -0.2);
			x.bezierCurveTo(-0.58, -0.62, -0.44, -0.92, 0, -0.92);
			x.fill();
			x.strokeStyle = c.pane;
			x.lineWidth = 0.055;
			x.beginPath();
			x.moveTo(0, -0.95);
			x.lineTo(0, -0.08);
			x.stroke();
			x.beginPath();
			x.roundRect(-0.125, -0.66, 0.25, 0.5, 0.125);
			x.fillStyle = c.pane;
			x.fill();
			x.save();
			x.beginPath();
			x.roundRect(-0.075, -0.61, 0.15, 0.4, 0.075);
			x.clip();
			x.fillStyle = a;
			x.fillRect(-0.1, -0.65, 0.2, 0.5);
			x.fillStyle = c.pane;
			x.globalAlpha = 0.45;
			const o = (1 - E(t)) * 1.2;
			for (let i = -8; i < 6; i++) x.fillRect(-0.1, -0.6 + i * 0.1 + o, 0.2, 0.028);
			x.restore();
		},
		fulla: (x, c, a, t) => {
			const k = back(t) * 0.13,
				s = -T * 0.25,
				e = s + T * 0.36,
				m = (s + e) / 2;
			x.fillStyle = c.ink;
			x.beginPath();
			x.moveTo(0, 0);
			x.arc(0, 0, 0.86, e, s + T);
			x.closePath();
			x.fill();
			x.fillStyle = a;
			x.save();
			x.translate(Math.cos(m) * k, Math.sin(m) * k);
			x.beginPath();
			x.moveTo(0, 0);
			x.arc(0, 0, 0.86, s, e);
			x.closePath();
			x.fill();
			x.restore();
			x.strokeStyle = c.pane;
			x.lineWidth = 0.05;
			x.beginPath();
			x.arc(0, 0, 0.62, e + 0.12, s + T - 0.12);
			x.stroke();
		},
		solfa: (x, c, a, t) => {
			[0.46, 0.86, 1.5, 1.05, 0.62].forEach((h, i) => {
				const w = 0.24,
					g = 0.155,
					X = (i - 2) * (w + g),
					q = h * (1 + (t < 1 ? Math.sin(t * 22 + i * 1.7) * 0.42 * (1 - t) : 0));
				x.fillStyle = i === 2 ? a : c.ink;
				x.beginPath();
				x.roundRect(X - w / 2, -q / 2, w, q, w / 2);
				x.fill();
			});
		},
		swapkin: (x, c, a, t) => {
			const arrow = (y, d, f) => {
				x.save();
				x.translate(0, y);
				x.scale(d, 1);
				x.beginPath();
				x.rect(-1, -0.5, 2, 1);
				x.clip();
				for (const o of [0, -2.2]) {
					const s = (1 - E(t)) * 2.2;
					x.save();
					x.translate(o + (t < 1 ? s * 0 + 2.2 * E(t) * 0 : 0) + (o ? 0 : 0), 0);
					x.translate(o ? 2.2 * E(t) : 0, 0);
					if (!o && t < 1) x.translate(2.2 * E(t), 0);
					if (o && t >= 1) {
						x.restore();
						continue;
					}
					x.strokeStyle = f;
					x.lineWidth = 0.17;
					x.lineCap = x.lineJoin = 'round';
					x.beginPath();
					x.moveTo(-0.76, 0);
					x.lineTo(0.74, 0);
					x.moveTo(0.42, -0.33);
					x.lineTo(0.76, 0);
					x.lineTo(0.42, 0.33);
					x.stroke();
					x.restore();
				}
				x.restore();
			};
			arrow(-0.42, 1, c.ink);
			arrow(0.42, -1, a);
		},
		pawcook: (x, c, a, t) => {
			const b = [
				[-0.34, -0.36, c.mid, 0.1],
				[0.02, -0.5, a, 0.25],
				[0.36, -0.34, c.mid, 0.0],
			];
			for (const [X, Y, f, d] of b) {
				const k = S(t, d, d + 0.6),
					y = Y - (1 - k) * 0.55;
				x.globalAlpha = Math.min(1, k * 3);
				x.fillStyle = f;
				x.beginPath();
				x.arc(X, y, f === a ? 0.2 : 0.17, 0, T);
				x.fill();
			}
			x.globalAlpha = 1;
			x.fillStyle = c.ink;
			x.beginPath();
			x.moveTo(-0.92, -0.1);
			x.lineTo(0.92, -0.1);
			x.bezierCurveTo(0.88, 0.46, 0.62, 0.8, 0.42, 0.8);
			x.lineTo(-0.42, 0.8);
			x.bezierCurveTo(-0.62, 0.8, -0.88, 0.46, -0.92, -0.1);
			x.closePath();
			x.lineWidth = 0.12;
			x.strokeStyle = c.pane;
			x.stroke();
			x.fill();
			x.fillStyle = c.pane;
			x.beginPath();
			x.ellipse(0, 0.46, 0.17, 0.135, 0, 0, T);
			x.fill();
			for (const [X, Y, r] of [
				[-0.21, 0.27, -0.4],
				[-0.075, 0.17, -0.1],
				[0.075, 0.17, 0.1],
				[0.21, 0.27, 0.4],
			]) {
				x.beginPath();
				x.ellipse(X, Y, 0.058, 0.078, r, 0, T);
				x.fill();
			}
		},
	};
	const draw = (cv, id, t = 1) => {
		const x = cv.getContext('2d'),
			W = cv.width,
			H = cv.height,
			c = C || read(),
			tall = H > W,
			pad = W * (tall ? 0.1 : 0.07),
			z = tall ? W * 0.112 : H * (innerHeight < 500 && innerWidth > 559 ? 0.19 : 0.142),
			lw = Math.max(1.5, W / 330),
			lab = innerHeight >= 500;
		x.setTransform(1, 0, 0, 1, 0, 0);
		x.globalAlpha = 1;
		x.fillStyle = c.pane;
		x.fillRect(0, 0, W, H);
		x.lineWidth = lw * 2;
		x.strokeStyle = c.line;
		x.beginPath();
		x.roundRect(0, 0, W, H, W * (tall ? 0.0524 : 0.0573));
		x.stroke();
		x.fillStyle = c.txt;
		x.font = `600 ${z}px Rubik,system-ui,sans-serif`;
		x.letterSpacing = -0.02 * z + 'px';
		x.textBaseline = 'alphabetic';
		lab && x.fillText(NAME[id], pad, H - pad * (tall ? 1 : 0.95));
		const top = pad * 0.5,
			bot = lab ? H - pad * (tall ? 1 : 0.95) - z * 1.15 : H - pad * 0.5,
			s = Math.min((bot - top) * 0.4, W * (lab ? 0.29 : 0.34));
		x.translate(W / 2, (top + bot) / 2 + s * 0.02);
		x.scale(s, s);
		x.save();
		D[id](x, c, c.day ? mix(rgb(HUE[id]), [20, 22, 30], 0.1) : HUE[id], t);
		x.restore();
	};
	return {
		ids: Object.keys(NAME),
		read,
		draw,
		get c() {
			return C || read();
		},
	};
})();
window.TEX = TILES.ids.map(i => [i, `/img/m-${i}.webp`]);
{
	const f = () => {
		TILES.read();
		document.querySelectorAll('[data-tile]').forEach(c => TILES.draw(c, c.dataset.tile));
	};
	document.fonts.load('600 40px Rubik').then(f, f);
	addEventListener('theme', f);
	addEventListener('tint', f);
	matchMedia('(max-height:499px)').addEventListener('change', f);
}
