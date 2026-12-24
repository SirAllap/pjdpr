import { ROLE } from '../knowledge/duties.js';
import { F } from '../knowledge/notes.js';
import { X } from '../language/known-words.js';
import { L, list, say } from '../language/language.js';
import { CLASS, CLIENT, PROJ, T, follow, human, months, tick1, vary, when } from '../memory.js';
import { NO, askHim, intro1, jobPlan, leftPlan, stackPlan } from './basics.js';
import { late } from '../late.js';

/* ---- a question about one thing ---- */
export const ASPECT = [
	['free', X('free|gratis|open ?source|codigo abierto|licen[cs]e|licencia|cost|price|precio|cuesta|pay|pagar|public|publico|private|privado')],
	[
		'open',
		X(
			'open|abre|abrir|abreme|link|enlace|repo|repository|repositorio|github|source code|the code|su codigo|el codigo|codigo de|code of|visit|visitar|download|descargar|install|instalar|instala|play|try|jugar|probar|probarlo|use it|usarlo',
		),
	],
	[
		'left',
		X(
			'leave|left|leaving|quit|resign\\w*|dejo|dejar|dejaste|deja|se fue|salio|irse|fired|laid off|despid\\w+|despedido|echaron|why not (?:there|still)|end(?:ed)?|termino|acabo',
		),
	],
	['name', X('(?:that |the |su |ese |el )?name\\w*|nombre|se llama|called|difference|diferencia|what does \\w+ mean|significa')],
	[
		'why',
		X(
			'why|how come|reasons?|por que|porque|motivos?|razon|razones|para que|what for|purpose|different|special|better than|unique|diferente|especial|distinto|mejor que',
		),
	],
	['scale', X('how big|how large|size|lines of code|loc|scale|tamano|como de grande|cuantas lineas|lineas de codigo')],
	['hard', X('hard\\w*|difficult|challeng\\w+|tricky|dificil|complicado|reto')],
	['devices', X('devices?|dispositivos?|which (?:mouse|keyboard)|supported|soporta')],
	[
		'data',
		X(
			'data|datos|privacy|privacidad|safe|safely|seguro|segura|secure|security|seguridad|collect\\w*|track\\w*|recoge|local|cloud|nube|vet|veterinary|risk|peligroso|break',
		),
	],
	[
		'plat',
		X(
			'platforms?|windows|mac|macos|linux|iphone|ios|android|browser|navegador|runs? on|run it|does it run|phone|movil|where does it (?:run|work)|works? on|funciona en|donde funciona|play store|app store|languages is it',
		),
	],
	['who', X('who is it for|for whom|who (?:uses|would use|needs)|para quien|quien lo usa|target|audience|publico objetivo')],
	[
		'status',
		X(
			'finished|done|ready|released?|launched|production|status|progress|live yet|terminado|acabado|listo|lanzado|produccion|estado|abandoned|abandonado|maintained|mantiene',
		),
	],
	[
		'alone',
		X(
			'alone|by himself|on his own|team|teammates|solo|equipo|companeros|with others|colleagues|who (?:made|built|created|wrote)|quien (?:lo |la )?(?:hizo|creo)|manager|jefe',
		),
	],
	['where', X('where|donde|remote|remoto|remotely|on ?-?site|presencial|office|oficina|hybrid')],
	[
		'long',
		X(
			'how long|how much time|cuanto tiempo|cuanto lleva|cuanto estuvo|cuanto duro|cuanto dura|did it last|cuantos meses|how many (?:months|years)|duration|duracion',
		),
	],
	['when', X('when|cuando|dates?|fechas?|what year|que ano|since|desde')],
	['learn', X('learn\\w*|learnt|aprendio|aprende|achiev\\w+|logros?|consiguio|accomplish\\w*|proud|impact|results?|resultados?')],
	['like', X('did he (?:like|enjoy|love)|does he (?:like|enjoy|love)|le gust\\w+|happy|contento|feliz|enjoy|opinion|think of|opina')],
	['title', X('title|position|role|puesto|cargo|rol')],
	[
		'co',
		X('what (?:is|does) (?:\\S+ ){1,3}(?:do|company|make)?|what kind of company|que (?:es|hace) (?:la empresa )?(?:\\S+ ?){1,2}|a que se dedica'),
	],
	[
		'stack',
		X(
			'stack|tech\\w*|tecnologias?|built with|made with|hecho con|hecha con|written in|escrito en|lenguaje|language|frameworks?|used? (?:at|in|for|there)|does \\w+ use|did he use|usaba|usa|uso|tools|herramientas',
		),
	],
	[
		'how',
		X(
			'how (?:does|do|did|is|was|it)|como (?:funciona|va|esta hecho|lo hizo|se hizo|es)|under the hood|architecture|arquitectura|por dentro|internals|explain|explica\\w*|how',
		),
	],
	[
		'feat',
		X(
			'features?|what can|can \\S+|puede \\S+|does it|do with it|what does|que hace|puede hacer|puedo hacer|funciones|funcionalidades|sirve|capable|capaz',
		),
	],
];
export const aspect = (d, a, c) => {
	const f = F[d.id]?.[a];
	tick1(d, a);
	const base = { go: [d], topic: d, next: () => follow(d) };
	if (a === 'open' && d.type !== 'job') {
		const code = c && X('code|codigo|source|repo|repository|repositorio|github').test(c.n),
			u = code ? d.code : d.demo || d.code;
		return {
			...base,
			tell: u
				? null
				: d.priv
					? L(
							`${d.name} is private for now, so there is nothing to open yet.`,
							`${d.name} es privado por ahora, así que todavía no hay nada que abrir.`,
						)
					: L("I don't have a link for that one.", 'No tengo enlace de ese.'),
			gate: u ? [L('open ', 'abrir ') + u.replace('https://', '').replace(/\/$/, ''), u] : null,
		};
	}
	if (a === 'left') return d.type === 'job' ? leftPlan(d) : null;
	if (a === 'stack') return d.type === 'job' || PROJ(d) || d.id === 'keyboard' ? stackPlan(d) : null;
	if (a === 'feat' && d.type === 'job') return jobPlan(d);
	if (a === 'feat' && f)
		return {
			...base,
			tell: vary('feat', L(`What ${d.name} does:`, `Lo que hace ${d.name}:`), L(`${d.name}, in short:`, `${d.name}, en corto:`)),
			points: T(f),
		};
	if (d.type === 'job') {
		if (a === 'long')
			return {
				...base,
				step: [L('calculate', 'calcular'), d.name, human(months(d))],
				tell: L(
					`${human(months(d))}, from ${when(d.from)} to ${d.to ? when(d.to) : 'today'}.`,
					`${human(months(d))}, de ${when(d.from)} a ${d.to ? when(d.to) : 'hoy'}.`,
				),
			};
		if (a === 'when')
			return {
				...base,
				tell: d.to
					? L(`From ${when(d.from)} to ${when(d.to)}.`, `De ${when(d.from)} a ${when(d.to)}.`)
					: L(`Since ${when(d.from)}. He is still there.`, `Desde ${when(d.from)}. Sigue allí.`),
			};
		if (a === 'title')
			return {
				...base,
				tell:
					d.id === 'clarity'
						? L(
								'He joined as Junior Sourcer and became Talent Acquisition Associate in October 2022.',
								'Entró como Junior Sourcer y pasó a Talent Acquisition Associate en octubre de 2022.',
							)
						: d.id === 'reboot'
							? L('Student: it was a part-time bootcamp.', 'Alumno: era un bootcamp a tiempo parcial.')
							: `${ROLE[d.id] || L('Self-employed web developer', 'Desarrollador web autónomo')}.`,
			};
		if (a === 'co') return d.id === 'clarity' && !/ he /.test(c?.n || '') ? { ...jobPlan(d, T(f)) } : jobPlan(d);
		if (a === 'why' && !f)
			return {
				...base,
				src: 'none',
				tell: [
					NO('why'),
					d.id === 'trigo'
						? L(
								'What I can tell you: it was his longest job so far, on site in Seville and with full ownership of the code.',
								'Lo que sí sé: es su trabajo más largo hasta ahora, presencial en Sevilla y con todo el código a su cargo.',
							)
						: L(`What I can tell you is what he did at ${d.name}.`, `Lo que sí sé es qué hacía en ${d.name}.`),
				],
			};
		if (a === 'learn')
			return {
				...jobPlan(d, L('My notes have what he did, not what he took from it.', 'Mis notas tienen lo que hizo, no lo que se llevó de allí.')),
			};
		if (a === 'like')
			return {
				...base,
				src: 'none',
				tell: L(
					"How he felt about it isn't in my notes. That's a good question for him.",
					'Cómo se sintió allí no está en mis notas. Es buena pregunta para él.',
				),
				next: () => [...follow(d, 2), askHim()],
			};
		if (f) return { ...base, src: a === 'why' ? 'none' : 'cv', tell: T(f) };
		if (['how', 'name', 'who', 'status', 'scale', 'hard', 'data', 'plat', 'free', 'devices'].includes(a)) return jobPlan(d);
		return null;
	}
	if (f) return { ...base, tell: T(f) };
	if (a === 'why')
		return { ...base, src: 'none', tell: [CLASS.includes(d.id) ? L('It was coursework.', 'Era un trabajo de clase.') : NO('why'), say(d)] };
	if (a === 'free' && (d.priv || d.code))
		return {
			...base,
			tell: d.priv
				? L(`${d.name} is private for now.`, `${d.name} es privado por ahora.`)
				: L('The code is public on GitHub.', 'El código es público, en GitHub.'),
		};
	if (a === 'when' || a === 'long')
		return {
			...base,
			src: 'none',
			tell:
				L('I only have dates for jobs, not for projects.', 'Solo tengo fechas de los trabajos, no de los proyectos.') +
				(d.code ? L(' The commit history on GitHub has them.', ' En el historial de GitHub están.') : ''),
			next: () => [...(d.code ? [L(`open the ${d.name} code`, `abre el código de ${d.name}`)] : []), ...follow(d, 2)],
		};
	if (a === 'alone')
		return {
			...base,
			tell:
				d.id === 'peekbeats'
					? L('Three people built it.', 'Lo hicieron tres personas.')
					: d.id === 'frogger'
						? L('A team did, in class: separate branches, merged on GitHub.', 'Un equipo, en clase: ramas separadas que se unían en GitHub.')
						: L(`David. My notes show ${d.name} as his own.`, `David. En mis notas ${d.name} aparece como suyo.`),
		};
	if (a === 'status')
		return {
			...base,
			tell: d.priv
				? L(`${d.name} isn't public yet. My notes don't say how far along it is.`, `${d.name} todavía no es público. Mis notas no dicen cómo va.`)
				: d.id === 'agentglass'
					? T(F.agentglass.plat)
					: L("My notes don't give a status, but the code is there to check.", 'Mis notas no dan un estado, pero el código está ahí para verlo.'),
		};
	if (a === 'hard' || a === 'learn' || a === 'like' || a === 'scale') return { ...base, src: 'none', tell: [NO('misc'), say(d)] };
	if (a === 'how' && d.stack.length > 1 && !CLIENT.includes(d.id))
		return { ...base, tell: [say(d), L(`It is built with ${list(d.stack)}.`, `Está hecho con ${list(d.stack)}.`)] };
	if (d.type === 'fact') return null;
	return intro1(d);
};

Object.assign(late, { aspect });
