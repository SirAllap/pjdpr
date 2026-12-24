import { BOT } from '../../mascot/mascot.js';

/* ---- lights off: only the eyes are left, and your finger is the lamp ---- */
(() => {
	const $ = s => document.querySelector(s);
	const css = document.head.appendChild(document.createElement('style'));
	css.textContent = `#dark{position:fixed;inset:0;z-index:40;touch-action:none;cursor:none;opacity:0;transition:opacity .5s}#dark.on{opacity:1}#dark canvas{position:absolute;inset:0;width:100%;height:100%;display:block}#dark button{position:absolute;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 26px);translate:-50% 0;height:48px;padding:0 20px;border-radius:12px;border:1px solid #3a3e44;background:#0c0d0f;color:#c9cdd3;font:500 14px var(--mono);cursor:pointer}#dark p{position:absolute;left:0;right:0;bottom:calc(env(safe-area-inset-bottom,0px) + 92px);text-align:center;font:500 14px var(--mono);color:#8c9299;pointer-events:none;transition:opacity .5s}`;
	const gang = [
		[0.2, 0.47, 3.6, 0, 6],
		[0.79, 0.44, 3, 2.1, 7],
		[0.62, 0.58, 4.4, 3.7, 8],
		[0.14, 0.66, 2.8, 5, 6.5],
		[0.88, 0.69, 3.8, 1.2, 9],
		[0.4, 0.74, 2.6, 4.4, 7.5],
	].map(([x, y, s, p, c]) => ({ x, y, s, p, c }));
	let el = null,
		x,
		W,
		H,
		D,
		raf = 0,
		lx,
		ly,
		R = 0,
		want = 0,
		idle = 0,
		mv = 0,
		t0 = 0,
		sq = new Map();
	const size = () => {
		const c = el.firstChild;
		D = Math.min(2, devicePixelRatio || 1);
		W = innerWidth;
		H = innerHeight;
		c.width = W * D;
		c.height = H * D;
		x = c.getContext('2d');
	};
	const pair = (id, ax, ay, bx, by, open, t) => {
		/* two pills of light; they squint when the lamp hits them, and look at it */
		const cx = (ax + bx) / 2,
			cy = (ay + by) / 2,
			gap = Math.hypot(bx - ax, by - ay),
			d = Math.hypot(lx - cx, ly - cy),
			near = R > 20 ? Math.max(0, 1 - d / (R * 1.05)) : 0,
			k = sq.get(id) ?? 1,
			to = near > 0.25 ? 0.3 : 1;
		sq.set(id, k + (to - k) * 0.22);
		const w = gap * 0.56,
			h = gap * 1.3 * Math.max(0.1, open) * sq.get(id),
			a = Math.atan2(ly - cy, lx - cx),
			m = R > 4 ? Math.min(1, d / 160) * gap * 0.2 : 0,
			ox = Math.cos(a) * m,
			oy = Math.sin(a) * m;
		x.shadowColor = 'rgba(235,242,255,.85)';
		x.shadowBlur = gap * 1.1;
		x.fillStyle = '#fff';
		for (const [px, py] of [
			[ax, ay],
			[bx, by],
		]) {
			x.beginPath();
			x.roundRect(px - w / 2 + ox, py - h / 2 + oy, w, h, w / 2);
			x.fill();
		}
		x.shadowBlur = 0;
	};
	const draw = t => {
		raf = requestAnimationFrame(draw);
		if (!t0) t0 = t;
		R += (want - R) * 0.16;
		const w = t - t0 < 2600 && !mv ? 1 : 0;
		if (w) {
			const q = (t - t0) / 2600;
			lx = W * (0.1 + 0.8 * q);
			ly = H * 0.3 + Math.sin(q * 6.3) * H * 0.07;
			want = Math.min(W, H) * 0.3 * Math.sin(Math.PI * Math.min(1, q));
		} else if (!mv) want = 0;
		x.setTransform(D, 0, 0, D, 0, 0);
		x.globalCompositeOperation = 'source-over';
		x.clearRect(0, 0, W, H);
		x.fillStyle = '#050607';
		x.fillRect(0, 0, W, H);
		if (R > 2) {
			const g = x.createRadialGradient(lx, ly, 0, lx, ly, R);
			g.addColorStop(0, 'rgba(0,0,0,1)');
			g.addColorStop(0.55, 'rgba(0,0,0,.9)');
			g.addColorStop(1, 'rgba(0,0,0,0)');
			x.globalCompositeOperation = 'destination-out';
			x.fillStyle = g;
			x.fillRect(lx - R, ly - R, R * 2, R * 2);
			x.globalCompositeOperation = 'source-over';
			const h = x.createRadialGradient(lx, ly, 0, lx, ly, R);
			h.addColorStop(0, 'rgba(255,240,214,.10)');
			h.addColorStop(1, 'rgba(255,240,214,0)');
			x.fillStyle = h;
			x.fillRect(lx - R, ly - R, R * 2, R * 2);
		}

		const b = $('#bot .b').getBoundingClientRect();
		if (b.width && b.bottom > 0 && b.top < H) {
			const wink = (t / 1000 + 0.7) % 4.6 > 4.45 ? 0.1 : 1;
			pair('bot', b.left + b.width * 0.35, b.top + b.height * 0.4, b.left + b.width * 0.65, b.top + b.height * 0.4, wink, t);
		}
		/* and in the corners, whoever else lives here: gone before the light arrives */
		for (const [i, g] of gang.entries()) {
			const T = t / 1000 + g.p,
				k = T % g.c,
				near = R > 20 && Math.hypot(lx - g.x * W, ly - g.y * H) < R + 50;
			if (near) g.hide = t + 1800;
			if (t - t0 < 2400 || t < (g.hide || 0) || k > g.c * 0.62) continue;
			const o = k < 0.12 ? k / 0.12 : k > g.c * 0.62 - 0.12 ? (g.c * 0.62 - k) / 0.12 : (T * 1.3) % 3.1 < 0.12 ? 0.1 : 1;
			x.globalAlpha = 0.8;
			pair('g' + i, g.x * W - g.s, g.y * H, g.x * W + g.s, g.y * H, Math.max(0.1, o), t);
			x.globalAlpha = 1;
		}
		if (t - idle > 26000) off();
	};
	const at = e => {
		mv = 1;
		lx = e.clientX;
		ly = e.clientY - (e.pointerType === 'mouse' ? 0 : 34);
		want = Math.max(105, Math.min(W, H) * 0.3);
		idle = performance.now();
		el.querySelector('p').style.opacity = 0;
	};
	const off = () => {
		if (!el) return;
		const e = el;
		el = null;
		window.DARK = null;
		cancelAnimationFrame(raf);
		e.classList.remove('on');
		removeEventListener('resize', size);
		removeEventListener('wheel', off);
		removeEventListener('keydown', key);
		setTimeout(() => e.remove(), 520);
		BOT.trick?.('jump');
	};
	const key = e => {
		if (e.key === 'Escape' || /^(?:Page|Arrow|Home|End)/.test(e.key)) off();
	};
	const on = () => {
		if (el) return;
		window.DARK = { eyes: [] };
		el = document.body.appendChild(document.createElement('div'));
		el.id = 'dark';
		el.innerHTML = '<canvas></canvas><p></p><button type="button"></button>';
		const [, p, b] = el.children;
		p.textContent = matchMedia('(pointer:coarse)').matches
			? BOT.tr('Drag your finger. They can see you.', 'Arrastra el dedo. Te están viendo.')
			: BOT.tr('Move the mouse. They can see you.', 'Mueve el ratón. Te están viendo.');
		b.textContent = BOT.tr('Lights on', 'Enciende la luz');
		b.onclick = e => {
			e.stopPropagation();
			off();
		};
		lx = innerWidth * 0.1;
		ly = innerHeight * 0.3;
		R = want = mv = t0 = 0;
		sq = new Map();
		size();
		idle = performance.now();
		el.addEventListener('pointerdown', e => e.target !== b && at(e));
		el.addEventListener('pointermove', e => e.target !== b && at(e));
		for (const k of ['pointerup', 'pointercancel'])
			el.addEventListener(k, e => {
				if (e.pointerType !== 'mouse') want = 0;
			});
		addEventListener('resize', size);
		addEventListener('wheel', off, { passive: true });
		addEventListener('keydown', key);
		void el.offsetWidth;
		el.classList.add('on');
		raf = requestAnimationFrame(draw);
	};
	css.textContent += '@media(min-width:1000px){#session.west{right:auto;left:24px}}';
	window.LAMP = {
		on,
		off,
		get lit() {
			return !el;
		},
	};
})();
