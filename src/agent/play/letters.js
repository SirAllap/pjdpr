import { L } from '../language/language.js';
import { close, open } from '../pane/answer.js';
import { pane, stat, wait } from '../pane/session.js';
import { take } from '../pane/thinking.js';
import { BOT } from '../../mascot/mascot.js';
import { $, calm } from '../../page/dom.js';
import { state } from '../state.js';

/* the letters become whatever emoji you send, or tonight's moon */
export const EMOJI = t => {
	const s = t.trim();
	// eslint-disable-next-line no-misleading-character-class -- every joiner on its own, on purpose
	if (!s || !/^[\p{Extended_Pictographic}\p{Emoji_Modifier}\p{Regional_Indicator}\u200d\ufe0f\u20e3\s]+$/u.test(s)) return null;
	const g = globalThis.Intl?.Segmenter ? [...new Intl.Segmenter().segment(s.replace(/\s/g, ''))].map(x => x.segment) : [[...s][0]];
	return g[0];
};
export const toLetters = id => async R => {
	close();
	scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' });
	await wait(scrollY > 200 ? 800 : 120);
	dispatchEvent(new CustomEvent('pour', { detail: id }));
};
export const LASTS = [];
/* one minute, and it really lasts one: the letters become an hourglass while the lines pass */
export const MINUTE = async R => {
	const id = state.run,
		lead = $('#top .lead'),
		was = lead.innerHTML,
		ok = () => {
			if (id !== state.run) throw 0;
		},
		LN = [
			L(
				'He is a full-stack Software Engineer at Smith.ai: Python and Django behind, TypeScript and Vue in front.',
				'Es Software Engineer full-stack en Smith.ai: Python y Django por detrás, TypeScript y Vue por delante.',
			),
			L(
				"Before that he was TRIGO's only developer, backend and frontend, for 1 year and 4 months.",
				'Antes fue el único desarrollador de TRIGO, backend y frontend, durante 1 año y 4 meses.',
			),
			L('Home turf: Python, Django, React, PostgreSQL and Docker.', 'Su terreno: Python, Django, React, PostgreSQL y Docker.'),
			L(
				'He built agentglass, one window for every coding agent, and works in it every day.',
				'Hizo agentglass, una ventana para todos los agentes de código, y trabaja con ella a diario.',
			),
			L(
				'He is building Alavera, a card game played live. About 140,000 lines so far.',
				'Está haciendo Alavera, un juego de cartas en directo. Van unas 140.000 líneas.',
			),
			L('He lives in Seville, works remotely, and speaks Spanish and English.', 'Vive en Sevilla, trabaja en remoto y habla español e inglés.'),
		],
		END = L('If you only remember one thing about him, make it th', 'Si solo te quedas con una cosa de él, que sea est');
	close();
	scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' });
	await wait(scrollY > 200 ? 800 : 200);
	ok();
	lead.style.minHeight = lead.offsetHeight + 'px';
	pane.classList.add('tour');
	const fade = t => {
		lead.textContent = t;
		if (!calm.matches)
			lead.animate(
				[
					{ opacity: 0, transform: 'translateY(6px)' },
					{ opacity: 1, transform: 'none' },
				],
				{ duration: 320, easing: 'ease-out' },
			);
	};
	try {
		const t0 = performance.now(),
			MIN = (window.__min || 60) * 1000;
		let k = -1,
			s0 = -1;
		for (;;) {
			const t = performance.now() - t0,
				f = t / MIN;
			if (f >= 1) break;
			const s = Math.ceil((MIN - t) / 1000);
			if (s !== s0) {
				s0 = s;
				stat.textContent = `0:${String(Math.min(59, s)).padStart(2, '0')}  ${L('one minute with David', 'un minuto con David')}`;
				dispatchEvent(new CustomEvent('glass', { detail: f }));
			}
			const i = Math.min(LN.length, Math.floor(f * 6.55));
			if (i !== k && i < LN.length) {
				k = i;
				fade(LN[i]);
			} else if (i === LN.length) {
				k = i;
				lead.textContent = END.slice(0, Math.ceil(END.length * Math.min(1, (f * 6.55 - 6) / 0.5)));
			}
			await wait(60);
			ok();
			if (performance.now() - t0 > 900 && scrollY > innerHeight * 0.35) {
				state.driving = true;
				take();
				throw 0;
			}
		}
		dispatchEvent(new CustomEvent('glass', { detail: 1 }));
		stat.textContent = '0:00';
		BOT.say(L('Time.', 'Tiempo.'), 2200);
		await wait(1900);
		ok();
	} finally {
		pane.classList.remove('tour');
		dispatchEvent(new CustomEvent('glass', { detail: null }));
		lead.innerHTML = was;
		lead.style.minHeight = '';
		if (!calm.matches) lead.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400 });
	}
	open();
	R.tell(L('That was one minute, to the second. If you have another:', 'Un minuto, clavado. Si tienes otro:'));
};
export const MOONNOW = () => {
	const f = ((((Date.now() / 864e5 - 10962.7597) / 29.530588853) % 1) + 1) % 1,
		lit = Math.round((1 - Math.cos(f * 2 * Math.PI)) * 50),
		i = Math.floor(f * 8 + 0.5) % 8;
	window.MOON = { f };
	return {
		lit,
		name: [
			L('New moon', 'Luna nueva'),
			L('Waxing crescent', 'Luna creciente'),
			L('First quarter', 'Cuarto creciente'),
			L('Waxing gibbous', 'Gibosa creciente'),
			L('Full moon', 'Luna llena'),
			L('Waning gibbous', 'Gibosa menguante'),
			L('Last quarter', 'Cuarto menguante'),
			L('Waning crescent', 'Luna menguante'),
		][i],
	};
};
