import { BOT } from '../../mascot/mascot.js';

/* ---- take a key off the keyboard and its letter goes from the page: a blank glyph, limited to that one letter ---- */
(() => {
	const calm = matchMedia('(prefers-reduced-motion: reduce)'),
		$ = s => document.querySelector(s);
	const GONE =
			'AAEAAAAKAIAAAwAgT1MvMkUiRWQAAAEoAAAAYGNtYXALQQvKAAABqAAAAUxnbHlmAAAAAAAAAwgAAAABaGVhZC238DQAAACsAAAANmhoZWEDIgKdAAAA5AAAACRobXR4EBgAAAAAAYgAAAAgbG9jYQAAAAAAAAL0AAAAEm1heHAACQACAAABCAAAACBuYW1lVz1adAAAAwwAAABXcG9zdAADAAAAAANkAAAAIAABAAAAAQAA1FtaFV8PPPUAAwPoAAAAAOdQ16oAAAAA51DXqgAAAAAAAAAAAAAAAwACAAAAAAAAAAEAAAMg/zgAAANcAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAIAAEAAAAIAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAwIDAZAABQAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAPz8/PwAAAEEA/QMgAAAAAAMgAMgAAAAAAAAAAAAAAAAAAAAgAAACMAAAAjAAAAFUAAABGAAAA1wAAAF8AAABaAAAAwwAAAAAAAIAAAADAAAAFAADAAEAAAAUAAQBOAAAABYAEAADAAYAWgB6AMUAzwDWAN0A5QDvAPYA/f//AAAAQQBhAMAAxwDRANkA4ADnAPEA+f//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAWAEgAegCEAJQAngCmALAAwADKAAAAAQABAAEAAQABAAIAAQABAAMAAwABAAMABAABAAEAAQABAAUAAQAGAAEAAQAHAAEAAQABAAEAAQABAAEAAQACAAEAAQADAAMAAQADAAQAAQABAAEAAQAFAAEABgABAAEABwABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAA2AAEAAAAAAAEABAAAAAEAAAAAAAIABwAEAAMAAQQJAAEACAALAAMAAQQJAAIADgATR29uZVJlZ3VsYXIARwBvAG4AZQBSAGUAZwB1AGwAYQByAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
		board = $('[data-slot=board]'),
		SET = { a: 'aàáâäãå', e: 'eèéêë', i: 'iìíîï', o: 'oòóôöõ', u: 'uùúûü', n: 'nñ', c: 'cç', y: 'yý' };
	const css = document.head.appendChild(document.createElement('style'));
	css.textContent = `.cap{position:fixed;left:0;top:0;z-index:12;width:64px;height:66px;padding:0;border:0;border-radius:14px;background:linear-gradient(#4a4e55,#33363c);box-shadow:inset 0 -9px 0 #25272b,inset 0 1px 0 #ffffff38,0 14px 30px rgba(0,0,0,.55);color:#f4f5f6;touch-action:none;cursor:grab;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;display:grid;place-items:center}.cap svg{width:34px;height:34px;translate:0 -4px;overflow:visible}.cap text{font:700 34px/1 ui-monospace,Menlo,Consolas,"Roboto Mono",monospace;fill:currentColor}.cap em{position:absolute;right:-7px;top:-7px;width:24px;height:24px;border-radius:50%;background:var(--acc);display:grid;place-items:center}.cap em svg{width:13px;height:13px;translate:0;fill:none;stroke:var(--on);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}.cap.up em{opacity:0}@media(max-width:860px){.cap em{right:auto;left:-10px;top:-10px;width:30px;height:30px}}@media(max-height:500px) and (min-width:560px){.cap{width:52px;height:54px}}`;
	let faces = [],
		cap = null,
		ch = '',
		held = 0,
		timer = 0,
		x = 0,
		y = 0,
		run2 = 0;
	const blank = async l => {
		const all = SET[l] || l,
			u = [...(all + all.toUpperCase())].map(c => 'U+' + c.codePointAt(0).toString(16)).join(',');
		const f = new FontFace('Gone' + l, `url(data:font/ttf;base64,${GONE})`, { unicodeRange: u });
		await f.load();
		document.fonts.add(f);
		faces = [f];
		const els = [document.body, ...document.querySelectorAll('body *:not(svg *):not(script):not(style):not(canvas):not(video):not(.cap,.cap *)')],
			ff = els.map(e => getComputedStyle(e).fontFamily);
		els.forEach((e, i) => {
			e.__was = e.style.fontFamily;
			e.style.fontFamily = `Gone${l},${ff[i]}`;
			set.push(e);
		});
		document.documentElement.dataset.gone = l;
	};
	const set = [],
		heal = () => {
			set.forEach(e => {
				e.style.fontFamily = e.__was || '';
			});
			set.length = 0;
			faces.forEach(f => document.fonts.delete(f));
			faces = [];
			delete document.documentElement.dataset.gone;
		};
	const at = (a, b, r = 0, s = 1) => {
		x = a;
		y = b;
		cap.style.transform = `translate(${a}px,${b}px) rotate(${r}deg) scale(${s})`;
	};
	const dockAt = () => {
		const p = $('#session').getBoundingClientRect(),
			w = cap.offsetWidth,
			phone = innerWidth < 861;
		return phone ? [innerWidth - w + 12, p.top - cap.offsetHeight - 6] : [28, innerHeight - cap.offsetHeight - 24];
	};
	const glide = (a, b, ms = 460) => {
		const c0 = cap,
			from = c0.style.transform;
		at(a, b, 0, innerWidth < 861 ? 0.74 : 1);
		if (!calm.matches) c0.animate([{ transform: from }, { transform: c0.style.transform }], { duration: ms, easing: 'cubic-bezier(.3,1.35,.5,1)' });
	};
	const back = quick => {
		if (!cap) return;
		clearTimeout(timer);
		const c0 = cap,
			r = board.getBoundingClientRect(),
			see = r.bottom > 60 && r.top < innerHeight - 60;
		const a = see ? r.left + r.width / 2 - 30 : x,
			b = see ? Math.max(60, Math.min(innerHeight - 120, r.top + r.height / 2)) : -120;
		glide(a, b, 420);
		cap = null;
		setTimeout(
			() => {
				c0.remove();
				heal();
				dispatchEvent(new CustomEvent('unpull'));
				navigator.vibrate?.(12);
				if (!quick) BOT.say(BOT.tr('Thank you', 'Gracias'), 2200);
			},
			calm.matches ? 0 : 380,
		);
	};
	const take = async (l, a, b) => {
		if (cap) return;
		ch = l;
		cap = document.body.appendChild(document.createElement('button'));
		cap.className = 'cap up';
		cap.type = 'button';
		cap.innerHTML = `<svg viewBox="0 0 40 40" aria-hidden="true"><text x="20" y="31" text-anchor="middle">${l}</text></svg><em><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6 4 11l5 5M4 11h10a5 5 0 0 1 0 10h-3"/></svg></em>`;
		cap.setAttribute('aria-label', BOT.tr(`Put the ${l.toUpperCase()} key back`, `Devolver la tecla ${l.toUpperCase()}`));
		at(a - 32, b - 56, -6, 1.12);
		navigator.vibrate?.(18);
		let g = null;
		cap.addEventListener('pointerdown', e => {
			g = { x: e.clientX - x, y: e.clientY - y, m: 0 };
			cap.setPointerCapture(e.pointerId);
			cap.classList.add('up');
		});
		cap.addEventListener('pointermove', e => {
			if (!g) return;
			g.m += Math.abs(e.movementX || 0) + Math.abs(e.movementY || 0);
			at(e.clientX - g.x, e.clientY - g.y, -6, 1.1);
		});
		const done = () => {
			if (!g) return;
			const m = g.m;
			g = null;
			settle(m < 8);
		};
		cap.addEventListener('pointerup', done);
		cap.addEventListener('pointercancel', done);
		cap.addEventListener('keydown', e => {
			if (e.key === 'Enter' || e.key === ' ') {
				e.preventDefault();
				back();
			}
		});
		await blank(l);
		BOT.shock();
		setTimeout(() => cap && BOT.say(BOT.tr('Give it back!', '¡Devuélvela!'), 3200), 500);
		clearTimeout(timer);
		timer = setTimeout(() => back(), 45000);
	};
	const settle = tap => {
		if (!cap) return;
		const r = board.getBoundingClientRect(),
			cx = x + 32,
			cy = y + 32;
		if (tap || (cx > r.left && cx < r.right && cy > r.top && cy < r.bottom && cap.dataset.out)) {
			return back();
		}
		cap.classList.remove('up');
		cap.dataset.out = 1;
		glide(...dockAt());
	};
	addEventListener('resize', () => cap && !held && cap.dataset.out && glide(...dockAt(), 1));
	/* press and hold a key of the 3D board */
	board.addEventListener('contextmenu', e => e.preventDefault());
	board.addEventListener(
		'touchmove',
		e => {
			if (held) e.preventDefault();
		},
		{ passive: false },
	);
	let p = null;
	board.addEventListener('pointerdown', e => {
		if (e.button || cap) return;
		p = { x: e.clientX, y: e.clientY, id: e.pointerId };
		clearTimeout(run2);
		run2 = setTimeout(() => {
			if (!p) return;
			const d = { x: p.x, y: p.y, ch: '' };
			dispatchEvent(new CustomEvent('pull', { detail: d }));
			if (!d.ch) return;
			held = 1;
			take(d.ch, p.x, p.y);
		}, 300);
	});
	addEventListener('pointermove', e => {
		if (!p || e.pointerId !== p.id) return;
		if (held) return cap && at(e.clientX - 32, e.clientY - 56, -6, 1.12);
		if (Math.hypot(e.clientX - p.x, e.clientY - p.y) > 9) {
			clearTimeout(run2);
			p = null;
		}
	});
	for (const k of ['pointerup', 'pointercancel'])
		addEventListener(k, e => {
			if (!p || e.pointerId !== p.id) return;
			clearTimeout(run2);
			p = null;
			if (held) {
				held = 0;
				setTimeout(() => settle(false), 30);
			}
		});
	board.addEventListener(
		'click',
		e => {
			if (cap) e.stopImmediatePropagation();
		},
		true,
	);
	window.KEYCAP = {
		take: l => {
			const d = { ch: l, x: 0, y: 0 };
			dispatchEvent(new CustomEvent('pull', { detail: d }));
			return take(l, innerWidth / 2, innerHeight * 0.4).then(() => setTimeout(() => settle(false), calm.matches ? 0 : 700));
		},
		back,
		get on() {
			return ch && !!cap;
		},
	};
})();
