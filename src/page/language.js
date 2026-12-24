import { $ } from './dom.js';

/* the page in two languages. English is what ships; the other one travels only when somebody asks. The same nodes change their words, so nothing is rebuilt */
export const LANG = (() => {
	let now = 'en',
		D = null,
		done = [],
		eye = null,
		btn = $('#lg');
	const root = document.documentElement,
		A = ['aria-label', 'alt', 'title'],
		norm = s => s.replace(/\s+/g, ' ').trim(),
		skip = '#log,#bot,#stat,#lg,script,style,textarea,.k,#layers,#ymode,#ycap,#yhole,#boss,.gw';
	const word = t => {
		const k = norm(t);
		if (!k) return;
		let v = D[k];
		if (!v) {
			const m = /^(\d+) of (\d+)$/.exec(k);
			if (m) v = `${m[1]} de ${m[2]}`;
			else if (/: follow it through the page$/.test(k)) v = k.replace(/: follow.*/, ': síguelo por la página');
			else if (/: used here only$/.test(k)) v = k.replace(/: used.*/, ': solo lo ha usado aquí');
		}
		return v && t.replace(/^(\s*)[\s\S]*?(\s*)$/, (_, a, b) => (a ? ' ' : '') + v + (b ? ' ' : ''));
	};
	const text = n => {
		if (n.parentElement?.closest(skip)) return;
		const v = word(n.data);
		if (v && v !== n.data) {
			done.push([n, n.data, v]);
			n.data = v;
		}
	};
	const attr = (e, a) => {
		if (e.id === 'lg') return;
		const o = e.getAttribute(a),
			v = o && word(o);
		if (v && v !== o) {
			done.push([e, o, v, a]);
			e.setAttribute(a, v);
		}
	};
	const walk = r => {
		if (r.nodeType === 3) return text(r);
		if (r.nodeType !== 1 || r.closest('#log,#bot,script,style')) return;
		const w = document.createTreeWalker(r, 4);
		let n;
		while ((n = w.nextNode())) text(n);
		for (const a of A) {
			if (r.hasAttribute(a)) attr(r, a);
			r.querySelectorAll(`[${a}]`).forEach(e => attr(e, a));
		}
	};
	const label = () => {
		const es = now === 'es';
		btn.textContent = es ? 'EN' : 'ES';
		btn.setAttribute('aria-label', es ? 'See this page in English' : 'Ver esta página en español');
		btn.lang = es ? 'en' : 'es';
	};
	const paint = v => {
		eye?.disconnect();
		if (v === 'es') {
			walk(document.body);
			eye = new MutationObserver(L => {
				for (const m of L)
					m.type === 'attributes' ? attr(m.target, m.attributeName) : m.type === 'characterData' ? text(m.target) : m.addedNodes.forEach(walk);
				if (done.length > 4000) done = done.filter(([n]) => n.isConnected);
			});
			eye.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: A });
		} else {
			for (const [n, o, t, a] of done.reverse()) a ? n.getAttribute(a) === t && n.setAttribute(a, o) : n.data === t && (n.data = o);
			done = [];
		}
		now = v;
		root.lang = v;
		label();
		dispatchEvent(new CustomEvent('pagelang', { detail: v }));
		dispatchEvent(new Event('resize'));
	};
	const load = () =>
		D
			? Promise.resolve()
			: import('../i18n/es.json').then(m => {
					D = m.default;
				});
	/* the words turn over where they are: a short dip, no jump */
	const set = async (v, quiet) => {
		if (v === now) return false;
		try {
			if (v === 'es') await load();
		} catch {
			return false;
		}
		try {
			localStorage.setItem('lg', v);
		} catch {}
		const m = $('main'),
			stay = (() => {
				const e = document.elementFromPoint(innerWidth / 2, innerHeight * 0.4)?.closest('.g,.p,section,h2');
				return e && e.matches('.g,.p,h2,section') ? [e, e.getBoundingClientRect().top] : null;
			})();
		if (!quiet && !matchMedia('(prefers-reduced-motion: reduce)').matches && !document.hidden) {
			const o = { duration: 150, easing: 'ease-in', fill: 'forwards' };
			await m.animate([{ opacity: 1 }, { opacity: 0 }], o).finished;
			paint(v);
			if (stay) scrollBy({ top: stay[0].getBoundingClientRect().top - stay[1], behavior: 'instant' });
			m.getAnimations().forEach(a => a.cancel());
			m.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' });
		} else paint(v);
		return true;
	};
	label();
	btn.onclick = () => set(now === 'en' ? 'es' : 'en');
	let first = new URLSearchParams(location.search).get('lang');
	try {
		first ||= localStorage.getItem('lg');
	} catch {}
	if (first === 'es')
		load().then(
			() => paint('es'),
			() => {},
		);
	return {
		set,
		get now() {
			return now;
		},
	};
})();
window.LANG = LANG;
