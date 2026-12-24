import { BOT } from '../mascot/mascot.js';

/* light or dark: it follows the system until somebody picks one. The new colours sweep in behind a slanted edge */
export const THEME = (() => {
	const root = document.documentElement,
		sys = matchMedia('(prefers-color-scheme: light)'),
		calm = matchMedia('(prefers-reduced-motion: reduce)'),
		btn = document.getElementById('sun');
	let pick = null;
	try {
		pick = localStorage.getItem('mode');
	} catch {}
	const now = () => (root.dataset.mode === 'light' ? 'light' : 'dark'),
		label = () => {
			const t = now() === 'light' ? 'Switch to dark mode' : 'Switch to light mode';
			btn.setAttribute('aria-label', t);
			btn.title = t;
		};
	const paint = m => {
		root.dataset.mode = m;
		label();
		dispatchEvent(new CustomEvent('theme', { detail: m }));
	};
	let run = 0;
	const go = m => {
		if (m === now() || run) return;
		if (calm.matches || !document.startViewTransition || document.hidden) return paint(m);
		run = 1;
		root.classList.add('sweep', m === 'light' ? 'rise' : 'fall');
		const t = document.startViewTransition(() => paint(m));
		t.finished
			.catch(() => {})
			.finally(() => {
				run = 0;
				root.classList.remove('sweep', 'rise', 'fall');
			});
	};
	const set = m => {
		pick = m;
		try {
			m ? localStorage.setItem('mode', m) : localStorage.removeItem('mode');
		} catch {}
		go(m || (sys.matches ? 'light' : 'dark'));
	};
	sys.addEventListener('change', () => {
		if (!pick) go(sys.matches ? 'light' : 'dark');
	});
	btn.addEventListener('click', () => {
		set(now() === 'light' ? 'dark' : 'light');
		BOT.trick('wink');
	});
	label();
	return {
		now,
		set,
		get auto() {
			return !pick;
		},
	};
})();
