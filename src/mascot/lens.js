import { $$ } from '../page/dom.js';

/* What an agent sees. While someone holds the mascot, this lens shows the page as a browser agent reads it: the accessibility role, name and reference of every element, measured from the live page. Pictures and videos stay visible, without their colour. */
export const lens = (() => {
	const INK = { act: '#7ee787', head: '#ffc777', pic: '#ff9ac1', text: '#dfe3ea' },
		NIGHT = '#0c0e11',
		PIC = '[role=img],img,video,canvas',
		PANELS = '#bar,#session',
		ROLE = { A: 'link', BUTTON: 'button', TEXTAREA: 'textbox', P: 'paragraph', LI: 'listitem', STRONG: 'strong', TIME: 'time' };
	let box, glass, c, x, tag, ring, mono, nodes, seen, panels, now, timer;
	let R = 0,
		r = 0,
		on = 0,
		px = 0,
		py = 0,
		raf = 0;
	const one = s => (s || '').replace(/\s+/g, ' ').trim(),
		cut = (s, n) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s),
		time = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

	/* every element with something to say, numbered in the order of the document */
	const collect = () => {
		nodes = [];
		for (const e of $$('#bar *,main *,footer *,#session *')) {
			if (e.closest('[aria-hidden=true],[hidden],[inert],svg') || e.parentElement.closest(PIC + ',a,button')) continue;
			const pic = e.matches(PIC),
				act = e.matches('a,button,textarea,[role=button]'),
				own = [...e.childNodes].some(n => n.nodeType === 3 && n.data.trim());
			if (!pic && !act && !own) continue;
			const h = /^H(\d)$/.exec(e.tagName);
			nodes.push({
				e,
				kind: pic ? 'pic' : act ? 'act' : h ? 'head' : 'text',
				role: e.getAttribute('role') || (pic ? 'img' : h ? 'heading' : ROLE[e.tagName] || 'text'),
				level: h?.[1],
				ref: 'e' + (nodes.length + 1),
				panel: e.closest(PANELS),
			});
		}
	};
	const place = (n, q) => Object.assign(n, { x: q.left, y: q.top, w: q.width, h: q.height });
	const measure = () => {
		/* the menu and the chat float over the page and hide what is below them */
		panels = $$(PANELS).map(e => place({ e }, e.getBoundingClientRect()));
		seen = nodes.filter(n => {
			place(n, n.e.getBoundingClientRect());
			return (
				n.w > 5 &&
				n.h > 5 &&
				n.y + n.h > 0 &&
				n.y < innerHeight &&
				(n.panel || !panels.some(p => n.x >= p.x && n.y >= p.y && n.x + n.w <= p.x + p.w && n.y + n.h <= p.y + p.h)) &&
				n.e.checkVisibility?.({ visibilityProperty: true, opacityProperty: true }) !== false
			);
		});
	};
	/* the words of an element, line by line, where the browser put them */
	const lines = n => {
		if (n.lines) return n.lines;
		const out = [],
			walk = document.createTreeWalker(n.e, NodeFilter.SHOW_TEXT),
			range = document.createRange();
		for (let t; (t = walk.nextNode());) {
			for (const m of t.data.matchAll(/\S+/g)) {
				range.setStart(t, m.index);
				range.setEnd(t, m.index + m[0].length);
				const q = range.getBoundingClientRect(),
					l = out.at(-1),
					mid = q.top + q.height / 2 - n.y;
				if (!q.width) continue;
				if (l && Math.abs(l.mid - mid) < q.height * 0.5) {
					l.s += (q.left - n.x - l.x - l.w > 1 ? ' ' : '') + m[0];
					l.w = q.right - n.x - l.x;
				} else out.push({ s: m[0], x: q.left - n.x, w: q.width, h: q.height, mid });
			}
		}
		return (n.lines = out);
	};

	/* one element, written the way browser tools hand a page to a model */
	const name = n => one(n.e.getAttribute('aria-label') || n.e.alt || n.e.placeholder || n.e.innerText);
	const state = n =>
		[
			n.level && `level=${n.level}`,
			n.e.ariaExpanded === 'true' && 'expanded',
			n.e.ariaPressed === 'true' && 'pressed',
			n.e.disabled && 'disabled',
			`ref=${n.ref}`,
		]
			.filter(Boolean)
			.map(s => ` [${s}]`)
			.join('');
	const detail = n => {
		const e = n.e,
			find = t => (e.matches(t) ? e : e.querySelector(t));
		if (n.kind === 'pic') {
			const v = find('video'),
				i = find('img');
			if (v?.duration) return `video ${v.videoWidth}×${v.videoHeight}, ${time(v.currentTime)} of ${time(v.duration)}`;
			if (i?.naturalWidth) return `image ${i.naturalWidth}×${i.naturalHeight}`;
		}
		if (e.matches('a')) return '/url: ' + e.getAttribute('href').split('?')[0].replace('https://', '');
		return `box: ${[n.x, n.y, n.w, n.h].map(Math.round).join(', ')}`;
	};
	/* the element under the centre: inside it if possible, the smallest one if several */
	const label = () => {
		const over = panels.find(p => px > p.x && px < p.x + p.w && py > p.y && py < p.y + p.h)?.e || null;
		let gap = 46;
		now = null;
		for (const n of seen) {
			if (n.panel !== over) continue;
			const d = Math.hypot(Math.max(n.x - px, 0, px - n.x - n.w), Math.max(n.y - py, 0, py - n.y - n.h));
			if (d < gap || (now && d === gap && n.w * n.h <= now.w * now.h)) {
				gap = d;
				now = n;
			}
		}
		tag.hidden = !now;
		if (!now) return;
		const [role, text, more, last] = tag.children;
		role.textContent = now.role;
		role.style.color = INK[now.kind];
		text.textContent = ` "${cut(name(now), 58)}"`;
		more.textContent = state(now);
		last.textContent = detail(now);
	};

	const fill = (ink, alpha, ...at) => {
		x.globalAlpha = alpha;
		x.fillStyle = ink;
		x.fillRect(...at);
	};
	const layer = list => {
		for (const n of list) {
			const ink = INK[n.kind],
				me = n === now,
				act = n.kind === 'act',
				p = n.kind === 'pic' || act ? 0 : 3,
				at = [n.x - p, n.y - p, n.w + p * 2, n.h + p * 2];
			/* a picture is a hole in the dark: the real one shows through */
			if (n.kind === 'pic') x.clearRect(...at);
			else {
				fill(NIGHT, 1, ...at);
				fill(ink, me ? 0.2 : act ? 0.12 : 0.05, ...at);
			}
			x.globalAlpha = me ? 1 : 0.55;
			x.strokeStyle = ink;
			x.lineWidth = me ? 2 : 1;
			x.setLineDash(me || act ? [] : [4, 3]);
			x.strokeRect(...at);
			if (n.kind === 'pic') continue;
			x.globalAlpha = 1;
			x.fillStyle = ink;
			for (const l of lines(n)) {
				x.font = `500 ${Math.max(8, Math.min(l.h * 0.76, l.w / (l.s.length * 0.6)))}px ${mono}`;
				x.fillText(l.s, n.x + l.x, n.y + l.mid);
			}
		}
		/* the reference numbers go last, so that no box hides one */
		x.font = `600 10px ${mono}`;
		for (const n of list) {
			const w = x.measureText(n.ref).width + 8,
				left = n.x + n.w - w;
			fill(INK[n.kind], 1, left, n.y - 8, w, 14);
			x.fillStyle = NIGHT;
			x.fillText(n.ref, left + 4, n.y - 0.5);
		}
	};
	const paint = () => {
		const S = R * 2,
			d = c.width / S,
			near = seen.filter(n => n.x < px + R && n.x + n.w > px - R && n.y < py + R && n.y + n.h > py - R);
		x.setTransform(d, 0, 0, d, (R - px) * d, (R - py) * d);
		x.textBaseline = 'middle';
		x.clearRect(px - R, py - R, S, S);
		fill(NIGHT, 1, px - R, py - R, S, S);
		layer(near.filter(n => !n.panel));
		for (const p of panels) {
			x.save();
			x.beginPath();
			x.rect(p.x, p.y, p.w, p.h);
			x.clip();
			fill(NIGHT, 1, p.x, p.y, p.w, p.h);
			layer(near.filter(n => n.panel === p.e));
			x.restore();
		}
	};
	const draw = () => {
		raf = 0;
		r += ((on ? R : 0) - r) * 0.28;
		if (r < 2 && !on) return box.remove();
		if (on) label();
		paint();
		const at = `translate(${px - R}px,${py - R}px)`,
			w = tag.offsetWidth;
		glass.style.transform = at;
		glass.style.clipPath = `circle(${r}px)`;
		ring.style.transform = `${at} scale(${r / R})`;
		tag.style.opacity = on;
		tag.style.transform = `translate(${Math.max(8, Math.min(innerWidth - w - 8, px - w / 2))}px,${Math.max(8, py - R - tag.offsetHeight + 16)}px)`;
		if (!on || R - r > 0.5) ask();
	};
	const ask = () => (raf ||= requestAnimationFrame(draw));
	const refresh = () => {
		measure();
		ask();
	};
	const make = () => {
		box = document.createElement('div');
		box.id = 'lens';
		box.setAttribute('aria-hidden', 'true');
		box.innerHTML = '<div><canvas></canvas></div><i></i><p><b></b><span></span><em></em><small></small></p>';
		[glass, ring, tag] = box.children;
		c = glass.firstChild;
		x = c.getContext('2d');
	};
	return {
		on() {
			if (!box) make();
			R = innerWidth < 861 ? 138 : 180;
			c.width = c.height = R * 2 * Math.min(2, devicePixelRatio || 1);
			box.style.setProperty('--d', R * 2 + 'px');
			mono = getComputedStyle(document.documentElement).getPropertyValue('--mono').trim() || 'monospace';
			collect();
			measure();
			on = 1;
			r = 0;
			document.body.append(box);
			clearInterval(timer);
			timer = setInterval(refresh, 200);
			addEventListener('scroll', refresh, { passive: true });
		},
		at(a, b) {
			px = a;
			py = Math.max(R * 0.62, b - R * 0.92);
			ask();
		},
		off() {
			if (!on) return;
			on = 0;
			clearInterval(timer);
			removeEventListener('scroll', refresh);
			ask();
		},
	};
})();
