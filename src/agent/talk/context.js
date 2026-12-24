import { DUTY, ROLE } from '../knowledge/duties.js';
import { evidence } from '../knowledge/evidence.js';
import { F } from '../knowledge/notes.js';
import { KB, by, norm } from '../knowledge/projects.js';
import { L, list, say } from '../language/language.js';
import { MENTION } from '../language/mentions.js';
import { PROJ, T, follow, nowYM, told, vary, when } from '../memory.js';
import { close } from '../pane/answer.js';
import { wait } from '../pane/session.js';
import { BANK, PBANK } from '../phrases/basics.js';
import { aspect } from '../plans/aspects.js';
import { gateMail, jobPlan, stackPlan } from '../plans/basics.js';
import { INVITE, skillsPlan } from '../plans/skills.js';
import { TWEAK } from '../play/edit-the-page.js';
import { PLAIN, TALK } from './conversation.js';
import { FLOW5 } from './corrections.js';
import { FLOW3 } from './dates-and-doubts.js';
import { FLOW } from './follow-ups.js';
import { FLOW2 } from './reactions.js';
import { FLOW4 } from './visits.js';
import { late } from '../late.js';
import { BOT } from '../../mascot/mascot.js';
import { calm } from '../../page/dom.js';
import { state } from '../state.js';

/* ---- what the last few turns change about the next one ---- */

const FOR = [
	[/ (front ?end|frontend|ui|react|web) /, L => L('frontend', 'frontend'), ['React', 'Vue', 'TypeScript']],
	[/ (back ?end|backend|api|python|django) /, L => L('backend', 'backend'), ['Python', 'Django', 'PostgreSQL', 'Redis']],
	[/ (mobile|movil|android|ios|app) /, L => L('mobile', 'móvil'), ['Kotlin', 'React Native', 'Expo']],
	[/ (devops|infra\w*|cloud|sre) /, L => L('infrastructure', 'infraestructura'), ['AWS', 'Terraform', 'Docker', 'GitHub Actions', 'CI/CD']],
	[/ (ai|ia|llm|agents?|agentes?) /, L => L('AI', 'IA'), ['LLMs', 'AI agents']],
	[/ (full ?stack) /, L => L('full-stack', 'full-stack'), ['React', 'Django', 'PostgreSQL', 'TypeScript']],
];
/* a pointed question about one project: look for its words in that project's own notes, and say so when they are not there */
export const GEN = new Set(
	'problem problems problema problemas solve solves resuelve soluciona the and for with from that this what which who how why when where does did can could would will should have has had are was were you your his him she they them its it is do my me i a an of to in on at or if so be been get got make made need needs want work works working run runs support supports use uses using used like people person thing things app apps project projects know explain tell show much many more most any some about into just really also actually even than then very good better best nice cool great different between same other another anything something someone thanks please maybe think see look one two all there here not no yes much cost price free open code built build building made without out up new old big small long time que como cuando donde cual cuales quien por para con sin una uno unos los las del el la de en es son fue ser esta este esto eso esa ese hay tiene tienen puede puedo pueden hace hacer usa usar uso funciona funcionan sirve necesita necesito quiero cosa cosas mas menos muy bien mucho mucha cuanto cuanta cuantos cuantas algo alguien todo toda todos nada proyecto proyectos app codigo hecho hizo otro otra igual mejor peor gente persona se le lo su sus mi me te si no y o ya pero tambien solo cuesta precio gratis abierto kind sort type way part first last'.split(
		' ',
	),
);
const NOTES = {},
	notes = d =>
		(NOTES[d.id] ||= (f => {
			const out = [];
			const add = (a, b) => {
				const x = String(a).split(/(?<=[.!?]) (?=[A-Z“"¿¡])/),
					y = String(b).split(/(?<=[.!?]) (?=[A-Z“"¿¡«])/);
				if (x.length === y.length) x.forEach((s, i) => out.push([s, y[i]]));
				else out.push([a, b]);
			};
			{
				const k = state.es;
				state.es = false;
				const e = say(d);
				state.es = true;
				const s = say(d);
				state.es = k;
				add(e, s);
			}
			for (const k in f) {
				const v = f[k];
				if (!Array.isArray(v) || v.length !== 2) continue;
				Array.isArray(v[0]) ? v[0].forEach((s, i) => add(s, v[1][i] || s)) : add(v[0], v[1]);
			}
			return out;
		})(F[d.id] || {}));
export const probe = (d, c, p, l) => {
	if (
		!c.named.length &&
		c.tech.length + / websockets? /.test(c.n) &&
		/ (?:which|what|que|cual|cuales) (?:of (?:his|the|them|his projects|the projects) )?(?:project|projects|proyecto|proyectos) /.test(c.n)
	)
		return null;
	{
		const lw = l && ' ' + l.b.s + ' ',
			extra = c.raw.filter(
				q =>
					q.length > 3 &&
					!GEN.has(q) &&
					!norm(d.name).includes(q) &&
					lw &&
					!late.lex(q, state.es).some(z => lw.includes(z.slice(0, Math.max(4, z.length - 2)))),
			);
		if (
			l &&
			l.s >=
				(extra.length && /^ (?:and |y |but |pero |so |ok )?(?:does|is|can|could|will|do|has|se|es|puede|puedo|tiene|hay|funciona|va|usa) /.test(c.n)
					? 0.9
					: 0.72)
		)
			return null;
	}
	if (p && !/\.(how|feat|say|plat|who|data)$|^(usesai|offtopic|cat|taste|list|numbers)$/.test(p.k || '')) return null;
	if (!p && !c.refers && !c.named.length) return null;
	if (
		!/^ (?:and |y |but |pero |so |ok )?(?:does|is|are|can|could|will|would|do|did|has|have|what|which|how|where|when|who|se|es|son|puede|puedo|tiene|hay|funciona|sirve|necesita|necesito|va|usa|admite|soporta|incluye|que|cual|como|cuando|donde|quien) /.test(
			c.n,
		)
	)
		return null;
	if (/ (he|david|his) /.test(c.n) && !/ (it|that|this) /.test(c.n) && !c.named.length) return null;
	const own = new Set(norm(d.name + ' ' + d.id).split(/[^a-z0-9]+/)),
		ws = c.raw.filter(w => w.length > 2 && !GEN.has(w) && !own.has(w));
	if (!ws.length || ws.length > 5) return null;
	const N = notes(d),
		hit = (t, w) => norm(t).includes(w.length > 5 ? w.slice(0, w.length - 2) : w),
		sc = N.map(x => [ws.filter(w => hit(x[0], w) || hit(x[1], w)).length, x]).sort((a, b) => b[0] - a[0]);
	const yn =
			/^ (?:and |y |but |pero |so |ok )?(?:does|is|are|can|could|will|would|do|has|have|se|es|puede|puedo|tiene|hay|funciona|sirve|necesita|necesito|admite|soporta|incluye|va|usa) /.test(
				c.n,
			),
		lost = ws.filter(w => !N.some(x => hit(x[0], w) || hit(x[1], w)));
	if (sc[0] && sc[0][0] && !(yn && lost.length)) {
		const xs = sc
			.filter(x => x[0] === sc[0][0])
			.slice(0, 2)
			.map(x => x[1][state.es ? 1 : 0]);
		return {
			go: [d],
			topic: d,
			step: [L('read', 'leer'), L(`notes on ${d.name}`, `notas de ${d.name}`), String(N.length)],
			tell: xs,
			next: () => follow(d),
			k: d.id + '.probe',
		};
	}
	if (
		p &&
		/\.(how|feat|plat|who|data)$/.test(p.k || '') &&
		!/^ (?:and |y |but |pero |so |ok )?(?:does|is|are|can|could|will|would|do|has|have|se|es|puede|puedo|tiene|hay|funciona|sirve|necesita|necesito|admite|soporta|incluye) /.test(
			c.n,
		)
	)
		return null;
	const w = (lost.length ? lost : ws).sort((a, b) => b.length - a.length)[0];
	return {
		go: [d],
		topic: d,
		src: 'none',
		step: [L('read', 'leer'), L(`notes on ${d.name}`, `notas de ${d.name}`), '0'],
		tell: [
			vary(
				'probe',
				L(
					`My notes on ${d.name} don't mention “${w}”, so I can't tell you.`,
					`Mis notas de ${d.name} no mencionan «${w}», así que no te lo sé decir.`,
				),
				L(`Nothing about “${w}” in what I have on ${d.name}.`, `No tengo nada de «${w}» sobre ${d.name}.`),
			),
			told[d.id]?.has('say') ? '' : say(d),
		],
		gate: d.code ? [L('open ', 'abrir ') + d.code.replace('https://', ''), d.code] : null,
		next: () => follow(d),
		k: d.id + '.probe',
	};
};
let nameWait = false;
const GIVEN = new Set(
	'ana maria laura marta lucia carmen paula sara elena david john michael james robert william george paul thomas daniel pablo carlos juan luis jose javier antonio manuel pedro miguel jorge sergio alex emma anna julia sofia peter mark chris sam tom ben kate jane mary lisa sarah hannah rachel laura amy emily olivia grace claire kevin brian eric steve andrew matthew peter jack harry oliver lucas leo max adam simon martin victor hugo ivan raul ruben alberto fernando francisco rafael andres diego mario cristina patricia silvia beatriz isabel rosa irene ines alba noelia andrea natalia raquel monica nuria eva sandra teresa pilar kim lee priya raj ahmed ali omar fatima yuki wei chen anil deepa nina olga igor pierre marie jean luca giulia marco paolo hans anna sven lars karim jordan taylor alexis'.split(
		' ',
	),
);
const chromeName = async (R, ini, nm) => {
	close();
	scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' });
	await wait(scrollY > 200 ? 900 : 250);
	const cv = await new Promise(r => {
		const t = setTimeout(() => r(null), 12000);
		dispatchEvent(
			new CustomEvent('initials', {
				detail: {
					text: ini,
					name: nm,
					done: c => {
						clearTimeout(t);
						r(c);
					},
				},
			}),
		);
		if (!document.documentElement.classList.contains('gl-on')) r(null);
	});
	await wait(calm.matches ? 0 : 900);
	if (!cv) return;
	const blob = await new Promise(r => cv.toBlob(r, 'image/jpeg', 0.92)),
		file = blob && new File([blob], ini.toLowerCase() + '-chrome.jpg', { type: 'image/jpeg' }),
		share = file && navigator.canShare?.({ files: [file] });
	R.pic(cv.toDataURL('image/jpeg', 0.9), L(`${nm}'s initials in particles`, `Las iniciales de ${nm} en partículas`));
	R.acts([
		[
			share ? L('Share it', 'Compartir') : L('Save it', 'Guardar'),
			async () => {
				if (share) {
					try {
						await navigator.share({ files: [file] });
					} catch {}
				} else {
					const a = document.createElement('a');
					a.href = URL.createObjectURL(blob);
					a.download = file.name;
					a.click();
					setTimeout(() => URL.revokeObjectURL(a.href), 4000);
				}
			},
		],
		[
			L('Give David his letters back', 'Devolver las letras a David'),
			b => {
				b.remove();
				scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' });
				dispatchEvent(new CustomEvent('initials', { detail: { text: null } }));
			},
		],
	]);
};
export const multi = c => {
	const n = c.n,
		w = c.w;
	{
		const d =
			c.named.length === 1 && c.named[0].type !== 'fact'
				? c.named[0]
				: !c.named.length && state.topic && state.topic.type !== 'fact' && c.refers
					? state.topic
					: null;
		if (d && w.length > 7) {
			const G = [
				[
					/ (?:tech|stack|technolog\w+|tecnolog\w+|languages?|lenguajes?|made with|built with|hecho con) /,
					L('Built with', 'Hecho con'),
					() => list(d.stack.slice(0, 6)),
				],
				[
					/ (?:how big|team size|people|size of the team|team|equipo|cuantos (?:son|erais|eran)|alone|solo) /,
					L('Team', 'Equipo'),
					() =>
						F[d.id]?.alone
							? T(F[d.id].alone)
							: d.type === 'job'
								? L('not in my notes', 'no está en mis notas')
								: L('David, as far as my notes go', 'David, hasta donde llegan mis notas'),
				],
				[
					/ (?:day to day|what (?:does|did) he do|responsibilit\w+|tasks|role|que hac\w+|dia a dia|funciones|tareas) /,
					L('Day to day', 'El día a día'),
					() => (d.type === 'job' && DUTY[d.id] ? DUTY[d.id][state.es ? 1 : 0].slice(0, 2).join(' ') : say(d)),
				],
				[
					/ (?:how long|cuanto tiempo|when|cuando|dates|fechas) /,
					L('Dates', 'Fechas'),
					() => (d.from ? `${when(d.from)} – ${d.to ? when(d.to) : L('today', 'hoy')}` : L('not in my notes', 'no está en mis notas')),
				],
				[
					/ (?:where|remote|donde|remoto|on ?site|presencial) /,
					L('Where', 'Dónde'),
					() => (F[d.id]?.where ? T(F[d.id].where) : L('not in my notes', 'no está en mis notas')),
				],
				[/ (?:why|por que|porque) /, L('Why', 'Por qué'), () => (F[d.id]?.why ? T(F[d.id].why) : L('not in my notes', 'no está en mis notas'))],
				[
					/ (?:free|price|cost|gratis|precio|cuesta) /,
					L('Price', 'Precio'),
					() => (F[d.id]?.free ? T(F[d.id].free) : L('not in my notes', 'no está en mis notas')),
				],
			].filter(g => g[0].test(n));
			if (G.length > 1)
				return {
					go: [d],
					topic: d,
					k: d.id + '.multi',
					step: [L('read', 'leer'), d.name, String(G.length)],
					tell: L(`${d.name}, one thing at a time:`, `${d.name}, por partes:`),
					rows: G.map(g => {
						const t = g[2]();
						return [/^(not in my notes|no está en mis notas)/.test(t) ? 0 : 1, g[1], t];
					}),
					next: () => follow(d),
				};
		}
	}
	return null;
};
export const lackPlan = () => {
	const o = late.OFF.last;
	return {
		k: 'lack',
		topic: null,
		src: 'cv',
		step: [L('compare', 'comparar'), L('the offer vs his work', 'la oferta con su trabajo'), String(o.miss.length)],
		tell: o.miss.length
			? L(
					o.miss.length === 1 ? 'One thing from that offer:' : `${o.miss.length} things from that offer:`,
					o.miss.length === 1 ? 'Una cosa de esa oferta:' : `${o.miss.length} cosas de esa oferta:`,
				)
			: L(
					'Nothing I can spot. Everything I recognised in that offer is in his work.',
					'Nada que yo vea. Todo lo que he reconocido en esa oferta está en su trabajo.',
				),
		rows: o.missRows,
		next: () => [L('what matches?', '¿qué encaja?'), L('should I interview him?', '¿le entrevisto?')],
	};
};
const topicIs = f => state.topic && state.topic.type !== 'fact' && f(state.topic);
export const ctx = c => {
	{
		const n = c.n,
			w = c.w,
			fl = () => (state.topic ? follow(state.topic) : state.lastNext);
		/* a name: the visitor's initials go up in chrome */
		{
			const N = "[A-ZÁÉÍÓÚÑÜÀÈÒÇ][\\p{L}'’.-]*",
				t = c.text.trim().replace(/[.!?]+$/, ''),
				m = new RegExp(
					`(?:^|[,.!] *)(?:hi|hello|hey|hola|buenas)?,? *(?:my name is|my name's|i am called|call me|me llamo|mi nombre es|soy|i'm|i am|i’m|this is) +(${N}(?: +(?:de|del|la|van|von|da|dos|${N})){0,4})(?= *$| *[,.!(]| +(?:and|y|from|de|and i)\\b)`,
					'iu',
				).exec(t),
				low = /my name|llamo|nombre es|called|call me/i.test(t),
				ask1 =
					nameWait && w.length < 5 && !/\?/.test(c.text) && !c.named.length && !c.tech.length
						? t.replace(/^(?:i'?m|soy|it'?s|es|my name is|me llamo) +/i, '')
						: '';
			if (
				nameWait &&
				w.length < 6 &&
				/^ (?:no|nah|nope|better not|rather not|mejor no|paso|prefiero que no|never mind|not now|ahora no|no thanks|no gracias)\b/.test(n)
			) {
				nameWait = false;
				return {
					k: 'noname',
					topic: null,
					tell: L('No problem. The letters stay as they are.', 'Sin problema. Las letras se quedan como están.'),
					next: () => [L('surprise me', 'sorpréndeme'), L('who is he?', '¿quién es?')],
				};
			}
			if (nameWait && w.length < 6 && / (?:why|what for|para que|por que|porque) /.test(n))
				return {
					k: 'whyname',
					topic: null,
					tell: L(
						'For fun: your initials go up in the hero and you keep the picture. Nothing is sent anywhere.',
						'Por gusto: tus iniciales suben a la portada y te quedas la foto. No se envía nada a ningún sitio.',
					),
					next: () => [],
				};
			const NOTN =
				/^(?:not|later|back|tomorrow|maybe|now|when|if|irrelevant|secret|none|no|crazy|asap|again|on|at|after|before|luego|manana|cuando|si)$/;
			let nm =
				ask1 ||
				(m &&
					!NOTN.test(norm(m[1].split(' ')[0])) &&
					(low || (/^\p{Lu}/u.test(m[1]) && !state.V?.at.has(norm(m[1].split(' ')[0]))) || GIVEN.has(norm(m[1].split(' ')[0]))) &&
					m[1]) ||
				'';
			if (nameWait && !ask1) nameWait = false;
			const known = nm && GIVEN.has(norm(nm.split(' ')[0]));
			if (nm) nm = nm.replace(/ (?:de|del|from|of) (?:la |el )?(?:[A-ZÁÉÍÓÚÑ]{2,}|recursos|people|talent).*$/, '');
			if (nm && !known && !low && (c.named.length || c.tech.length)) nm = '';
			if (nm && m && !ask1) {
				const more = t.slice(m.index + m[0].length).replace(/^[\s,.!;:]*(?:and|y)?[\s,]*/i, '');
				if (more.split(/\s+/).length > 2) {
					state.guestName = nm;
					state.hi = nm.split(' ')[0];
					return { again: more + (/\?\s*$/.test(c.text) ? '?' : ''), keep: 1 };
				}
			}
			if (nm && /\b(?:offer|oferta|hire|contratar|senior|tour|python|match|analiza|stack|project|proyecto)\b/i.test(nm)) {
				nameWait = false;
				nm = '';
			}
			if (nm) {
				nameWait = false;
				nm = nm
					.replace(/\s+/g, ' ')
					.split(' ')
					.map(q => (/^(de|del|la|van|von|da|dos)$/i.test(q) ? q : q[0].toUpperCase() + q.slice(1)))
					.join(' ');
				state.guestName = nm;
				const ps = nm.split(' ').filter(q => /^\p{Lu}/u.test(q)),
					ini = norm(
						ps.length > 1
							? ps
									.slice(0, 3)
									.map(q => q[0])
									.join('')
							: nm.length < 4
								? nm
								: nm[0],
					)
						.toUpperCase()
						.replace(/[^A-Z0-9]/g, '')
						.slice(0, 3);
				if (ini)
					return {
						k: 'name',
						topic: null,
						step: [L('gather', 'reunir'), ini],
						tell: L(`Nice to meet you, ${ps[0]}. David's letters step aside for you.`, `Encantado, ${ps[0]}. Las letras de David te hacen sitio.`),
						act: R => chromeName(R, ini, nm),
						next: () => [L('why should I hire him?', '¿por qué contratarle?'), L('match a job offer', 'analiza una oferta')],
					};
			}
			if (
				w.length < 12 &&
				!/ (?:not|no) /.test(n) &&
				/ (?:my|mi|mis) (?:own )?(?:name|initials|nombre|iniciales|letters|letras) /.test(n) &&
				!/ (?:do you know|remember|sabes|recuerdas|what is|whats|cual es|como me) /.test(n)
			) {
				nameWait = true;
				return {
					k: 'askname',
					topic: null,
					tell: L(
						"Tell me your name and I'll write your initials up there. It stays in this tab.",
						'Dime cómo te llamas y escribo ahí tus iniciales. No sale de esta pestaña.',
					),
					next: () => [],
				};
			}
			if (/ (?:what is my name|do you (?:know|remember) my name|who am i|como me llamo|sabes (?:como me llamo|mi nombre)|quien soy(?: yo)?) /.test(n))
				return {
					k: 'whoami',
					topic: null,
					tell: state.guestName
						? L(`${state.guestName}. I was listening.`, `${state.guestName}. Estaba atento.`)
						: L("You haven't told me. Say it and I'll write it up there.", 'No me lo has dicho. Dímelo y lo escribo ahí arriba.'),
					next: () => (state.guestName ? [] : [L('write my name up there', 'escribe mi nombre ahí arriba')]),
				};
		}
		if (
			w.length < 7 &&
			/^ (?:soy|somos|i am|im|we are|i m) (?:de|from|spanish|espanol\w*|canari\w*|andaluz\w*|sevillan\w*|british|american|french|german|italian) /.test(
				n,
			) &&
			!c.named.length
		)
			return {
				k: 'from',
				topic: null,
				tell: L(
					'Then we can talk in English or Spanish, whichever you like. David is in Seville.',
					'Pues nos entendemos en español o en inglés, como prefieras. David está en Sevilla.',
				),
				next: () => [L('does he speak English?', '¿habla inglés?'), L('would he relocate?', '¿se mudaría?')],
			};
		if (w.length < 6 && / (?:i am lost|im lost|i m lost|estoy perdid[oa]|me he perdido|no entiendo nada|where am i) /.test(n))
			return { again: L('what can you do?', '¿qué puedes hacer?'), keep: 1 };
		if (w.length < 7 && / (?:not convinced|unconvinced|not impressed|no me convence\w*|no me has convencido|not sure about him|no lo veo) /.test(n))
			return {
				k: 'unconvinced',
				topic: null,
				tell: L(
					"Fair. Don't take my word for it: read his code, or give me a real offer and I'll show you what matches and what doesn't.",
					'Normal. No te fíes de mí: lee su código, o pégame una oferta real y te enseño qué encaja y qué no.',
				),
				next: () => [
					L('match a job offer', 'analiza una oferta'),
					L('what are his weak points?', '¿cuáles son sus puntos débiles?'),
					L('which projects are open source?', '¿tiene código abierto?'),
				],
			};
		{
			const p = FLOW5(c) || FLOW4(c) || FLOW(c) || FLOW2(c) || FLOW3(c);
			if (p) return p;
		}
		if (
			state.topic &&
			PROJ(state.topic) &&
			w.length < 9 &&
			/ (?:que|what|which) (?:problema|problem)s? .*(?:resuelve|soluciona|solve|solves|fix|fixes) /.test(n)
		)
			return aspect(state.topic, 'why');
		/* manners first, then the question that follows them */
		{
			const m =
					/^\s*(?:(?:ok|okay|cool|great|perfect|perfecto|awesome|nice|good|thanks|thank you|thx|cheers|gracias|muchas gracias|genial|vale|so much|a lot|very much|hi|hello|hey|hola|buenas|for (?:that|this|the help|your help)|por (?:todo|la ayuda|eso))\b[\s,.!]*)+(?:(?:and|y|but|pero|so)\s+)?/i.exec(
						c.text,
					),
				r = m && c.text.slice(m[0].length).trim();
			if (
				r &&
				r.length < c.text.trim().length &&
				r.split(/\s+/).length > 1 &&
				!/^(that|this|it|eso|esto|work|job|one|enough|night|bye|idea|point|answer|trabajo|to know|saberlo|david|friend|man|bro|for|por)\b/i.test(r)
			)
				return { again: r, keep: 1 };
		}
		/* short follow-ups that only make sense with what was just said */
		if (
			state.topic &&
			w.length < 6 &&
			/^ (?:and |y )?(?:what|which|que|with what|con que)(?: is the| es el)? (?:tech|stack|technologies|technology|tecnologias?|languages?|lenguajes?) $/.test(
				n,
			) &&
			state.topic.type !== 'fact'
		)
			return stackPlan(state.topic);
		if (
			w.length < 6 &&
			/ (?:has he|did he|have he|lo ha|ha hecho|habia hecho|hizo) (?:done |hecho )?(?:that|this|it|eso|esto) (?:before|already|antes|ya)? ?$/.test(
				n,
			) &&
			state.lastTech &&
			evidence(state.lastTech).length
		)
			return { again: L(`where has he used ${state.lastTech}?`, `¿dónde ha usado ${state.lastTech}?`), keep: 1 };
		/* one thing, several questions about it in the same breath */
		{
			const m = multi(c);
			if (m) return m;
		}
		{
			const p = (KEYCAP.on || state.lastK === 'cap' || BOT.bitten() ? TALK(c) : null) || TWEAK.plan(c) || TALK(c);
			if (p) return p;
		}
		if (w.length < 5 && /^ (?:habla|hablame|en|sigue en|cambia a|responde en|contesta en) (?:en )?(?:espanol|castellano)(?: por favor)? $/.test(n))
			return {
				k: 'tongue',
				topic: undefined,
				tell: 'Claro, sigo en español. Es también la lengua materna de David.',
				next: () => ['¿quién es?', '¿en qué trabaja ahora?'],
			};
		if (
			w.length < 12 &&
			!c.named.length &&
			/ (?:que hace|a que se dedica|que haces? dia a dia|what does he do|what is he doing) (?:\w+ ){0,2}(?:en su trabajo|en el trabajo|en su curro|ahora|at work|at his job|now|dia a dia|day to day) /.test(
				n,
			)
		)
			return { again: L('what does he do at Smith.ai?', '¿qué hace en Smith.ai?'), keep: 1 };
		if (
			w.length < 15 &&
			!c.named.some(PROJ) &&
			!/ (?:what|which|que|cual|kind|type|tipo|we|i|buscamos|busco|project|projects|proyecto|proyectos|why|por|how|como|when|cuando|was|did) /.test(
				n.replace(/ (?:hola|hi|hey|hello) /, ' '),
			) &&
			((/ (?:open|looking|available|interested|searching|hunting|abierto|abierta|busca|buscando|buscar|disponible|interesado|receptivo) /.test(n) &&
				/ (?:roles?|opportunit\w+|jobs?|offers?|positions?|work|ofertas?|trabajos?|empleo|curro|propuestas?|oportunidad\w*|puestos?|vacantes?|change|cambiar|cambio|moves?) /.test(
					n,
				)) ||
				/ (?:actively looking|on the market|en el mercado|en busqueda activa|busqueda activa) /.test(n))
		)
			return { again: L('is he available?', '¿está disponible?'), keep: 1 };
		if (
			w.length < 16 &&
			!c.named.length &&
			/ (?:tests?|testing|tdd|pruebas) /.test(n) &&
			/ (?:experience|experiencia|knows?|sabe|good|familiar|comfortable|background|ci) /.test(n)
		)
			return { again: L('does he write tests?', '¿escribe tests?'), keep: 1 };
		if (
			w.length < 11 &&
			/ (?:degree|university|uni|college|universidad|carrera|grado|titulo universitario|licenciatura) /.test(n) &&
			/ (?:have|has|get|got|go|went|hold|tiene|tener|fue|estudio|hizo) /.test(n) &&
			!/ (?:matter|importa|need|hace falta) /.test(n)
		)
			return {
				k: 'edu',
				go: [by.reboot],
				topic: by.reboot,
				src: 'cv',
				tell: L(
					"My notes don't mention a university degree. What they do list are two full-stack bootcamps:",
					'Mis notas no mencionan un título universitario. Lo que sí traen son dos bootcamps full-stack:',
				),
				rows: [
					[1, 'Reboot Academy', L('Vue, Node.js, Express and MongoDB', 'Vue, Node.js, Express y MongoDB')],
					[1, 'OXYGEN Academy', L('React, Redux, Node.js and MongoDB', 'React, Redux, Node.js y MongoDB')],
				],
				next: () => [L('where is the code?', '¿dónde está el código?'), L('what did he do next?', '¿qué hizo después?')],
			};
		if (
			w.length < 20 &&
			!c.named.length &&
			/ (?:hard|difficult|tough|tricky|challenging|complex|technical|dificil|complicado|complejo|tecnico) (?:technical |tecnico )?(?:problem|challenge|bug|issue|thing|problema|reto|desafio)s? | (?:problema|reto|desafio|bug) (?:tecnico |muy )?(?:dificil|complicado|complejo|tecnico) /.test(
				n,
			)
		)
			return late.SAME('a hard problem he solved');
		if (
			w.length < 20 &&
			/ (?:en|in) (?:una|dos|tres|pocas|one|two|three|a few|\d) (?:lineas?|lines?|frases?|sentences?|palabras|words) /.test(n) &&
			/ (?:he|him|david|el|quien|who|hace|does|is|es) /.test(n) &&
			!c.named.some(PROJ)
		)
			return { again: L('summarise him in one line', 'resúmelo en una línea'), keep: 1 };
		if (
			w.length < 9 &&
			/ (?:any good|good enough|es bueno|vale la pena|worth it) /.test(n) &&
			!/ (?:ai|ia|llms?|agents?|agentes|frontend|front|backend|back|testing|tests|css|design|cloud|devops|databases?|sql) /.test(n) &&
			!c.tech.length &&
			!c.named.length &&
			!topicIs(PROJ)
		)
			return late.SAME('is he any good');
		if (
			w.length < 6 &&
			/^ (?:and |y |but |pero )?(?:why|por que|porque) (?:that|those|this|ese|esa|esos|esas|eso)(?: one| stack)? $/.test(n) &&
			/^(strength|cat|field|skills)/.test(state.lastK || 'x')
		)
			return late.SAME('and why that one');
		if (state.lastK === 'best' && w.length < 7 && / (?:why|por que|porque) /.test(n)) return late.SAME('and why that one2');
		if (
			w.length < 20 &&
			/ (?:build|make|create|design|haga|hacer|hacerme|hacernos|haria|monte|montar) (?:me |us |nos )?(?:a|an|una|un|my|our|mi|nuestra) (?:\w+ )?(?:landing|landing page|website|web|site|app|shop|store|tienda|page|pagina|logo) /.test(
				n,
			) &&
			/ (?:me|us|nos|my|our|mi|nuestra|euros?|dollars?|for|para) /.test(n) &&
			!/ (?:has|have|did|ha) /.test(n)
		)
			return late.SAME('could he build me a website');
		if (
			state.lastTech &&
			w.length < 5 &&
			/^ (?:and |y )?(?:has he used it|did he use it|does he use it|lo ha usado|lo usa|la ha usado|ha usado eso) $/.test(n)
		)
			return { again: L(`has he used ${state.lastTech}?`, `¿ha usado ${state.lastTech}?`), keep: 1 };
		if (/ (?:same|similar|misma|mismo|parecid[oa]) (?:tech|stack|technolog\w+|tools|tecnolog\w+) /.test(n) && / smith /.test(n))
			return {
				go: [by.alavera],
				topic: by.alavera,
				src: 'cv',
				tell: L(
					'By technology, Alavera: Python, Django, PostgreSQL, Redis, Celery, Docker and TypeScript, the same as at Smith.ai.',
					'Por tecnologías, Alavera: Python, Django, PostgreSQL, Redis, Celery, Docker y TypeScript, igual que en Smith.ai.',
				),
				next: () => follow(by.alavera),
			};
		/* "we're a small team that…, would he fit?" is an offer; any other introduction is polite and can be skipped */
		{
			const m = /^(.{12,}?)[,.!;:]\s+([^,.!;]{8,}\??)$/s.exec(c.text.trim());
			if (
				m &&
				/^(?:hi|hey|hello|hola|buenas|we|we're|i|i'm|my|our|soy|somos|tengo|tenemos|llevo|trabajo|estoy|busco|hago)\b/i.test(m[1]) &&
				/\?$|^(?:tell|show|give|me |cu[eé]nta|dime|ens[eé]ñ|what|who|how|can|does|is|qu[eé]|c[oó]mo|tiene|sabe)/i.test(m[2])
			) {
				if (
					/ (?:match|fit|encaja\w*|sirve|serviria|right (?:person|guy|one)|help|ayudar\w*) /.test(norm(' ' + m[2].replace(/[?.!]/g, ' ') + ' ')) &&
					late.OFF.skills(m[1]).length > 1
				)
					return { offer: c.text };
				if (m[2].trim().split(/\s+/).length > 2 && !late.OFF.skills(m[1]).length) return { again: m[2].trim(), keep: 1 };
			}
		}
		if (
			w.length < 16 &&
			/ (?:why|por que) /.test(n) &&
			/ (?:interview|entrevist\w*|meet|call|talk to|hablar con|conocer\w*|consider) /.test(n) &&
			!/ (?:leave|left|dejo) /.test(n)
		)
			return { again: L('why should I hire him?', '¿por qué contratarle?'), keep: 1 };
		if (
			w.length < 22 &&
			/ (?:schedule|set up|arrange|book|organi[sz]e|agendar|concertar|programar|organizar|fijar|quedar) /.test(n) &&
			/ (?:interview|call|meeting|chat|entrevista|llamada|reunion|cita) /.test(n) &&
			!/ (?:write|draft|email|escrib\w*) /.test(n)
		)
			return {
				k: 'contact',
				keep: 1,
				topic: null,
				tell: L(
					'Yes. The quickest way is his email: I open the draft, you add two times that suit you.',
					'Sí. Lo más rápido es su correo: yo te abro el borrador y tú pones dos horas que te vengan bien.',
				),
				gate: gateMail('An interview', 'Una entrevista'),
				next: () => [
					L('what should I ask him in an interview?', '¿qué le pregunto en una entrevista?'),
					L('what time zone is he in?', '¿en qué zona horaria está?'),
				],
			};
		if (
			c.tech.length &&
			w.length < 14 &&
			/ (?:do you|have you|are you|can you|tienes|sabes|has usado|usas|conoces) /.test(n) &&
			!/ (?:do you know if|about) /.test(n) &&
			!/ (?:made|built|written|hecho) (?:with|in|con|en) /.test(n)
		)
			return { again: L(`has he used ${list(c.tech)}?`, `¿ha usado ${list(c.tech)}?`), keep: 1 };
		{
			const y =
				/ (?:in|during|en|durante|back in|around) (20[12]\d) $/.exec(n) || / (?:doing|hacia|haciendo|working|trabajaba|hizo) .*(20[12]\d) /.exec(n);
			if (
				y &&
				w.length < 14 &&
				/ (?:doing|do|did|was|work\w*|where|hacia|haciendo|hizo|estaba|trabaj\w*|donde|que) /.test(n) &&
				!c.named.length &&
				!c.tech.length
			) {
				const Y = +y[1],
					js = KB.filter(d => d.type === 'job' && d.from[0] <= Y && (d.to || nowYM())[0] >= Y).sort(
						(a, b) => a.from[0] * 12 + a.from[1] - b.from[0] * 12 - b.from[1],
					);
				if (js.length)
					return {
						k: 'year',
						go: [js[0]],
						topic: null,
						src: 'cv',
						step: [L('look up', 'consultar'), String(Y), String(js.length)],
						tell:
							js.length > 1
								? L(`In ${Y}, in order:`, `En ${Y}, por orden:`)
								: L(`In ${Y}, one thing all year:`, `En ${Y}, una sola cosa todo el año:`),
						rows: js.map(d => [
							1,
							d.name,
							`${ROLE[d.id] || (d.id === 'self' ? L('Web developer, freelance', 'Desarrollador web, por su cuenta') : L('Full-stack bootcamp', 'Bootcamp full-stack'))}, ${d.from[0] === Y ? L('from ', 'desde ') + new Intl.DateTimeFormat(state.es ? 'es' : 'en', { month: 'long' }).format(new Date(Y, d.from[1] - 1)) : L('since ', 'desde ') + d.from[0]}`,
						]),
						next: () => [L('and before that?', '¿y antes de eso?'), L('any gaps?', '¿algún parón?')],
					};
			}
		}
		{
			const p =
				INVITE(c) ||
				(late.OFF.last &&
					state.offerAge < 9 &&
					w.length < 12 &&
					/ (?:missing|lack|gaps?|lacks?|lacking|falta|faltan|le falta|no tiene|does he not have|not have) /.test(n) &&
					lackPlan());
			if (p) return p;
		}
		if (
			!c.named.length &&
			w.length < 14 &&
			/ (?:leave|left|leaves|quit|change|changes|changed|deja|dejo|dejado|cambia|cambio|cambiado) /.test(n) &&
			/ (?:jobs|companies|last jobs|every job|trabajos|empresas|so quickly|so fast|so soon|so often|tan pronto|tan rapido|tanto) /.test(n) &&
			!/ (?:do you|would he|will he) /.test(n)
		)
			return { again: L('why so many jobs?', '¿por qué tantos trabajos?'), keep: 1 };
		{
			const p = skillsPlan(c);
			if (p) return p;
		}
		if (
			!c.named.length &&
			w.length < 10 &&
			/ (?:en ingles|in english|su ingles|his english|ingles|english) /.test(n) &&
			!/ (?:you|tu|contesta\w*|responde\w*|answer|reply|speak to me|hablame|puedes|cambia|switch) /.test(n)
		)
			return { again: L('does he speak English?', '¿habla inglés?'), keep: 1 };
		if (w.length < 8 && / (?:breed|raza|que perro es) /.test(n)) return late.SAME('what breed is she');
		if (
			!c.named.some(PROJ) &&
			/ (?:most|more|mas) (?:\w+ )?(?:users?|downloads?|stars?|popular|usuarios?|descargas?|estrellas?|downloaded|used|usado|descargado) /.test(n)
		)
			return late.SAME('which one has the most users');
		if (
			w.length < 7 &&
			/ (?:omarchy|hyprland) /.test(n) &&
			/ (?:what is|what|whats|que es|explain|and|y) /.test(n) &&
			!/ (?:plugins?|tools?|projects?|proyectos?) /.test(n)
		)
			return late.SAME('what is omarchy');
		if (w.length < 7 && / (?:cheat|cheating|cheats|trampa|trampas|hacer trampas) /.test(n) && !c.named.length && state.topic?.id !== 'alavera')
			return late.SAME('is that cheating');
		if (
			w.length < 10 &&
			/ (?:what does he (?:actually|really) do|what is he actually doing|entonces que hace|que hace (?:el )?(?:realmente|entonces|en realidad)|que hace el) /.test(
				n,
			)
		)
			return { again: L('what does he do at Smith?', '¿qué hace en Smith?'), keep: 1 };
		if (
			(c.named[0] || state.topic)?.id === 'rumio' &&
			/ (?:maps?|mapas?|gps|distances?|distancias?|geographic|geo) /.test(n) &&
			/ (?:how|como) /.test(n)
		)
			return PBANK.find(x => /how do the maps work/.test(x[1]))[0](by.rumio);
		if (state.lastK === 'edu' && w.length < 8 && / (?:matter|problem|important|worry|importa|problema|preocup\w+) /.test(n))
			return late.SAME('does it matter that he has no degree');
		if (c.tech.length && / (?:honest|honestly|sincero|sincera|sinceramente|la verdad|really) /.test(n)) {
			const r = c.text.replace(/[,.;]?\s*\b(?:be honest|honestly|to be honest|s[eé] sincer[oa]|sinceramente|la verdad|really)\b[.!?]*/gi, '').trim();
			if (r && r !== c.text) return { again: r, keep: 1 };
		}
		if (
			late.OFF.last &&
			state.offerAge < 9 &&
			w.length < 8 &&
			/^ (?:y |and |but |pero )?(?:lo de|what about|and the|the|que pasa con|how about) .*(?:madrid|office|on ?site|presencial|hybrid|hibrido|city|location|ubicacion|barcelona|london) /.test(
				n,
			)
		)
			return { again: L('would he relocate?', '¿se mudaría?'), keep: 1 };
		if (state.lastK === 'madehow' && w.length < 4 && /^ (?:y )?(?:con que|with what|how|como|en que) $/.test(n))
			return { again: L('how was this site made?', '¿cómo está hecha esta web?'), keep: 1 };
		if (
			(state.lastK === 'madehow' || /web|site|page|pagina/.test(n)) &&
			w.length < 9 &&
			/ (?:how long|cuanto tiempo|cuanto (?:tardo|tarde|le llevo|costo)) /.test(n) &&
			!/ (?:he been|lleva) /.test(n)
		)
			return late.SAME('how long did this website take');
		const SELF = /^(open the cv|abre el cv)\??$/i.test(c.text);
		if (SELF) {
			state.topic = null;
			c.d = null;
		}
		if (
			!SELF &&
			w.length < 14 &&
			/ (?:cv|resume|curriculum|resumee|vitae) /.test(n) &&
			!(/ (?:resume|resumeme) /.test(n) && (c.named.length || / (?:lo|la|esto|eso|su|todo|a|en) /.test(n)) && !/ (?:his|the|a|cv) /.test(n))
		) {
			if (/ (?:in|on|en) (?:his|the|su|el) (?:cv|resume|curriculum) /.test(n))
				return {
					again: c.text
						.replace(/\s*\b(?:in|on|en) (?:his|the|su|el) (?:cv|resume|résumé|curr[ií]culum)\b/i, '')
						.replace(/^is (.+?)\??$/i, 'does he know $1?')
						.replace(/^(?:est[aá]|sale|aparece) (.+?)\??$/i, '¿sabe $1?'),
					keep: 1,
				};
			if (!/ (?:not|nothing|except|besides|beyond|que no|fuera) /.test(n)) return { again: L('open the cv', 'abre el cv'), keep: 1 };
		}
		if (
			(w.length < 10 && / (?:his|sus|los) (?:contact )?(?:details|info|information|datos|number|phone|telefono|numero) /.test(n)) ||
			(w.length < 12 &&
				/ (?:email|e mail|mail|message|correo|mensaje|write|escrib\w+|contactar\w*|reach|get in touch) /.test(n) &&
				/ (?:him|david|his|su|al|a el|le|escribirle|escribo|contacto|contactarle) /.test(n) &&
				/ (?:write|draft|send|help|how|what|get|reach|can|could|como|escrib\w+|ayuda\w*|manda\w*|envia\w*|cual|quiero|puedo) /.test(n) &&
				!/ (?:code|summary|tests?|codigo|resumen|smith|trigo) /.test(n) &&
				!c.named.some(d => d.type !== 'fact'))
		)
			if (!/^(how do I contact him|¿cómo le contacto)/i.test(c.text)) return { again: L('how do I contact him?', '¿cómo le contacto?'), keep: 1 };
		if (
			w.length < 18 &&
			/ (?:summary|summari[sz]e\w*|summarising|summarizing|sum (?:him|it|this|that) up|resumen|resumir|resumelo|resumela|resumemelo|resumeme|resumirlo|resume|tl ?dr|tldr) | (?:in|a|one|un|una|en) (?:one |una |1 )?(?:line|sentence|linea|frase) /.test(
				n,
			) &&
			!/ (?:offer|oferta|cv|write code) /.test(n)
		) {
			const d =
					c.named.find(x => x.type !== 'fact') ||
					(state.topic &&
					state.topic.type !== 'fact' &&
					!/ (?:him|his|he|david|profile|perfil|manager|boss|jefe|forward|reenviar|su|el) /.test(n) &&
					/ (?:it|this|that|lo|la|esto|eso|resumelo|resumela|resumemelo|tldr|tl) /.test(n)
						? state.topic
						: null),
				one = / (?:line|sentence|frase|linea) /.test(n);
			if (d) return { go: [d], topic: d, k: d.id + '.short', step: [L('shorten', 'resumir'), d.name], tell: say(d), next: () => follow(d) };
			const long = L(
					'David Pallarés is a Software Engineer at Smith.ai, working full-stack with Python, Django, TypeScript and Vue. Before that he was the sole developer at TRIGO for 1 year and 4 months, with Django and React. His own work includes agentglass, an open source desktop window for coding agents, and Alavera, a live trading card game. He lives in Seville, works remotely, and speaks Spanish and English. Contact: david.pr.developer@gmail.com',
					'David Pallarés es Software Engineer en Smith.ai, full-stack con Python, Django, TypeScript y Vue. Antes fue el único desarrollador en TRIGO durante 1 año y 4 meses, con Django y React. Entre sus proyectos están agentglass, una ventana de escritorio de código abierto para agentes de código, y Alavera, un juego de cartas en directo. Vive en Sevilla, trabaja en remoto y habla español e inglés. Contacto: david.pr.developer@gmail.com',
				),
				short = L(
					'Full-stack Software Engineer at Smith.ai, and the maker of agentglass and Alavera.',
					'Software Engineer full-stack en Smith.ai, y autor de agentglass y Alavera.',
				);
			return {
				topic: null,
				k: 'summary',
				step: [L('write', 'escribir'), one ? L('one line', 'una línea') : L('a summary you can forward', 'un resumen para reenviar')],
				tell: one ? short : long,
				copy: one ? 'David Pallarés: ' + short : long,
				next: () => [L('open the cv', 'abre el cv'), L('why should I hire him?', '¿por qué contratarle?')],
			};
		}
		if (
			w.length < 10 &&
			/ (?:made|built|written|done|coded|developed) (?:with|in|using|on)| (?:con que|en que) (?:lenguaje )?(?:esta|esta|lo|la|se|ha) |(?:hecho|hecha|programad[oa]|escrit[oa]) (?:con|en) | tech(?:nolog(?:y|ies))? (?:is |are )?(?:behind|used|does it)| que tecnologias? (?:usa|lleva|tiene) /.test(
				n,
			) &&
			!/ (?:site|website|page|portfolio|web|pagina|you|tu|ti|spain|spanish|english) /.test(n)
		) {
			const d = c.named.find(PROJ) || (!c.named.length && state.topic && (PROJ(state.topic) || state.topic.type === 'job') ? state.topic : null);
			if (d) return stackPlan(d);
		}
		if (
			late.OFF.last &&
			state.offerAge < 9 &&
			w.length < 9 &&
			/ (?:match(?:es|ed)?|fits?|does he (?:have|tick)|has he got|encaja\w*|cumple|coincide\w*) /.test(n) &&
			/ (?:what|which|where|que|cuales|donde) /.test(n) &&
			!/ (?:offer|not|no|oferta) /.test(n) &&
			late.OFF.last.yes.length
		)
			return {
				k: 'offer.fit',
				topic: null,
				tell: L('From that offer, he has worked with:', 'De esa oferta, ha trabajado con:'),
				rows: late.OFF.last.yes.slice(0, 8).map(k => [
					1,
					k,
					evidence(k)
						.slice(0, 3)
						.map(d => d.name)
						.join(', ') || L('in his work', 'en su trabajo'),
				]),
				next: () => [L('so what is missing?', '¿y qué falta?'), L('how do I contact him?', '¿cómo le contacto?')],
			};
		if (
			!c.tech.length &&
			w.length < 9 &&
			/ (?:good (?:at|with)|know|knows|used?|sabe|usa|maneja|bueno (?:en|con)) /.test(n) &&
			c.w.some(x => MENTION[x])
		) {
			const x = c.w.find(x => MENTION[x]),
				[t, ...ids] = MENTION[x],
				ds = ids.map(i => by[i]).filter(Boolean);
			return {
				go: ds.slice(0, 1),
				topic: ds[0],
				k: 'mention',
				step: [L('search', 'buscar'), t, String(ds.length)],
				tell: L(
					`My notes don't grade him, but ${t} comes up in ${list(ds.map(d => d.name))}. Open one and judge for yourself.`,
					`Mis notas no le ponen nota, pero ${t} aparece en ${list(ds.map(d => d.name))}. Abre uno y júzgalo tú.`,
				),
				chips: ds.slice(0, 3),
			};
		}
		if (
			w.length < 7 &&
			/ (?:cuant[ao]s (?:personas|erais|eran|desarrolladores|devs)|how many (?:people|devs|developers)|team size) /.test(n) &&
			!/ (?:use|usan?|used|download\w*) /.test(n) &&
			!(state.topic && PROJ(state.topic))
		) {
			const e = BANK.find(b => /team size/.test(b[1]));
			return { ...e[0](), k: 'teamsize' };
		}
		if (
			w.length < 6 &&
			/ (?:de|como|as an?) (?:programador\w*|desarrollador\w*|dev|developer|programmer|engineer) /.test(n) &&
			!/ (real|good|bueno|solo|just|only) /.test(n)
		)
			return { again: L('how many years of experience as a developer?', '¿cuántos años de experiencia tiene como desarrollador?'), keep: 1 };
		if (
			/ github /.test(n) &&
			/ (he|his|david|him|tiene|su|el) /.test(n) &&
			!/ (stars?|estrellas) /.test(n) &&
			!c.named.length &&
			!/^(his github|¿su github)/i.test(c.text) &&
			w.length > 2
		)
			return { again: L('his github?', '¿su github?'), keep: 1 };
		if (
			state.topic &&
			PROJ(state.topic) &&
			!c.named.length &&
			w.length < 11 &&
			/ (?:who (?:did|does|was) .*with|with (?:who|whom|other people)|on his own|by himself|alone|con quien|con otra gente|el solo|solo o|a team|in a team|en equipo) /.test(
				n,
			) &&
			!/ (smith|trigo|like|gusta) /.test(n)
		) {
			const al = F[state.topic.id]?.alone;
			if (al) return { go: [state.topic], topic: state.topic, tell: T(al), next: () => follow(state.topic) };
			return {
				go: [state.topic],
				topic: state.topic,
				src: 'none',
				tell: L(`My notes on ${state.topic.name} don't name anyone else.`, `Mis notas de ${state.topic.name} no nombran a nadie más.`),
				next: () => follow(state.topic),
			};
		}
		if (
			((c.named.length === 1 && PROJ(c.named[0])) ||
				(!c.named.length && state.topic && PROJ(state.topic) && (c.refers || / (?:different|diferente|diferencia|better|mejor) /.test(c.n)))) &&
			/ (?:different (?:from|to|than)|difference|diferencia|se diferencia|distint[oa] (?:de|a)|compare|compara|compar\w+|versus|vs|better than|mejor que|instead of|en vez de|different from|diferente de|alternative to|alternativa a) /.test(
				n,
			)
		) {
			const d = c.named[0] || state.topic,
				own = norm(d.name + ' ' + d.id),
				x = c.raw
					.filter(
						q =>
							q.length > 2 &&
							!GEN.has(q) &&
							!/^(differ\w*|distint\w*|diferenc\w*)$/.test(q) &&
							!own.includes(q) &&
							!/^(compar\w*|versus|instead|vez|alternativ\w*|against|contra)$/.test(q),
					)
					.pop();
			if (x)
				return {
					go: [d],
					topic: d,
					k: d.id + '.versus',
					src: 'none',
					tell: [
						L(
							`I only know David's side, so I can't score it against “${x}”.`,
							`Solo conozco la parte de David, así que no puedo puntuarlo contra «${x}».`,
						),
						say(d),
					],
					next: () => follow(d),
				};
		}
		if (w.length < 7 && / (?:(?:ja|je|ha|he|ji){2,}\w*|lol|lmao|rofl|xd+|jajaj\w*) /.test(n))
			return {
				k: 'laugh',
				tell: vary(
					'laugh',
					L('Glad one of us is having fun. I only blink.', 'Me alegro. Yo solo sé parpadear.'),
					L('I will take that as five stars.', 'Me lo apunto como cinco estrellas.'),
				),
				trick: 'jump',
				next: fl,
			};
		if (
			w.length < 8 &&
			!c.named.length &&
			/^ (?:ok |ah |oh |well |hmm |mm |bueno |vale )*(?:fair(?: enough)?|makes sense|good point|got it|i see|noted|understood|harsh(?: question)?.*|tough (?:question|crowd).*|interesting|entiendo|entendido|ya veo|tiene sentido|buen punto|interesante|normal|logico|no pasa nada|that(?: is|s)? (?:fair|fine|ok|true|right)|you are right|tienes razon|true|cierto) $/.test(
				n,
			)
		)
			return {
				k: 'okay',
				tell: vary(
					'okay',
					L('Good. Keep going, I can take it.', 'Bien. Sigue, que aguanto.'),
					L('Agreed. What else?', 'De acuerdo. ¿Qué más?'),
					L('Right. Next one?', 'Eso es. ¿Siguiente?'),
				),
				next: fl,
			};
		if (
			w.length < 10 &&
			/ (vim|emacs|nano|vscode|neovim) /.test(n) &&
			/ (better|worse|sucks?|hate|not like|overrated|mejor|peor|odio|no me gusta|no gusta|asco|sobrevalorado|prefer|prefiero) /.test(n) &&
			!/ (he|his|david|el) /.test(n)
		)
			return {
				k: 'editor war',
				go: [by.keyboard],
				tell: L(
					"No war here: I'm a cursor, I work in all of them. David is the Vim one, down to his keyboard.",
					'Aquí no hay guerra: soy un cursor, trabajo en todos. El de Vim es David, hasta en el teclado.',
				),
				next: () => [L('show the keyboard', 'enseña el teclado'), L('what editor does he use?', '¿qué editor usa?')],
			};
		if (
			/ (?:i am|we are|im|estoy|estamos|soy|somos) (?:currently |ahora |also )?(?:hiring|recruiting|looking (?:for|to hire)|trying to hire|buscando|contratando|seleccionando) /.test(
				n,
			) &&
			!/ (he|him|his) /.test(n) &&
			w.length < 22
		)
			return { again: L('I am a recruiter', 'soy reclutador'), keep: 1 };
		if (
			w.length < 4 &&
			/^ (?:y |and |ok |dame |give me )?(?:another(?: one)?|one more|otra(?: mas)?|otro(?: mas)?|una mas|next(?: one)?|siguiente) $/.test(n) &&
			state.lastNext[0]
		)
			return { again: state.lastNext.find(x => /^(another|otr[ao])/i.test(x)) || state.lastNext[0], keep: 1 };
		if (
			c.named.length < 2 &&
			(c.named[0] || state.topic) &&
			/ (explain|explica\w*|describe|what is|que es) /.test(n) &&
			/ (like i am|as if|como si|kid|child|five|5|nino|abuela|grandma|simple|simply|sencill\w+|plain|non technical|not code|no programa|no se de) /.test(
				n,
			)
		) {
			const d = c.named[0] || state.topic;
			if (PLAIN[d.id]) return { k: 'plain', keep: 1, go: [d], topic: d, src: 'cv', tell: L(...PLAIN[d.id]), next: () => follow(d) };
			if (d.type !== 'fact')
				return { go: [d], topic: d, k: d.id + '.say', tell: [L('In plain words:', 'En cristiano:'), say(d)], next: () => follow(d) };
		}
	}
	const { n, w } = c;
	state.offerAge++;
	const free = !c.named.length && !c.tech.length;
	if (c.tech.length) {
		state.lastTech = c.tech[0];
		state.lastK = '';
	}
	// "where did he use it?" after a technology
	if (state.lastTech && free && /^ (?:and |y |but |pero )?(?:where|donde|in what|en que)(?: exactly| exactamente)? $/.test(n) && state.lastK === '')
		return { again: L(`where does he use ${state.lastTech}?`, `¿dónde usa ${state.lastTech}?`), keep: 1 };
	if (
		state.lastTech &&
		free &&
		w.length < 8 &&
		/ (where|donde|en que|which (?:project|job)s?) /.test(n) &&
		/ (use|used|uses|using|uso|usa|usaba|usado|utiliza|utilizado|it|eso|lo) /.test(n) &&
		!/ (live|lives|vive|from|download|descarg\w+|try|probar|trabaja|work|works) /.test(n) &&
		!(state.topic && PROJ(state.topic) && state.lastK.startsWith(state.topic.id))
	)
		return { again: L(`where does he use ${state.lastTech}?`, `¿dónde usa ${state.lastTech}?`), keep: 1 };
	// "show me", "enséñamelo": whatever we were talking about
	if (
		free &&
		w.length < 5 &&
		/^ (?:ok |vale |yes |si |pues |so |and |y |go on |venga |a ver )?(?:show (?:me|it|me it|it to me|me that|me this)|let me see(?: it)?|can i see it|ensename|ensenamelo|ensenamela|muestramelo|muestrame|quiero verlo|a verlo|lo puedo ver|puedo verlo|a ver) $/.test(
			n,
		) &&
		state.topic
	) {
		const d = state.topic;
		return PROJ(d) && d.type !== 'fact'
			? {
					go: [d],
					topic: d,
					tell: d.demo
						? L(`There it is, moving. ${d.name} also has a live demo.`, `Ahí lo tienes, en movimiento. ${d.name} también tiene demo.`)
						: d.priv
							? L(
									`There it is. ${d.name} is private, so this is as close as you get for now.`,
									`Ahí lo tienes. ${d.name} es privado, así que de momento es lo más cerca que puedes estar.`,
								)
							: L(`There it is. The code of ${d.name} is public too.`, `Ahí lo tienes. El código de ${d.name} también es público.`),
					gate: d.demo || d.code ? [L('open ', 'abrir ') + (d.demo || d.code).replace('https://', ''), d.demo || d.code] : null,
					next: () => follow(d),
				}
			: { go: [d], topic: d, tell: L(`There it is: ${d.name}.`, `Ahí lo tienes: ${d.name}.`), next: () => follow(d) };
	}
	// a bare "why?" after something about a job: the evidence, not his motives
	if (
		free &&
		w.length < 4 &&
		/^ (?:and |y |but |pero )?(?:why|why so|how so|por que|y eso|como es eso|why is that) $/.test(n) &&
		state.topic?.type === 'job' &&
		!/\.(why|left)$/.test(state.lastK)
	) {
		const p = jobPlan(state.topic);
		return {
			...p,
			tell: [L(`Because of what he did at ${state.topic.name}:`, `Por lo que hizo en ${state.topic.name}:`)],
			next: () => follow(state.topic),
		};
	}
	// still about the offer that was pasted
	if (
		late.OFF.last &&
		state.offerAge < 6 &&
		free &&
		w.length < 18 &&
		/ (hire|fit|fits|match|matches|suit|suitable|interview|worth|enough|qualified|apply|missing|lacks?|encaja|encajaria|contratar\w*|cumple|falta|le falta|vale para|valdria|entrevistar\w*|serviria|puesto|oferta|role|position|for it|for that) /.test(
			n,
		) &&
		!/ (your|you do|contact|email) /.test(n)
	) {
		const o = late.OFF.last,
			g = o.miss.slice(0, 4),
			y = o.yes.slice(0, 4),
			good = o.of ? o.yes.length / o.of : 0;
		return {
			topic: null,
			src: 'cv',
			tell: [
				o.of
					? good >= 0.7
						? L(
								`For that offer, I would talk to him: ${o.yes.length} of its ${o.of} technologies show up in his work.`,
								`Para esa oferta, yo hablaría con él: ${o.yes.length} de sus ${o.of} tecnologías aparecen en su trabajo.`,
							)
						: good >= 0.4
							? L(
									`For that offer it's a maybe: ${o.yes.length} of its ${o.of} technologies show up in his work.`,
									`Para esa oferta, depende: ${o.yes.length} de sus ${o.of} tecnologías aparecen en su trabajo.`,
								)
							: L(
									`On paper that offer isn't his: ${o.yes.length ? `only ${o.yes.length}` : 'none'} of its ${o.of} technologies ${o.yes.length === 1 ? 'shows' : 'show'} up in his work.`,
									`Sobre el papel esa oferta no es la suya: ${o.yes.length ? `solo ${o.yes.length}` : 'ninguna'} de sus ${o.of} tecnologías aparecen en su trabajo.`,
								)
					: L(
							'That offer named no technology I know, so I can only point at the rest.',
							'Esa oferta no nombraba ninguna tecnología que conozca, así que solo puedo señalar lo demás.',
						),
				y.length ? L(`For it: ${list(y)}.`, `A favor: ${list(y)}.`) : '',
				g.length
					? L(`Ask him about: ${list(g)}.`, `Pregúntale por: ${list(g)}.`)
					: o.face
						? ''
						: L('I found nothing missing in it.', 'No he visto que falte nada.'),
				o.face ? L(`The open question is the place: ${o.face}.`, `Lo que hay que hablar es el sitio: ${o.face}.`) : '',
			].filter(Boolean),
			next: () => [
				L('how do I contact him?', '¿cómo le contacto?'),
				L('what should I ask him in an interview?', '¿qué le pregunto en una entrevista?'),
			],
		};
	}
	// best project for a kind of role
	if (
		!c.named.length &&
		/ (?:recommend\w*|recomiend\w*|recomendar\w*|see first|ver primero|start with|(?:which|what|que|cual) (?:project |proyecto )?(?:should|deberia|do i|would you|miro|veo|abro)|best|mejor) /.test(
			n,
		) &&
		/ (?:projects?|proyectos?|ver|see|look) /.test(n) &&
		(n => FOR.some(([r]) => r.test(n)))(n) &&
		!/ (?:career|curso|book|libro) /.test(n)
	) {
		const f = FOR.find(([r]) => r.test(n)),
			own = c.tech.filter(t => f[2].includes(t) || t === 'React'),
			want = own.length ? own : f[2],
			ds = KB.filter(d => d.type === 'project' && d.id !== 'keyboard')
				.map(d => [want.filter(t => d.stack.includes(t)).length, d, f[2].filter(t => d.stack.includes(t)).length])
				.filter(x => x[0])
				.sort((a, b) => b[0] - a[0] || b[2] - a[2])
				.slice(0, 3)
				.map(x => x[1]);
		if (ds.length) {
			const kk = own.length ? own[0] : f[1](L);
			state.topic = ds[0];
			return {
				k: 'bestfor',
				go: [ds[0]],
				terms: want,
				topic: ds[0],
				src: 'cv',
				tell: L(
					`For ${kk}, start with ${ds[0].name}. That order is mine, going by what each one is built with.`,
					`Para ${kk}, empieza por ${ds[0].name}. Ese orden es mío, por la tecnología de cada uno.`,
				),
				rows: ds.map(d => [1, d.name, `${say(d).split(/(?<=\.) /)[0]} ${list(d.stack.filter(t => f[2].includes(t) || want.includes(t)))}.`]),
				next: () => [L(`how does ${ds[0].name} work?`, `¿cómo funciona ${ds[0].name}?`), L('match a job offer', 'analiza una oferta')],
			};
		}
	}
	if (
		!c.named.length &&
		/ (best|mejor|which|cual|relevant|relevante|show|ensename|muestrame|look at|mirar) /.test(n) &&
		/ (projects?|proyectos?|work|trabajo) /.test(n) &&
		/ (for|para|role|puesto|position|perfil|developer|side|related) /.test(n)
	) {
		const f = FOR.find(([r]) => r.test(n));
		if (f) {
			const ds = KB.filter(d => d.type === 'project')
				.map(d => [f[2].filter(t => d.stack.includes(t)).length, d])
				.filter(x => x[0])
				.sort((a, b) => b[0] - a[0])
				.slice(0, 3)
				.map(x => x[1]);
			if (ds.length) {
				const k = f[1](L);
				state.topic = ds[0];
				return {
					go: [ds[0]],
					terms: f[2],
					topic: ds[0],
					tell: L(`For ${k}, start with ${ds[0].name}.`, `Para ${k}, empieza por ${ds[0].name}.`),
					rows: ds.map(d => [1, d.name, `${say(d).split(/(?<=\.) /)[0]} ${list(d.stack.filter(t => f[2].includes(t)))}.`]),
					next: () => [L(`how does ${ds[0].name} work?`, `¿cómo funciona ${ds[0].name}?`), L('match a job offer', 'analiza una oferta')],
				};
			}
		}
	}
	return null;
};
