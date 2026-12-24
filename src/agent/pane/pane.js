import { ask } from '../ask.js';
import { by } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { OFF } from '../offer.js';
import { close, node, open, touch } from './answer.js';
import { feed, pane, q, stat, stop } from './session.js';
import { BOT } from '../../mascot/mascot.js';
import { $, $$ } from '../../page/dom.js';
import { state } from '../state.js';

/* ---- pane ---- */
const intro = () => [
	L('who is he?', '¿quién es?'),
	L('why should I hire him?', '¿por qué contratarle?'),
	L('match a job offer', 'analiza una oferta'),
	L('what can you do?', '¿qué puedes hacer?'),
];
state.es = false;
$('#hello').innerHTML = "I'm David's agent. <u>I can search his work, drive this page, and check him against a job offer.</u> En español también.";
const first = node('div', 'next', null, feed);
intro().forEach(t => {
	const c = node('button', '', t, first);
	c.type = 'button';
	c.onclick = () => ask(t);
});
$('#ask').onsubmit = e => {
	e.preventDefault();
	const v = q.value.trim() || (OFF.on ? L('use the example', 'usa el ejemplo') : BOT.sug());
	if (matchMedia('(pointer:coarse)').matches) q.blur();
	q.value = '';
	q.style.height = '';
	ask(v);
};
q.addEventListener('keydown', e => {
	if (e.key === 'Enter' && !e.shiftKey) {
		e.preventDefault();
		$('#ask').requestSubmit();
	}
});
q.addEventListener('input', () => {
	q.style.height = 'auto';
	q.style.height = Math.min(q.scrollHeight, 140) + 'px';
});
q.addEventListener('focus', () => {
	open();
	if (touch.matches) pane.classList.add('low');
});
q.addEventListener('blur', () => setTimeout(() => document.activeElement !== q && pane.classList.remove('low'), 260));
$('#min').onclick = close;
window.__open = id => ask(by[id].name);

addEventListener('keydown', e => {
	if (((e.key === 'k' && (e.metaKey || e.ctrlKey)) || e.key === '/') && document.activeElement !== q) {
		e.preventDefault();
		q.focus({ preventScroll: true });
	}
	if (e.key === 'Escape') {
		close();
		q.blur();
	}
});
const watch = { top: 'home', about: 'about', experience: 'the timeline', work: 'his work', contact: 'contact' };
const secs = $$('main>section');
let secNow = '',
	secT = 0;
const mark = () => {
	secT = 0;
	const e = secs.filter(s => s.getBoundingClientRect().top < innerHeight * 0.45).at(-1) || secs[0],
		id = $('#hola').getBoundingClientRect().top < innerHeight * 0.72 ? 'contact' : e.id === 'keys' ? 'about' : e.id;
	if (id === secNow) return;
	secNow = id;
	$$('#bar nav a').forEach(a => (a.hash === '#' + id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
	if (!state.driving && stop.hidden && !pane.classList.contains('open'))
		stat.textContent = id === 'top' ? L('ready', 'listo') : L('with you on ', 'contigo en ') + watch[id];
};
addEventListener(
	'scroll',
	() => {
		secT ||= setTimeout(mark, 80);
	},
	{ passive: true },
);
addEventListener('resize', mark);
new ResizeObserver(mark).observe(document.body);
mark();
window.__ask = ask;
document.addEventListener('pointerdown', e => {
	if (!pane.contains(e.target) && !e.target.closest('#cv,#bot,[data-ask]')) close();
});
$$('[data-ask]').forEach(b => (b.onclick = () => ask(b.dataset.ask)));
