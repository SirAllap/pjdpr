import { PATH } from '../knowledge/duties.js';
import { by, norm, projects } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { BOT } from '../../mascot/mascot.js';
import { calm } from '../../page/dom.js';
import { state } from '../state.js';

/* ---- powers over the page: the boss is coming, and the text is too small ---- */
const BOSS = () => {
	if (document.getElementById('boss')) return;
	const day = d => (d ? d[0] + '-' + String(d[1]).padStart(2, '0') : ''),
		mo = (a, b) => {
			const n = new Date(),
				e = b || [n.getFullYear(), n.getMonth() + 1];
			return (e[0] - a[0]) * 12 + e[1] - a[1] + 1;
		};
	const rows = [
		[L('Company', 'Empresa'), L('From', 'Desde'), L('To', 'Hasta'), L('Months', 'Meses'), L('Skills', 'Tecnologías')],
		...PATH.map(i => by[i])
			.filter(d => d.from)
			.map(d => [d.name, day(d.from), day(d.to) || L('today', 'hoy'), mo(d.from, d.to), (d.stack || []).join(', ')]),
		['', '', '', '', ''],
		[L('Project', 'Proyecto'), L('Code', 'Código'), '', '', L('Skills', 'Tecnologías')],
		...projects.map(d => [
			d.name,
			/^(?:alavera|vecinal)$/.test(d.id) ? L('private', 'privado') : L('public', 'público'),
			'',
			'',
			(d.stack || []).join(', '),
		]),
	];
	while (rows.length < 40) rows.push(['', '', '', '', '']);
	const d = document.createElement('dialog');
	d.id = 'boss';
	d.setAttribute('aria-label', L('A very boring spreadsheet', 'Una hoja de cálculo muy aburrida'));
	d.innerHTML = `<header><b>Book1</b><span>${['File', 'Edit', 'View', 'Insert', 'Format', 'Data']
		.map((s, i) => L(s, ['Archivo', 'Editar', 'Ver', 'Insertar', 'Formato', 'Datos'][i]))
		.map(s => `<i>${s}</i>`)
		.join('')}</span></header><div class="fx"><b></b><em>fx</em><p></p></div><div class="sh"><table><thead><tr><th></th>${'ABCDE'
		.split('')
		.map(c => `<th>${c}</th>`)
		.join(
			'',
		)}</tr></thead><tbody></tbody></table><u aria-hidden="true"><s></s><s></s></u></div><footer><span>${L('Sheet1', 'Hoja1')}</span><button type="button">${L('He’s gone', 'Ya se ha ido')}</button></footer>`;
	const tb = d.querySelector('tbody'),
		me = d.querySelector('u'),
		nm = d.querySelector('.fx b'),
		val = d.querySelector('.fx p');
	rows.forEach((r, i) => {
		const tr = tb.insertRow();
		const h = document.createElement('th');
		h.textContent = i + 1;
		tr.append(h);
		r.forEach(v => {
			const c = tr.insertCell();
			c.textContent = v;
			if (typeof v === 'number') c.className = 'n';
			if (i === 0 || i === rows.findIndex(x => x[0] === L('Project', 'Proyecto'))) c.classList.add('h');
		});
	});
	document.body.append(d);
	d.showModal();
	document.documentElement.style.overflow = 'hidden';
	const t0 = document.title;
	document.title = 'Book1';
	const go = c => {
		const y = c.parentNode.rowIndex,
			x = c.cellIndex;
		nm.textContent = 'ABCDE'[x - 1] + y;
		val.textContent = c.textContent;
		me.style.cssText = `left:${c.offsetLeft}px;top:${c.offsetTop}px;width:${c.offsetWidth}px;height:${c.offsetHeight}px`;
		me.className = '';
		void me.offsetWidth;
		me.className = 'pk';
	};
	go(tb.rows[1].cells[1]);
	tb.addEventListener('click', e => {
		const c = e.target.closest('td');
		if (c) go(c);
	});
	const key = e => {
		const m = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
		if (!m) return;
		e.preventDefault();
		const y = nm.textContent.slice(1) - 1 + m[0],
			x = 'ABCDE'.indexOf(nm.textContent[0]) + 1 + m[1],
			c = tb.rows[y]?.cells[x];
		if (c && x) {
			go(c);
			c.scrollIntoView({ block: 'nearest', inline: 'nearest' });
		}
	};
	d.addEventListener('keydown', key);
	const out = () => {
		document.title = t0;
		document.documentElement.style.overflow = '';
		d.remove();
		BOT.calm();
		BOT.say(BOT.tr('That was close', 'Por los pelos'), 2200);
	};
	d.addEventListener('close', out, { once: true });
	d.querySelector('button').onclick = () => d.close();
};
/* text size, for the whole page: the line you are reading stays where it is */
let textUp = 0;
const SIZE = (R, by9) => {
	const was = textUp;
	textUp = Math.max(-1, Math.min(4, by9 === 'reset' ? 0 : textUp + by9));
	const same = was === textUp,
		mid = innerHeight * 0.35,
		el = [...document.querySelectorAll('main p,main li,main h2,main h3')].find(e => {
			const q = e.getBoundingClientRect();
			return q.height && q.bottom > mid;
		}),
		y = el?.getBoundingClientRect().top;
	document.documentElement.style.setProperty('--tz', 1 + textUp * 0.09);
	document.documentElement.classList.toggle('tz', !!textUp);
	if (el) scrollBy({ top: el.getBoundingClientRect().top - y, behavior: 'instant' });
	if (!same) BOT.trick(by9 === 'reset' || by9 < 0 ? 'squash' : 'jump');
	dispatchEvent(new Event('resize'));
	return same;
};
export const POWER = c => {
	if (/^\s*(?:no leo nada|no veo nada|mas grande|más grande)/i.test(c.text) && !state.es) state.es = true;
	const q =
			' ' +
			norm(c.text)
				.replace(/[’']/g, '')
				.replace(/[^a-z0-9ñ ]/g, ' ')
				.replace(/ +/g, ' ')
				.trim() +
			' ',
		k = c.w.length;
	if (k > 12) return null;
	const t = r => r.test(q);
	if (
		t(
			/ (?:my |the |mi |el |la )?(?:boss|manager|jefe|jefa) (?:is |esta )?(?:coming|here|around|behind|watching|walking|viene|detras|mirando|llega|aqui|entra\w*)|(?:viene|llega|que viene|ahi viene|esta|entra) (?:mi|el|la) (?:jefe|jefa)|boss mode|boss key|modo jefe|look busy|hide this|parecer que trabajo|haz que trabajo|disimula|pretend (?:im|i am) working|act natural/,
		) &&
		!t(/ (?:his|su) (?:boss|jefe) /)
	)
		return {
			k: 'boss',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L('Act natural. I’m the one with my eyes shut.', 'Tú disimula. Yo soy el que tiene los ojos cerrados.'),
			act: () => {
				setTimeout(BOSS, calm.matches ? 0 : 650);
			},
			next: () => [L('my boss is coming', 'que viene mi jefe'), L('what does he do now?', '¿qué hace ahora?')],
		};
	const big =
			(!t(/ (?:dpr|logo|big letters|letras grandes) /) &&
				t(/ (?:text|font|letters?|letra|letras|texto|fuente|print|size) /) &&
				t(
					/ (?:bigger|larger|increase|too small|tiny|small|cant read|zoom|mas grande\w*|grande|aumenta\w*|sube|pequen\w*|no (?:la |lo |las )?(?:veo|leo)|diminut\w*|enlarge) /,
				)) ||
			t(
				/ (?:i )?(?:cant|cannot|can hardly|can barely) (?:read|see) (?:this|it|anything|the text) | no (?:lo |la |se )?(?:leo|veo|ve|lee) (?:nada|bien|el texto|la letra) | i need (?:my )?glasses | necesito (?:las |mis )?gafas /,
			),
		less =
			t(/ (?:text|font|letters?|letra|letras|texto|fuente|size) /) &&
			t(/ (?:smaller|too big|too large|reduce|mas pequen\w*|demasiado grande|baja|decrease) /),
		norm1 = t(/ (?:text|font|letra|texto) /) && t(/ (?:normal|reset|original|back|como estaba) /),
		again =
			state.lastK === 'tsize' &&
			k < 5 &&
			(t(/ (?:more|bigger|again|mas|otra vez|sigue|a bit more|un poco mas) /) ? 1 : t(/ (?:less|smaller|menos|too much|demasiado) /) ? -1 : 0);
	if ((big || less || norm1 || again) && !t(/ (?:he|his|projects?|logo|yourself|you bigger|dpr|biggest|small company) /)) {
		const s = norm1 ? 'reset' : again || (less ? -1 : 1),
			say = same =>
				same
					? s > 0
						? L('That’s as far as I can lift it.', 'Ya no puedo levantarla más.')
						: L('Any smaller and only I could read it.', 'Más pequeña y solo la leería yo.')
					: s === 'reset'
						? L('Back to normal.', 'Como estaba.')
						: s > 0
							? L('Up a size, on the whole page. Say “more” if you need it.', 'Un punto más grande, en toda la página. Dime «más» si hace falta.')
							: L('Down a size.', 'Un punto más pequeña.');
		const n = SIZE(null, s);
		return {
			k: 'tsize',
			keep: 1,
			topic: undefined,
			src: 'none',
			step: [L('resize', 'ajustar'), L('text', 'texto'), Math.round((1 + textUp * 0.09) * 100) + ' %'],
			tell: say(n),
			next: () => [L('more', 'más'), L('text back to normal', 'la letra como estaba')],
		};
	}
	return null;
};
