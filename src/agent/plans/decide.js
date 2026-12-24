import { evidence, techIn } from '../knowledge/evidence.js';
import { F } from '../knowledge/notes.js';
import { by } from '../knowledge/projects.js';
import { X } from '../language/known-words.js';
import { L, list } from '../language/language.js';
import { find } from '../language/mentions.js';
import { spell, words } from '../language/spelling.js';
import { PROJ, T, follow } from '../memory.js';
import { ASPECT, aspect } from './aspects.js';
import { intro1, jobPlan, stackPlan } from './basics.js';
import { I, Q } from './intents.js';
import { LISTS } from './sets.js';
import { state } from '../state.js';

/* ---- decide ---- */
export const read1 = text => {
	const raw = words(text),
		fixed = raw.map((w, i) => spell(w, !i, text)),
		n = ' ' + fixed.join(' ') + ' ',
		changed = raw.map((w, i) => [w, fixed[i]]).filter(([a, b]) => a !== b);
	const tech = techIn(text + ' ' + fixed.join(' ')).filter(t => !(t === 'REST APIs' && !/ apis? /.test(n))),
		named = find(n);
	const left = (n, s) => {
		const r = new RegExp('^(?:' + s + ')$');
		return n
			.trim()
			.split(' ')
			.filter(w => !r.test(w)).length;
	};
	const refers =
		X('it|its|that|this|one|there|then|those|them|su|sus|ese|esa|eso|este|esto|lo|la|alli|ahi').test(n) || /^ (?:and|y|but|pero|so) /.test(n);
	return { text, raw, w: fixed, n, changed, tech, named, left, refers, d: named[0] || (refers || fixed.length < 4 ? state.topic : null) };
};
export const byRules = c => {
	const { n, named } = c;
	if (
		(!named.length && c.w.length < 9 && /\b(?:Go|GO|golang|Golang)\b(?! to| ahead| on| back)/.test(c.text)) ||
		(!named.length && /(?:know|knows|use|used|about|sabe|usa|usado) (?:go|golang) $/.test(n))
	)
		return {
			step: [L('search', 'buscar'), 'Go', '0'],
			topic: null,
			tell: L("Go isn't in his work. The closest is Python.", 'Go no aparece en su trabajo. Lo más cercano es Python.'),
			next: () => [L('how long with Python?', '¿cuánto tiempo con Python?'), L('what programming languages?', '¿qué lenguajes de programación?')],
		};
	if (
		(!named.length &&
			/^ (?:and |so )?(?:what does (?:he|david) do|what is his (?:current )?job|que hace david)(?: now| today| for (?:a )?(?:living|work)| ahora)? $/.test(
				n,
			)) ||
		(!named.length && /^ (?:y )?que hace(?: ahora)? $/.test(n) && !(state.topic && PROJ(state.topic)))
	)
		return jobPlan(by.smith);
	if (named.length > 1 && X('vs|versus|compare|compara|comparar|comparame|against|contra|difference|diferencia|between|entre|or|o').test(n))
		return null;
	// the person, not the thing: "for recruiters", "as a recruiter"
	for (const [k, t, f] of I)
		if (t(n, c)) {
			const p = f(n, c);
			if (p) return { ...p, k };
		}
	let d = named[0];
	if (!d && state.topic && !c.tech.length) {
		const hit = ASPECT.find(([, r]) => r.test(n)),
			group =
				X('projects|proyectos|tools|herramientas|plugins|jobs|trabajos|companies|empresas').test(n) && !X('it|that|there|eso|ese|esa|alli').test(n);
		if (
			(hit && !group && (c.refers || c.w.length < 4 || (PROJ(state.topic) && c.w.length < 8 && !/ (he|his|him|david) /.test(n)))) ||
			(hit && / (he|did|was|estuvo|hacia|hizo) /.test(n) && state.topic.type === 'job' && c.w.length < 8)
		)
			d = state.topic;
	}
	if (
		!d &&
		state.topic?.type === 'job' &&
		/^ (?:and |y )?(?:what did he do|what does he do there|que hace alli|que hacia|que hizo|what was he doing|why did he leave|por que lo dejo|por que se fue|was it remote|was he|estaba) /.test(
			n,
		)
	)
		d = state.topic;
	if (!d && state.topic && c.w.length < 3 && Q.why.test(n)) d = state.topic;
	if (d) {
		if (X('before|antes|previous|anterior|after|despues|next').test(n) && !named.length) return null;
		if (X('something like|algo como|similar|parecid[oa]|like it|related|alternatives?').test(n) && !/ (?:did|does) he /.test(n)) return null;
		if (d.type === 'job' && F[d.id]?.co && !/ he /.test(n) && / (?:what|que) (?:is|es|does|hace|kind) /.test(n)) return jobPlan(d, T(F[d.id].co));
		if (PROJ(d) && Q.why.test(n) && X('private|privado').test(n))
			return {
				go: [d],
				topic: d,
				src: 'none',
				tell: d.priv
					? L(`It is private for now. My notes don't say why.`, `Es privado por ahora. Mis notas no dicen por qué.`)
					: L(`It isn't: the code is public.`, `No lo es: el código es público.`),
				next: () => follow(d),
			};
		if (d.id === 'oxygen' && X('project|proyectos?').test(n))
			return {
				go: [by.miranda],
				topic: by.miranda,
				tell: L('From his course at Oxygen:', 'De su curso en Oxygen:'),
				chips: [by.miranda, by.photos, by.shop],
				next: () => [L('what did he do at oxygen?', '¿qué hizo en oxygen?')],
			};
		if (d.id === 'reboot' && X('project|proyectos?').test(n))
			return {
				go: [by.peekbeats],
				topic: by.peekbeats,
				tell: L('From the bootcamp:', 'Del bootcamp:'),
				chips: [by.peekbeats, by.frogger],
				next: () => [L('what did he learn there?', '¿qué aprendió allí?')],
			};
		if (
			d.type === 'job' &&
			/ (?:what|que) (?:\S+ )?(?:did|does|do|was|is|hace|hacia|hizo|hacer) /.test(n) &&
			!X('use|used|uses|usaba|usa|uso|stack|tech\\w*|learn\\w*|think|title|role|company|like|happen|is \\w+').test(n)
		)
			return jobPlan(d);
		if (c.tech.length && d.type !== 'fact' && X('use|used|uses|usa|usaba|with|con|have|tiene|does|did|why|por que').test(n) && !Q.why.test(n)) {
			const y = c.tech.filter(t => d.stack.includes(t)),
				no = c.tech.filter(t => !d.stack.includes(t));
			return {
				go: [d],
				terms: y,
				topic: d,
				tell: y.length
					? L(`Yes. ${d.name} uses ${list(y)}.`, `Sí. ${d.name} usa ${list(y)}.`) +
						(no.length ? L(` I don't see ${list(no)}.`, ` No veo ${list(no)}.`) : '')
					: L(
							`I don't see ${list(no)} in ${d.name}. What it lists is ${list(d.stack)}.`,
							`No veo ${list(no)} en ${d.name}. Lo que figura es ${list(d.stack)}.`,
						),
				next: () => [...(evidence(c.tech[0]).length ? [L(`where does he use ${c.tech[0]}?`, `¿dónde usa ${c.tech[0]}?`)] : []), ...follow(d, 2)],
			};
		}
		if (d.id === 'keyboard' && X('qmk|zmk|vial|firmware|software').test(n)) return stackPlan(d);
		if (
			X('codex|gemini|opencode|claude|copilot|antigravity').test(n) &&
			X('work|works|with|support|supports|funciona|con|soporta').test(n) &&
			{ agentglass: 1, swapkin: 1 }[d.id]
		)
			return aspect(d, d.id === 'swapkin' ? 'plat' : 'who', c);
		for (const [a, r] of ASPECT)
			if (r.test(n)) {
				if (
					((a === 'open' || a === 'name') && d.type === 'job') ||
					(a === 'co' && d.type !== 'job') ||
					(a === 'stack' && d.id === 'keyboard' && !X('vial|layout|software|firmware|qmk|zmk|configur\\w+|programa').test(n))
				)
					continue;
				const p = aspect(d, a, c);
				if (p) return { ...p, k: d.id + '.' + a };
			}
		if (named.length) return d.type === 'job' ? jobPlan(d) : intro1(d);
	}
	if (c.w.length < 3 && /^ (?:why|how|when|where|who|por que|como|cuando|donde|quien|what|que) $/.test(n) && !state.topic)
		return {
			tell: L('Happy to answer. About what: a job, a project or David himself?', 'Encantado, ¿sobre qué: un trabajo, un proyecto o el propio David?'),
			next: () => [L('who is he?', '¿quién es?'), L('his job now', 'su trabajo actual'), L('what can you do?', '¿qué puedes hacer?')],
		};
	if (!named.length && !(c.tech.length && !/ (hyprland|qml) /.test(n)))
		for (const [r, e, s, ids] of LISTS)
			if (r.test(n) && !X('how many|cuantos|cuantas|count').test(n)) {
				const ds = ids.map(i => by[i]);
				return {
					k: 'list',
					go: ds.slice(0, 1),
					step: [L('filter', 'filtrar'), L('projects', 'proyectos'), String(ds.length)],
					tell: L(e, s),
					chips: ds,
					topic: ds[0],
					next: () => [L(`what is ${ds[0].name}?`, `¿qué es ${ds[0].name}?`), L('which one is best?', '¿cuál es el mejor?')],
				};
			}
	if (c.tech.length && Q.why.test(n) && evidence(c.tech[0]).length) {
		const t = c.tech[0],
			ev = evidence(t);
		return {
			go: ev.slice(0, 1),
			terms: [t],
			src: 'none',
			tell: [
				L(
					`He hasn't written down why he picks ${t}. Where he uses it, I do know:`,
					`No ha dejado escrito por qué elige ${t}. Dónde lo usa sí lo sé:`,
				),
			],
			chips: ev,
			next: () => [L(`how long with ${t}?`, `¿cuánto tiempo con ${t}?`)],
		};
	}
	return null;
};
/* two questions in one breath */
