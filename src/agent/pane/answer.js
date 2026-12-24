import { L } from '../language/language.js';
import { point } from './pointer.js';
import { dim, feed, pane, stat, wait } from './session.js';
import { LG, muse } from './thinking.js';
import { late } from '../late.js';
import { BOT } from '../../mascot/mascot.js';
import { $, $$ } from '../../page/dom.js';
import { state } from '../state.js';

/* ---- paper trail ---- */

const down = () => {
		const a = $$('.run'),
			l = a.at(-1);
		feed.scrollTop = a.length > 1 ? feed.scrollTop + l.getBoundingClientRect().top - feed.getBoundingClientRect().top - 14 : 0;
		fade();
	},
	fade = () => {
		const l = $('#log');
		l.classList.toggle('end', l.scrollHeight - l.scrollTop - l.clientHeight < 10);
	};
$('#log').addEventListener('scroll', fade, { passive: true });
new ResizeObserver(fade).observe($('#log'));
new MutationObserver(fade).observe($('#log'), { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });

export const node = (tag, cls, txt, to) => {
	const n = document.createElement(tag);
	if (cls) n.className = cls;
	if (txt != null) n.textContent = txt;
	to?.append(n);
	return n;
};
export const begin = text => {
	const h9 = pane.classList.contains('open') && $$('.run').length ? LG.offsetHeight : 0;
	$$('.next').forEach(n => n.remove());
	$$('.run.live').forEach(n => n.classList.remove('live'));
	$('#hello').hidden = true;
	$$('.run').forEach(n => {
		n.classList.add('old');
		n.classList.remove('show');
	});
	const r = node('div', 'run live', null, feed),
		me = node('p', 'me', text, r);
	me.onclick = () => {
		if (r.classList.contains('old')) r.classList.toggle('show');
	};
	const o = node('ol', 'plan', null, r);
	muse(r, h9);
	return {
		r,
		step: async (id, verb, arg, work) => {
			const s = node('li', 'step doing', null, o);
			node('b', '', verb, s);
			node('span', '', arg, s);
			stat.textContent = verb + ' ' + arg;
			down();
			const v = work ? await work() : null;
			await wait(260);
			if (id !== state.run) {
				s.classList.replace('doing', 'cut');
				throw 0;
			}
			s.classList.replace('doing', 'ok');
			if (typeof v === 'string') node('em', '', v, s);
			down();
			return v;
		},
		tell: t => {
			const p = node('p', 'say', null, r);
			t.split(/(?<=\s)/).forEach((w, i) => {
				node('w', '', w.replace('\n', ''), p).style.animationDelay = Math.min(i * 24, 900) + 'ms';
				if (w.endsWith('\n')) node('br', '', '', p);
			});
			down();
		},
		points: xs => {
			const u = node('ul', 'pts', null, r);
			xs.forEach((x, i) => {
				node('li', '', x, u).style.animationDelay = 250 + i * 110 + 'ms';
			});
			down();
		},
		chips: ds => {
			const b = node('div', 'ev', null, r);
			ds.forEach(d => {
				const c = node('button', '', d.name, b);
				c.type = 'button';
				c.onclick = async () => {
					const id = ++state.run;
					dim();
					state.topic = d;
					close();
					await point(d, id);
					state.driving = false;
				};
			});
			down();
		},
		rows: rs => {
			const u = node('ul', 'fit', null, r);
			rs.forEach(([ok, a, b]) => {
				const l = node('li', ok ? 'yes' : 'no', null, u);
				node('strong', '', a, l);
				node('span', '', b, l);
			});
			down();
		},
		link: (t, u) => {
			let b = r.querySelector('.docs');
			if (!b) b = node('div', 'docs', null, r);
			const a = node('a', '', t, b);
			a.href = u;
			a.target = '_blank';
			a.rel = 'noopener';
			a.title = u.replace('https://', '');
			down();
		},
		pic: (u, alt) => {
			const i = node('img', 'pic', null, r);
			i.src = u;
			i.alt = alt;
			down();
		},
		acts: as => {
			const b = node('div', 'acts', null, r);
			as.forEach(([t, f]) => {
				const c = node('button', 'copy', t, b);
				c.type = 'button';
				c.onclick = () => f(c);
			});
			down();
		},
		copy: t => {
			const b = node('button', 'copy', L('Copy', 'Copiar'), r);
			b.type = 'button';
			b.onclick = async () => {
				let ok = true;
				try {
					await navigator.clipboard.writeText(t);
				} catch {
					const a = node('textarea', '', t, document.body);
					a.value = t;
					a.select();
					ok = document.execCommand('copy');
					a.remove();
				}
				b.textContent = ok ? L('Copied', 'Copiado') : L('Select the text above', 'Selecciona el texto de arriba');
				setTimeout(() => (b.textContent = L('Copy', 'Copiar')), 2200);
			};
			down();
		},
		gate: (what, href, after) => {
			const g = node('div', 'gate', null, r),
				em = /^[\w.]+@[\w.]+$/.test(what);
			node(
				'p',
				'',
				em ? L('Open an email draft to David?', '¿Abro un borrador de correo para David?') : L('Needs your OK: ', 'Necesita tu permiso: ') + what,
				g,
			);
			if (em) node('p', 'to', what, g);
			const s = node('span', '', null, g),
				a = node(href ? 'a' : 'button', 'yes', L('Allow', 'Permitir'), s),
				n = node('button', '', L('Deny', 'Denegar'), s);
			if (href) {
				a.href = href;
				a.target = '_blank';
				a.rel = 'noopener';
			}
			stat.textContent = L('waiting for you', 'esperándote');
			const end = t => {
				s.remove();
				node('p', '', t, g);
				stat.textContent = L('ready', 'listo');
			};
			a.addEventListener('click', () => setTimeout(() => end(after || L('Allowed.', 'Permitido.'))));
			n.onclick = () => end(L('Denied. Nothing was opened.', 'Denegado. No he abierto nada.'));
			down();
		},
		end: next => {
			r.classList.remove('live');
			const b = node('div', 'next', null, feed);
			next.forEach(t => {
				const c = node('button', '', t, b);
				c.type = 'button';
				c.onclick = () => late.ask(t);
			});
			down();
		},
	};
};
export const touch = matchMedia('(pointer:coarse)'),
	open = () => {
		pane.classList.add('open');
		BOT.pick();
	},
	close = () => {
		pane.classList.remove('open');
		BOT.pick();
	};

Object.assign(late, { node });
