import { $, $$ } from './dom.js';

/* the menu says where you are, from the first scroll */
{
	const S = $$('main>section'),
		A = $$('#bar nav a');
	let now = '',
		w = 0;
	const mark = () => {
		w = 0;
		const e = S.filter(s => s.getBoundingClientRect().top < innerHeight * 0.45).at(-1) || S[0],
			id = $('#hola').getBoundingClientRect().top < innerHeight * 0.72 ? 'contact' : e.id === 'keys' ? 'about' : e.id;
		if (id === now) return;
		now = id;
		A.forEach(a => (a.hash === '#' + id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
	};
	addEventListener(
		'scroll',
		() => {
			w ||= setTimeout(mark, 80);
		},
		{ passive: true },
	);
	mark();
}
/* the bar shrinks out of the way from the first scroll, agent or no agent */
{
	const s = $('#session');
	let y = scrollY,
		run = 0;
	addEventListener(
		'scroll',
		() => {
			const d = scrollY - y;
			y = scrollY;
			run = Math.sign(d) === Math.sign(run) ? run + d : d;

			if (run > 70 && y > 420 && (innerWidth < 861 || innerHeight < 501)) s.classList.add('mini');
			else if ((run < -50 && innerWidth < 861) || y < 200) s.classList.remove('mini');
		},
		{ passive: true },
	);
}
/* the word table (vec.js) is only for talking: it travels when a hand goes near the chat */
