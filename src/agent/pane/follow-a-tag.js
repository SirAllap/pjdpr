import { BOT } from '../../mascot/mascot.js';

/* ---- tap a tag and follow that thread down the page: every other place he used the same thing ---- */
(() => {
	const calm = matchMedia('(prefers-reduced-motion: reduce)'),
		$ = s => document.querySelector(s),
		txt = e => e.textContent.trim();
	const css = document.head.appendChild(document.createElement('style'));
	css.textContent = `.k span[role=button]{cursor:pointer;-webkit-tap-highlight-color:transparent;position:relative;transition:background .2s,color .2s}.k span[role=button]::after{content:"";position:absolute;inset:-9px -3px}#reel button[hidden]{display:none}@media(hover:hover){.k span[role=button]:hover{background:var(--txt);color:var(--bg)}}.k span.knot{background:var(--acc);color:var(--on)}
html.follow :is(#experience,#grid) .k span:not(.knot){opacity:.38}html.follow #bot .tip{visibility:hidden}.k span{transition:opacity .25s,background .2s,color .2s}.k span.knot.here{box-shadow:0 0 0 3px var(--bg),0 0 0 5px var(--acc)}
#reel{position:fixed;left:50%;bottom:calc(var(--reel,86px) + env(safe-area-inset-bottom,0px));translate:-50% 0;z-index:11;display:flex;align-items:center;gap:2px;height:52px;padding:4px;border-radius:14px;background:var(--acc);color:var(--on);font:500 14px var(--mono);box-shadow:0 14px 36px rgba(0,0,0,.5);max-width:calc(100vw - 24px)}#reel p{padding:0 8px 0 12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font:inherit;color:inherit}#reel button{flex:none;width:44px;height:44px;border:0;border-radius:10px;background:transparent;color:inherit;display:grid;place-items:center;cursor:pointer}#reel button:last-child{margin-left:2px}#reel button svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}@media(hover:hover){#reel button:hover{background:rgba(0,0,0,.12)}}
`;
	const all = () => [...document.querySelectorAll('#experience .k span,#grid .k span')].filter(e => !e.classList.contains('priv'));
	/* cards show four or five tags at most; the notes know the rest, so following a tag brings the missing ones out */
	const hid = t =>
		window.NOTES.filter(d => d.type !== 'fact' && d.stack.includes(t))
			.map(d => $(d.sel))
			.filter(e => e?.closest('#grid,#experience') && e.querySelector('.k') && ![...e.querySelectorAll('.k span')].some(s => txt(s) === t));
	const same = t => all().filter(e => txt(e) === t);
	const own = e => {
		const h = e.closest('.p,.g,#experience');
		return h.matches('.p') ? txt(h.querySelector('h3')) : h.matches('.g') ? txt(h.querySelector('h3')).split(' ')[0].replace(/,$/, '') : 'Smith.ai';
	};
	let yarn = null,
		reel = null,
		list = [],
		now2 = 0,
		word = '',
		gone = 0;
	const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
	const cut = () => {
		if (!yarn) return;
		reel.remove();
		yarn = reel = null;
		document.documentElement.classList.remove('follow');
		document.querySelectorAll('.k span.extra').forEach(e => e.remove());
		list.forEach(e => e.classList.remove('knot', 'here'));
		list = [];
		word = '';
	};
	const spin = () => list.forEach((e, i) => e.classList.toggle('here', i === now2));
	const go = async (i, first) => {
		gone = performance.now();
		now2 = Math.max(0, Math.min(list.length - 1, i));
		const e = list[now2],
			row = e.closest('.more');
		if (row && innerWidth < 861) {
			const p = e.closest('.p');
			row.scrollTo({ left: p.offsetLeft - row.offsetLeft - (row.clientWidth - p.offsetWidth) / 2, behavior: calm.matches ? 'auto' : 'smooth' });
		}
		const [prev, p, next] = reel.children;
		const one = list.length < 2;
		prev.hidden = next.hidden = one;
		p.textContent = one
			? `${word} · ${BOT.tr('only in', 'solo en')} ${own(e).replace(' TCG', '')}`
			: `${word} ${now2 + 1}/${list.length} · ${own(e).replace(' TCG', '')}`;
		prev.disabled = !now2;
		prev.style.opacity = now2 ? 1 : 0.35;
		const last = now2 === list.length - 1;
		next.disabled = last;
		next.style.opacity = last ? 0.35 : 1;
		spin();
		if (!first) {
			const r = e.getBoundingClientRect(),
				h = e.closest('.p,.g,#experience'),
				b = h.matches('#experience') ? $('#smith').getBoundingClientRect() : h.getBoundingClientRect(),
				y = Math.max(r.bottom - innerHeight + (innerWidth < 861 ? 230 : 150), Math.min(b.top - 84, r.top - innerHeight * 0.5));
			scrollTo({ top: y + scrollY, behavior: calm.matches ? 'auto' : 'smooth' });
		}
		if (row) setTimeout(spin, 520);
		if (!calm.matches) e.animate([{ scale: 1 }, { scale: 1.14 }, { scale: 1 }], { duration: 320, delay: first ? 0 : 560, easing: 'ease-out' });
		navigator.vibrate?.(8);
	};
	const pull = (t, from) => {
		cut();
		BOT.hush();
		if (window.KEYCAP?.on) KEYCAP.back(1);
		if (same(t).some(e => !e.offsetParent) && $('#older')?.offsetParent) $('#older').click();
		hid(t).forEach(e => {
			const s = e.querySelector('.k').appendChild(document.createElement('span'));
			s.className = 'extra';
			s.textContent = t;
		});
		list = same(t).filter(e => e.offsetParent);
		if (!list.length) return false;
		word = t;
		list.forEach(e => e.classList.add('knot'));
		yarn = 1;
		document.documentElement.classList.add('follow');
		reel = document.body.appendChild(document.createElement('div'));
		reel.id = 'reel';
		reel.setAttribute('role', 'group');
		reel.setAttribute('aria-label', t);
		reel.innerHTML = `<button type="button" aria-label="${BOT.tr('Previous', 'Anterior')}">${ic('m6 14 6-6 6 6')}</button><p aria-live="polite"></p><button type="button" aria-label="${BOT.tr('Next', 'Siguiente')}">${ic('m6 10 6 6 6-6')}</button><button type="button" aria-label="${BOT.tr('Let go', 'Soltar')}">${ic('M6 6l12 12M18 6 6 18')}</button>`;
		const [a, , b, c] = reel.children;
		a.onclick = () => go(now2 - 1);
		b.onclick = () => go(now2 + 1);
		c.onclick = cut;
		if (!calm.matches)
			reel.animate(
				[
					{ transform: 'translateY(30px) scale(.9)', opacity: 0 },
					{ transform: 'none', opacity: 1 },
				],
				{ duration: 320, easing: 'cubic-bezier(.2,1.2,.4,1)' },
			);
		const s = from ? list.indexOf(from) : 0;
		go(s < 0 ? 0 : s, !!from && s >= 0);
		return true;
	};
	const tag = () => {
		const n = {};
		all().forEach(e => (n[txt(e)] = (n[txt(e)] || 0) + 1));
		for (const t in n) n[t] += hid(t).length;
		all().forEach(e => {
			e.setAttribute('role', 'button');
			e.tabIndex = 0;
			e.setAttribute(
				'aria-label',
				n[txt(e)] < 2
					? BOT.tr(`${txt(e)}: used here only`, `${txt(e)}: solo lo ha usado aquí`)
					: BOT.tr(`${txt(e)}: follow it through the page`, `${txt(e)}: síguelo por la página`),
			);
		});
	};
	tag();
	document.addEventListener('click', e => {
		const s = e.target.closest?.('.k span[role=button]');
		if (s) txt(s) === word && list[now2] === s ? cut() : word === txt(s) ? go(list.indexOf(s), true) : pull(txt(s), s);
	});
	document.addEventListener('keydown', e => {
		if (e.key === 'Escape' && yarn) return cut();
		const s = e.target.closest?.('.k span[role=button]');
		if (s && (e.key === 'Enter' || e.key === ' ')) {
			e.preventDefault();
			s.click();
		}
	});
	const lift = () => {
		if (!reel) return;
		const p = $('#session'),
			r = p.getBoundingClientRect();
		reel.style.setProperty('--reel', innerWidth < 861 && (innerHeight > 500 || innerWidth < 560) ? innerHeight - r.top + 10 + 'px' : '20px');
		if (p.classList.contains('open') && innerWidth < 861) reel.style.visibility = 'hidden';
		else reel.style.visibility = '';
	};
	new ResizeObserver(lift).observe($('#session'));
	new MutationObserver(lift).observe($('#session'), { attributes: true, attributeFilter: ['class'] });
	/* once the reader has moved on, so does the pill */
	addEventListener(
		'scroll',
		() => {
			if (!yarn || performance.now() - gone < 1600) return;
			const a = list[0].getBoundingClientRect(),
				z = list.at(-1).getBoundingClientRect(),
				h = innerHeight,
				c = $('#hola').getBoundingClientRect();
			if (z.bottom < -h * 0.7 || a.top > h * 1.7 || c.top < h * 0.75) cut();
		},
		{ passive: true },
	);
	let rz = 0;
	new ResizeObserver(() => {
		clearTimeout(rz);
		rz = setTimeout(spin, 120);
	}).observe(document.body);
	window.YARN = {
		pull: t => {
			const r = pull(t);
			lift();
			return r;
		},
		has: t => same(t).length && same(t).length + hid(t).length > 1,
		cut,
	};
	document.addEventListener('click', () => lift());
})();
/* ---- airplane mode: nothing here needs the network once it has loaded, so losing it is a trick, not an error ---- */
(() => {
	const S = document.querySelector('#session');
	const css = document.head.appendChild(document.createElement('style'));
	css.textContent = `#session.dark #ahead::before{background:none!important;box-shadow:inset 0 0 0 2px var(--acc2);animation:none!important}#air{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 70px);translate:-50% 0;z-index:12;padding:10px 16px;border-radius:10px;background:var(--acc);color:var(--on);font:500 14px var(--mono);white-space:nowrap;box-shadow:0 12px 30px rgba(0,0,0,.45)}`;
	const card = t => {
		document.querySelector('#air')?.remove();
		const n = document.body.appendChild(document.createElement('div'));
		n.id = 'air';
		n.setAttribute('role', 'status');
		n.textContent = t;
		const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (!calm)
			n.animate(
				[
					{ transform: 'translateY(-26px)', opacity: 0 },
					{ transform: 'none', opacity: 1 },
				],
				{ duration: 300, easing: 'ease-out' },
			);
		setTimeout(() => n.remove(), 3600);
	};
	const off = () => {
			S.classList.add('dark');
			card(BOT.tr('No network. Ask me anything.', 'Sin red. Pregúntame lo que quieras.'));
			BOT.shock();
		},
		on = () => {
			if (!S.classList.contains('dark')) return;
			S.classList.remove('dark');
			card(BOT.tr("Back online. I didn't notice.", 'Vuelve la red. Ni me he enterado.'));
		};
	addEventListener('offline', off);
	addEventListener('online', on);
	document.addEventListener(
		'click',
		e => {
			if (!S.classList.contains('dark')) return;
			const a = e.target.closest?.('a[href^="http"]');
			if (a) {
				e.preventDefault();
				e.stopPropagation();
				card(BOT.tr('That one does need a network', 'Eso sí necesita red'));
			}
		},
		true,
	);
	window.AIR = {
		ready: () => {
			WORDS();
			document.querySelectorAll('img[loading=lazy]').forEach(i => {
				i.loading = 'eager';
			});
		},
		get off() {
			return S.classList.contains('dark');
		},
	};
})();
