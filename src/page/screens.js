import { $$ } from './dom.js';

/* ---- the real thing: screens from the public repositories, not a render ---- */
const SHOTS = (() => {
	let el;
	const X =
			'<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 3l12 12M15 3L3 15"/></svg>',
		D = {
			agentglass: [
				'agentglass',
				[1500, 880, 'Every agent, what it costs and what needs a yes. Sample data.'],
				[1500, 844, 'What an agent changed, side by side.'],
				[1500, 844, 'Pull requests waiting for review.'],
			],
			alavera: ['Alavera TCG', [640, 1161, 'The landing page, on a phone.']],
			rigset: ['Rigset', [1400, 998, 'The mouse panel: DPI, buttons and profiles.'], [392, 639, 'Plug in something it doesn’t know and it says so.']],
			fulla: [
				'Fulla',
				[540, 1171, 'Who owes whom, and the fewest payments to settle it. Sample data.'],
				[540, 1171, 'Adding an expense.'],
				[540, 1171, 'This month against the usual.'],
			],
			solfa: ['Solfa', [530, 1179, 'The queue. Every action has a key.'], [530, 1179, 'Search, without leaving the keyboard.']],
			swapkin: ['Swapkin', [640, 950, 'One account’s week: used, budget and pace.'], [480, 822, 'Two accounts, one key apart.']],
			pawcook: ['PawCook', [700, 1362, 'The start page, on a phone.']],
		};
	const make = () => {
		el = document.createElement('dialog');
		el.id = 'shots';
		el.innerHTML = `<div class="tb"><h2></h2><button class="x" aria-label="Close the screens">${X}</button></div><div class="ps"></div>`;
		document.body.append(el);
		const ps = el.querySelector('.ps');
		el.querySelector('.x').onclick = () => el.close();
		el.addEventListener('close', () => (document.documentElement.style.overflow = ''));
		ps.onclick = e => {
			const i = e.target.closest('img');
			if (!i) {
				if (e.target === ps) el.close();
				return;
			}
			const f = i.parentNode;
			if (!f.classList.contains('w') || innerWidth > 1100) return;
			const r = i.getBoundingClientRect(),
				x = (e.clientX - r.left) / r.width,
				on = f.classList.toggle('big');
			requestAnimationFrame(() => {
				f.scrollLeft = on ? x * i.clientWidth - f.clientWidth / 2 : 0;
			});
		};
	};
	const open = id => {
		const d = D[id];
		if (!d) return false;
		if (!el) make();
		el.setAttribute('aria-label', `${d[0]}, real screens`);
		el.querySelector('h2').textContent = d[0];
		const ps = el.querySelector('.ps');
		ps.innerHTML = d
			.slice(1)
			.map(([w, h, t], i) => {
				const c = w > h ? 'w' : 't';
				return `<figure class="${c}"><div class="im ${c}"><img src="/img/s-${id}-${i + 1}.webp" width="${w}" height="${h}" alt="${d[0]}: ${t}"></div><figcaption>${t}</figcaption></figure>`;
			})
			.join('');
		document.documentElement.style.overflow = 'hidden';
		if (!el.open) el.showModal();
		ps.scrollTop = 0;
		if (innerWidth < 700) el.querySelectorAll('.im.w').forEach(f => f.classList.add('big'));
		return true;
	};
	return {
		D,
		open,
		close() {
			if (el?.open) el.close();
		},
		get on() {
			return !!el?.open;
		},
	};
})();
window.SHOTS = SHOTS;
$$('[data-shots]').forEach(b => (b.onclick = () => SHOTS.open(b.dataset.shots)));
