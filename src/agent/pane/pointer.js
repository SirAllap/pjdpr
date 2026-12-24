import { L } from '../language/language.js';
import { pane, stat, wait } from './session.js';
import { BOT } from '../../mascot/mascot.js';
import { $, $$, calm } from '../../page/dom.js';
import { state } from '../state.js';

export const clear = () => {
	const el = $('.lit') || null;
	if (!el || !pane.classList.contains('open') || innerWidth < 861) return;
	requestAnimationFrame(() => {
		const e = el.getBoundingClientRect(),
			p = pane.getBoundingClientRect();
		if (e.right < p.left + 4 || e.left > p.right - 4 || e.bottom < p.top) return;
		const by = Math.min(e.bottom - p.top + 20, e.top - 88);
		if (by > 12) scrollBy({ top: by, behavior: calm.matches ? 'instant' : 'smooth' });
	});
};
/* on a wide screen the chat stands on the side that is not being shown */
const dock = el => {
	if (innerWidth < 700 || (innerWidth > 860 && (innerHeight > 500 || innerWidth < 560))) return;
	const r = el.getBoundingClientRect(),
		w = r.width < innerWidth * 0.6 && r.left > innerWidth * 0.42;
	if (pane.classList.contains('west') === w) return;
	pane.classList.toggle('west', w);
	if (!calm.matches)
		pane.animate(
			[
				{ opacity: 0, transform: `translateX(${w ? 60 : -60}px)` },
				{ opacity: 1, transform: 'none' },
			],
			{ duration: 260, easing: 'ease-out' },
		);
};
export const point = async (d, id, terms = []) => {
	const el = $(d.sel);
	if (!el) return;
	if (el.classList.contains('g')) $('#jobs').classList.remove('fold');
	if (el.tagName === 'DETAILS') el.open = true;
	{
		const q = el.parentElement;
		if (q.classList.contains('more') && innerWidth < 861)
			q.scrollTo({ left: el.offsetLeft - q.offsetLeft - (q.clientWidth - el.offsetWidth) / 2, behavior: 'instant' });
	}
	if (el.parentElement?.id === 'rows') $('#rows').classList.remove('fold');
	state.driving = true;
	stat.textContent = L('reading ', 'leyendo ') + d.name;
	if (el.id === 'hola') {
		const H = document.documentElement;
		H.classList.add('talk');
		document.body.style.paddingBottom = '';
		document.body.style.paddingBottom = Math.max(0, el.getBoundingClientRect().top + scrollY - 84 + innerHeight - H.scrollHeight) + 'px';
	}
	const aim = () => {
		/* on a phone the chat covers the lower half: show the thing itself, not its heading */
		const view = d.view && innerWidth < 861 && $(d.view);
		if (view) return Math.max(0, view.getBoundingClientRect().top + scrollY - 64);
		const n = BOT.need(el),
			h = el.offsetHeight,
			v = innerHeight - 90,
			r9 = el.getBoundingClientRect();
		if (innerWidth >= 1100 && h < 400 && r9.right > innerWidth - 500) return Math.max(0, Math.max(n, r9.top + scrollY - 96));
		return Math.max(0, innerWidth < 700 || h > v * 0.7 ? n : Math.min(n, el.getBoundingClientRect().top + scrollY - (v - h) / 2));
	};
	if (!calm.matches && Math.abs(scrollY - aim()) > innerHeight * 0.5) BOT.ride();
	if (state.wheel !== id) scrollTo({ top: aim(), behavior: calm.matches ? 'instant' : 'smooth' });
	for (let y = -1, k = 0; k < 18 && !calm.matches; k++) {
		await wait(90);
		if (id !== state.run) return;
		if (k > 2 && Math.abs(scrollY - y) < 1) break;
		y = scrollY;
	}
	if (state.wheel !== id && Math.abs(scrollY - aim()) > 12) scrollTo({ top: aim(), behavior: 'instant' });
	dock(el);
	BOT.hold(el);
	if (el.tagName === 'FIGURE') setTimeout(() => BOT.react('luna', 1), calm.matches ? 0 : 780);
	el.classList.add('lit');
	$$('.k span', el).forEach(s => terms.includes(s.textContent) && s.classList.add('lit'));
	await wait(650);
};
export const fly = id =>
	new Promise(r => {
		const m = $('[data-slot=mark]').getBoundingClientRect();
		if (!document.documentElement.classList.contains('gl-on') || m.bottom < innerHeight * 0.35 || m.top > innerHeight * 0.8) return r();
		const t = setTimeout(r, 2600);
		dispatchEvent(
			new CustomEvent('fly', {
				detail: {
					id,
					done: () => {
						clearTimeout(t);
						setTimeout(r, 250);
					},
				},
			}),
		);
	});
