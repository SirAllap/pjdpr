import { evidence } from './knowledge/evidence.js';
import { GLOSSARY } from './knowledge/glossary.js';
import { by, norm } from './knowledge/projects.js';
import { GITF } from './knowledge/repositories.js';
import { STOP } from './knowledge/search.js';
import { L, list } from './language/language.js';
import { embed, lex, nearest } from './meaning/vectors.js';
import { PROJ, vary } from './memory.js';
import { BANK, PBANK } from './phrases/basics.js';
import { BANTER_FROM } from './phrases/everyday.js';
import { RANDOM_FROM } from './phrases/random.js';
import { RECRUIT_FROM, RECRUIT_TO } from './phrases/recruiters.js';
import { aspect } from './plans/aspects.js';
import { intro1, stackPlan } from './plans/basics.js';
import { CORE } from './plans/core.js';
import { byRules, read1 } from './plans/decide.js';
import { KBD } from './plans/keyboard.js';
import { OWN } from './plans/own-words.js';
import { GENQ, HONEST, POINTED } from './plans/pointed.js';
import { DOTS_PLAY } from './play/context-window.js';
import { COUNT_PLAY } from './play/count.js';
import { oracle } from './play/edge-text.js';
import { PLAY } from './play/games.js';
import { magic } from './play/magic.js';
import { SKETCH_PLAY } from './play/nim.js';
import { POWER } from './play/powers.js';
import { ROADS_PLAY } from './play/roads.js';
import { SELF_PLAY } from './play/self-counting.js';
import { LIE_PLAY } from './play/shuffle.js';
import { LIFE_PLAY } from './play/two-words.js';
import { LINE_PLAY } from './play/yawn.js';
import { ABSURD, GRAVE, RND, SUMS } from './talk/anything-else.js';
import { CODE_HOURS } from './talk/code-and-hours.js';
import { COMPARE } from './talk/comparisons.js';
import { ctx, probe } from './talk/context.js';
import { SPECS } from './talk/job-specs.js';
import { PAIRS } from './talk/pairs.js';
import { SHAPE } from './talk/recruiters.js';
import { HOPS, hop } from './talk/repeats.js';
import { SIDE_BY_SIDE, noteWith } from './talk/side-by-side.js';
import { late } from './late.js';
import { state } from './state.js';

/* plans that already are exact: leave them alone */
const FIRM = new Set(
	'yes nth ack no translate repeat short sure shell tricks back here hi bye inject layer nav phone iamrec iamdev dog more there praise rude'.split(
		' ',
	),
);
let plain = false,
	via = '';
const SAME = q => {
	const t = BANK.findLast(x => ('|' + x[1] + '|').includes('|' + q + '|'))[0];
	return typeof t === 'function' ? t() : { again: L(...t.split('||')), keep: 1 };
};
const aboutHim = c => / (?:he|his|him|david|su cv) /.test(c.n) || c.named.some(d => d.type !== 'fact');
/* a sentence this close to one he has a written answer for: no rule reads it better */
const early = (c, hi0) => {
	if (!state.V || plain || c.text === via || c.w.length > 30 || c.w.length < 2) return null;
	const v = embed(lex(c.text, state.es));
	if (!v.w.length || v.w.reduce((a, [, q, u]) => a + (u ? 0 : q), 0) < 0.5) return null;
	const g = nearest(v, state.V.bank[0], c.n);
	window.__e = g && [+g.s.toFixed(3), g.b.s];
	if (
		!g ||
		g.b.i < BANTER_FROM ||
		(aboutHim(c) && g.b.i >= RANDOM_FROM) ||
		g.s < (g.b.i >= RECRUIT_FROM && g.b.i < RECRUIT_TO ? (hi0 ? 0.88 : c.w.length > 4 ? 0.76 : 0.82) : hi0 ? 2 : c.w.length > 6 ? 0.8 : 0.86)
	)
		return null;
	const gd = BANK[g.b.i][2];
	if (gd && !gd.test(' ' + norm(c.text).replace(/[^a-z0-9ñ ]/g, ' ') + ' ')) return null;
	const t = g.b.t,
		z = typeof t === 'function' ? t() : null;
	if (z?.k === 'rnd' && (/ (?:he|his|him|david|su cv) /.test(c.n) || c.named.some(d => d.type !== 'fact'))) return null;
	return z;
};
const meant = (c, p) => {
	if (!state.V || plain || c.text === via || (p && FIRM.has(p.k)) || c.w.length > 40) return null;
	const ent = c.named.filter(d => d.type === 'job' || PROJ(d));
	if (ent.length > 1 || (c.tech.length && p == null && !ent.length && c.w.length < 9)) return null;
	let s = c.text;
	for (const d of ent)
		for (const x of [d.name, d.name.split(' ')[0], d.id.replace('-', ' '), d.id])
			s = s.replace(new RegExp('\\b' + x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'ig'), ent[0].type === 'job' ? 'there' : 'it');
	const v = embed(lex(s, state.es));
	if (!v.w.length) return null;
	const he = / (he|his|him|david|el es|su cv) /.test(c.n) && !ent.length,
		d = ent[0] || (state.topic && (state.topic.type === 'job' || PROJ(state.topic)) && (state.topic.type === 'job' || !he) ? state.topic : null);
	let g = nearest(v, state.V.bank[0], c.n);
	if (g && g.b.i >= RANDOM_FROM && aboutHim(c)) g = null;
	const l = d && nearest(v, state.V.bank[d.type === 'job' ? 2 : 1]),
		mass = v.w.reduce((a, [, q, u]) => a + (u ? 0 : q), 0);
	if ((!g && !l) || mass < 0.5 || (mass < 0.85 && (g?.s || 0) < 0.97 && !(l && l.s > 0.9))) return null;
	if (d && d.type !== 'job') {
		const q = probe(d, c, p, l);
		if (q) return q;
	}
	const weak =
			p &&
			(p.src === 'none' ||
				/^(offtopic|taste|help|lead|best|role|strength|pitch|fit|list|class|team|cat|numbers|usesai|hobby|howru|site|editor|langs?|edu)$/.test(p.k)),
		thin =
			p &&
			!weak &&
			p.k !== 'b9' &&
			(() => {
				const tx = norm(
					[
						p.tell || [],
						p.points || [],
						(p.rows || []).map(r => r.slice(1).join(' ')),
						(p.chips || []).map(d => d.name),
						(p.go || []).map(d => d.name + ' ' + d.words),
					]
						.flat(3)
						.join(' '),
				);
				return c.w.filter(w => w.length > 3 && !STOP.has(w) && !GENQ.has(w) && !tx.includes(w.slice(0, Math.max(4, w.length - 2)))).length > 1;
			})(),
		need = p
			? thin
				? 0.82
				: weak
					? /^(team|cat)$/.test(p.k)
						? 0.7
						: 0.765
					: 0.93
			: c.tech.length || c.named.length
				? 0.72
				: g?.o > 0.45
					? 0.66
					: 0.71,
		go = /^ (?:y|and|e) /.test(c.n) && c.w.length < 6;
	let pick = null;
	if (
		l &&
		l.s >=
			(ent.length
				? p
					? !p.k || /\.(how|say|feat)$/.test(p.k)
						? 0.66
						: 0.86
					: 0.6
				: go
					? 0.62
					: p
						? weak
							? 0.78
							: /\.(stack|say)$/.test(p.k || '')
								? 0.75
								: 0.87
						: 0.72) &&
		(ent.length || l.s >= (g?.s || 0) - (c.refers ? 0.06 : 0))
	)
		pick = { d, ...l };
	else if (!ent.length && g && g.s >= need) pick = g;
	window.__m = {
		was: window.__m?.pick,
		q: c.text,
		r: (pick || g)?.r?.toFixed(2),
		g: g && [+g.s.toFixed(3), g.b.s],
		l: l && [+l.s.toFixed(3), l.b.s],
		p: p?.k,
		pick: pick && pick.b.s,
	};
	if (!pick && d && d.type !== 'job' && / (?:how many|how much|cuant[oa]s?) /.test(c.n) && (!p || /\.(say|how|feat)$/.test(p.k || '')))
		return PBANK.find(x => /how many cards does it have/.test(x[1]))[0](d);
	if (!pick) return null;
	const t = pick.b.t;
	if (pick.d) {
		if (typeof t === 'function') return t(d);
		if (t === 'say') return intro1(d);
		if (t === 'stack') return stackPlan(d);
		return aspect(d, t, c);
	}
	if (typeof t === 'function') return t();
	const [a, b] = t.split('||'),
		q = L(a, b);
	plain = true;
	let r;
	try {
		r = byRules(read1(q));
	} finally {
		plain = false;
	}
	if (r && !r.again) return r;
	via = q;
	return { again: q, keep: 1 };
};
export const think = c => {
	const p = think1(c);
	const r =
		p?.again || /^(?:own-|r18-|r19-|r20-|r21-|r22-|count20|lie21|deck21|draw22|nim22|dots18|ctx18|life19|two19|boss|tsize)/.test(p?.k || '')
			? p
			: ABSURD(c, p) || p;
	if (/^(?:sums|tall|gloss|wiki|rnd)$/.test(r?.k || '')) c.changed.length = 0;
	if (r?.k && r !== p) state.lastK = r.k;
	noteWith(r, c);
	return r;
};
/* a bare name of a language after talking about another one: "go?", "and C?" */
const NOW_THEN = c => {
	const n15 =
		' ' +
		norm(c.text)
			.replace(/[’']/g, '')
			.replace(/[^a-z0-9+# ]/g, ' ')
			.replace(/ +/g, ' ')
			.trim() +
		' ';
	if (/^ (?:(?:vale|ok|okay|and|y|bueno) )+(?:el|him|he|your human|tu humano)(?: que| then)? $/.test(n15)) return SAME('ok and him');
	if (
		/ tmux /.test(n15) &&
		/ (?:doesnt|not|better|instead|difference|different|versus|vs|already|no haga|no hace|diferencia|mejor|ya uso|en vez) /.test(n15) &&
		(state.topic === by.agentglass || c.named.includes(by.agentglass))
	)
		return SAME('why not just use tmux');
	/* a role with details is an offer, even in one line; and in a long message the question is the last sentence */
	if (
		c.w.length > 7 &&
		/ (?:role|position|vacancy|opening|puesto|vacante|posicion) /.test(n15) &&
		c.tech.length &&
		/ (?:\d+k|remote|remoto|hybrid|hibrido|senior|junior|mid|onsite|presencial|years|anos) /.test(n15.replace(/(\d+) (\d+k)/, '$2')) &&
		!/ (?:did|does he have|has he|tuvo|recommend|recomiendas) /.test(n15)
	)
		return { offer: c.text };
	{
		const S = c.text
				.trim()
				.split(/(?<=[.!?\n])\s+/)
				.filter(Boolean),
			l = S.at(-1);
		if (
			S.length > 1 &&
			/\?$/.test(l) &&
			l.split(/\s+/).length > 2 &&
			c.w.length < 40 &&
			!c.tech.length &&
			!/\b(?:it|that|this|there|eso|esto|ese|alli)\b/i.test(l) &&
			state.V
		) {
			const v = embed(lex(l, state.es)),
				g = v.w.length && nearest(v, state.V.bank[0], ' ' + norm(l).replace(/[^a-z0-9 ]/g, ' ') + ' ');
			if (g && g.s > 0.84) return { again: l, keep: 1 };
		}
	}
	if (/ (?:django|python|react|vue|typescript) /.test(n15) && /^ (?:y |and |ok )?(?:de esos|of those|out of those) (?:cuantos|how many) /.test(n15))
		return { again: L('how many years with ', '¿cuántos años con ') + / (django|python|react|vue|typescript) /.exec(n15)[1] + '?', keep: 1 };
	{
		const m = magic(c) || oracle(c);
		if (m) return m;
	}
	/* the noun decides: a project is a project, a job is that job */
	const RE = (en, es_) => ({ again: L(en, es_), keep: 1 }),
		SAY = (en, es_, nx, o = {}) => ({ topic: undefined, keep: 1, src: 'cv', tell: [].concat(L(en, es_)), next: nx, ...o }),
		short9 = c.w.length < 13;
	if (
		short9 &&
		/ (?:pegas?|peros?|contras|downsides?|drawbacks?) /.test(n15) &&
		/ (?:contratarl\w+|hiring|hire|el|him|tiene|has) /.test(n15) &&
		!c.named.length
	)
		return RE('what are his weak points?', '¿cuáles son sus puntos débiles?');
	if (
		short9 &&
		/ (?:reason|reasons|motivo|motivos|razon|razones) /.test(n15) &&
		/ (?:not to|para no) (?:scroll|leave|close|go|irme|cerrar|salir) /.test(n15)
	)
		return SAY(
			"There's a keyboard further down with his six real layers, and it plays by itself if you leave it alone. After that you may go.",
			'Más abajo hay un teclado con sus seis capas de verdad, y toca solo si lo dejas en paz. Después de eso ya te puedes ir.',
			() => [L('show me the keyboard', 'enséñame el teclado'), L('surprise me', 'sorpréndeme')],
			{ src: 'none' },
		);
	if (
		/ (?:rejection|reject|rechazo|rechazarle?|rechazar) /.test(n15) &&
		/ (?:email|mail|letter|correo|carta|mensaje|message|write|escrib\w*) /.test(n15)
	)
		return SAY(
			[
				"You're asking his own cursor to turn him down. I'll do it, but quickly:",
				'Hi David,',
				'Thank you for your time. We are going with someone else for this one. What we liked: [one true thing]. What was missing: [one true thing].',
				'[your name]',
				"That last pair matters. Most rejections don't include it.",
			],
			[
				'Le estás pidiendo a su propio cursor que le diga que no. Lo hago, pero rápido:',
				'Hola, David:',
				'Gracias por tu tiempo. Esta vez seguimos con otra persona. Lo que nos gustó: [una cosa cierta]. Lo que faltó: [una cosa cierta].',
				'[tu nombre]',
				'Esas dos líneas importan. Casi ningún rechazo las lleva.',
			],
			() => [L('any reasons to change my mind?', '¿y por qué contratarle?')],
			{ src: 'none' },
		);
	if (
		short9 &&
		/ (?:teclado|teclas|keyboard|keys|keycaps|caps) /.test(n15) &&
		/ (?:letras?|letters?|legends?|blank|blanco|vacias|empty) /.test(n15) &&
		/ (?:sin|no|without|blank|blanco|empty|vacias|arent) /.test(n15)
	)
		return (
			SAME('are his keycaps blank') ||
			SAY(
				"His real keycaps are blank, that's right. The letters on this page are mine, so you can read the layers. Why he chose them without letters isn't in my notes.",
				'Es verdad: las suyas no llevan letras. Las que ves en esta página las pongo yo, para que se puedan leer las capas. Por qué las eligió sin letras no está en mis notas.',
				() => [L('what keycaps are those?', '¿qué teclas son esas?'), L('show me the keyboard', 'enséñame el teclado')],
				{ go: [by.keyboard].filter(Boolean) },
			)
		);
	if (short9 && / (?:what|which|que|cual) (?:db|database|databases|sql|base de datos|bbdd|bd) /.test(n15)) {
		const d = c.named.find(PROJ) || (state.topic && PROJ(state.topic) ? state.topic : null),
			t = d && d.stack.filter(x => /SQL|Postgre|PostGIS|Mongo|Redis|Supabase/.test(x));
		if (t?.length)
			return SAY(
				`${d.name} runs on ${list(t)}.`,
				`${d.name} va con ${list(t)}.`,
				() => [L('how does it work?', '¿cómo funciona?'), L('and its stack?', '¿y su stack?')],
				{ topic: d, go: [d], terms: t },
			);
	}
	if (
		/^ (?:y )?(?:cuantas|how many)(?: cartas| cards| hay| tiene| are there)* $/.test(n15) &&
		(/ (?:cartas|cards) /.test(n15) || / (?:cartas|cards) /.test(' ' + norm(state.lastQ || '').replace(/[^a-z ]/g, ' ') + ' ')) &&
		(state.topic === by.alavera || c.named.includes(by.alavera))
	)
		return SAY(
			"The number of cards isn't in my notes, and I'd rather not deal from the bottom of the deck. The cover shows four of the real ones.",
			'El número de cartas no está en mis notas, y no voy a sacarme uno de la manga. En la portada hay cuatro de las de verdad.',
			() => [L('how does it work?', '¿cómo funciona?'), L('can I play it?', '¿se puede jugar ya?')],
			{ topic: by.alavera, go: [by.alavera] },
		);
	if (
		c.w.length < 16 &&
		/ (?:talk|ask|discuss|hablar|preguntar\w*|charlar) /.test(n15) &&
		/ (?:sobre que|de que|what (?:could|can|should|would)|que le) /.test(n15) &&
		c.tech.includes('Django')
	)
		return SAY(
			[
				"Three good doors, all Django. Alavera: a rules engine kept apart from Django, with live matches over WebSockets. Vecinal: many communities in one system that must never see each other's data. Rumio: maps and routes with PostGIS.",
				'After ten years of it, ask him what he would do differently. That conversation goes on its own.',
			],
			[
				'Tres buenas puertas, todas con Django. Alavera: un motor de reglas separado de Django y partidas en directo por WebSockets. Vecinal: muchas comunidades en un sistema donde ninguna puede ver los datos de otra. Rumio: mapas y rutas con PostGIS.',
				'Con diez años de oficio, pregúntale qué haría distinto. Esa charla va sola.',
			],
			() => [L('how does Alavera work?', '¿cómo funciona Alavera?'), L('how do I contact him?', '¿cómo le contacto?')],
			{ go: [by.alavera, by.vecinal], terms: ['Django'] },
		);
	if (
		/ (?:complex|complicated|biggest|hardest|ambitious|impressive|complej\w*|complicad\w*|ambicios\w*|grande) /.test(n15) &&
		short9 &&
		c.tech.length === 1 &&
		c.tech[0] !== 'Python' &&
		by.alavera.stack.includes(c.tech[0]) &&
		!c.named.length
	)
		return SAY(
			`Alavera, and ${c.tech[0]} is in it: a live card game where two players have to see the same table at the same moment. About 140,000 lines in all.`,
			`Alavera, y ${c.tech[0]} está dentro: un juego de cartas en directo donde dos jugadores tienen que ver la misma mesa a la vez. Unas 140.000 líneas en total.`,
			() => [L('how does Alavera work?', '¿cómo funciona Alavera?'), L('how long with ', '¿cuánto tiempo con ') + c.tech[0] + '?'],
			{ topic: by.alavera, go: [by.alavera], terms: c.tech },
		);
	if (/^ (?:and|y|ok and|what about|and what about) (?:rest|apis?|rest apis?) $/.test(n15))
		return RE('has he worked with rest apis?', '¿ha trabajado con apis rest?');
	if (
		/ (?:need|looking for|want|necesito|necesitamos|busco|buscamos) /.test(n15) &&
		/ (?:part time|media jornada|freelance|contract|contractor|for \d+ (?:weeks|months)|\d+ (?:meses|semanas)|por proyecto) /.test(n15) &&
		c.w.length < 40 &&
		!/\n/.test(c.text)
	)
		return SAY(
			[
				"My notes don't say whether he takes contract work now. He was self-employed in 2023, and today he has a job at Smith.ai, so that's the first thing to ask him.",
				c.tech.length
					? `On the work itself: ${
							c.tech
								.filter(t => evidence(t).length)
								.map(
									t =>
										`${t} shows up in ${list(
											evidence(t)
												.slice(0, 3)
												.map(d => d.name),
										)}`,
								)
								.join('; ') || `I can't show you ${list(c.tech)}`
						}.`
					: 'Tell me what the work needs and I can check it against what he has done.',
			],
			[
				'Mis notas no dicen si acepta encargos ahora. Fue autónomo en 2023 y hoy tiene trabajo en Smith.ai, así que es lo primero que le preguntaría.',
				c.tech.length
					? `Sobre el trabajo en sí: ${
							c.tech
								.filter(t => evidence(t).length)
								.map(
									t =>
										`${t} aparece en ${list(
											evidence(t)
												.slice(0, 3)
												.map(d => d.name),
										)}`,
								)
								.join('; ') || `no puedo demostrarte ${list(c.tech)}`
						}.`
					: 'Dime qué necesita el trabajo y lo comparo con lo que ha hecho.',
			],
			() => [L('open an email', 'escríbele un correo'), L('match a job offer', 'analiza una oferta')],
		);
	if (/ (?:slop|vibe coded|vibe code) /.test(n15) && c.w.length < 14) return SAME('is this just ai slop');
	if (
		((/ (?:thanks|thank you|thx|gracias) /.test(n15) && c.w.length < 9 && !/ (?:but|pero|and|y) /.test(n15)) ||
			/^ (?:this (?:is|was) |that (?:is|was) |ha sido |es )?(?:very|so|really|super|muy|most|bien) (?:useful|helpful|kind|util|utiles|amable|majo) $/.test(
				n15,
			)) &&
		!/\?/.test(c.text)
	)
		return {
			topic: undefined,
			keep: 1,
			src: 'none',
			tell: [L('Any time. That goes on my fridge.', 'A mandar. Eso va directo a mi nevera.')],
			next: () => [L('surprise me', 'sorpréndeme'), L('how do I contact him?', '¿cómo le contacto?')],
		};
	if (/ (?:windows|mac|macos) /.test(n15) && (state.topic === by.swapkin || c.named.includes(by.swapkin)) && c.w.length < 12)
		return SAME('does swapkin work on windows');
	if (
		/^ (?:y |and )?(?:is she|esta|sigue|she is) (?:still )?(?:alive|viva)(?: still| todavia| aun)? $/.test(n15) &&
		/ (?:luna|dog|perra) /.test(' ' + norm(state.lastQ || '') + ' ')
	)
		return SAME('is luna still alive');
	if (
		c.w.length < 11 &&
		(/ (?:str\w{1,3}gest|best|top|greatest|finest|proudest|most impressive|mas fuerte|mejor|mas potente|mas impresionante) (?:side |personal )?(?:project|proyect\w*) /.test(
			n15,
		) ||
			/ proyect\w* (?:mas (?:fuerte|potente|impresionante|top)|estrella) /.test(n15)) &&
		!c.named.length &&
		!c.tech.length &&
		!/ (?:ai|ia|game|juego|frontend|backend|second|2nd|segundo|after|worst|peor) /.test(n15)
	)
		return { again: L('what is his best project?', '¿cuál es su mejor proyecto?'), keep: 1 };
	if (
		/ (?:achiev\w*|accomplish\w*|proudest|logro|logros|exito|hito|impact|impacto) /.test(n15) &&
		c.named.length === 1 &&
		c.named[0].type === 'job' &&
		c.w.length < 16
	) {
		const j = c.named[0],
			now9 = j === by.smith;
		return {
			topic: j,
			go: [j],
			src: 'cv',
			tell: [
				L(
					`My notes list what he ${now9 ? 'does' : 'did'} at ${j.name}, not results with a number on them, and I won't make one up.`,
					`Mis notas dicen lo que ${now9 ? 'hace' : 'hizo'} en ${j.name}, no resultados con cifras, y no me voy a inventar uno.`,
				),
				L(
					"Ask him that one: it's a good interview question. The biggest thing I can point at is from outside work: Alavera, a live card game.",
					'Pregúntaselo a él: es buena pregunta de entrevista. Lo más grande que puedo señalar es de fuera del trabajo: Alavera, un juego de cartas en directo.',
				),
			],
			next: () => [
				now9 ? L('what does he do at Smith.ai?', '¿qué hace en Smith.ai?') : L('what did he do at ', '¿qué hizo en ') + j.name + '?',
				L('his best project', 'su mejor proyecto'),
				L('how do I contact him?', '¿cómo le contacto?'),
			],
		};
	}
	if (
		/^ (?:and |y |but |pero )?(?:who(?: is| does)? (?:uses?|using) (?:it|this|that)|quien(?:es)? (?:lo|la) usan?|does anyone (?:actually |really )?use (?:it|this|that)|(?:lo|la) usa alguien)(?: then| entonces)? $/.test(
			n15,
		)
	) {
		const d = state.topic && PROJ(state.topic) ? state.topic : lastProjectSeen;
		if (d) return { again: L('who uses ', '¿quién usa ') + d.name + '?', keep: 1 };
	}
	if (/^ (?:prove it|demuestralo|pruebalo) $/.test(n15) && !state.lastQ)
		return {
			topic: null,
			src: 'none',
			tell: [
				L(
					"Turn on airplane mode and ask me again. I'll still answer: everything I know is already in this page.",
					'Pon el modo avión y pregúntame otra vez. Seguiré contestando: todo lo que sé ya está en esta página.',
				),
				L(
					'No model behind me: rules, a small search over his notes, and answers written in advance. That is also why I sometimes get it wrong.',
					'Detrás no hay ningún modelo: hay reglas, un buscador pequeño sobre sus notas y respuestas escritas de antemano. Por eso también me equivoco a veces.',
				),
			],
			next: () => [L('how do you work?', '¿cómo funcionas?'), L('how do I contact him?', '¿cómo le contacto?')],
		};
	if (
		/^ (?:who is (?:david|he|this guy|this)|quien es (?:david|el|este)) (?:and|y) (?:what does he do|que hace|a que se dedica|what he does) $/.test(
			n15,
		)
	)
		return { again: L('who is he?', '¿quién es?'), keep: 1 };
	if (
		c.w.length < 9 &&
		/ (?:auth|oauth|jwt|sso|authentication|autenticacion) /.test(n15) &&
		!c.named.some(PROJ) &&
		!/ (?:what is|que es|explain|explica) /.test(n15)
	)
		return SAME('has he worked with oauth');
	/* people say who they are first: the question is what comes after */
	{
		const S = c.text
				.trim()
				.split(/(?<=[.!?\n])\s+/)
				.filter(Boolean),
			l = S.at(-1),
			p = S.slice(0, -1).join(' ');
		if (
			S.length > 1 &&
			/\?$/.test(l) &&
			l.split(/\s+/).length > 2 &&
			/\b(?:i'?m|i am|this is|my name is|we'?re|we are|soy|somos|me llamo)\b/i.test(p) &&
			!late.OFF.skills(p).length &&
			p.split(/\s+/).length < 22 &&
			!/\b(?:it|that|there|eso|ese|alli|allí)\b/i.test(l)
		)
			return { again: l, keep: 1 };
	}
	if (
		c.w.length < 7 &&
		/^ (?:and |y )?(?:does he use one|has he used one|usa uno|usa alguno|ha usado alguno|lo usa el) $/.test(n15) &&
		/ (?:orm) /.test(' ' + norm(state.lastQ || '') + ' ')
	)
		return { again: L('does he use an orm?', '¿usa un orm?'), keep: 1 };
	{
		const m = / (?:walk|take|run|guide|guiame|llevame) (?:me |us )?(?:through|por) (.+?) $/.exec(n15);
		if (m && c.named.length === 1 && c.w.length < 12)
			return { again: L('how does ' + c.named[0].name + ' work?', '¿cómo funciona ' + c.named[0].name + '?'), keep: 1 };
	}
	if (c.tech.length === 1 && c.w.length < 9 && / background /.test(n15))
		return { again: L('experience with ', 'experiencia con ') + c.tech[0], keep: 1 };
	/* "recruiting" is the name of one of his jobs, whatever words surround it */
	if (
		c.w.length < 16 &&
		!c.named.some(d => d.type !== 'fact' && d.id !== 'clarity') &&
		/ (?:recruit\w*|talent acquisition|sourcer|hr|human resources|rrhh|recursos humanos|reclutador\w*|reclutamiento|seleccion de personal) /.test(
			n15,
		) &&
		/ (?:he|his|him|david|did|el|su|ha|hizo|trabajo|trabajado|fue|experiencia|experience|background|past|pasado|worked|etapa) /.test(n15) &&
		!/ (?:i am|im|soy|as a|como|we are|why|por que|leave|dejo|switch\w*|useful|sirve|help\w*|joke|chiste|tell a|for|para|my|mi|interviewed|hired|miss|regret|entrevistado|contratado|developers|hard|happy|company|empresa|should|convince|say|decir|ask|preguntar\w*|fulanito) /.test(
			n15,
		)
	)
		return {
			k: 'recr',
			keep: 1,
			go: [by.clarity],
			topic: by.clarity,
			src: 'cv',
			tell: L(
				'Yes, for a year at Clarity AI, from April 2022 to March 2023, before he worked as a developer. He started as a Junior Sourcer and became Talent Acquisition Associate:',
				'Sí, un año en Clarity AI, de abril de 2022 a marzo de 2023, antes de trabajar de desarrollador. Entró de Junior Sourcer y pasó a Talent Acquisition Associate:',
			),
			rows: [
				[1, L('Found', 'Buscaba'), L('candidates for open positions', 'candidatos para los puestos abiertos')],
				[1, L('Screened', 'Filtraba'), L('applications, and kept the database', 'candidaturas, y llevaba la base de datos')],
				[1, L('Interviewed', 'Entrevistaba'), L('the first conversation with each candidate', 'la primera conversación con cada candidato')],
			],
			next: () => [L('why did he switch to code?', '¿por qué se pasó al código?'), L('and after that?', '¿y después de eso?')],
		};
	if (state.lastK === 'cv' || window.__cvq) {
		window.__cvq = 0;
		if (/ (?:dark|oscuro|light|claro) /.test(n15) && c.w.length < 7) return SAME('is there a dark cv');
	}
	window.__cvq = / (?:cv|resume|curriculum) /.test(n15) ? 1 : 0;
	const m =
		/^ (?:(?:and|or|ok|y|o|what about|how about|and what about|que tal|y que tal) )*(go|golang|c|c\+\+|c#|r|swift|dart|perl|cobol|lua) $/.exec(
			' ' +
				norm(c.text)
					.replace(/[^a-z0-9+# ]/g, ' ')
					.replace(/ +/g, ' ')
					.trim() +
				' ',
		);
	if (m && (state.lastTech || /tech|nothave|notthere|knows/.test(state.lastK || '') || lastAsked)) {
		const N = { go: 'Go', golang: 'Go', c: 'C', 'c++': 'C++', 'c#': 'C#', r: 'R' }[m[1]] || m[1][0].toUpperCase() + m[1].slice(1);
		lastAsked = 1;
		return {
			k: 'notthere',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: vary(
				'no15',
				L(`No ${N} in his work, public or paid.`, `Nada de ${N} en su trabajo, ni público ni pagado.`),
				L(`${N} isn't there either.`, `${N} tampoco está.`),
			),
			next: () => [L('which languages does he know?', '¿qué lenguajes conoce?'), L('does he learn fast?', '¿aprende rápido?')],
		};
	}
	lastAsked = / (?:know|knows|use|used|uses|sabe|usa|usado|conoce) (?:any )?[a-z+#]+ $/.test(c.n) || c.tech.length ? 1 : 0;
	return null;
};
let lastAsked = 0,
	lastProjectSeen = null;
/* "does he…" is about him. The project you were talking about only answers for "it", "this" and "there" */
const HE_NOT_IT = c => {
	if (!state.topic || state.topic.type === 'job' || c.named.length) return false;
	const n =
		' ' +
		norm(c.text)
			.replace(/[’']s /g, ' ')
			.replace(/[^a-z0-9ñ ]/g, ' ')
			.replace(/ +/g, ' ')
			.trim() +
		' ';
	return (
		(/ (?:he|him|his|david) /.test(n) &&
			!/ (?:it|its|this|that|these|those|there|here|one|ones|them|they|alone|game|app|project|tool|learn|learnt|learned|hardest|proud|proudest|users?|then|next|after|before|same|also|too|instead) /.test(
				n,
			)) ||
		(/ (?:hace|sabe|tiene experiencia|escribe|revisa|domina|ha (?:usado|hecho|trabajado|liderado)) /.test(n) &&
			/ (?:revision\w*|reviews?|tests?|pruebas|equipos?|mentor\w*|seguridad|docker|ci|cd|sql|ingles) /.test(n) &&
			!/ (?:eso|esto|ahi|alli|ella?|la app|el juego|en el|se|tambien) /.test(n))
	);
};
const think1 = c => {
	state.lastProjectTurn++;
	if (HE_NOT_IT(c)) {
		state.lastProject = [state.topic, state.lastProjectTurn];
		state.topic = null;
	} else if (
		!(state.topic && PROJ(state.topic)) &&
		!c.named.length &&
		state.lastProject &&
		state.lastProjectTurn - state.lastProject[1] < 5 &&
		(/ (?:did|does) (?:he|david) (?:build|make|write|create|start|code|do) it /.test(c.n) ||
			/ (?:por que|como|cuando) lo (?:hizo|construyo|creo|empezo) /.test(c.n))
	)
		state.topic = state.lastProject[0];
	const p = think2(c);
	lastProjectSeen = (p?.go || []).find(d => d && PROJ(d)) || null;
	if (p && !p.again) {
		if (!c.named.length && p.topic && PROJ(p.topic) && (p.chips || p.go || []).filter(d => d && PROJ(d)).length > 3) delete p.topic;
		const x =
			c.named.length === 1 && PROJ(c.named[0])
				? c.named[0]
				: p.topic && PROJ(p.topic)
					? p.topic
					: !('topic' in p) && state.topic && PROJ(state.topic)
						? state.topic
						: null;
		if (x) state.lastProject = [x, state.lastProjectTurn];
	}
	return p;
};
const think2 = c => {
	const same = x => (x?.again && !('force' in x) && (HOPS.size > 3 || HOPS.has(hop(x.again)) || hop(x.again) === c.n.trim()) ? null : x),
		p = HONEST(
			c,
			ROADS_PLAY(c) ||
				SELF_PLAY(c) ||
				POWER(c) ||
				DOTS_PLAY(c) ||
				LINE_PLAY(c) ||
				SKETCH_PLAY(c) ||
				LIE_PLAY(c) ||
				COUNT_PLAY(c) ||
				LIFE_PLAY(c) ||
				SIDE_BY_SIDE(c) ||
				CODE_HOURS(c) ||
				COMPARE(c) ||
				SPECS(c) ||
				PAIRS(c) ||
				OWN(c) ||
				GRAVE(c) ||
				same(NOW_THEN(c)) ||
				same(early(c, 1)) ||
				KBD(c) ||
				same(PLAY(c)) ||
				SUMS(c) ||
				RND(c) ||
				same(GITF(c)) ||
				same(GLOSSARY(c)) ||
				same(early(c)) ||
				same(SHAPE(c)) ||
				same(CORE(c)) ||
				same(POINTED(c)) ||
				same(ctx(c)) ||
				(x => same(meant(c, x)) || same(x))(byRules(c)),
		);
	if (
		p?.tell &&
		!p.again &&
		/^ (?:and |so |but |y |pero |oye |hey )?(?:how(?! come)|what|which|where|when|who|why|que|cual|cuales|como|donde|cuando|quien|por que|cuanto|cuantos|cuanta|cuantas) /.test(
			c.n,
		)
	) {
		const a = Array.isArray(p.tell),
			t = (a ? p.tell[0] : p.tell) || '',
			u = t.replace(/^(?:(?:Yes|Sí|No)[,.]|None\.|Ninguno\.) +(?:and |y )?(?=\p{L})/u, '');
		if (u !== t && u.length > 12) {
			const v = u[0].toUpperCase() + u.slice(1);
			p.tell = a ? [v, ...p.tell.slice(1)] : v;
		}
	}
	if (p?.k) state.lastK = p.k;
	if (state.hi && p && !p.again && p.tell) {
		const h = L(`Hi, ${state.hi}. `, `Hola, ${state.hi}. `);
		state.hi = '';
		p.tell = Array.isArray(p.tell) ? [h + p.tell[0], ...p.tell.slice(1)] : h + p.tell;
	}
	return p;
};
export const splitQuestions = t =>
	(/\d ?[*x×+/-] ?\d.* (?:and|y) .*/i.test(t) && t.length < 90) ||
	/^\W*(?:who is|who's|qui[eé]n es)\b.{0,24}\b(?:and|y)\s+(?:what (?:does|he)|qu[eé] hace|a qu[eé] se)/i.test(t) ||
	/\b(?:tests?|testing|pruebas)\b.*\b(?:frameworks?|tools?|herramientas?|librer[ií]as?)\b|\bcurrent job\b.*\blooking\b|\bactual\b.*\bbusca|\b(?:last|previous|[uú]ltimo|anterior) (?:job|role|trabajo|puesto)\b.*\b(?:long|dur[oó])/i.test(
		t,
	)
		? [t]
		: t
				.split(
					/\?+\s*|(?<=\w)[.!;]\s+|\n+|,?\s+(?:and|y|e|also|ademas|además)\s+(?=(?:what|why|how|where|when|who|which|does|did|is|was|has|can|qu[eé]|por qu[eé]|c[oó]mo|d[oó]nde|cu[aá]ndo|qui[eé]n|cu[aá]nto|cu[aá]nt[ao]s|cu[aá]l|(?:es|sabe|tiene|habla|vive|ha) \S+(?: \S+){0,2}$)\b)/i,
				)
				.map(s => s && s.replace(/^[¿¡\s]+|[\s.!]+$/g, ''))
				.filter(s => s && s.length > 2)
				.filter((s, i) => !i || !/^(and |y |e )?(what|why|how|where|when|who|which|qu[eé]|por qu[eé]|c[oó]mo|d[oó]nde|cu[aá]ndo)$/i.test(s));

/* two notes that say the same thing: keep the longer one */
export const UNIQ = a => {
	const W = s =>
		new Set(
			norm(String(s))
				.split(/[^a-z0-9]+/)
				.filter(w => w.length > 4)
				.map(w => w.slice(0, 6)),
		);
	return a.filter((s, i) => {
		const x = W(s);
		if (x.size < 4) return true;
		return !a.some((t, j) => {
			if (i === j) return false;
			const y = W(t),
				h = [...x].filter(w => y.has(w)).length / x.size;
			return h >= 0.7 && (String(t).length > String(s).length || (String(t).length === String(s).length && j < i));
		});
	});
};

Object.assign(late, { SAME, aboutHim });
