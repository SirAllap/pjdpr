import { $ } from './dom.js';

/* the page comes first; the agent arrives once it is calm, or the moment someone reaches for it */
{
	let on = null;
	const get = () =>
		(on ||= import('../agent/index.js').then(
			() => document.documentElement.classList.add('agent-on'),
			() => {
				on = null;
			},
		));
	const first = (window.__ask = t => get().then(() => window.__ask !== first && window.__ask(t)));
	const late = () => window.__ask === first;
	document.addEventListener(
		'pointerdown',
		e => {
			if (late() && e.target.closest?.('#session,[data-ask],#bot,.cv,.k')) get();
		},
		{ capture: true, passive: true },
	);
	document.addEventListener('focusin', e => {
		if (late() && e.target.closest?.('#session')) get();
	});
	document.addEventListener(
		'click',
		e => {
			const b = late() && e.target.closest?.('[data-ask]');
			if (b) {
				e.preventDefault();
				first(b.dataset.ask);
			}
		},
		true,
	);
	$('#ask').addEventListener('submit', e => {
		if (!late()) return;
		e.preventDefault();
		get().then(() => $('#ask').requestSubmit());
	});
	document.addEventListener(
		'keydown',
		e => {
			if (late() && e.target.id === 'q' && e.key === 'Enter' && !e.shiftKey) {
				e.preventDefault();
				if (e.target.value.trim()) get().then(() => $('#ask').requestSubmit());
			}
		},
		true,
	);
	addEventListener('open-project', e => {
		const el = document.getElementById(e.detail),
			r = el?.getBoundingClientRect();
		if (el)
			scrollTo({
				top: scrollY + r.top - Math.max(72, (innerHeight - r.height) / 2),
				behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
			});
		get().then(() => window.__open?.(e.detail));
	});
	/* nobody pays for the agent until they do something: reaching for the chat brings it at once, a quiet moment does otherwise */
	const idle = () => (window.requestIdleCallback || (f => setTimeout(f, 300)))(() => get(), { timeout: 1200 }),
		t0 = performance.now();
	/* never while the page is moving: it waits for a pause in the reading */
	let t9 = 0;
	const calmly = () => {
		clearTimeout(t9);
		t9 = setTimeout(
			() => {
				removeEventListener('scroll', calmly);
				if (!navigator.connection?.saveData) idle();
			},
			Math.max(1800, 7000 - performance.now() + t0),
		);
	};
	addEventListener('scroll', calmly, { passive: true });
	addEventListener('pointermove', calmly, { passive: true, once: true });
}
