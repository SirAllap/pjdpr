import { DUTY } from '../knowledge/duties.js';
import { evidence } from '../knowledge/evidence.js';
import { F } from '../knowledge/notes.js';
import { KB, by, norm } from '../knowledge/projects.js';
import { L, list, say, seen } from '../language/language.js';
import { NOTHIS } from '../language/mentions.js';
import { JOBSBY, PROJ, T, follow, human, months, nowYM, techMonths, vary, when } from '../memory.js';
import { aspect } from '../plans/aspects.js';
import { gateMail } from '../plans/basics.js';
import { EMOJI, LASTS, MINUTE, MOONNOW, toLetters } from '../play/letters.js';
import { LEVEL } from './conversation.js';
import { MON } from './dates-and-doubts.js';
import { LIVE, asked1, career, careerM, deja, durs } from './repeats.js';
import { VISITOR } from './visitors.js';
import { late } from '../late.js';
import { calm } from '../../page/dom.js';
import { THEME } from '../../page/theme.js';
import { state } from '../state.js';

export const SHAPE = c => {
	{
		const r = VISITOR(c);
		if (r) return r;
	}
	const q = c.n,
		k = c.w.length,
		none = !c.named.length,
		X9 = r => r.test(q);
	if (k < 5 && /^ (?:and |y )?(?:how does it work|como funciona) $/.test(q)) {
		const W = state.topic && PROJ(state.topic) ? state.topic : LASTS.at(-1) && KB.find(d => PROJ(d) && LASTS.at(-1).toLowerCase().includes(d.id));
		if (W && F[W.id]?.how)
			return {
				k: 'how',
				keep: 1,
				go: [W],
				topic: W,
				src: 'cv',
				tell: T(F[W.id].how),
				next: () => [L('what can it do?', '¿qué puede hacer?'), L('something similar', 'algo parecido')],
			};
	}
	if (
		k < 6 &&
		/^ (?:and |y )?(?:its stack|what stack|su stack|que stack|con que esta hecho|que usa) $/.test(q) &&
		state.topic &&
		PROJ(state.topic) &&
		state.topic.stack.length
	)
		return {
			k: 'stackof',
			keep: 1,
			go: [state.topic],
			topic: state.topic,
			src: 'cv',
			tell: `${state.topic.name}: ${state.topic.stack.join(', ')}.`,
			next: () => [L('how does it work?', '¿cómo funciona?'), L('something similar', 'algo parecido')],
		};
	if (
		k < 9 &&
		late.OFF.last &&
		state.offerAge < 9 &&
		X9(/ (?:senior|junior|mid|middle|staff) /) &&
		X9(/ (?:he|es|is|sera|seria|enough|suficiente\w*|bastante) /) &&
		!c.tech.length
	)
		return LEVEL(c);
	if (
		k < 7 &&
		/ (?:senior|junior|mid|level|nivel) /.test(' ' + norm(LASTS.at(-1) || '').replace(/[^a-z ]/g, ' ') + ' ') &&
		X9(/ (?:why|por que|porque|y eso|how come|como que|really|en serio|explain|explica\w*) /)
	)
		return {
			k: 'levelwhy',
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: L(
				"Because years and responsibility don't agree. Under four years usually reads as mid-level. Carrying a company's product alone for 1 year and 4 months usually reads as more. And the word senior isn't anywhere in my notes, so I won't add it.",
				'Porque los años y la responsabilidad no dicen lo mismo. Menos de cuatro años suele leerse como nivel medio. Llevar solo el producto de una empresa 1 año y 4 meses suele leerse como más. Y la palabra senior no sale en mis notas, así que no la pongo yo.',
			),
			next: () => [L('match a job offer', 'analiza una oferta'), L('has he led a team?', '¿ha liderado un equipo?')],
		};
	if (
		k < 10 &&
		X9(/ (?:bored|boring|aburr\w+|overkill|too easy|muy facil) /) &&
		X9(/ (?:he|would|se|le|el|him|for him|para el) /) &&
		!X9(/ (?:i m|im|i am|me aburro|estoy) /) &&
		late.OFF.last &&
		state.offerAge < 9
	)
		return {
			k: 'boredjob',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: /\b(?:junior|trainee|intern|becari|pr[aá]cticas|entry)/i.test(late.OFF.last.text)
				? L(
						'He might. It asks for someone who is starting, and he has carried a product alone. Tell him what comes after the first months, because that is the part that would matter.',
						'Puede. Pide a alguien que empieza, y él ya ha llevado un producto solo. Cuéntale qué viene después de los primeros meses, que es lo que contaría.',
					)
				: L(
						"Can't say from the text. He likes building from scratch and making shaky things reliable, so if there is some of either, he'll find something to do.",
						'Por el texto no lo sé. Le gusta empezar de cero y hacer fiable lo que cojea, así que si hay algo de eso, tendrá con qué entretenerse.',
					),
			next: () => [L('should I interview him?', '¿le entrevisto?'), L('how do I contact him?', '¿cómo le contacto?')],
		};
	/* what the page itself suggests always means the same thing, whatever was said before */
	if (
		(k < 9 &&
			/^ (?:and |y |so )?(?:does he fit|would he fit|is he a fit for|encaja|encajaria|sirve)(?: el)? (?:in |en |para |for )?(?:my|our|this|the|mi|nuestra|esta|la) (?:job )?(?:offer|oferta|vacante|vacancy|position) $/.test(
				q,
			) &&
			!late.OFF.last) ||
		/^ (?:analiza|analizar|comprueba|compara|revisa|mira) (?:una|mi|la|esta) oferta(?: de trabajo)? $/.test(q)
	)
		return {
			k: 'offerask',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				'Paste the offer below, all of it. I go through what it asks for and answer line by line: what fits, what he falls short on, and what to ask him.',
				'Pega la oferta abajo, entera. Repaso lo que pide y te digo, línea por línea, qué encaja, en qué se queda corto y qué preguntarle.',
			),
			next: () => [L('use the example', 'usa el ejemplo'), L('is he senior?', '¿es senior?')],
		};
	if (k < 7 && /^ (?:and |y )?(?:what did he study|que estudio|que ha estudiado|que estudios tiene) $/.test(q))
		return {
			k: 'edu',
			keep: 1,
			go: [by.reboot],
			topic: by.reboot,
			src: 'cv',
			tell: L('Two coding programmes:', 'Dos cursos de programación:'),
			rows: [
				[
					1,
					'Reboot Academy',
					L('full-stack web development, October 2021 to May 2022', 'desarrollo web full-stack, de octubre de 2021 a mayo de 2022'),
				],
				[1, 'OXYGEN Academy', L('full-stack MERN, April to June 2023', 'full-stack MERN, de abril a junio de 2023')],
			],
			end: L('His LinkedIn has the full list.', 'La lista entera está en su LinkedIn.'),
			next: () => [L('his linkedin?', '¿su linkedin?'), L('how did he get into tech?', '¿cómo llegó a la programación?')],
		};
	if (k < 8 && none && /plugin/i.test(LASTS.at(-1) || '') && X9(/ (?:which|cual|cuales) /) && X9(/ (?:best|mejor|favou?rite|favorito) /))
		return {
			k: 'plugbest',
			keep: 1,
			go: [by.rigset],
			topic: by.rigset,
			src: 'none',
			tell: L(
				"He doesn't rank them. If you only open one, make it Rigset: it runs every device on the desk from one panel, and switches the mouse by itself when a game starts.",
				'No los ordena. Si solo abres uno, que sea Rigset: lleva todos los aparatos de la mesa desde un panel, y cambia el ratón solo al abrir un juego.',
			),
			next: () => [L('how does Rigset work?', '¿cómo funciona Rigset?'), L('what is Swapkin?', '¿qué es Swapkin?')],
		};
	{
		const V9 = c.named[0] || (state.topic && PROJ(state.topic) ? state.topic : null);
		if (k < 9 && V9 && V9.id === 'vecinal' && X9(/ (?:safe|secure|security|segur[oa]s?|seguridad|privacy|privacidad) /))
			return {
				k: 'vsafe',
				keep: 1,
				go: [by.vecinal],
				topic: by.vecinal,
				src: 'cv',
				tell: L(
					"The part I can speak for: every community is isolated, so one never sees another's data. The code is private and my notes stop there. For more, ask him.",
					'La parte que sí sé: cada comunidad está aislada, así que ninguna ve los datos de otra. El código es privado y mis notas llegan hasta ahí. Para más, pregúntale a él.',
				),
				next: () => [L('how does Vecinal work?', '¿cómo funciona Vecinal?'), L('how do I contact him?', '¿cómo le contacto?')],
			};
	}
	if (k < 8 && c.named.length === 1 && ['gmf', 'dietista'].includes(c.named[0].id) && X9(/ (?:how does|como funciona|como va|how s) /))
		return {
			k: 'site',
			keep: 1,
			go: [c.named[0]],
			topic: c.named[0],
			src: 'cv',
			tell: say(c.named[0]),
			next: () => [L('who was his first client?', '¿quién fue su primer cliente?'), L('which project is best?', '¿cuál es el mejor proyecto?')],
		};
	const Q0 = state.lastQ
			? ' ' +
				norm(state.lastQ)
					.replace(/[^a-z0-9 ]/g, ' ')
					.replace(/ +/g, ' ')
					.trim() +
				' '
			: '',
		P9 = state.topic && PROJ(state.topic) ? state.topic : null,
		TQ = state.lastTech && state.lastK === '' && evidence(state.lastTech).length ? state.lastTech : null,
		Same = (a, b) => ({ again: L(a, b), keep: 1 });
	if (
		k < 14 &&
		X9(/ (?:remember|recuerdas|did i|te he|te pregunte|pregunte|asked) /) &&
		X9(/ (?:first|primero|primera|al principio) /) &&
		X9(/ (?:ask\w*|pregunt\w*|said|say|dije|escribi) /) &&
		asked1
	)
		return {
			k: 'first',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				`You opened with “${asked1}”. I keep all of it until you reload the page.`,
				`Empezaste con «${asked1}». Lo guardo todo hasta que recargues la página.`,
			),
			next: () => [L('what can you do?', '¿qué sabes hacer?'), L('match a job offer', 'analiza una oferta')],
		};
	if (
		k < 9 &&
		none &&
		X9(
			/ what (?:is|s) (?:david|david s|his|this guy|this guy s) (?:deal|story|thing) | whats (?:his|davids) (?:deal|story|thing) | (?:david|this guy) s (?:deal|story) | de que va (?:david|este tio|este chico|este) /,
		)
	)
		return Same('who is he?', '¿quién es?');
	if (k < 9 && none && X9(/ (?:cheap|pricey|overpriced|barato|caro) /) && X9(/ (?:is|he|es|sale|sera) /))
		return Same('what is his salary?', '¿cuánto cobra?');
	if (k < 12 && none && X9(/ (?:comment|comments|comenta|comentarios|documenta|documents|document) /) && X9(/ (?:code|codigo) /))
		return {
			k: 'comments',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				"My notes don't cover his comments. Nine projects have public code, so open one and count.",
				'Mis notas no dicen si comenta el código. Hay nueve proyectos con el código público: abre uno y cuéntalos.',
			),
			next: () => [L('which projects are open source?', '¿qué proyectos son open source?'), L('does he write tests?', '¿escribe tests?')],
		};
	if (
		k < 14 &&
		none &&
		X9(/ (?:code|codigo|source) /) &&
		X9(/ (?:this|your|this chat|este chat|esta web|esta pagina|tuyo|tu) /) &&
		X9(/ (?:chat|bot|page|site|website|web|pagina|agent|agente|tuyo|your code|tu codigo) /) &&
		X9(/ (?:see|read|find|open|public|ver|leer|esta|donde|where|puedo|can|abrir) /)
	)
		return {
			k: 'mycode',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				"Mine isn't linked here. Everything I run on is in your browser, though, so the developer tools will show you all of me. For David's code, nine projects are public.",
				'El mío no está enlazado aquí. Eso sí, todo lo que soy corre en tu navegador, así que las herramientas de desarrollo te lo enseñan entero. De David hay nueve proyectos con el código público.',
			),
			next: () => [L('how do you work?', '¿cómo funcionas?'), L('which projects are open source?', '¿qué proyectos son open source?')],
		};
	if (
		k < 18 &&
		X9(/ github /) &&
		X9(/ (?:empty|not much|nothing|barely|little|quiet|no hay mucho|poco|poca|vacio|casi nada|no hay nada|inactive|activity) /)
	)
		return {
			k: 'gh.quiet',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				"I can't see GitHub from here, so I can't argue with what you saw. What I know: nine projects have public code, and Alavera and Vecinal are private. Work done at a company doesn't show there either.",
				'Desde aquí no veo GitHub, así que no te discuto lo que has visto. Lo que sé: hay nueve proyectos con el código público, y Alavera y Vecinal son privados. Lo que hace en una empresa tampoco sale ahí.',
			),
			next: () => [L('which projects are open source?', '¿qué proyectos son open source?'), L('his github?', '¿su github?')],
		};
	if (
		k < 18 &&
		X9(/ linkedin /) &&
		X9(/ (?:different|differs|doesn t match|not match|says|contradict\w*|otra cosa|distinto|diferente|no coincide|no cuadra) /)
	)
		return {
			k: 'li.diff',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				'Then trust LinkedIn on that one, and ask David. My notes are a copy he wrote, and a copy can be out of date.',
				'Entonces fíate de LinkedIn en eso, y pregúntaselo a David. Mis notas son una copia que escribió él, y una copia puede quedarse vieja.',
			),
			gate: ['david.pr.developer@gmail.com', 'mailto:david.pr.developer@gmail.com'],
			next: () => [L('list his jobs', 'sus trabajos'), L('his linkedin?', '¿su linkedin?')],
		};
	if (k < 14 && X9(/ (?:planet|saturn|planeta|saturno|bola morada|purple ball) /))
		return {
			k: 'planet',
			keep: 1,
			go: [by.agentglass],
			topic: by.agentglass,
			src: 'none',
			tell: L(
				"It's the agentglass cover: everything he used to alt-tab between, going round one window. The tags in orbit are the parts of the app.",
				'Es la portada de agentglass: todo lo que antes tenía en ventanas sueltas, girando alrededor de una sola. Las etiquetas en órbita son las partes de la app.',
			),
			next: () => [L('what is agentglass?', '¿qué es agentglass?'), L('open agentglass', 'abre agentglass')],
		};
	if (
		k < 14 &&
		none &&
		X9(/ (?:learn|learning|aprender|aprenderia) /) &&
		X9(/ (?:willing|open to|would he|want|dispuesto|estaria|querria|aprenderia) /) &&
		!late.OFF.is(c.text)
	)
		return {
			k: 'learn',
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: L(
				"My notes don't say what he wants to learn next. The record is a good sign: he went from recruiter to a company's only developer in a year and a half.",
				'Mis notas no dicen qué quiere aprender ahora. El historial pinta bien: pasó de reclutador a ser el único desarrollador de una empresa en año y medio.',
			),
			next: () => [L('how did he get into tech?', '¿cómo llegó a la tecnología?'), L('what technologies does he use?', '¿qué tecnologías usa?')],
		};
	{
		const R9 =
			k < 20 && none && [...q.matchAll(/ ([a-z]{3,10}) (?:de |del |of )?(20[12]\d)(?= )/g)].filter(m => MON[m[1]]).map(m => +m[2] * 12 + MON[m[1]]);
		if (R9 && R9.length === 2 && R9[1] >= R9[0] && !late.OFF.is(c.text)) {
			const hit = JOBSBY()
				.filter(d => {
					const f = d.from[0] * 12 + d.from[1],
						t = d.to ? d.to[0] * 12 + d.to[1] : 9e9;
					return f <= R9[1] && t >= R9[0];
				})
				.sort((a, b) => a.from[0] * 12 + a.from[1] - b.from[0] * 12 - b.from[1]);
			if (hit.length)
				return {
					k: 'range',
					keep: 1,
					go: hit.slice(0, 1),
					topic: hit[0],
					src: 'cv',
					tell: L('In those months:', 'En esos meses:'),
					rows: hit.map(d => [1, d.name, say(d).split(/(?<=\.) /)[0]]),
					next: () => [L('any gaps in his career?', '¿tiene huecos en el CV?'), L('longest job?', '¿su trabajo más largo?')],
				};
		}
	}
	if (
		k < 9 &&
		X9(/ (?:cost|costs|paid|cuesta|de pago|pagar|vale dinero) /) &&
		X9(/ (?:anything|money|something|algo|dinero|de pago|pagar) /) &&
		(P9 || PROJ(c.named[0] || {})) &&
		!X9(/ (?:free|gratis) /)
	)
		return {
			k: 'cost',
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: (c.named[0] || P9).code
				? L('Nothing. The code is public, so you can take it from GitHub.', 'Nada. El código es público, así que lo tienes en GitHub.')
				: L('My notes have no price for it, and it is not public yet.', 'Mis notas no traen precio, y todavía no es público.'),
			next: () => [L('is it live?', '¿está publicado?'), L('how does it work?', '¿cómo funciona?')],
		};
	if (
		k < 14 &&
		!late.OFF.is(c.text) &&
		none &&
		(c.tech.length || c.w.some(w => NOTHIS.includes(w))) &&
		X9(/ (?:we use|we work with|our stack|we are on|we re on|usamos|trabajamos con|nuestro stack|tenemos todo en) /)
	) {
		const T8 = [...new Set([...c.tech, ...c.w.filter(w => NOTHIS.includes(w)).map(w => w[0].toUpperCase() + w.slice(1))])].filter(
				t => !(t === 'Ruby' && c.tech.includes('Ruby on Rails')),
			),
			ok = T8.filter(t => evidence(t).length),
			no = T8.filter(t => !evidence(t).length);
		return {
			k: 'weuse',
			keep: 1,
			topic: undefined,
			src: 'cv',
			go: ok.length ? evidence(ok[0]).slice(0, 1) : undefined,
			tell: !no.length
				? L(
						`Then he can read your code from day one: ${list(ok)} ${ok.length > 1 ? 'are' : 'is'} in his work.`,
						`Entonces entiende tu código desde el primer día: ${list(ok)} ${ok.length > 1 ? 'están' : 'está'} en su trabajo.`,
					)
				: ok.length
					? L(`Half and half. ${list(ok)}: yes. ${list(no)}: not in his work.`, `A medias. ${list(ok)}: sí. ${list(no)}: no aparece en su trabajo.`)
					: L(
							`It's a gap: ${list(no)} isn't in his work. His backend is Python and Django, with Node before that. Whether that's a dealbreaker depends on how soon you need him alone on it.`,
							`Es un hueco: ${list(no)} no aparece en su trabajo. Su backend es Python y Django, y antes Node. Si es motivo para descartarle depende de lo pronto que le necesites solo con ello.`,
						),
			next: () => [L('match a job offer', 'analiza una oferta'), L('what technologies does he use?', '¿qué tecnologías usa?')],
		};
	}
	if (
		k < 16 &&
		X9(/ (?:own|owns|owning|ownership|responsab\w*|llevar|hacerse cargo) /) &&
		X9(
			/ (?:end to end|a product|the product|producto|start to finish|de principio a fin|de cabo a rabo|the whole thing|entero|a feature|features) /,
		) &&
		!late.OFF.is(c.text) &&
		!P9
	)
		return {
			k: 'owns',
			keep: 1,
			go: [by.trigo],
			topic: by.trigo,
			src: 'cv',
			tell: L('He has done it twice, once paid and once not:', 'Lo ha hecho dos veces, una cobrando y otra no:'),
			rows: [
				[
					1,
					'TRIGO',
					L(
						'sole developer, responsible for backend and frontend, across the whole development process',
						'único desarrollador, responsable de backend y frontend, en todo el proceso de desarrollo',
					),
				],
				[1, 'Rumio', L('backend, web app and mobile app on the same API', 'backend, web y app móvil sobre la misma API')],
			],
			next: () => [L('what did he do at TRIGO?', '¿qué hacía en TRIGO?'), L('how do I contact him?', '¿cómo le contacto?')],
		};
	if (k < 9 && !c.named.length && X9(/ (?:se fue|se marcho|lo dejo|leave|left|quit) /) && X9(/ (?:por que|why) /) && state.topic?.type === 'job')
		return Same(`why did he leave ${state.topic.name}?`, `¿por qué dejó ${state.topic.name}?`);
	if (
		late.OFF.last &&
		state.offerAge < 9 &&
		k < 9 &&
		X9(/ (?:how far off|how close|que tan lejos|como de lejos|le falta mucho|esta lejos|se acerca) /)
	)
		return Same('would he fit?', '¿encajaría en esa oferta?');
	if (
		k < 9 &&
		none &&
		X9(/ (?:how old|cuantos anos tiene|cuando se hizo|when was|desde cuando|last updated|ultima actualizacion|actualizad[oa]) /) &&
		X9(/ (?:portfolio|portafolio|site|website|web|page|pagina) /)
	)
		return {
			k: 'sitedate',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				"My notes don't date it. His newest entry does help: the job at Smith.ai, from January 2026.",
				'Mis notas no le ponen fecha. Lo más reciente que cuentan es su trabajo en Smith.ai, desde enero de 2026.',
			),
			next: () => [L('how was this site made?', '¿cómo está hecha esta web?')],
		};
	if (
		k < 14 &&
		none &&
		X9(
			/ (?:que (?:me )?(?:cuentas|dices|sabes|puedes decir\w*|puedes contar\w*) (?:de|sobre) (?:el|david|este chico)|what can you tell me about (?:him|david|this guy)|tell me about (?:him|david)) /,
		) &&
		!late.OFF.is(c.text)
	)
		return Same('who is he?', '¿quién es?');
	if (
		k < 10 &&
		none &&
		!c.tech.length &&
		X9(/ (?:lenguaje|lenguajes|idioma|language|languages) /) &&
		X9(/ (?:programa\w*|programming|codes?|coding|code) /) &&
		X9(/ (?:mas|most|best|mejor|favorit\w*|main|principal|sobre todo) /)
	)
		return Same('what is his strongest language?', '¿cuál es su lenguaje más fuerte?');
	if (
		k < 12 &&
		none &&
		X9(/ (?:dificil|dificiles|difficult|conflict\w*|toxic\w*|jerks?|gente complicada) /) &&
		X9(/ (?:gente|people|clientes?|clients?|companeros|colleagues|coworkers|team|equipo|personas|conflict\w*) /)
	)
		return {
			k: 'difficult',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				"Nothing about difficult people in my notes, and I'd be suspicious if there were. He has sat with clients and with a CEO, so ask him for a story.",
				'En mis notas no hay nada sobre gente difícil, y me parecería raro que lo hubiera. Ha tratado con clientes y con un CEO, así que pídele una anécdota.',
			),
			next: () => [
				L('is he a team player?', '¿trabaja bien en equipo?'),
				L('what should I ask him in an interview?', '¿qué le pregunto en una entrevista?'),
			],
		};
	if (
		k < 9 &&
		X9(/ (?:chiste|chistes|joke|jokes) /) &&
		none &&
		!X9(/ (?:chiste|joke) (?:es|is|was) /) &&
		!/^ (?:another|otro) /.test(q) &&
		!(k < 4 && !X9(/ (?:program\w*|developer|dev) /))
	)
		return Same('tell me a joke', 'cuéntame un chiste');
	if (k < 8 && (c.named[0]?.id === 'alavera' || (none && P9?.id === 'alavera'))) {
		if (
			X9(/ (?:multiplayer|multijugador|online|en linea|pvp|contra (?:otros|amigos|gente)|against (?:friends|people|others)|with friends|con amigos) /)
		)
			return {
				k: 'alavera.mp',
				keep: 1,
				go: [by.alavera],
				topic: by.alavera,
				src: 'cv',
				tell: L(
					'Yes. You play live against another person, or against an AI if nobody is around. It is still private, though, so there is no link to try it.',
					'Sí. Juegas en directo contra otra persona, o contra una IA si no hay nadie. Eso sí, todavía es privado: no hay enlace para probarlo.',
				),
				next: () => [L('how does it work?', '¿cómo funciona?'), L('when is it out?', '¿cuándo sale?')],
			};
		if (X9(/ (?:disconnect\w*|drops?|connection|loses|se cae|desconect\w*|se va|conexion|lag|internet) /))
			return {
				k: 'alavera.drop',
				keep: 1,
				go: [by.alavera],
				topic: by.alavera,
				src: 'cv',
				tell: L(
					"My notes say matches run over WebSockets, with Redis keeping track of who is there. What happens to the match when someone drops isn't written down. Good one to ask him.",
					'Mis notas dicen que las partidas van por WebSockets y que Redis lleva la cuenta de quién está. Qué pasa con la partida si alguien se cae no está escrito. Buena pregunta para él.',
				),
				next: () => [L('what was the hard part?', '¿qué fue lo difícil?'), L('how do I contact him?', '¿cómo le contacto?')],
			};
	}
	if (
		k < 12 &&
		X9(/ (?:codex|claude code|gemini|opencode|copilot|cursor|aider) /) &&
		c.named[0]?.id === 'agentglass' &&
		X9(/ (?:can|does|work\w*|use|with|funciona|sirve|puedo|con|usar) /)
	) {
		const y9 = X9(/ (?:codex|claude code|gemini|opencode) /);
		return {
			k: 'ag.with',
			keep: 1,
			go: [by.agentglass],
			topic: by.agentglass,
			src: 'cv',
			tell: y9
				? L('Yes. It works with Claude Code, Codex, Gemini CLI and OpenCode.', 'Sí. Funciona con Claude Code, Codex, Gemini CLI y OpenCode.')
				: L(
						"That one isn't in my notes. The ones that are: Claude Code, Codex, Gemini CLI and OpenCode.",
						'Ese no está en mis notas. Los que sí: Claude Code, Codex, Gemini CLI y OpenCode.',
					),
			next: () => [L('open agentglass', 'abre agentglass'), L('is it free?', '¿es gratis?')],
		};
	}
	if (
		k < 12 &&
		none &&
		X9(/ (?:replace\w*|take his job|reemplaz\w*|sustitu\w*|quitar\w* el trabajo|obsolete) /) &&
		X9(/ (?:ai|ia|robots?|machines?|agents?|agentes|llms?) /)
	)
		return {
			k: 'replaced',
			keep: 1,
			go: [by.smith],
			topic: undefined,
			src: 'none',
			tell: L(
				"I can't see the future, only his notes. They say he works with coding agents every day, and that he decides what gets built and checks what comes back. That's the side of the desk I'd want to be on.",
				'El futuro no lo veo, solo sus notas. Dicen que construye la parte que hace trabajar juntos a los agentes, y que él decide qué se hace y revisa lo que vuelve. Yo querría estar de ese lado de la mesa.',
			),
			next: () => [L('how does he use AI?', '¿cómo usa la IA?'), L('what is agentglass?', '¿qué es agentglass?')],
		};
	if (
		late.OFF.last &&
		state.offerAge < 9 &&
		k < 9 &&
		X9(/ (?:demasiado|overqualified|too senior|too much|too good|sobrecualificad\w*|se le queda) /)
	) {
		const j9 = /\b(?:junior|trainee|intern|becari[oa]|pr[aá]cticas|graduate|entry)\b/i.test(late.OFF.last.text || '');
		return {
			k: 'offer.over',
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: j9
				? L(
						"He may be. The offer says junior and he already carried a company's product alone at TRIGO. Whether he'd take it is his call, so be clear about it from the start.",
						'Puede que sí. La oferta dice junior y él ya llevó solo el producto de una empresa, en TRIGO. Si le interesa lo decide él, así que díselo claro desde el principio.',
					)
				: L(
						"I don't see it. The offer doesn't call itself junior, and he has been a developer since March 2023.",
						'No lo veo. La oferta no se presenta como junior, y él es desarrollador desde marzo de 2023.',
					),
			next: () => [L('how do I contact him?', '¿cómo le contacto?'), L('is he senior?', '¿es senior?')],
		};
	}
	if (
		k < 8 &&
		none &&
		X9(/ (?:worth it|merecio la pena|sirvio de algo|valio la pena) /) &&
		(state.topic?.id === 'reboot' || (state.lastSay && /bootcamp|Reboot/.test(state.lastSay)))
	)
		return {
			k: 'worth',
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: L(
				"He doesn't say in my notes. What came after does: ten months later he was working as a developer, and he hasn't stopped since.",
				'En mis notas no lo dice. Lo que vino después sí: diez meses más tarde ya trabajaba de desarrollador, y no ha parado desde entonces.',
			),
			next: () => [L('and after that?', '¿y después?'), L('does he have a degree?', '¿tiene carrera?')],
		};
	if (
		k < 12 &&
		none &&
		X9(/ (?:tech|technology|stack|tecnologia|behind|detras|built with|hecho con|works?) /) &&
		X9(/ (?:this chat|this bot|the chat|the bot|este chat|este bot|el chat|this agent|behind you|this assistant) /)
	)
		return Same('how do you work?', '¿cómo funcionas?');
	if (
		k < 9 &&
		none &&
		X9(/ (?:screenshots?|capturas?|mockups?|renders?|imagenes|images|covers?|portadas?) /) &&
		X9(/ (?:real|reales|fake|falsas?|actual|de verdad|true) /)
	)
		return {
			k: 'covers',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				'The covers are teasers drawn for this page, not screenshots, so read the numbers on them as props. The real things are behind the buttons: agentglass has a live demo and most of the others have public code.',
				'Las portadas son un adelanto dibujado para esta página, no capturas, así que los números que salen son atrezo. Lo de verdad está en los botones: agentglass tiene demo y casi todos los demás, el código público.',
			),
			next: () => [L('what can I try now?', '¿qué puedo probar ya?'), L('which projects are open source?', '¿qué proyectos son open source?')],
		};
	if (
		k < 5 &&
		none &&
		P9 &&
		/^(?:y |and |but |pero )?(?:why|why so|por que|como asi|how so)$/.test(q.trim()) &&
		/ (?:complicad\w*|dificil|hard\w*|complex|challenging|ambicios\w*|ambitious|impressive|impresionante|grande|biggest) /.test(Q0)
	)
		return Same('why that one?', '¿por qué ese?');
	if (
		k < 8 &&
		none &&
		/^ (?:and |so |y |pero |hey |hi |hola )*(?:who (?:is|s|the hell is)|quien es|whos) (?:this |the |este |el |ese )?(?:david|dpr|sirallap|guy|dude|tio|chico|david p\w*|david pallares\w*)(?: exactly| exactamente| then| anyway| robaina)* $/.test(
			q,
		)
	)
		return Same('who is he?', '¿quién es?');
	if (
		k < 12 &&
		none &&
		X9(/ (?:real|human|person|persona|humano) /) &&
		X9(/ (?:talk|speak|hablar|hablo|chat|contact|ponme|pasame) /) &&
		X9(/ (?:david|him|human|person|someone|alguien|persona|humano|el) /)
	)
		return Same('how do I contact him?', '¿cómo le contacto?');
	if (
		k < 9 &&
		none &&
		X9(/ (?:who|quien|quienes) /) &&
		X9(
			/ (?:made|built|created|programmed|coded|wrote|programo|hizo|creo|desarrollo|invento) (?:you|this|esto|esta web|este chat|it) | (?:te|esto) (?:programo|hizo|creo|desarrollo|ha hecho|ha programado) | te (?:programo|hizo|creo|desarrollo|invento) /,
		) &&
		!P9
	)
		return {
			k: 'maker',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				"David. I'm rules and a search over his notes, with no language model behind me, so if I say something odd, it's on him.",
				'David. Soy reglas y un buscador sobre sus notas, sin modelo de lenguaje detrás, así que si digo algo raro, la culpa es suya.',
			),
			next: () => [L('how do you work?', '¿cómo funcionas?'), L('how was this site made?', '¿cómo está hecha esta web?')],
		};
	if (
		k < 11 &&
		none &&
		X9(/ (?:built|build|made|make|coded|hizo|hecho|programado|diseno|design|designed) /) &&
		X9(/ (?:this|esta|the) (?:web ?site|site|page|portfolio|web|pagina) /) &&
		X9(/ (?:himself|alone|he|did|solo|el mismo|el|by hand) /) &&
		!X9(/ (?:how|como|could|would|can|podria|me|for us|for me) /)
	)
		return Same('how was this site made?', '¿cómo está hecha esta web?');
	if (
		k < 9 &&
		none &&
		X9(/ (?:mouse|raton) /) &&
		X9(/ (?:thing|project|app|about|cosa|proyecto|lo del|panel|one) /) &&
		!X9(/ (?:layer|capa|keyboard|teclado) /)
	)
		return Same('what is Rigset?', '¿qué es Rigset?');
	if (
		k < 9 &&
		none &&
		X9(/ (?:accurate|accuracy|reliable|trust you|fiable|fiarme de ti|preciso|te equivocas|wrong|make things up|te inventas) /) &&
		X9(/ (?:you|your|eres|ti|te) /) &&
		!X9(/ (?:said|that|eso|dijiste) /)
	)
		return {
			k: 'accurate',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				"On what's in my notes, very: I copy, I don't compose. On what isn't, I say so. Where I do slip is in reading a question wrong, so if an answer looks sideways, ask it another way.",
				'En lo que está en mis notas, mucho: copio, no redacto. En lo que no está, lo digo. Donde sí fallo es al leer mal una pregunta: si la respuesta sale torcida, dímelo de otra manera.',
			),
			next: () => [L('what do you not know?', '¿qué no sabes?'), L('his github?', '¿su github?')],
		};
	if (
		k < 12 &&
		none &&
		X9(/ contribut\w+| contribu\w+ | aporta\w* | colabora\w* /) &&
		X9(/ (?:other|others|open source|other people s|otros|ajenos|codigo abierto|external) /)
	)
		return {
			k: 'contrib',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				"My notes only list his own projects, nine of them with public code. Contributions to other people's would show on his GitHub.",
				'Mis notas solo traen proyectos suyos, nueve con el código público. Si ha contribuido a otros, se verá en su GitHub.',
			),
			gate: ['github.com/SirAllap', 'https://github.com/SirAllap'],
			next: () => [L('which projects are open source?', '¿qué proyectos son open source?')],
		};
	if (
		k < 18 &&
		none &&
		X9(/ (?:which|what|where|cual|que|donde) /) &&
		X9(/ (?:project|one|repo|start|look|open|proyecto|empiezo|miro|abro) /) &&
		X9(/ (?:only care about|care about|interested in|into|just want|if i want|me interesa|me importa|solo quiero) /)
	) {
		const ar = X9(/ (?:backend|back end|api|apis) /)
			? ['backend', 'backend']
			: X9(/ (?:frontend|front end|front|react|ui) /)
				? ['frontend', 'frontend']
				: X9(/ (?:mobile|movil|android|ios) /)
					? ['mobile', 'móvil']
					: X9(/ (?:ai|agents|ia|agentes|llm\w*) /)
						? ['AI agents', 'agentes de IA']
						: null;
		if (ar) return Same(`which project is best for ${ar[0]}?`, `¿qué proyecto es mejor para ${ar[1]}?`);
	}
	if (k < 9 && none && X9(/ (?:teach|mentor|tutor|ensenar\w*|clases|dar clase) /) && X9(/ (?:me|us|my|someone|alguien|clases) /))
		return {
			k: 'teach',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				"My notes don't have him teaching. The nearest thing: at Smith.ai he takes part in code reviews, and he learned this trade himself while working another job. If it's a serious ask, write to him.",
				'En mis notas no da clases. Lo más parecido: en Smith.ai participa en las revisiones de código, y él aprendió esto mientras trabajaba de otra cosa. Si va en serio, escríbele.',
			),
			gate: ['david.pr.developer@gmail.com', 'mailto:david.pr.developer@gmail.com'],
			next: () => [L('how did he get into tech?', '¿cómo llegó a la tecnología?')],
		};
	if (
		late.OFF.last &&
		state.offerAge < 9 &&
		k < 10 &&
		X9(/ (?:waste of (?:my |your |our )?time|perder el tiempo|perdida de tiempo|be honest|se sincero|honestly) /)
	)
		return Same('should I still interview him?', '¿le entrevisto igualmente?');
	if (
		k < 16 &&
		c.named.length === 1 &&
		c.named[0].id === 'agentglass' &&
		X9(/ (?:vs ?code|vscode|visual studio|cursor|jetbrains|zed|iterm|warp) /) &&
		X9(/ (?:vs|versus|diferencia|difference|instead|better|mejor|why not|por que no|compar\w*) /)
	)
		return {
			k: 'ag.vs',
			keep: 1,
			go: [by.agentglass],
			topic: by.agentglass,
			src: 'cv',
			tell: L(
				"An editor is where you write code. agentglass is where you watch the agents that write it: their terminals, their diffs, their pull requests and the approvals they are waiting for, all in one window. You'd keep your editor.",
				'Un editor es donde escribes código. agentglass es donde vigilas a los agentes que lo escriben: sus terminales, sus diffs, sus pull requests y las aprobaciones que esperan, todo en una ventana. El editor te lo quedas.',
			),
			next: () => [L('open agentglass', 'abre agentglass'), L('why did he build it?', '¿por qué lo hizo?')],
		};
	{
		const e9 = EMOJI(c.text),
			GL = document.documentElement.classList.contains('gl-on');
		if (e9 && GL)
			return {
				k: 'emoji',
				topic: undefined,
				src: 'none',
				tell: vary(
					'emoji',
					L('Hold on, I can do that one.', 'Espera, ese me sale.'),
					L('Again? Fine. Watch the letters.', '¿Otro? Venga. Mira las letras.'),
					L("I'd pay to see you find one I can't do.", 'A ver si encuentras uno que no me salga.'),
				),
				act: toLetters('~' + e9),
				next: () => [
					L('the moon tonight', 'la luna de esta noche'),
					L('make the letters gold', 'pon las letras doradas'),
					L('who is he?', '¿quién es?'),
				],
			};
	}
	if (
		k < 9 &&
		none &&
		X9(/ (?:moon|la luna|luna llena|moon phase|fase lunar|fases de la luna) /) &&
		!X9(/ (?:dog|perra|perro|raza|breed|ears?|oreja|project|proyecto) /) &&
		X9(/ (?:moon|tonight|phase|noche|fase|llena|hoy) /)
	) {
		const m = MOONNOW(),
			GL = document.documentElement.classList.contains('gl-on');
		return {
			k: 'moon',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: [
				`${m.name}, ${L(`${m.lit}% lit tonight.`, `iluminada al ${m.lit} % esta noche.`)}`,
				L('His Linux bar shows it too: it is one of the waybar-scripts.', 'Su barra de Linux también la enseña: es uno de los waybar-scripts.') +
					(GL ? ' ' + L('Tap the moon.', 'Toca la luna.') : ''),
			],
			act: GL ? toLetters('moon') : undefined,
			next: () => [L('who is Luna?', '¿quién es Luna?'), L('what is waybar-scripts?', '¿qué es waybar-scripts?')],
		};
	}
	if (
		k < 8 &&
		none &&
		X9(/ (?:his|david s|s|su|the guy s) (?:background|trayectoria|historia|story)(?: story)? | (?:background|trayectoria) (?:of|de) /) &&
		!X9(/ (?:portrait|picture|photo|retrato|foto|cards?|cartas) /)
	)
		return Same('how did he get into tech?', '¿cómo llegó a la tecnología?');
	if (
		k < 11 &&
		none &&
		!c.tech.length &&
		X9(/ (?:which|cual|en cual|que) /) &&
		X9(/ (?:best at|better at|strongest|mejor|se le da) /) &&
		/ (?:react|redux|python|django|typescript|node|javascript|php|vue|kotlin|language|languages|frontend|backend|lenguaje) /.test(Q0)
	)
		return Same('what is his strongest skill?', '¿cuál es su punto fuerte?');
	if (
		k < 9 &&
		none &&
		X9(/ (?:what is|what s|whats|que es|que son|what are) (?:an? |un |una |los |las )?(?:pull requests?|prs?|diffs?|merge requests?) /)
	)
		return {
			k: 'pr',
			keep: 1,
			go: [by.agentglass],
			topic: undefined,
			src: 'none',
			tell: L(
				'A pull request is a proposed change to the code: someone else reads it before it goes in. Code reviews are part of his job at Smith.ai, and agentglass keeps them next to the agents that open them.',
				'Una pull request es un cambio propuesto en el código: otra persona lo lee antes de que entre. Las revisiones de código son parte de su trabajo en Smith.ai, y agentglass las tiene al lado de los agentes que las abren.',
			),
			next: () => [L('what is agentglass?', '¿qué es agentglass?'), L('does he do code reviews?', '¿hace revisiones de código?')],
		};
	if (
		k < 16 &&
		none &&
		!late.OFF.is(c.text) &&
		c.w.some(w => NOTHIS.includes(w)) &&
		X9(/ (?:quiero|busco|necesito|need|want|looking for|fix|arregl\w*|contratar|hire|help with|ayuda con) /)
	) {
		const W = c.w.filter(w => NOTHIS.includes(w)).map(w => w[0].toUpperCase() + w.slice(1));
		return {
			k: 'notfor',
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: L(
				`${list(W)} isn't in his work, so he may not be your person for that. If it's really a web app or a backend you need, that is his ground.`,
				`${list(W)} no aparece en su trabajo, así que puede que no sea tu persona para eso. Si lo que necesitas es una aplicación web o un backend, ahí sí.`,
			),
			gate: ['david.pr.developer@gmail.com', 'mailto:david.pr.developer@gmail.com'],
			next: () => [L('what technologies does he use?', '¿qué tecnologías usa?'), L('his client work?', '¿trabajos para clientes?')],
		};
	}
	if (
		k < 10 &&
		none &&
		X9(/ (?:raro|rara|weirdest|weird|strangest|oddest|extrano|curioso|friki) /) &&
		X9(/ (?:proyecto|project|cosa|thing|hecho|built|tiene|app|tool) /)
	)
		return Same("what's the weirdest thing he has built?", '¿qué es lo más raro que ha hecho?');
	if (
		k > 4 &&
		k < 26 &&
		none &&
		!late.OFF.is(c.text) &&
		!late.OFF.on &&
		(c.tech.length || c.w.some(w => NOTHIS.includes(w))) &&
		/^ (?:hola |hi |hello |buenas |hey )*(?:we |i |yo |nosotros )?(?:necesit\w+|busc\w+|need|looking for|am looking for|are looking for) /.test(q) &&
		X9(/ (?:alguien|someone|persona|person|perfil|profile|dev|developer|desarrollador\w*|programador\w*|engineer|ingenier\w+) /)
	)
		return { offer: c.text };
	if (
		k < 14 &&
		none &&
		c.tech.length === 1 &&
		!evidence(c.tech[0]).length &&
		X9(/ (?:learn|aprender\w*|aprende) /) &&
		!/ (?:any chance|quickly) /.test(q)
	)
		return Same(`any chance he learns ${c.tech[0]} quickly?`, `¿aprendería ${c.tech[0]} rápido?`);
	if (k < 14 && none && X9(/ (?:hacker|cowboy|craftsman|perfectionist|perfeccionista|artesano|chapuzas) /) && !X9(/ (?:hacker ?news|hackathon) /))
		return {
			k: 'kind',
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: L(
				"Both show. The engineer reviews his team's code and cares that it still makes sense six months later. The tinkerer put the moon phase in his Linux bar and hid the YouTube Music player so it can't steal focus.",
				'Se le ven los dos lados. El ingeniero revisa el código de su equipo y quiere que se entienda seis meses después. El manitas puso la fase de la luna en su barra de Linux y escondió el reproductor de YouTube Music para que no le robe el foco.',
			),
			next: () => [
				L('what does he care about?', '¿qué le importa?'),
				L("what's the weirdest thing he has built?", '¿qué es lo más raro que ha hecho?'),
			],
		};
	if (
		k < 14 &&
		(none || c.named[0]?.id === 'alavera') &&
		X9(/ (?:cards?|cartas) /) &&
		X9(/ (?:draw\w*|drew|his|artist|who|quien|dibuj\w*|suyas?|suyos?|story|historia|made|hizo) /) &&
		!X9(/ (?:graphics|graficas|credit) /)
	)
		return Same('who drew the Alavera cards?', '¿quién dibujó las cartas de Alavera?');
	if (
		k < 9 &&
		X9(/ sirallap /) &&
		!X9(/ (?:come from|viene|origin|origen) /) &&
		X9(/ (?:pronounce|say|mean|means|name|pronuncia|significa|que es|what is|why|por que) /)
	)
		return {
			k: 'sirallap',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				"Read it backwards: Pallaris, near enough to Pallarés. That's my reading, he hasn't written it down.",
				'Léelo al revés: Pallaris, casi Pallarés. Es lo que leo yo, él no lo ha dejado escrito.',
			),
			next: () => [L('his github?', '¿su github?'), L('who is he?', '¿quién es?')],
		};
	if (
		k < 12 &&
		none &&
		X9(/ (?:chatgpt|chat gpt|gpt|claude|an ai|ai|ia|una ia|gemini) /) &&
		X9(/ (?:write|wrote|written|made|make|generated|build|built|escrito|escribio|hecho|hizo|generad\w*) /) &&
		X9(/ (?:this|page|site|website|web|esta|esto|pagina) /)
	)
		return {
			k: 'aimade',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				"He builds with coding agents, and this page is no exception. The facts are his: jobs, dates and projects come from what he wrote. And I'm not one of them: I'm rules and a search.",
				'Él construye con agentes de código, y esta página no es una excepción. Los datos son suyos: trabajos, fechas y proyectos salen de lo que escribió él. Y yo no soy uno de ellos: soy reglas y un buscador.',
			),
			next: () => [L('how does he use AI?', '¿cómo usa la IA?'), L('how was this site made?', '¿cómo está hecha esta web?')],
		};
	if (k < 10 && none && X9(/ (?:versions|versiones) /) && c.tech.length)
		return Same('which version of Python does he use?', '¿qué versión de Python usa?');
	if (k < 7 && none && X9(/ (?:sentimientos|feelings|emotions|conscious|sentient|consciente|alma|soul) /))
		return {
			k: 'feel',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				'One, and it blinks. The rest are rules. Though I do flinch if you poke me.',
				'Uno, y parpadea. Lo demás son reglas. Aunque si me tocas, me encojo.',
			),
			trick: 'wink',
			next: () => [L('what are you?', '¿qué eres?'), L('do a flip', 'haz una voltereta')],
		};
	if (
		k < 12 &&
		none &&
		X9(/ (?:technical|coding|take ?home|prueba|code|live coding) (?:test|challenge|interview|tecnica|exercise|assignment)?/) &&
		X9(/ (?:willing|would he|do a|take a|hace|haria|ok with|accept|aceptaria|dispuesto|pass|hacer) /) &&
		X9(/ (?:test|challenge|take ?home|prueba|assignment|live coding|exercise) /)
	)
		return {
			k: 'techtest',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				"My notes don't say how he feels about them. If you want something to judge first, nine projects have public code. Then ask him to walk you through one: it beats a puzzle.",
				'Mis notas no dicen qué le parecen. Si quieres algo que juzgar antes, hay nueve proyectos con el código público. Luego pídele que te explique uno: vale más que un acertijo.',
			),
			gate: ['david.pr.developer@gmail.com', 'mailto:david.pr.developer@gmail.com'],
			next: () => [
				L('which projects are open source?', '¿qué proyectos son open source?'),
				L('what should I ask him in an interview?', '¿qué le pregunto en una entrevista?'),
			],
		};
	if (
		k < 12 &&
		X9(/ (?:unit|unitarios?|e2e|end to end|integration) /) &&
		X9(/ (?:or|o|just|solo|only|both) /) &&
		X9(/ (?:tests?|testing|pruebas|e2e) /)
	)
		return {
			k: 'unit',
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: L(
				"My notes say end-to-end tests at OXYGEN, and 226 test suites running in CI for Alavera. They don't split those into unit and the rest.",
				'Mis notas dicen tests end-to-end en OXYGEN y 226 baterías de pruebas en CI para Alavera. No separan cuáles son unitarios.',
			),
			next: () => [
				L('does he do code reviews?', '¿hace revisiones de código?'),
				L('what should I ask him in an interview?', '¿qué le pregunto en una entrevista?'),
			],
		};
	if (
		k < 9 &&
		none &&
		X9(/ (?:convinced|convencid[oa]|sold|me has convencido|you got me|me vale|next step|siguiente paso|now what|y ahora que) /) &&
		!X9(/ (?:bored|aburr\w*|not|no) /)
	)
		return {
			k: 'sold',
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: L(
				"Then write to him. One line about the job and when you're free is enough, and I can start the email for you.",
				'Pues escríbele. Con una línea sobre el puesto y cuándo te viene bien basta, y el correo te lo empiezo yo.',
			),
			gate: ['david.pr.developer@gmail.com', 'mailto:david.pr.developer@gmail.com'],
			next: () => [L('write the email for me', 'escríbeme el correo'), L('open the cv', 'abre el cv')],
		};
	if (k < 9 && none && X9(/ (?:iphone|ios|ipad) /) && !c.tech.includes('Swift') && X9(/ (?:app|apps|version|for|para|run|funciona|hay) /))
		return {
			k: 'iphone',
			keep: 1,
			go: [by.rumio],
			topic: undefined,
			src: 'cv',
			tell: L(
				"Not to download today. Fulla is Android only. Rumio's mobile app is in React Native, which can target iPhone, but my notes don't say it is out there.",
				'Para descargar hoy, no. Fulla es solo para Android. La app de Rumio es React Native, que sirve para iPhone, pero mis notas no dicen que esté publicada.',
			),
			next: () => [L('what is Rumio?', '¿qué es Rumio?'), L('what is Fulla?', '¿qué es Fulla?')],
		};
	if (
		P9 &&
		none &&
		k < 10 &&
		X9(/ (?:windows|mac|macos|linux) /) &&
		X9(/ (?:instal\w+|install|funciona|run|runs|work|works|usar\w*|use|corre|va|vale|on|en) /)
	)
		return { ...aspect(P9, 'plat'), keep: 1 };
	if (
		k < 10 &&
		none &&
		!P9 &&
		X9(
			/ (?:en empresas|at companies|in companies|in a company|en una empresa|real companies|por cuenta ajena|as an employee|without freelance|sin contar freelance) /,
		) &&
		!X9(/ (?:grande\w*|big|large|que|what|which|cual\w*|small|pequen\w+) /)
	)
		return {
			k: 'emp9',
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: L(
				'Leaving freelance out, since July 2023, so more than three years, at four companies: OXYGEN, Nextpyme, TRIGO and Smith.ai.',
				'Sin contar lo de autónomo, desde julio de 2023, así que más de tres años, en cuatro empresas: OXYGEN, Nextpyme, TRIGO y Smith.ai.',
			),
			next: () => [L('list his jobs', 'lista sus trabajos'), L('longest job?', '¿el trabajo más largo?')],
		};
	if (
		k < 14 &&
		none &&
		X9(/ (?:experience|experiencia|worked|work|trabajado|sabe|know|knows|does he do|good|bueno|used|familiar|controla|maneja|strong|skills?) /) &&
		X9(/ (?:ai agents?|agentic|agentes de ia|agentes|ai|ia|artificial intelligence|inteligencia artificial) /) &&
		!X9(
			/ (?:you|your|tu|eres|orchestrat\w*|orquest\w*|production|produccion|how long|cuanto|use ai|usa ia|think|opina|train|trains|model|models|modelos) /,
		) &&
		!late.OFF.is(c.text)
	)
		return {
			k: 'aiexp',
			keep: 1,
			go: [by.smith, by.agentglass],
			topic: by.agentglass,
			src: 'cv',
			tell: L(
				'Two kinds, and they are different things. At Smith.ai he integrates LLM technologies into the product. On his own he works with coding agents every day, and builds tools for them:',
				'De dos tipos, y son cosas distintas. En Smith.ai integra tecnologías LLM en el producto. Por su cuenta trabaja a diario con agentes de código, y les hace herramientas:',
			),
			chips: ['agentglass', 'swapkin', 'context-diet', 'local-review'].map(i => by[i]),
			next: () => [L('why did he build agentglass?', '¿por qué hizo agentglass?'), L('what does he do at smith?', '¿qué hace en smith?')],
		};
	if (
		k < 12 &&
		none &&
		X9(/ (?:explain|explica\w*|describe|cuentame|what is|what s|que es) /) &&
		X9(/ (?:his job|his work|what he does|su trabajo|lo que hace|su curro|a que se dedica) /) &&
		X9(/ (?:simple|simply|simpler|plain|easy|facil|sencillo|sencillas|cristiano|normal|eli5|my mum|my mom|mi madre|mi abuela|grandma|kid|nino) /)
	)
		return Same('explain his job at smith to a non technical person', 'explicame su trabajo en smith para no tecnicos');
	if (LASTS.at(-1) !== q) {
		LASTS.push(q);
		LASTS.length > 5 && LASTS.shift();
	}
	if (
		k < 5 &&
		none &&
		!c.tech.length &&
		/^ (?:and |y |what about |que tal )?(?:con |with |in |en )?(swift|objective c|flutter|dart|elixir|scala|haskell|cobol|perl|ruby|rails|golang|rust|c sharp|dotnet|net|java|matlab|unity|unreal) $/.test(
			q,
		)
	) {
		const w =
				/(swift|objective c|flutter|dart|elixir|scala|haskell|cobol|perl|ruby|rails|golang|rust|c sharp|dotnet|net|java|matlab|unity|unreal) $/.exec(
					q,
				)[1],
			W =
				{ 'c sharp': 'C#', dotnet: '.NET', net: '.NET', golang: 'Go', 'objective c': 'Objective-C', cobol: 'COBOL', matlab: 'MATLAB' }[w] ||
				w[0].toUpperCase() + w.slice(1);
		if (!evidence(W).length)
			return {
				k: 'notech9',
				keep: 1,
				src: 'cv',
				tell: /swift|objective/.test(w)
					? L(
							`No ${W} in my notes. For phones he has used Kotlin, in Fulla, and React Native, in Rumio.`,
							`${W} no sale en mis notas. Para móvil ha usado Kotlin, en Fulla, y React Native, en Rumio.`,
						)
					: L(
							`No ${W} in my notes. His home turf is Python, Django, React and PostgreSQL.`,
							`${W} no sale en mis notas. Su terreno es Python, Django, React y PostgreSQL.`,
						),
				next: () => [L('what is his strongest skill?', '¿cuál es su punto fuerte?'), L('match a job offer', 'analiza una oferta')],
			};
	}
	if (
		k < 9 &&
		none &&
		X9(/ (?:finished|terminad\w+|acabad\w+) /) &&
		X9(/ (?:which|what|cual|cuales|que) /) &&
		X9(/ (?:ones?|projects?|proyectos?|esta|estan|are) /)
	)
		return {
			k: 'fin9',
			keep: 1,
			go: [by.agentglass],
			topic: undefined,
			src: 'cv',
			tell: L(
				'agentglass, Fulla and PawCook are out, and anyone can use them today. Alavera and Vecinal are still private. For the rest my notes give no status, only the code.',
				'agentglass, Fulla y PawCook están publicados y cualquiera puede usarlos hoy. Alavera y Vecinal siguen en privado. Del resto mis notas no dan un estado, solo el código.',
			),
			chips: [by.agentglass, by.fulla, by.pawcook],
			next: () => [L('what can I try now?', '¿qué puedo probar ahora?'), L('which project is best?', '¿cuál es el mejor proyecto?')],
		};
	if (
		k < 7 &&
		none &&
		/ (?:code reviews?|review\w*|revis\w+) /.test(' ' + LASTS.slice(-3).join(' ') + ' ') &&
		X9(/ (?:look for|looks for|se fija|fijarse|busca) /)
	)
		return Same('what does he look for in a code review?', '¿en qué se fija al revisar código?');
	if (
		k < 8 &&
		none &&
		X9(/ (?:be honest|honestly|se sincero|se honesto|come on|la verdad|venga ya|no me mientas) /) &&
		X9(/ (?:honest|honestly|sincero|honesto|verdad|mientas) /) &&
		!X9(/ (?:hire|contrat\w+|good|bueno|worth|he|el) /)
	)
		return {
			k: 'honest9',
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: L(
				'Honestly: everything I know comes from his notes, so I’m not neutral. That’s why I point you to what you can check: the public code, the demo and the dates.',
				'La verdad: todo lo que sé sale de sus notas, así que neutral no soy. Por eso te mando a lo que se puede comprobar: el código público, la demo y las fechas.',
			),
			next: () => [L('and his strengths?', '¿y sus puntos fuertes?'), L('where is the code?', '¿dónde está el código?')],
		};
	if (none && k < 6 && !(state.topic && PROJ(state.topic)) && / (?:is it|es|tiene|is that) (?:open source|de codigo abierto|codigo abierto) /.test(q))
		return Same('which projects are open source?', '¿qué proyectos son de código abierto?');
	if (none && k < 9 && !state.topic && / (?:logitech|razer|keychron|steelseries) /.test(q) && F.rigset.devices)
		return {
			k: 'rigdev',
			keep: 1,
			go: [by.rigset],
			topic: by.rigset,
			src: 'cv',
			tell: T(F.rigset.devices),
			next: () => [L('how does Rigset work?', '¿cómo funciona Rigset?'), L('what does Rigset do?', '¿qué hace Rigset?')],
		};
	if (
		(P9?.id === 'rigset' || (!P9 && / (?:logitech|razer|keychron|steelseries) /.test(q))) &&
		none &&
		k < 10 &&
		X9(/ (?:logitech|razer|corsair|steelseries|glorious|wooting|keychron|mouse|raton|headset|cascos|keyboard|teclado) /) &&
		X9(/ (?:work|works|support|supports|have|got|tengo|funciona|soporta|vale|with|con) /)
	)
		return Same('which devices does Rigset support?', '¿qué dispositivos admite Rigset?');
	if (
		k < 22 &&
		none &&
		X9(
			/ (?:healthtech|health tech|biotech|pharma|farma|legaltech|legal tech|proptech|real estate|inmobiliaria|logistics|logistica|automotive|automocion|energy|energia|telecom|telco|turismo|crypto|web3|blockchain|cybersecurity|ciberseguridad|regulad\w+|regulated|compliance|gdpr|hipaa) /,
		) &&
		!c.tech.length &&
		!X9(/ (?:what is|que es) /)
	) {
		const SX =
				/ (healthtech|health tech|biotech|pharma|farma|legaltech|legal tech|proptech|real estate|inmobiliaria|logistics|logistica|automotive|automocion|energy|energia|telecom|telco|travel|turismo|crypto|web3|blockchain|cybersecurity|ciberseguridad|regulad\w+|regulated|compliance|gdpr|hipaa) /.exec(
					q,
				)[1],
			rg = /^(?:regul|compl|gdpr|hipaa)/.test(SX);
		return {
			k: 'sector2',
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: rg
				? L(
						"My notes don't mention regulation or audits. The closest by sector is TRIGO: aerospace, defence and rail. What rules applied there, ask him.",
						'Mis notas no hablan de normativa ni de auditorías. Lo más cercano por sector es TRIGO: aeroespacial, defensa y ferrocarril. Qué reglas tenía que cumplir allí, pregúntaselo.',
					)
				: L(`No ${SX} on his CV. The sectors that are:`, `En su CV no hay ${SX}. Los sectores que sí:`),
			...(rg
				? { go: [by.trigo] }
				: {
						rows: [
							[1, 'Smith.ai', L('AI agents and call answering', 'agentes de IA y atención de llamadas')],
							[1, 'TRIGO', L('aerospace, defence and rail', 'aeroespacial, defensa y ferrocarril')],
							[1, 'Clarity AI', L('social and environmental impact data', 'datos de impacto social y ambiental')],
						],
					}),
			next: () => [L('match a job offer', 'analiza una oferta'), L('how do I contact him?', '¿cómo le contacto?')],
		};
	}
	if (
		k < 8 &&
		none &&
		X9(/ (?:localizo|localizar\w*|le escribo|le hablo|doy con el|reach him|get hold of him|find him|ponerme en contacto|contacto con el) /)
	)
		return Same('how do I contact him?', '¿cómo le contacto?');
	if (
		k < 14 &&
		none &&
		X9(/ (?:non technical|nontechnical|non tech|no tecnic\w+|not technical|business people|stakeholders|gente de negocio|layman) /) &&
		X9(/ (?:explain|explains|explicar\w*|explica|talk|communicate|comunicar\w*|comunica|hablar|work|trabajar|present) /)
	)
		return {
			k: 'nontech',
			keep: 1,
			topic: undefined,
			go: [by.nextpyme],
			src: 'cv',
			tell: [
				L(
					'Two things point to yes. At Nextpyme he sat with the CEO to turn what clients asked for into software. And with GMF Mediación, his first client, he met twice a week.',
					'Dos cosas dicen que sí. En Nextpyme se sentaba con el CEO para convertir en software lo que pedían los clientes. Y con GMF Mediación, su primer cliente, se reunía dos veces por semana.',
				),
				L(
					'Before code, his job was talking to people: first interviews at Clarity AI.',
					'Y antes del código su trabajo era hablar con gente: primeras entrevistas en Clarity AI.',
				),
			],
			next: () => [
				L('explain agentglass in simple terms', 'explícame agentglass en cristiano'),
				L('what is he like to work with?', '¿cómo es trabajar con él?'),
			],
		};
	if (k < 12 && none && X9(/ (?:budgets?|presupuestos?|p l) /) && X9(/ (?:managed?|manage|gestion\w+|llevado|handled|responsib\w+|owned) /))
		return {
			k: 'budget',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				'No budget shows up in my notes. What he has owned is the product: at TRIGO, all of it, for 1 year and 4 months.',
				'En mis notas no aparece ningún presupuesto. Lo que sí ha llevado es el producto: en TRIGO, entero, durante 1 año y 4 meses.',
			),
			next: () => [L('has he led a team?', '¿ha liderado un equipo?'), L('what did he do at TRIGO?', '¿qué hacía en TRIGO?')],
		};
	if (
		k < 12 &&
		(P9?.id === 'alavera' || c.named.some(d => d.id === 'alavera')) &&
		X9(
			/ (?:multijugador|multiplayer|multi player|contra otros|against others|online|two players|dos jugadores|solo player|single player|un jugador|friends|amigos) /,
		)
	)
		return {
			k: 'mp',
			keep: 1,
			go: [by.alavera],
			topic: by.alavera,
			src: 'cv',
			tell: L(
				'You play live against another person, or against an AI when nobody is around. Matches run over WebSockets, so both see the same table.',
				'Se juega en directo contra otra persona, o contra una IA si no hay nadie. Las partidas van por WebSockets, así que los dos veis la misma mesa.',
			),
			next: () => [L('is it out yet?', '¿ya ha salido?'), L('what if someone disconnects?', '¿y si alguien se desconecta?')],
		};
	if (
		k < 14 &&
		none &&
		X9(/ (?:improve|change|mejorar\w*|cambiar\w*|arreglar\w*|fix) /) &&
		X9(/ (?:site|website|page|web|pagina|portfolio) /) &&
		X9(/ (?:what|que|would|he|he d) /) &&
		!X9(/ (?:mi|my|our|nuestra) /)
	)
		return {
			k: 'siteimp',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				"He hasn't told me, and I live here, so I'm biased. If something got in your way, write to him: that is worth more than my opinion.",
				'No me lo ha dicho, y yo vivo aquí, así que no soy imparcial. Si algo te ha estorbado, escríbeselo: vale más que mi opinión.',
			),
			next: () => [L('how was this site made?', '¿cómo se hizo esta web?'), L('how do I contact him?', '¿cómo le contacto?')],
		};
	if (
		k < 11 &&
		none &&
		X9(/ (?:covers?|portadas?|posters?|animations?|animaciones) /) &&
		X9(/ (?:who|quien|how|como|designed|made|drew|hizo|hecho|diseno) /)
	)
		return {
			k: 'covers',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				"They're drawn in code: each one is a small scene that shows what the project does. The cards in Alavera's are the game's own. This page was made with coding agents, with David deciding and checking.",
				'Están dibujadas con código: cada una es una escena pequeña que cuenta qué hace el proyecto. Las cartas de la de Alavera son las del juego. La página se ha hecho con agentes de código, con David decidiendo y revisando.',
			),
			next: () => [L('how was this site made?', '¿cómo se hizo esta web?'), L('show me something visual', 'enséñame algo visual')],
		};
	{
		const TZ = / (\d{1,2})(?: ?(\d\d))? ?(am|pm)? ?(pst|pdt|pacific|est|edt|eastern|cst|central|gmt|bst|utc|ist) /.exec(q);
		if (TZ && k < 18) {
			let H = (+TZ[1] % 12) + (TZ[3] === 'pm' ? 12 : 0);
			if (!TZ[3] && +TZ[1] > 12) H = +TZ[1];
			const off = { pst: 9, pdt: 9, pacific: 9, est: 6, edt: 6, eastern: 6, cst: 7, central: 7, gmt: 1, bst: 1, utc: 1, ist: -3.5 }[TZ[4]],
				T = (((H + off) % 24) + 24) % 24,
				s = `${String(Math.floor(T)).padStart(2, '0')}:${T % 1 ? String((+(TZ[2] || 0) + 30) % 60).padStart(2, '0') : TZ[2] || '00'}`,
				late = T < 8 || T >= 20;
			return {
				k: 'tz',
				keep: 1,
				topic: undefined,
				src: 'cv',
				tell: L(
					`${TZ[1]}${TZ[2] ? ':' + TZ[2] : ''}${TZ[3] ? ' ' + TZ[3] : ''} ${TZ[4].toUpperCase()} is ${s} in Seville${late ? ', so late for him or early' : ', a normal hour there'}. Whether he can make it is his to say.`.replace(
						'so late for him or early',
						T < 8 ? 'early for him' : 'late for him',
					),
					`Las ${TZ[1]}${TZ[2] ? ':' + TZ[2] : ''}${TZ[3] ? ' ' + TZ[3] : ''} ${TZ[4].toUpperCase()} son las ${s} en Sevilla${T < 8 ? ', temprano para él' : T >= 20 ? ', tarde para él' : ', una hora normal allí'}. Si le viene bien, lo dice él.`,
				),
				gate: gateMail('A call', 'Una llamada'),
				next: () => [
					L('write him an email for an interview', 'escríbele un correo para una entrevista'),
					L('what time is it there?', '¿qué hora es allí?'),
				],
			};
		}
	}
	if (k < 9 && none && X9(/ (?:bye|goodbye|adios|hasta luego|chao|see you|cya|nos vemos) /) && !X9(/ (?:what|how|que|como|why) /))
		return {
			k: 'bye',
			keep: 1,
			topic: undefined,
			src: 'none',
			trick: 'wink',
			tell: vary(
				'bye9',
				L("Bye. I'll be here, blinking.", 'Hasta luego. Aquí sigo, parpadeando.'),
				L('Take care. The email is down there if you change your mind.', 'Cuídate. El correo está ahí abajo, por si acaso.'),
			),
			next: () => [L('how do I contact him?', '¿cómo le contacto?'), L('open the cv', 'abre el cv')],
		};
	if (
		k < 8 &&
		none &&
		X9(/ (?:marketing|sales pitch|humo|vendehumos|brochure|propaganda|buzzwords?|cliches?|chatgpt wrote|too good to be true|demasiado bonito) /)
	)
		return {
			k: 'pitchy',
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: L(
				'Fair. Then only what you can check: the code of nine projects is public, agentglass has a live demo, and his dates are on LinkedIn.',
				'Puede ser. Entonces solo lo que puedes comprobar: el código de nueve proyectos es público, agentglass tiene demo en vivo y sus fechas están en LinkedIn.',
			),
			next: () => [
				L('which projects are open source?', '¿qué proyectos son open source?'),
				L('open agentglass', 'abre agentglass'),
				L('what are his weak points?', '¿cuáles son sus puntos débiles?'),
			],
		};
	if (
		k < 8 &&
		none &&
		X9(/ (?:smaller|small one|tiny|simpler|mas pequeno|mas pequena|pequenito|mas simple|mas sencillo|algo pequeno) /) &&
		(X9(/ (?:something|algo|one|project|proyecto|uno|otro) /) || k < 4)
	)
		return {
			k: 'small',
			keep: 1,
			go: [by['context-diet']],
			topic: by['context-diet'],
			src: 'cv',
			tell: L(
				'context-diet. It does one thing: show where a coding agent spends its tokens, and move the reading out of the expensive thread.',
				'context-diet. Hace una sola cosa: enseñar en qué gasta tokens un agente de código y sacar la lectura del hilo caro.',
			),
			next: () => [L('and another one?', '¿y otro?'), L('his plugins?', '¿sus plugins?')],
		};
	if (
		k < 8 &&
		none &&
		/^ (?:and |y )?(?:the )?(?:next one|one after that|one after|the next|another one|another project|el siguiente|la siguiente|otro|otra|otro proyecto|y otro|siguiente) $/.test(
			q,
		) &&
		P9
	) {
		const OR = ['agentglass', 'alavera', 'vecinal', 'rumio', 'rigset', 'fulla', 'solfa', 'swapkin', 'pawcook', 'context-diet'],
			d = by[OR[(OR.indexOf(P9.id) + 1) % OR.length]];
		if (d)
			return {
				k: 'nextp',
				keep: 1,
				go: [d],
				topic: d,
				src: 'cv',
				tell: say(d),
				next: () => [L('and the next one?', '¿y el siguiente?'), L('how does it work?', '¿cómo funciona?')],
			};
	}
	if (
		k < 8 &&
		none &&
		X9(/ (?:despacio|slower|slow down|slowly|mas lento|too fast|muy rapido) /) &&
		X9(/ (?:hablar|habla|hables|speak|talk|go|escribe|vas|down|type|puedes|please) /)
	)
		return {
			k: 'slow',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				'Take your time. Nothing I say goes away: scroll up in this box and it is all there. I can also make the letters bigger.',
				'Sin prisa. Nada de lo que digo se borra: sube en esta caja y ahí sigue. También puedo agrandar la letra.',
			),
			next: () => [L('make the text bigger', 'haz el texto más grande'), L('say that again', 'repite eso')],
		};
	if (
		k < 13 &&
		none &&
		X9(/ (?:responsive|adaptable|works on mobile|work on (?:a )?(?:phone|mobile)|se ve en el movil|en el movil|on my phone) /) &&
		X9(/ (?:site|website|page|web|pagina|this|esta|portfolio) /)
	)
		return {
			k: 'respo',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				'Yes. It was made for the phone first, standing or lying down, and then stretched to a desktop. Turn yours and see.',
				'Sí. Se hizo primero para el móvil, de pie y tumbado, y luego se estiró al escritorio. Gira el tuyo y verás.',
			),
			next: () => [L('how was this site made?', '¿cómo se hizo esta web?'), L('show the keyboard', 'enseña el teclado')],
		};
	if (
		k < 13 &&
		none &&
		X9(/ (?:trust|believe|fiarme|confiar|fio|creer|reliable) /) &&
		X9(/ (?:you|ai|ti|bot|ia|chatbot|robot|agent) /) &&
		!X9(/ (?:he|him|el|david) /)
	)
		return {
			k: 'trust',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				"Don't trust me, check me. I can't make things up: every answer comes from notes David wrote, and when they don't cover something I say so. His LinkedIn has the dates and GitHub has the code.",
				'No te fíes: compruébame. No puedo inventar: cada respuesta sale de notas que escribió David, y si algo no está, lo digo. Las fechas están en LinkedIn y el código, en GitHub.',
			),
			next: () => [L('his linkedin?', '¿su linkedin?'), L('what do you not know?', '¿qué no sabes?')],
		};
	if (
		k < 8 &&
		none &&
		X9(
			/ (?:who are you talking about|who is he then|who do you mean|who is that|de quien hablas|quien es ese|a quien te refieres|de quien me hablas) /,
		)
	)
		return Same('who is he?', '¿quién es?');
	if (
		k < 20 &&
		none &&
		X9(/ (?:week one|first week|first month|day one|first day|first 90 days|primera semana|primer mes|primer dia|primeros dias|hit the ground) /) &&
		X9(/ (?:what|que|how|como|could|can|puede|podria|would|haria) /) &&
		!late.OFF.is(c.text) &&
		!c.tech.length
	)
		return {
			k: 'weekone',
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: [
				L(
					"I can't promise what he would ship in a week. What he already does every day would come with him:",
					'No puedo prometerte qué entregaría en una semana. Lo que ya hace a diario se lo lleva puesto:',
				),
			],
			points: [
				L(
					'Django services and Vue interfaces. It is what he does at Smith.ai.',
					'Servicios en Django e interfaces en Vue. Es lo que hace en Smith.ai.',
				),
				L('Run a product end to end. He did it alone at TRIGO.', 'Llevar un producto de principio a fin. Lo hizo solo en TRIGO.'),
				L('Work with several coding agents at once, in his own tool.', 'Trabajar con varios agentes de código a la vez, en su propia herramienta.'),
			],
			next: () => [L('match a job offer', 'analiza una oferta'), L('is he available?', '¿está disponible?')],
		};
	if (k < 11 && none && X9(/ (?:commits?|contribuciones|green squares|cuadraditos verdes) /))
		return {
			k: 'commits',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				"I don't count commits, and he doesn't either as far as my notes go. GitHub draws the graph.",
				'No cuento commits, y que yo sepa él tampoco. La gráfica la pinta GitHub.',
			),
			gate: [L('open ', 'abrir ') + 'github.com/SirAllap', 'https://github.com/SirAllap'],
			next: () => [L('how many lines of code has he written?', '¿cuántas líneas de código ha escrito?')],
		};
	if (k < 9 && none && c.tech.length === 1 && X9(/ (?:opina|piensa|think|thinks|opinion|parece) /))
		return {
			k: 'techop',
			keep: 1,
			go: evidence(c.tech[0]).slice(0, 1),
			src: 'cv',
			tell: L(
				`He hasn't written an opinion on it. What he does with it says enough: ${evidence(c.tech[0]).length ? `${c.tech[0]} is in ${evidence(c.tech[0]).length} of his jobs and projects.` : `${c.tech[0]} isn't in his work.`}`,
				`No ha dejado escrita su opinión. Lo que hace con él ya dice bastante: ${evidence(c.tech[0]).length ? `${c.tech[0]} está en ${evidence(c.tech[0]).length} de sus trabajos y proyectos.` : `${c.tech[0]} no aparece en su trabajo.`}`,
			),
			chips: evidence(c.tech[0]).slice(0, 4),
			next: () => [L(`how long with ${c.tech[0]}?`, `¿cuánto tiempo con ${c.tech[0]}?`), L('what does he care about?', '¿qué le importa?')],
		};
	if (
		k < 7 &&
		none &&
		X9(/ (?:looks|look|parece|pinta|se ve) /) &&
		X9(/ (?:cool|nice|friendly|happy|majo|simpatico|guay|bien|buena|handsome|guapo|good|serious|serio) /) &&
		X9(/ (?:he|el|tiene|parece|he s) /)
	)
		return {
			k: 'looks',
			keep: 1,
			go: [by.about],
			topic: undefined,
			src: 'none',
			tell: L(
				"That's David with Luna, and I agree. Luna knows it, too: tap her.",
				'Ese es David con Luna, y estoy de acuerdo. Luna lo sabe: tócala.',
			),
			next: () => [L('who is Luna?', '¿quién es Luna?'), L('what is he like to work with?', '¿cómo es trabajar con él?')],
		};
	if (
		k < 10 &&
		none &&
		X9(/ (?:one minute|1 minute|a minute|60 seconds|sixty seconds|un minuto|1 minuto|60 segundos|sesenta segundos) /) &&
		X9(/ (?:have|got|only|just|in|give me|tengo|solo|en|dame|hourglass|reloj) /) &&
		!X9(/ (?:what|que|which|cual|see|ver|look|mirar|wait|espera|last) /)
	)
		return {
			k: 'minute',
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: L('One minute, then. Watch the sand.', 'Pues un minuto. Mira la arena.'),
			act: MINUTE,
			next: () => [
				L('why should I hire him?', '¿por qué contratarle?'),
				L('match a job offer', 'analiza una oferta'),
				L('open the cv', 'abre el cv'),
			],
		};
	if (
		k < 9 &&
		none &&
		X9(/ (?:eres|you are|youre|you re|estas siendo|you were|has sido) /) &&
		X9(/ (?:util|useful|helpful|genial|great|awesome|amazing|good|la leche|un crack|increible|lo mejor|the best|maquina) /) &&
		!X9(/ (?:not|no|how|como|why|por que|que|what|at|en|better|mejor que) /)
	)
		return Same('thanks', 'gracias');
	if (
		k < 9 &&
		none &&
		/^ (?:and |y )?(?:es (?:muy )?buen\w*|is he (?:any )?(?:good|great|decent|strong)|que tal (?:es|va|anda)|how good is he) (?:en|at|with|con|de) /.test(
			q,
		)
	) {
		const s9 = [...new Set([...c.tech, ...late.OFF.skills(c.text)])];
		if (s9.length === 1) return Same(`does he know ${s9[0]}?`, `¿sabe ${s9[0]}?`);
	}
	if (k < 16 && none && X9(/ linkedin /) && X9(/ (?:no (?:este|esta|salga|venga|aparezca)|not (?:on|in)|isnt on|that isn t on|cant find on) /))
		return Same('tell me an interesting fact', 'dime un dato curioso');
	if (k < 13 && none && !P9 && X9(/ (?:npm|app store|play store|google play|pypi|las tiendas|the stores|aur|crates) /))
		return {
			k: 'stores',
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: L(
				'My notes list no store or package page. What there is: nine projects with public code, and a live demo of agentglass.',
				'Mis notas no citan ninguna tienda ni registro de paquetes. Lo que hay: nueve proyectos con el código público y una demo en vivo de agentglass.',
			),
			next: () => [L('what can I try now?', '¿qué puedo probar ahora?'), L('which projects are open source?', '¿qué proyectos son open source?')],
		};
	if (
		k < 14 &&
		none &&
		X9(/ (?:no me gusta|dont like|do not like|don t like|hate|odio|que fea|ugly) /) &&
		X9(/ (?:web|pagina|site|website|page|portfolio|diseno|design) /)
	)
		return {
			k: 'nolike',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				"Then David wants to know why. I only bring the answers; the page is his. If it's the length, ask me and skip the scroll.",
				'Pues dile a David por qué. Yo solo pongo las respuestas; la página es suya. Si es por lo larga que es, pregúntame y te ahorras el scroll.',
			),
			next: () => ['/compact', L('how do I contact him?', '¿cómo le contacto?')],
		};
	{
		const M9 = [
				...q.matchAll(
					/ (january|jan|february|feb|march|april|may|june|july|august|september|sept|october|november|december|enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)(?= )/g,
				),
			].map(m => {
				const s = m[1].slice(0, 3);
				return {
					jan: 1,
					ene: 1,
					feb: 2,
					mar: 3,
					apr: 4,
					abr: 4,
					may: 5,
					jun: 6,
					jul: 7,
					aug: 8,
					ago: 8,
					sep: 9,
					oct: 10,
					nov: 11,
					dec: 12,
					dic: 12,
				}[s];
			}),
			Y9 = [...q.matchAll(/ (20[12]\d)(?= )/g)].map(m => +m[1]);
		if (M9.length === 2 && Y9.length && k < 18 && !late.OFF.is(c.text)) {
			const a = Y9[0] * 12 + M9[0] - 1,
				b = (Y9[1] || Y9[0]) * 12 + M9[1] - 1,
				N = nowYM(),
				T = d => (d.to ? d.to[0] * 12 + d.to[1] - 1 : N[0] * 12 + N[1] - 1),
				F9 = d => d.from[0] * 12 + d.from[1] - 1,
				J = KB.filter(d => d.from && F9(d) <= b && T(d) >= a).sort((x, y) => F9(x) - F9(y));
			if (J.length)
				return {
					k: 'span',
					keep: 1,
					go: J.slice(0, 1),
					topic: J.length === 1 ? J[0] : undefined,
					src: 'cv',
					tell: L('In those months:', 'En esos meses:'),
					rows: J.map(d => [1, d.name, `${when(d.from)} – ${d.to ? when(d.to) : L('today', 'hoy')}`]),
					next: () => [L('any gaps?', '¿hay huecos?'), L('list his jobs', 'lista sus trabajos')],
				};
		}
	}
	const HI0 = /^ (?:gracias|muchas gracias|thanks|thank you|thx|ty|cheers|mil gracias|ok gracias|vale gracias|ok thanks|great thanks) /;
	if (
		k < 9 &&
		none &&
		HI0.test(q) &&
		!c.tech.length &&
		!X9(/ (?:what|how|cual|cuanto|donde|cuando|quien|does|can|email|correo|cv|show|ensename|but|pero|dime|tell) /)
	)
		return Same('thanks', 'gracias');
	if (
		k < 16 &&
		!late.OFF.is(c.text) &&
		X9(
			/ (?:book|schedule|arrange|set up|setup|organi[sz]e|have|hop on|jump on|agendar|agenda|agendamos|concertar|programar|organizar|cerrar|tener|hacer|montar|quedar) /,
		) &&
		X9(
			/ (?:a call|a meeting|an interview|a chat|a quick call|una llamada|una reunion|una entrevista|una videollamada|a video call|call with (?:him|david)|cita) /,
		) &&
		!X9(/ (?:should|what|que le|questions?|preguntas?|deberia|how does|como funciona|before|antes|minutes?|minutos?|seconds) /)
	)
		return Same('write him an email for an interview', 'escríbele un correo para una entrevista');
	if (
		k < 16 &&
		none &&
		X9(/ (?:llms?|language models?|ai|ia|ai agents?|agentes de ia) /) &&
		X9(/ (?:production|produccion|prod|at scale|real product|producto real) /) &&
		!X9(/ (?:you|tu|eres) /)
	)
		return {
			k: 'llmprod',
			keep: 1,
			go: [by.smith],
			topic: by.smith,
			src: 'cv',
			tell: [
				L(
					"In production, one place: Smith.ai. Integrating third-party services and LLM technologies is part of his job there, on a cloud SaaS product. My notes don't name the models or go into detail.",
					'En producción, en un sitio: Smith.ai. Integrar servicios de terceros y tecnologías LLM es parte de su trabajo allí, en un producto SaaS en la nube. Mis notas no dicen qué modelos ni entran en detalle.',
				),
				L(
					'Separately, he makes tools for people who work with coding agents. agentglass is the big one.',
					'Aparte, hace herramientas para quien trabaja con agentes de código. La grande es agentglass.',
				),
			],
			next: () => [L('what does he do at Smith?', '¿qué hace en Smith?'), L('what is agentglass?', '¿qué es agentglass?')],
		};
	if (k < 9 && none && X9(/ (?:vibe coder|vibe coding|vibecoder|vibecoding|vibe codes?) /))
		return {
			k: 'vibe',
			keep: 1,
			src: 'cv',
			tell: L(
				"No. He uses coding agents all day, but he decides what gets built and checks what comes back. Before them he had already carried TRIGO's product alone, and at Smith.ai he writes the tests and takes part in the code reviews.",
				'No. Usa agentes de código a diario, pero él decide qué se construye y revisa lo que vuelve. Antes ya había llevado solo el producto de TRIGO, y en Smith.ai escribe tests y participa en las revisiones de código.',
			),
			next: () => [L('how does he use AI?', '¿cómo usa la IA?'), L('which projects are open source?', '¿qué proyectos son open source?')],
		};
	if (
		k < 12 &&
		none &&
		X9(/ (?:equipos? (?:muy )?(?:grandes?|pequenos?)|(?:big|large|huge|small) teams?|team sizes?|tamano (?:del|de los) equipos?) /) &&
		!X9(/ (?:startup|fit|encaja\w*|lead|leading|liderar|manage|managing|dirigir|llevar) /)
	)
		return {
			k: 'teamsize',
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: L(
				"My notes don't give team sizes, except one: at TRIGO he was the only developer. At Smith.ai he works with product, QA and engineering, and at OXYGEN he was in an Agile team, but nobody wrote down how many they were.",
				'Mis notas no dicen cuántos eran, salvo en un sitio: en TRIGO era el único desarrollador. En Smith.ai trabaja con producto, QA e ingeniería y en OXYGEN estuvo en un equipo con Agile, pero nadie apuntó el número.',
			),
			next: () => [L('has he led a team?', '¿ha liderado un equipo?'), L('what is he like to work with?', '¿cómo es trabajar con él?')],
		};
	if (
		k < 6 &&
		/^ (?:and |but |so |y |pero )?(?:how (?:strong|good|deep)|(?:como de|cuanto de) \w+|hasta que punto)(?: exactly| exactamente| is he| es)? $/.test(
			q,
		) &&
		none
	)
		return Same('how long with Django, React and PostgreSQL?', '¿cuánto tiempo con Django, React y PostgreSQL?');
	if (
		k > 4 &&
		k < 26 &&
		none &&
		X9(/ linkedin /) &&
		X9(/ (?:saw|found|came|come|vi|visto|vengo|llegue|encontre|from|desde|interesa\w*|interested) /) &&
		!X9(/ (?:algo que no|something not|not on|no este|isnt on|mirar primero|look at first|see first) /)
	)
		return Same('who is he?', '¿quién es?');
	if (
		k < 8 &&
		none &&
		X9(/ (?:en empresas?|in companies|at companies|in a company|profesionalmente|professionally|pagado|paid|en trabajos|in jobs) /) &&
		/ (?:tiempo|years?|anos|lleva|long|experience|experiencia) /.test(Q0)
	)
		return Same('how many years of professional experience?', '¿cuántos años de experiencia profesional tiene?');
	if (k < 9 && c.named.length === 1 && PROJ(c.named[0]) && X9(/ (?:corto|breve|short|brief|briefly|rapido|quick|quickly|resumido|en breve) /))
		return Same(`sum up ${c.named[0].name} in one sentence`, `resume ${c.named[0].name} en una frase`);
	if (
		k < 11 &&
		none &&
		/ (?:keyboard|teclado|miryoku|layout) /.test(Q0 + ' ' + (state.lastK || '') + ' ') &&
		X9(/ (?:really|actually|de verdad|realmente|daily|a diario|every day) /) &&
		X9(/ (?:type|types|use|uses|write|escribe|usa|teclea) /)
	)
		return {
			k: 'kbuse',
			keep: 1,
			src: 'cv',
			tell: L(
				"It's his own layout, built the way he likes it. He doesn't say how many hours a day. Try it: hold a home-row key on the one above and it turns into Ctrl or Shift.",
				'Es su propia distribución, hecha a su gusto. Cuántas horas al día no lo dice. Pruébalo: mantén una tecla de la fila central y se convierte en Ctrl o Shift.',
			),
			next: () => [L('why that layout?', '¿por qué esa distribución?'), L('what editor does he use?', '¿qué editor usa?')],
		};
	if (
		k < 9 &&
		none &&
		!c.tech.length &&
		X9(/ (?:show me|see|ensename|muestrame|ver|give me) /) &&
		X9(/ (?:frontend|front end|front|backend|back end|mobile|movil|android) /) &&
		!X9(/ (?:years|anos|experience|experiencia) /)
	) {
		const A5 = X9(/ (?:front\w*) /) ? ['frontend', 'frontend'] : X9(/ back\w* /) ? ['backend', 'backend'] : ['mobile', 'móvil'];
		return Same(`which project should I see if I care about ${A5[0]}?`, `¿qué proyecto miro si me interesa el ${A5[1]}?`);
	}
	if (
		k < 12 &&
		none &&
		X9(/ (?:how long|cuanto (?:tiempo )?(?:estuvo|duro|ha estado)?) /) &&
		X9(/ (?:each|every|cada) /) &&
		X9(/ (?:job|jobs|company|one|place|trabajo|empresa|sitio|uno) /)
	)
		return Same('list his jobs', 'lista sus trabajos');
	if (
		k < 10 &&
		none &&
		X9(/ (?:check|checks|review|reviews|verify|revisa|comprueba|controla) /) &&
		X9(/ (?:it|that|them|lo|eso|los) /) &&
		/ (?:ai|ia|agents?|agentes|claude|copilot|code|codigo) /.test(Q0) &&
		!/ (?:review\w*|revisa\w*) /.test(Q0)
	)
		return {
			k: 'aicheck',
			keep: 1,
			topic: undefined,
			go: [by['local-review']].filter(Boolean),
			src: 'cv',
			tell: L(
				"My notes don't describe a checklist. What they show: he built agentglass, where every diff and every approval passes in front of him, and local-review, which reviews pull requests on his own machine. Alavera also runs 226 test suites in CI.",
				'Mis notas no traen una lista de pasos. Lo que muestran: hizo agentglass, donde cada diff y cada permiso pasan por delante de él, y local-review, que revisa pull requests en su propio equipo. Y Alavera pasa 226 baterías de pruebas en CI.',
			),
			next: () => [L('what is local-review?', '¿qué es local-review?'), L('does he write tests?', '¿escribe tests?')],
		};
	{
		const AG = c.named.some(d => d.id === 'agentglass') || (none && P9?.id === 'agentglass') || (state.lastK === 'agvs' && none),
			RV = / (?:claude code|codex|gemini cli|gemini|opencode) /.exec(q),
			ED = / (?:cursor|copilot|windsurf|zed|warp|devin|cline|aider) /.exec(q);
		if (
			AG &&
			k < 14 &&
			(RV || ED) &&
			X9(/ (?:compare|compara|vs|versus|with|con|and|y|instead|better|mejor|difference|diferencia|replace|sustituye|que|than) /)
		) {
			const NM = (RV || ED)[0]
				.trim()
				.replace(/\b\w/g, x => x.toUpperCase())
				.replace('Opencode', 'OpenCode')
				.replace('Cli', 'CLI');
			return {
				k: 'agvs',
				keep: 1,
				go: [by.agentglass],
				topic: by.agentglass,
				tell: RV
					? L(
							`It doesn't replace ${NM}, it holds it. ${NM} runs inside agentglass, next to the other agents, and you get their diffs, pull requests and approvals in one window.`,
							`No sustituye a ${NM}: lo lleva dentro. ${NM} corre en agentglass junto a los demás agentes, y tienes sus diffs, sus pull requests y sus permisos en una ventana.`,
						)
					: L(
							`They do different jobs. ${NM} helps you write code. agentglass watches over the agents you already run: Claude Code, Codex, Gemini CLI and OpenCode. ${NM} isn't on that list.`,
							`Hacen cosas distintas. ${NM} te ayuda a escribir código. agentglass vigila los agentes que ya usas: Claude Code, Codex, Gemini CLI y OpenCode. ${NM} no está en esa lista.`,
						),
				next: () => [L('open agentglass', 'abre agentglass'), L('is it free?', '¿es gratis?')],
			};
		}
	}
	if (
		k < 10 &&
		none &&
		!P9 &&
		X9(/ (?:seguir leyendo|keep reading|read on|sigo leyendo|seguir mirando|care|importarme|stay here) /) &&
		X9(/ (?:why|por que|porque) /) &&
		!X9(/ (?:he|agents?) /)
	)
		return Same('why should I hire him?', '¿por qué contratarle?');
	if (
		k < 9 &&
		none &&
		X9(/ (?:range|rango|ballpark|roughly|aproximad\w+|mas o menos|horquilla|banda|estimate) /) &&
		(/ (?:salary|sueldo|cobra|earn\w*|cost\w*|charge|pide|expectations|pretensiones|rate|tarifa) /.test(Q0) || X9(/ (?:salary|salarial|sueldo) /))
	)
		return {
			k: 'range',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				"There isn't one in my notes, not even a rough one. Put yours in the email: it saves you both a round.",
				'No hay ninguno en mis notas, ni aproximado. Pon el tuyo en el correo y os ahorráis una ronda.',
			),
			gate: gateMail('Salary', 'Sueldo'),
			next: () => [L('is he available?', '¿está disponible?'), L('write the email for me', 'escríbeme el correo')],
		};
	if (
		k < 6 &&
		none &&
		/^ (?:yo |hey |hi |hola |ey |oye |buenas |bro )*(?:whats good|what s good|what is good|sup|wassup|whats up|wazzup|que pasa|que tal todo|que hay|que onda)(?: bro| tio| man| dude)? $/.test(
			q,
		)
	)
		return Same('hello', 'hola');
	if (
		k < 10 &&
		none &&
		X9(/ (?:finished|done|complete|terminad\w+|acabad\w+|listos?|ready|usable) /) &&
		X9(/ (?:which|what|cual|cuales|que|any|alguno) /) &&
		X9(/ (?:ones?|projects?|proyectos?|esta|estan|are|is) /) &&
		!X9(/ (?:has he|ha|he) /)
	)
		return Same('what can I try now?', '¿qué puedo probar ahora?');
	if (k < 9 && none && X9(/ (?:makes?|make|earns?|da|dan|gana|ganan|genera|generan) (?:any |some |mas |more )?(?:money|dinero|pasta|ingresos) /))
		return {
			k: 'money',
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: L(
				"Nothing in my notes says any of them does. The public ones are free, and Alavera and Vecinal aren't out yet. His living is the job at Smith.ai.",
				'Nada en mis notas dice que alguno lo dé. Los públicos son gratis, y Alavera y Vecinal aún no han salido. Vive de su trabajo en Smith.ai.',
			),
			next: () => [L('what can I try now?', '¿qué puedo probar ahora?'), L('what is Vecinal?', '¿qué es Vecinal?')],
		};
	if (
		k < 11 &&
		none &&
		X9(/ (?:clientes?|clients?|customers?) /) &&
		X9(/ (?:trabaj\w+|worked|works|had|tenido|tratado|dealt) /) &&
		!X9(/ (?:cuantos|how many|api|cual|which) /)
	)
		return Same('has he worked directly with clients?', '¿ha trabajado con clientes directamente?');
	if (
		k < 8 &&
		none &&
		X9(/ (?:contentos?|satisfechos?|happy|satisfied|pleased|gusto) /) &&
		X9(/ (?:quedaron|were|are|was|estaban|les|estan|clients?|clientes?) /) &&
		/ (?:client\w*|quienes|who) /.test(Q0)
	)
		return {
			k: 'clienthappy',
			keep: 1,
			src: 'none',
			tell: L(
				"They haven't told me, and I won't put words in their mouths. Both sites are here, so you can judge the work.",
				'No me lo han contado, y no voy a hablar por ellos. Las dos webs están aquí, así que puedes juzgar el trabajo.',
			),
			chips: [by.dietista, by.gmf].filter(Boolean),
			next: () => [L('what is Tu Dietista Online?', '¿qué es Tu Dietista Online?'), L('any references?', '¿tiene referencias?')],
		};
	if (
		k < 9 &&
		c.named.length === 1 &&
		c.named[0].type === 'job' &&
		!X9(/ (?:he|his|him|el|su|david|hacia|hizo|did|at|en) /) &&
		/^ (?:and |y |so )?(?:what (?:does|is|do|kind)|whats|que (?:es|hace|tipo)|a que se dedica|who (?:is|are)|quien\w* (?:es|son)) /.test(q)
	) {
		const J = c.named[0];
		let W0 = [
			'My notes only cover his part there, not what the company does.',
			'Mis notas solo cuentan lo que hacía él allí, no a qué se dedica la empresa.',
		];
		{
			const CO = {
				smith: [
					'It answers calls for businesses, day and night, with AI agents and live receptionists.',
					'Atiende llamadas de empresas, día y noche, con agentes de IA y recepcionistas de verdad.',
				],
				trigo: [
					'Quality inspection for industry. The Seville office belongs to its aerospace, defence and rail division, and that is where he worked.',
					'Inspección de calidad para la industria. La oficina de Sevilla es de su división aeroespacial, de defensa y ferrocarril, y ahí trabajó él.',
				],
				clarity: [
					'It measures the environmental and social impact of companies and funds, using AI and a lot of data. Investors are among its clients.',
					'Mide el impacto ambiental y social de empresas y fondos, con IA y muchos datos. Entre sus clientes hay inversores.',
				],
				oxygen: [
					'A coworking company in Madrid. It also runs OXYGEN Academy, where he took his second bootcamp.',
					'Una empresa de coworking de Madrid. También tiene OXYGEN Academy, donde hizo su segundo bootcamp.',
				],
				reboot: [
					'A full-stack web development bootcamp in Las Palmas de Gran Canaria.',
					'Un bootcamp de desarrollo web full-stack en Las Palmas de Gran Canaria.',
				],
				nextpyme: [
					'It builds web solutions for its clients. That is what I get from his CV; there is little about it in public.',
					'Hace soluciones web para sus clientes. Eso es lo que sé por su CV; en público hay poco sobre ella.',
				],
			};
			W0 = CO[J.id] || W0;
		}
		return {
			k: 'company',
			keep: 1,
			go: [J],
			topic: J,
			src: 'cv',
			tell: [
				L(...W0),
				...(DUTY[J.id] ? [L('His part: ', 'Lo suyo: ') + (x => x[0].toLowerCase() + x.slice(1))(DUTY[J.id][state.es ? 1 : 0][0])] : []),
			],
			next: () => [L('what did he use there?', '¿qué usaba allí?'), L('how long was he there?', '¿cuánto estuvo allí?')],
		};
	}
	if (
		k < 16 &&
		none &&
		X9(
			/ (?:hit by a bus|bus factor|bajo un autobus|atropella|le pasa algo|gets sick|se pone malo|goes on holiday|se va de vacaciones|leaves|se va) /,
		) &&
		X9(/ (?:what|que|if|si|happens|pasa) /) &&
		!X9(/ (?:why|por que) /)
	)
		return {
			k: 'bus',
			keep: 1,
			src: 'none',
			tell: L(
				"The right question to ask a sole developer. My notes don't tell how the handover went. The tests, the CI and the READMEs of his own projects you can check yourself.",
				'La pregunta correcta para un único desarrollador. Mis notas no cuentan cómo fue el relevo. Los tests, el CI y los README de sus proyectos sí puedes mirarlos tú.',
			),
			next: () => [L('does he write tests?', '¿escribe tests?'), L('what should I ask him?', '¿qué le pregunto?')],
		};
	if (
		k > 6 &&
		k < 45 &&
		none &&
		!X9(/ (?:his site|this site|this website|this page|esta web|esta pagina|tu web) /) &&
		X9(/ (?:need|want|looking for|quiero|necesito|busco|me haria|could he|could david|can he|puede|podria) /) &&
		X9(/ (?:website|web site|a site|landing|online store|pagina web|una web|tienda online|una pagina|una app|an app|a web app) /) &&
		!c.tech.length &&
		!X9(/ wordpress /)
	) {
		const BK = X9(/ (?:booking|bookings|appointments?|reservas?|citas?|cita previa) /);
		return {
			k: 'needsite',
			keep: 1,
			go: [by.dietista],
			topic: by.dietista,
			src: 'cv',
			tell: [
				BK
					? L(
							'He has done that exact thing: Tu Dietista Online is a client site with online booking, designed and built by him.',
							'Ha hecho justo eso: Tu Dietista Online es la web de una clienta, con reserva online, diseñada y hecha por él.',
						)
					: L(
							'He has done it for clients: Tu Dietista Online, with online booking, and GMF Mediación.',
							'Lo ha hecho para clientes: Tu Dietista Online, con reserva online, y GMF Mediación.',
						),
				L(
					"Whether he takes side work now, and the price, isn't in my notes. Tell him what you need:",
					'Si ahora acepta encargos, y a qué precio, no está en mis notas. Cuéntale lo que necesitas:',
				),
			],
			gate: gateMail('A website', 'Una web'),
			next: () => [L('what is Tu Dietista Online?', '¿qué es Tu Dietista Online?'), L('write the email for me', 'escríbeme el correo')],
		};
	}
	if (
		k < 11 &&
		none &&
		X9(/ (?:something like (?:that|this)|like that|similar|algo (?:asi|parecido)|anything like) /) &&
		X9(/ (?:done|built|made|hecho|ha|worked|before|antes) /) &&
		state.lastK === 'needsite'
	)
		return {
			k: 'didsite',
			keep: 1,
			go: [by.dietista],
			topic: by.dietista,
			src: 'cv',
			tell: L(
				"Yes: Tu Dietista Online. A dietitian's site, with online booking, designed and built on his own.",
				'Sí: Tu Dietista Online. La web de una dietista, con reserva online, diseñada y hecha por él solo.',
			),
			next: () => [L('can I see it?', '¿puedo verla?'), L('what did he build it with?', '¿con qué la hizo?')],
		};
	if (k < 9 && none && X9(/ (?:me gusta\w*|i like|love|nice|bonit\w+|cute|mona|mono) /) && X9(/ (?:tu cara|tus ojos|your (?:face|eyes)|ojos|cara) /))
		return {
			k: 'face',
			keep: 1,
			topic: undefined,
			src: 'none',
			trick: 'wink',
			tell: L(
				"Two eyes and a cursor. It's all the face I have, and I take care of it.",
				'Dos ojos y un cursor. Es toda la cara que tengo, y la cuido.',
			),
			next: () => [L('do a flip', 'haz una voltereta'), L('who is he?', '¿quién es?')],
		};
	if (k < 5 && none && X9(/ (?:useless|inutil|no sirves|no ayudas|unhelpful|not helpful|waste of time|vaya mierda) /) && !X9(/ (?:he|el) /))
		return {
			k: 'useless',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				"That one was fair. Try me on a job, a technology or a project: that's what I know.",
				'Esa me la merezco. Ponme a prueba con un trabajo, una tecnología o un proyecto: de eso sí sé.',
			),
			next: () => [L('list his jobs', 'lista sus trabajos'), L('what can you do?', '¿qué puedes hacer?')],
		};
	if (
		(k < 7 &&
			none &&
			X9(/ (?:como lo hago|how do i (?:do (?:it|that))|como hago|que hago|what do i do|next step|siguiente paso) /) &&
			/^(?:hire|hirehim|contact|want|offer)/.test(state.lastK || '')) ||
		(k < 7 &&
			none &&
			/ (?:contratar\w*|hire|hiring) /.test(Q0) &&
			X9(/ (?:como lo hago|how do i do (?:it|that)|que hago|what do i do|next step|siguiente paso) /))
	)
		return Same('how do I contact him?', '¿cómo le contacto?');
	if (
		k < 9 &&
		none &&
		/ (?:code reviews?|review\w*|revis\w+) /.test(Q0 + ' ' + state.lastQ + ' ') &&
		X9(/ (?:look for|looks for|mira|busca|se fija|care about|fijarse) /) &&
		!X9(/ (?:job|trabajo) /)
	)
		return {
			k: 'revlook',
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: L(
				"My notes don't have his checklist. They do say what he cares about: solid foundations, and code that still makes sense six months later. At Smith.ai he writes automated tests too.".replace(
					' before giving the go-ahead',
					' himself',
				),
				'Mis notas no traen su lista. Sí dicen lo que le importa: bases sólidas y código que se siga entendiendo seis meses después. En Smith.ai además escribe tests automáticos.',
			),
			next: () => [L('what is local-review?', '¿qué es local-review?'), L('does he write tests?', '¿escribe tests?')],
		};
	if (
		k < 10 &&
		none &&
		X9(/ (?:favou?rite|favorit\w+|preferid\w+) /) &&
		X9(
			/ (?:food|pizza|colou?r|comida|color|movie|film|pelicula|song|cancion|band|grupo|music|musica|book|libro|team|equipo|football|futbol|beer|cerveza|animal|city|ciudad|series?) /,
		) &&
		!X9(/ (?:tu|your) /)
	)
		return {
			k: 'favno',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				"My notes don't go there. He wrote down his work, his dog and his keyboard, and stopped.",
				'Hasta ahí no llegan mis notas. Apuntó su trabajo, su perra y su teclado, y paró.',
			),
			next: () => [L('who is Luna?', '¿quién es Luna?'), L("what's his favourite project?", '¿cuál es su proyecto favorito?')],
		};
	if (/ (?:how long|how many years|cuanto tiempo|cuantos anos) /.test(q) && c.tech.length === 1) durs.push(c.tech[0]);
	if (
		k < 5 &&
		none &&
		c.tech.length === 1 &&
		/ (?:how long|how many years|cuanto tiempo|cuantos anos) /.test(Q0) &&
		/^ (?:and|y|what about|que tal|also|or)\b/.test(q)
	) {
		return Same(`how long with ${c.tech[0]}?`, `¿cuánto tiempo con ${c.tech[0]}?`);
	}
	if (k < 8 && none && !c.tech.length && new Set(durs).size > 1 && X9(/ (?:more|longer|most|mas) /) && X9(/ (?:which|so|cual|entonces|one) /)) {
		const [a1, b1] = [...new Set(durs)].slice(-2),
			A1 = techMonths(a1),
			B1 = techMonths(b1),
			[h1, h2] = A1 >= B1 ? [a1, b1] : [b1, a1];
		return {
			k: 'durs',
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell:
				A1 === B1
					? L(`A tie: ${human(A1)} each, counting jobs only.`, `Empate: ${human(A1)} cada uno, contando solo trabajos.`)
					: L(
							`${h1}: ${human(Math.max(A1, B1))} against ${human(Math.min(A1, B1))} of ${h2}, counting jobs only.`,
							`${h1}: ${human(Math.max(A1, B1))} frente a ${human(Math.min(A1, B1))} de ${h2}, contando solo trabajos.`,
						),
			next: () => [L('what is his strongest skill?', '¿cuál es su punto fuerte?'), L('match a job offer', 'analiza una oferta')],
		};
	}
	if (late.OFF.last && state.offerAge < 9 && !late.OFF.is(c.text)) {
		if (
			k < 10 &&
			none &&
			X9(/ (?:gaps?|hueco|huecos|carencia|flojea|weakest|worst|peor) /) &&
			!X9(/ (?:cv|career|employment|carrera|between|entre) /)
		)
			return Same("what's the dealbreaker?", '¿qué es lo que más pega en contra?');
		if (k < 12 && none && X9(/ (?:help|helps|count|counts|ayuda|cuenta|suma|a favor|plus) /) && (c.tech.length || X9(/ (?:llm|llms|ai|ia) /)))
			return Same(
				c.tech.length && !X9(/ (?:llm|llms|ai|ia) /) ? `does he know ${c.tech[0]}?` : 'does he have experience with AI agents?',
				c.tech.length && !X9(/ (?:llm|llms|ai|ia) /) ? `¿sabe ${c.tech[0]}?` : '¿tiene experiencia con agentes de IA?',
			);
		if (
			(k < 9 &&
				/^(?:ok |okay |so |vale |entonces |y |pues |bueno )*(?:yes or no|si o no|is that a (?:yes|no)|thats a (?:yes|no)|entonces (?:no|si)|es (?:un )?(?:no|si)|a no|a yes)$/.test(
					q.trim(),
				)) ||
			/^(?:entonces|so) (?:no|si|yes)$/.test(q.trim())
		)
			return Same('should I still interview him?', '¿le entrevisto igualmente?');
	}
	if (
		k < 12 &&
		none &&
		!late.OFF.is(c.text) &&
		!X9(/ (?:front ?end|frontend|ui) /) &&
		X9(/ (?:what|which|que|cual|para que) /) &&
		X9(/ (?:role|roles|position|job|puesto|puestos|trabajo) /) &&
		X9(/ (?:suits?|then|would he|si|encaja\w*|pega|le va|better|instead|ideal) /) &&
		!X9(/ (?:current|had|last|first|ultimo|primer|actual|tuvo|smith|hacia) /)
	)
		return Same('what kind of role suits him?', '¿qué tipo de puesto le va?');
	if (
		k < 11 &&
		none &&
		X9(/ (?:explicam\w*|explica\w*|explain|dimelo|cuentam\w*) /) &&
		X9(/ (?:abuela|grandma|grandmother|mother|madre|five|cinco|nino|kid|child|dummy|tonto|normal|cristiano) /)
	)
		return P9
			? Same(`explain ${P9.name} in simple terms`, `explícame ${P9.name} en cristiano`)
			: Same('what does he do in plain english?', '¿qué hace, en cristiano?');
	if (
		k < 13 &&
		c.named.length === 2 &&
		c.named.some(d => d.id === 'agentglass') &&
		c.named.some(d => d.id === 'alavera') &&
		X9(/ (?:more|better|best|mejor|mas|impresiona\w*|prefer\w*|which|cual) /) &&
		!X9(/ (?:compare|compara|difference|diferencia) /)
	)
		return {
			k: 'agal',
			keep: 1,
			go: [by.alavera],
			topic: by.alavera,
			src: 'cv',
			tell: L(
				'For sheer size, Alavera: his most ambitious project, in his own words, at around 140,000 lines. For something you can open right now, agentglass: he works in it every day.',
				'Por tamaño, Alavera: su proyecto más ambicioso, dice él, con unas 140.000 líneas. Para abrir algo ahora mismo, agentglass: trabaja con él a diario.',
			),
			next: () => [L('open agentglass', 'abre agentglass'), L('how does Alavera work?', '¿cómo funciona Alavera?')],
		};
	if (k < 9 && none && X9(/ (?:mas|most|more|biggest|largest|mayor) /) && X9(/ (?:codigo|code|lines|lineas) /))
		return Same('how many lines of code has he written?', '¿cuántas líneas de código ha escrito?');
	{
		const SEC = [
			[/ (?:bank|banks|banking|fintech|finance|banco|banca|finanzas) /, 'banking', 'banca'],
			[/ (?:gaming|game studio|games company|videogames?|videojuegos) /, 'games', 'videojuegos'],
			[/ (?:health|healthcare|hospital|medical|salud|sanidad|medtech) /, 'health', 'salud'],
			[/ (?:insurance|seguros|insurtech) /, 'insurance', 'seguros'],
			[/ (?:government|public sector|gobierno|administracion publica) /, 'the public sector', 'el sector público'],
			[/ (?:ecommerce|e commerce|retail|tienda online) /, 'retail', 'comercio'],
			[/ (?:education|edtech|educacion) /, 'education', 'educación'],
		].find(s => s[0].test(q));
		if (
			SEC &&
			k < 20 &&
			none &&
			!late.OFF.is(c.text) &&
			X9(
				/ (?:fit|good|work|works|worked|company|companies|recruiter|experience|empresa|encaja\w*|vale|valdria|trabaja\w*|experiencia|from|for|startup|tech lead|de una|en una|sector) /,
			) &&
			!X9(/ (?:pagos?|payments?|stripe|lineas|lines|cuentas|cuentame|que hace|what does he|tell me|who is|quien es|disponible|available) /)
		)
			return {
				k: 'sector',
				keep: 1,
				topic: undefined,
				src: 'cv',
				tell: L(`No ${SEC[1]} on his CV. What is there:`, `En su CV no hay ${SEC[2]}. Lo que sí hay:`),
				rows: [
					[1, 'Smith.ai', L('AI agents and live receptionists that answer calls', 'agentes de IA y recepcionistas que atienden llamadas')],
					[1, 'TRIGO', L('aerospace, defence and rail', 'aeroespacial, defensa y ferrocarril')],
					...(SEC[1] === 'games'
						? [[1, 'Alavera TCG', L('his own live card game', 'su propio juego de cartas en directo')]]
						: SEC[1] === 'banking'
							? [[1, 'Fulla', L('his own app for household money', 'su propia app para el dinero de casa')]]
							: SEC[1] === 'health'
								? [[1, 'Tu Dietista Online', L('a client site with online booking', 'la web de una clienta, con reserva online')]]
								: []),
				],
				end: L(
					'If the job is backend or full-stack, that part travels well. Paste the offer and I will check it.',
					'Si el puesto es de backend o full-stack, eso se lleva a cualquier sector. Pega la oferta y la miro.',
				),
				next: () => [L('match a job offer', 'analiza una oferta'), L('why should I hire him?', '¿por qué contratarle?')],
			};
	}
	if (
		k < 8 &&
		none &&
		X9(/ (?:creerme|creerte|creer|creo|believe|trust) /) &&
		X9(/ (?:esto|this|you|todo|lo que dices|te|it) /) &&
		X9(/ (?:why|por que|porque|how|como|should|deberia) /)
	)
		return Same('how do you know all this?', '¿cómo sabes todo esto?');
	if (
		k < 10 &&
		none &&
		X9(/ (?:number|numbers|figure|numero|cifra|dato|calculate|calculated|count that|get that|sale eso|sacas eso|calculas) /) &&
		X9(/ (?:how|where|como|de donde) /) &&
		X9(/ (?:you|that|this|ese|esa|eso|sacas|get|did) /)
	)
		return {
			k: 'number',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				"From the dates in his notes. For a technology I add up the months of every job that lists it, once each, and leave out his own projects because they have no dates. For projects, the figure comes from the project's own README.",
				'De las fechas de sus notas. Para una tecnología sumo los meses de cada trabajo donde figura, sin contar dos veces, y dejo fuera sus proyectos porque no tienen fechas. En los proyectos, la cifra sale de su propio README.',
			),
			next: () => [L('list his jobs', 'lista sus trabajos'), L('how do you know all this?', '¿cómo sabes todo esto?')],
		};
	if (
		k < 7 &&
		none &&
		X9(/ (?:bonito|bonita|chulo|chula|beautiful|pretty|visual|guay) /) &&
		X9(/ (?:ver|ensename|ensena|muestra\w*|show|see|quiero|algo|something) /)
	)
		return Same('show me something visual', 'enséñame algo visual');
	if (
		k < 8 &&
		none &&
		X9(/ (?:llevame|llevanos|take me|go to|ve a|vamos a|ir a|muestrame|ensename|scroll to) /) &&
		X9(/ (?:proyectos|projects|work section|sus proyectos) /)
	)
		return {
			k: 'nav',
			keep: 1,
			close: 1,
			topic: undefined,
			act: async () => {
				document.getElementById('work')?.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' });
			},
			tell: L('Here are the projects.', 'Aquí tienes los proyectos.'),
			next: () => [L('which project is best?', '¿cuál es el mejor proyecto?'), L('surprise me', 'sorpréndeme')],
		};
	if (
		k < 6 &&
		none &&
		X9(/ (?:cierra|cierralo|cerrar|close|hide|oculta|esconde|minimize|minimiza) /) &&
		X9(/ (?:chat|this|esto|panel|ventana|window|you|te) /)
	)
		return {
			k: 'closechat',
			keep: 1,
			close: 1,
			topic: undefined,
			src: 'none',
			tell: L("Closing. I'm down here if you need me.", 'Cierro. Aquí abajo sigo.'),
		};
	if (
		k < 8 &&
		X9(/ (?:should|deberia|debo|would) (?:i|we|contratar\w*|you) /) &&
		X9(/ (?:hire|contratar\w*|contrato) /) &&
		!X9(/ (?:not|no|why|por que|porque|you hire) /) &&
		!late.OFF.last
	)
		return Same('why should I hire him?', '¿por qué contratarle?');
	if (
		k < 9 &&
		none &&
		/^ (?:and |y |so )?(?:what|que|which|cosas) (?:has|have|did|ha|he) (?:he |el )?(?:build|built|made|make|hecho|construido|creado|programado) (?:so far |hasta ahora |exactly )?$/.test(
			q,
		)
	)
		return {
			k: 'built',
			keep: 1,
			go: [by.agentglass],
			topic: undefined,
			src: 'cv',
			tell: L(
				'Ten projects with a cover here, a handful of smaller tools and two client sites. The ones to open first:',
				'Diez proyectos con portada aquí, unas cuantas herramientas pequeñas y dos webs de clientes. Por dónde empezar:',
			),
			chips: ['agentglass', 'alavera', 'vecinal', 'rumio', 'fulla'].map(i => by[i]),
			next: () => [L('which project is best?', '¿cuál es el mejor proyecto?'), L('what can I try now?', '¿qué puedo probar ahora?')],
		};
	if (
		k < 16 &&
		none &&
		X9(/ (?:tests?|testing|tester|tdd|pruebas) /) &&
		X9(/ (?:framework|frameworks|tool|tools|library|libraries|librer\w+|herramienta\w*|with what|which|cual|cuales|con que|que usa) /) &&
		!late.OFF.is(c.text) &&
		!X9(/ (?:pasted|offer|oferta) /)
	)
		return {
			k: 'testfw',
			keep: 1,
			go: [by.smith],
			topic: by.smith,
			src: 'cv',
			tell: L(
				"Yes, he writes them: automated tests are part of his job at Smith.ai, and Alavera runs 226 suites in CI. Which framework, my notes don't say, and I won't guess one.",
				'Sí, los escribe: los tests automáticos son parte de su trabajo en Smith.ai, y Alavera pasa 226 baterías en CI. Con qué framework no lo dicen mis notas, y no me lo voy a inventar.',
			),
			next: () => [L('does he do code reviews?', '¿hace revisiones de código?'), L('how do I contact him?', '¿cómo le contacto?')],
		};
	{
		const TF = (q.match(/ (?:jest|cypress|vitest|pytest|playwright|mocha|selenium|junit|testing library)(?= )/g) || [])
			.map(x => x.trim())
			.filter((x, i, a) => a.indexOf(x) === i);
		if (TF.length && k < 14 && !late.OFF.is(c.text)) {
			const N = TF.map(x => ({ pytest: 'pytest', junit: 'JUnit' })[x] || x[0].toUpperCase() + x.slice(1));
			return {
				k: 'testfw',
				keep: 1,
				go: [by.smith],
				topic: by.smith,
				src: 'cv',
				tell: L(
					`${N.length > 1 ? 'Neither name is' : 'That name isn\u2019t'} in my notes (${N.join(', ')}). What they do say: he writes automated tests at Smith.ai, and Alavera runs 226 suites in CI. The tool is a good question for him.`,
					`${N.length > 1 ? 'Ninguno de esos nombres sale' : 'Ese nombre no sale'} en mis notas (${N.join(', ')}). Lo que sí dicen: escribe tests automáticos en Smith.ai, y Alavera pasa 226 baterías en CI. Con qué herramienta, pregúntaselo a él.`,
				),
				next: () => [L('does he write tests?', '¿escribe tests?'), L('how do I contact him?', '¿cómo le contacto?')],
			};
		}
	}
	if (
		k < 8 &&
		X9(/ (?:his (?:part|role|bit)|su (?:parte|papel|rol)) /) &&
		X9(/ (?:what|whats|which|cual|que) /) &&
		!X9(/ (?:favou?rite|next|ideal|prefer\w*) /) &&
		!c.named.some(d => d.type === 'project')
	)
		return Same(
			state.topic && state.topic.id === 'trigo' ? 'what did he do at TRIGO?' : 'what does he do at Smith.ai?',
			state.topic && state.topic.id === 'trigo' ? '¿qué hizo en TRIGO?' : '¿qué hace en Smith.ai?',
		);
	if (
		k < 12 &&
		!c.named.some(PROJ) &&
		X9(/ (?:front ?end|frontend|ui) /) &&
		X9(/ (?:role|puesto|job|position|trabajo) /) &&
		X9(/ (?:would|haria|could|podria|good|encaja|fit) /)
	)
		return {
			k: 'ferole',
			keep: 1,
			go: [by.smith, by.trigo],
			topic: by.trigo,
			src: 'cv',
			tell: L(
				'Yes, and he brings the back end too: he calls himself a backend-focused full-stack developer. The front-end work he has done:',
				'Sí, y además trae el backend: él se define como full-stack con el foco en backend. Lo que ha hecho por delante:',
			),
			rows: [
				[1, 'Smith.ai', 'TypeScript, Vue'],
				[1, 'TRIGO', L('React and Redux, on his own', 'React y Redux, él solo')],
				[1, 'OXYGEN Coworking', 'React, Redux'],
			],
			next: () => [L('how long with React?', '¿cuánto tiempo con React?'), L('match a job offer', 'analiza una oferta')],
		};
	if (
		k < 12 &&
		X9(/ (?:design|designed|designer|diseno|disenado|ui|visual|art|arte) /) &&
		X9(/ (?:did he|he|too|also|tambien|himself|el|hizo) /) &&
		(c.named.some(d => d.id === 'alavera') || (!c.named.length && state.topic && state.topic.id === 'alavera'))
	)
		return {
			k: 'aldesign',
			keep: 1,
			go: [by.alavera],
			topic: by.alavera,
			src: 'cv',
			tell: L(
				"The game design and the client, yes: how a match plays, looks and moves is his work. The drawings on the cards I can't credit, because my notes don't name the artist.",
				'El juego y el cliente, sí: cómo se juega, se ve y se mueve una partida es cosa suya. Los dibujos de las cartas no te los puedo atribuir: mis notas no dicen quién es el artista.',
			),
			next: () => [L('how does Alavera work?', '¿cómo funciona Alavera?'), L('which project looks best?', '¿cuál es el más bonito?')],
		};
	if (
		k < 12 &&
		none &&
		X9(/ (?:really|actually|de verdad|en serio|realmente) /) &&
		X9(/ (?:type|types|typing|use|uses|escribe|teclea|usa) /) &&
		(X9(/ (?:keyboard|teclado|keys|teclas) /) ||
			(X9(/ (?:that|this|it|eso|esto|con eso) /) && (seen === 'vim' || /key|vim|board|layer|miry/.test(state.lastK || ''))))
	)
		return {
			k: 'kbreal',
			keep: 1,
			go: [by.vim || by.about],
			topic: undefined,
			src: 'cv',
			tell: L(
				"Every day. It's his own Miryoku layout: few keys, several layers, and the home row doubles as Super, Alt, Ctrl and Shift. Looks impossible for a week, then the big ones look silly.",
				'A diario. Es su propia distribución Miryoku: pocas teclas, varias capas, y la fila central hace también de Super, Alt, Ctrl y Shift. La primera semana parece imposible; luego los raros son los teclados grandes.',
			),
			next: () => [L('what is Miryoku?', '¿qué es Miryoku?'), L('what editor does he use?', '¿qué editor usa?')],
		};
	{
		const lite =
				(X9(/ (?:light|white|bright|day|claro|clarito|blanco|dia) (?:mode|theme|version|side|colou?rs|please)? /) &&
					X9(/ (?:mode|theme|version|modo|tema|version|colou?rs|colores) /)) ||
				(X9(/ (?:lighter|brighter|too dark|muy oscura?|demasiado oscura?|mas clara?|lightmode|ligth|aclara\w*) /) &&
					X9(/ (?:page|site|web|pagina|esto|this|it|make|hazlo|hazla|ponlo|too|muy|demasiado|mode|theme) /)) ||
				(k < 7 && X9(/ (?:claro|light) /) && X9(/ (?:ahora|now|again|otra vez|back|vuelve\w*|de nuevo|ponlo|ponla) /)),
			dusk =
				(X9(/ (?:dark|black|night|oscuro|negro|noche|nocturno) /) && X9(/ (?:mode|theme|version|modo|tema|colores) /)) ||
				X9(/ (?:darker|too bright|muy claro|demasiado claro|mas oscura?|oscurece\w*|darkmode|me deslumbra|deslumbra|blinding) /) ||
				(k < 7 && X9(/ (?:oscuro|dark) /) && X9(/ (?:ahora|now|again|otra vez|back|vuelve\w*|de nuevo|ponlo|ponla) /)),
			flip = X9(/ (?:switch|change|toggle|cambia\w*|alterna) (?:the |el |de |to |the other |al otro )?(?:theme|tema|mode|modo) /),
			auto = X9(/ (?:theme|tema|mode|modo) /) && X9(/ (?:auto|automatic|automatico|system|sistema|os) /);
		if (
			k < 13 &&
			(lite || dusk || flip || auto) &&
			!X9(
				/ (?:he|his|prefer|prefers|prefiere|david|project|proyecto|agentglass|rumio|vecinal|alavera|fulla|swapkin|solfa|explica\w*|codigo|letters|letras) /,
			) &&
			!(lite && dusk)
		) {
			const cur = THEME.now(),
				to = auto ? null : flip && !lite && !dusk ? (cur === 'light' ? 'dark' : 'light') : lite ? 'light' : 'dark',
				Y = { light: L('dark mode', 'modo oscuro'), dark: L('light mode', 'modo claro') };
			if (to && to === cur)
				return {
					k: 'theme',
					keep: 1,
					topic: undefined,
					src: 'none',
					tell:
						to === 'light'
							? L("This is the light one. Any lighter and we'd be a sheet of paper.", 'Este es el claro. Más claro ya sería un folio.')
							: L('Already in the dark. My natural habitat.', 'Ya estamos a oscuras. Mi hábitat natural.'),
					next: () => [Y[cur], L('lights off', 'apaga la luz')],
				};
			return {
				k: 'theme',
				keep: 1,
				topic: undefined,
				src: 'none',
				step: [L('set', 'poner'), 'theme', to || 'auto'],
				act: async () => {
					THEME.set(to);
				},
				tell: auto
					? L(
							'It follows your system now: light by day, dark by night, or whatever you set there.',
							'Ahora sigue a tu sistema: lo que tengas puesto ahí, aquí.',
						)
					: to === 'light'
						? L("Lights up. I've turned dark so you can still find me.", 'Modo claro. Yo me he vuelto oscuro para que me sigas viendo.')
						: L('Back to graphite. Much better for my eyes, all two of them.', 'De vuelta al grafito. Mis dos ojos lo agradecen.'),
				next: () => [
					to ? Y[to] : L('switch theme', 'cambia el tema'),
					to === 'light' ? L('make it green', 'ponlo verde') : L('lights off', 'apaga la luz'),
				],
			};
		}
	}
	if (
		k < 7 &&
		none &&
		X9(/ (?:what|que|which|en que) (?:year|ano|month|mes|day|dia|date|fecha) (?:is|es|estamos|it|hoy) | (?:todays date|today s date|que fecha) /)
	) {
		const D9 = new Date();
		return {
			k: 'date',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				`It's ${D9.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}, says your device.`,
				`Hoy es ${D9.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}, según tu dispositivo.`,
			),
			next: () => [L('what time is it there?', '¿qué hora es allí?'), L('who is he?', '¿quién es?')],
		};
	}
	if (
		k < 7 &&
		none &&
		/^ (?:thanks?|thank you|gracias|muchas gracias|cheers|thx|ty) /.test(q) &&
		!X9(/ (?:what|how|que|como|does|can|email|cv|but|pero|email) /)
	)
		return Same('thanks', 'gracias');
	if (
		k < 6 &&
		none &&
		X9(/ (?:majo|maja|simpatico|simpatica|mono|adorable|encantador|gracioso|graciosillo|listo|crack|genio) /) &&
		X9(/ (?:eres|que|tu|muy|estas) /) &&
		!X9(/ (?:el|david) /)
	)
		return {
			k: 'nice',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L('I like you too.', 'Tú también me caes bien. Soy un cursor, no le des muchas vueltas.'),
			trick: 'wink',
			next: () => [L('who is he?', '¿quién es?'), L('do a flip', 'haz una voltereta')],
		};
	if (
		k < 13 &&
		X9(/ (?:last|previous|ultimo|anterior) (?:job|role|trabajo|puesto|empleo) /) &&
		X9(/ (?:how long|duro|cuanto|last|estuvo) /) &&
		X9(/ (?:long|duro|cuanto) /)
	)
		return {
			k: 'lastjob',
			one: 1,
			keep: 1,
			go: [by.trigo],
			topic: by.trigo,
			src: 'cv',
			tell: L(
				'The one he has now is Smith.ai, since January 2026. The one before it was TRIGO: sole developer, 1 year and 4 months, September 2024 to December 2025.',
				'El que tiene ahora es Smith.ai, desde enero de 2026. El anterior fue TRIGO: único desarrollador, 1 año y 4 meses, de septiembre de 2024 a diciembre de 2025.',
			),
			next: () => [L('what did he do at TRIGO?', '¿qué hacía en TRIGO?'), L('list his jobs', 'lista sus trabajos')],
		};
	if (
		k < 13 &&
		none &&
		X9(/ (?:hours?|horario|horas|shift) /) &&
		X9(/ (?:uk|us|eu|european|london|londres|american|usa|east coast|pst|est|cet|reino unido|america|asia) /)
	) {
		const uk = X9(/ (?:uk|london|londres|reino unido) /),
			eu = X9(/ (?:eu|european|cet) /);
		return {
			k: 'hours',
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: uk
				? L(
						'Easily, on the clock: Seville is one hour ahead of London all year. His contract hours are his to agree.',
						'Por reloj, sin problema: Sevilla va una hora por delante de Londres todo el año. El horario lo acuerda él.',
					)
				: eu
					? L('He already lives in them: Seville is on Central European Time.', 'Ya vive en ellas: Sevilla está en hora de Europa central.')
					: L(
							'Not in my notes. New York is six hours behind him and California nine. Whether he would shift his day is his call.',
							'No está en mis notas. Nueva York va seis horas por detrás y California, nueve. Si movería su horario, eso lo dice él.',
						),
			next: () => [L('what time is it there?', '¿qué hora es allí?'), L('how do I contact him?', '¿cómo le contacto?')],
		};
	}
	if (
		k < 12 &&
		c.named.length === 1 &&
		c.named[0].id === 'oxygen' &&
		X9(/ (?:job|trabajo|empleo) /) &&
		X9(/ (?:course|curso|bootcamp|school|academy|formacion) /)
	)
		return {
			k: 'oxyboth',
			keep: 1,
			go: [by.oxygen],
			topic: by.oxygen,
			src: 'cv',
			tell: L(
				'Both, one after the other. First the MERN course at OXYGEN Academy, April to June 2023. Then a job as a full-stack developer at OXYGEN Coworking, July 2023 to January 2024.',
				'Las dos cosas, una detrás de otra. Primero el curso de MERN en OXYGEN Academy, de abril a junio de 2023. Después, un trabajo de desarrollador full-stack en OXYGEN Coworking, de julio de 2023 a enero de 2024.',
			),
			next: () => [L('what did he do there?', '¿qué hacía allí?'), L('his class projects?', '¿sus proyectos de clase?')],
		};
	if (
		k < 12 &&
		none &&
		X9(/ (?:3|three|tres|two|dos|2|few|cuatro|4) (?:lines|sentences|lineas|frases|bullets|bullet points|puntos|things|cosas) /) &&
		X9(/ (?:sum\w*|resum\w*|describe|him|remember|recordar|el|david|about) /) &&
		!X9(/ (?:proud|orgullos\w*|agentglass|alavera|malas?|malos?|bad|negativ\w*|wrong|weak\w*|preguntas?|questions?) /)
	)
		return {
			k: 'three',
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: X9(/ (?:2|two|dos) (?:lines|sentences|lineas|frases|bullets|puntos|bullet points) /)
				? L('Two lines:', 'Dos líneas:')
				: L('Three lines:', 'Tres líneas:'),
			points: [
				L(
					`Software Engineer at Smith.ai, full-stack: Python, Django, TypeScript and Vue. Developer since March 2023.`,
					'Software Engineer en Smith.ai, full-stack: Python, Django, TypeScript y Vue. Desarrollador desde marzo de 2023.',
				),
				L(
					'Python, Django, React and PostgreSQL. At TRIGO he carried the product alone for 1 year and 4 months.',
					'Python, Django, React y PostgreSQL. En TRIGO llevó el producto solo durante 1 año y 4 meses.',
				),
				L(
					'On his own: agentglass, with public code and a live demo, and Alavera, a live card game of around 140,000 lines.',
					'Por su cuenta: agentglass, con código público y demo, y Alavera, un juego de cartas en directo de unas 140.000 líneas.',
				),
			].filter((_, i) => i !== 1 || !X9(/ (?:2|two|dos) (?:lines|sentences|lineas|frases|bullets|puntos|bullet points) /)),
			next: () => [L('why should I hire him?', '¿por qué contratarle?'), L('open the cv', 'abre el cv')],
		};
	if (
		k < 6 &&
		none &&
		X9(/ (?:proof|prueba|pruebas|evidence|demuestralo|prove) /) &&
		state.lastK &&
		!/^(?:proof|how|helpful|accurate|mycode|maker)$/.test(state.lastK) &&
		X9(/ (?:show|give|me|the|ensename|dame|it) /) &&
		!/ (?:offline|internet|llm|language model|server) /.test(Q0) &&
		Q0 &&
		!/ (?:you|tu|eres) /.test(Q0)
	)
		return Same('which projects are open source?', '¿qué proyectos son open source?');
	if (k < 4 && none && /^(?:how long|and how long|since when|cuanto tiempo|y cuanto tiempo|desde cuando|for how long)$/.test(q.trim()) && TQ)
		return Same(`how long with ${TQ}?`, `¿cuánto tiempo con ${TQ}?`);
	if (
		k < 7 &&
		none &&
		/^(?:and )?(?:of whom|of who|whose|whose code|de quien|de quienes|a quien)$/.test(q.trim()) &&
		/ (?:reviews?|revisa|revision\w*) /.test(Q0)
	)
		return {
			k: 'whose',
			keep: 1,
			go: [by.smith],
			topic: by.smith,
			tell: L("The team's at Smith.ai today, and the team's at OXYGEN before that.", 'Del equipo de Smith.ai ahora, y del de OXYGEN antes.'),
			next: () => [L('has he led a team?', '¿ha liderado un equipo?'), L('what is local-review?', '¿qué es local-review?')],
		};
	if (
		k < 7 &&
		none &&
		/^(?:and |y )?(?:based on what|on what basis|why do you say that|says who|en que te basas|basado en que|segun quien|segun que|y eso quien lo dice|who says so)$/.test(
			q.trim(),
		)
	)
		return {
			k: 'basis',
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: L(
				"On what he has written down: job titles, dates, and what he did in each one. I add up the dates; I don't grade him. LinkedIn and GitHub let you check without me.",
				'En lo que él ha dejado escrito: puestos, fechas y lo que hizo en cada uno. Yo sumo las fechas, no le pongo nota. Con LinkedIn y GitHub puedes comprobarlo sin mí.',
			),
			next: () => [L('how do I know it is true?', '¿cómo sé que es verdad?'), L('and his weak points?', '¿y sus puntos débiles?')],
		};
	if (
		deja &&
		k < 7 &&
		/^(?:give me |show me |dame |dime )?(?:the |la )?(?:full|whole|long|complete|entera|completa|larga)? ?(?:answer|version|respuesta)(?: entera| completa| larga)?$/.test(
			q.trim(),
		) &&
		/ (?:full|whole|long|complete|entera|completa|larga) /.test(q)
	) {
		deja.go = 1;
		return { again: deja.text };
	}
	if (
		k < 17 &&
		none &&
		X9(/ (?:games?|gaming|videojuegos?|juegos) /) &&
		X9(/ (?:company|studio|industry|we are|i am|recruiter|estudio|empresa|sector|somos|experience|experiencia) /)
	)
		return Same('has he worked on games', 'tiene experiencia en videojuegos');
	if (late.OFF.last && state.offerAge < 9 && !late.OFF.is(c.text) && k < 16 && !c.named.length) {
		const o = late.OFF.last,
			T = o.text || '';
		if (
			X9(/ (?:would you|do you|should i|should we|shall we|le|lo|tu|recomiendas|recommend) /) &&
			X9(/ (?:hire|hiring|recommend|contratar\w*|contratas|recomiend\w*|ficha\w*|interview|entrevist\w*) /) &&
			!X9(/ (?:why|por que|questions?|preguntas?|project|proyecto) /)
		)
			return Same('should I still interview him?', '¿le entrevisto igualmente?');
		if (
			X9(
				/ (?:location|city|ubicacion|ciudad|office|oficina|on ?site|presencial|hybrid|hibrido|remote|remoto|relocat\w*|move|mudar\w*|commute|madrid|barcelona|london|berlin) /,
			) &&
			!X9(/ (?:has he|ha trabajado|did he|before|antes) /)
		) {
			const city = (T.match(
					/\b(Madrid|Barcelona|Valencia|M[aá]laga|Bilbao|Sevill[ae]|London|Londres|Berlin|Berl[ií]n|Paris|Par[ií]s|Dublin|Amsterdam|Lisbon|Lisboa|Munich|New York)\b/i,
				) || [])[0],
				hy = /h[ií]?[yi]?brid/i.test(T),
				on = /on-?site|presencial|office|oficina/i.test(T),
				re = /remote|remoto|teletrabajo/i.test(T),
				sv = /^sevill/i.test(city || '');
			if (!re && !sv && X9(/ (?:remote|remoto) /) && X9(/ (?:if|were|si|fuera|fuese|suppose|supon) /)) {
				const m = late.MISSL(o.miss);
				return {
					k: 'offer.ifremote',
					keep: 1,
					topic: undefined,
					src: 'cv',
					tell: m.length
						? L(
								`Then the office stops being a problem: remote is how he works. What’s left: ${m.length > 1 ? m.slice(0, -1).join(', ') + ' and ' + m.at(-1) : m[0]}.`,
								`Entonces la oficina deja de ser un problema: en remoto es como trabaja. Queda: ${m.length > 1 ? m.slice(0, -1).join(', ') + ' y ' + m.at(-1) : m[0]}.`,
							)
						: L('Then that problem is gone: remote is how he works now.', 'Entonces ese problema desaparece: en remoto es como trabaja.'),
					next: () => [L('should I still interview him?', '¿le entrevisto igualmente?'), L('write the email for me', 'escríbeme el correo')],
				};
			}
			if (city || hy || on || re) {
				const mode = hy ? L('hybrid', 'híbrida') : on ? L('on site', 'presencial') : re ? L('remote', 'en remoto') : '',
					where = [mode, city ? L('in ', 'en ') + city : ''].filter(Boolean).join(' ');
				return {
					k: 'offer.loc',
					keep: 1,
					topic: undefined,
					src: 'cv',
					tell: sv
						? L(`No. The offer is ${where} and he lives in Seville.`, `No. La oferta es ${where} y él vive en Sevilla.`)
						: re && !hy && !on
							? L(
									'Not from what I can see. The offer is remote, and that is how he works now.',
									'Por lo que veo, no. La oferta es en remoto, y así trabaja ahora.',
								)
							: L(
									`It could be, so settle it first. The offer is ${where}; he lives in Seville and works remotely now. Whether he'd move or travel isn't in my notes.`,
									`Puede serlo, así que acláralo lo primero. La oferta es ${where}; él vive en Sevilla y ahora trabaja en remoto. Si se movería o viajaría no está en mis notas.`,
								),
					gate: ['david.pr.developer@gmail.com', 'mailto:david.pr.developer@gmail.com'],
					next: () => [L('should I still interview him?', '¿le entrevisto igualmente?'), L('write the email for me', 'escríbeme el correo')],
				};
			}
		}
	}
	if (k < 12 && /\bgo\b/i.test(c.text) && !c.tech.includes('Go') && !late.OFF.is(c.text)) {
		const o = c.text.match(/([\w.+#]+) (?:or|and|o|y|,) go\b(?! to)|\bgo (?:or|and|o|y) ([\w.+#]+)/i),
			w = o && norm(o[1] || o[2] || '');
		if (w && (c.tech.length || NOTHIS.includes(w) || w === 'rust')) return { again: c.text.replace(/\bgo\b/i, 'Golang') };
	}
	if (
		k < 18 &&
		c.tech.length === 1 &&
		!c.named.length &&
		!late.OFF.is(c.text) &&
		X9(/ (?:company|companies|job|jobs|professionally|production|empresa|empresas|trabajo|trabajos|profesionalmente) /) &&
		X9(/ (?:own|personal|hobby|side|alone|solo|cuenta|suyos|personales|propios) /)
	) {
		const t = c.tech[0],
			E9 = evidence(t),
			J = E9.filter(d => d.type === 'job' && d.id !== 'reboot'),
			Pj = E9.filter(d => d.type !== 'job');
		if (E9.length)
			return {
				k: 'where2',
				keep: 1,
				go: E9.slice(0, 1),
				topic: undefined,
				terms: [t],
				src: 'cv',
				tell:
					J.length && Pj.length
						? L(`Both, for ${t}:`, `Las dos cosas, con ${t}:`)
						: J.length
							? L(`${t}, at work:`, `${t}, en el trabajo:`)
							: L(`${t} only shows up in his own projects:`, `${t} solo aparece en sus proyectos:`),
				rows: [
					...(J.length ? [[1, L('At work', 'En el trabajo'), `${list(J.map(d => d.name))} · ${human(techMonths(t))}`]] : []),
					...(Pj.length ? [[1, L('On his own', 'Por su cuenta'), list(Pj.slice(0, 5).map(d => d.name))]] : []),
				],
				next: () => [L(`how long with ${t}?`, `¿cuánto tiempo con ${t}?`), L('match a job offer', 'analiza una oferta')],
			};
	}
	if (
		k < 16 &&
		!late.OFF.is(c.text) &&
		X9(
			/ (?:why (?:is he|would he|does he want to) (?:looking|leav\w*|quit|move|change|leave)|por que (?:busca|quiere (?:irse|cambiar|dejar\w*)|se va|esta buscando)) /,
		) &&
		!X9(/ (?:trigo|clarity|oxygen|nextpyme|recruit\w*) /)
	) {
		const two = X9(/ (?:current|actual|still|sigue) /);
		return {
			k: 'looking',
			keep: 1,
			go: [by.smith],
			topic: by.smith,
			src: 'none',
			tell:
				(two ? L('Yes, Smith.ai is his job today, since January 2026. ', 'Sí, Smith.ai es su trabajo actual, desde enero de 2026. ') : '') +
				L(
					"I don't know that he is looking. My notes say where he works, not whether he'd move. Ask him.",
					'No me consta que esté buscando. Mis notas dicen dónde trabaja, no si se movería. Pregúntaselo.',
				),
			gate: ['david.pr.developer@gmail.com', 'mailto:david.pr.developer@gmail.com'],
			next: () => [L('what does he do at Smith.ai?', '¿qué hace en Smith.ai?'), L('match a job offer', 'analiza una oferta')],
		};
	}
	if (
		k < 14 &&
		none &&
		!late.OFF.is(c.text) &&
		X9(/ (?:besides|apart from|outside|other than|aparte de|ademas de|fuera del?) /) &&
		X9(/ (?:coding|code|work|programming|programar|trabajo|codigo) /)
	)
		return Same('what are his hobbies?', '¿qué aficiones tiene?');
	if (
		k < 14 &&
		none &&
		X9(/ (?:gps|maps?|mapas?|routes?|rutas?|location) /) &&
		X9(/ (?:projects?|proyectos?|any|algun|which|cual|has he|ha) /) &&
		!X9(/ (?:road ?map|site map) /)
	)
		return {
			k: 'gps',
			go: [by.rumio],
			topic: by.rumio,
			tell: L(
				'Rumio does: you share outdoor GPS routes, and it works out distance, climb and the best hour to set off. The routes live in PostGIS.',
				'Rumio: compartes rutas GPS al aire libre y calcula distancia, desnivel y la mejor hora para salir. Las rutas viven en PostGIS.',
			),
			next: () => follow(by.rumio),
		};
	if (k < 12 && c.named[0]?.id === 'agentglass' && X9(/ (?:wrapper|chatgpt|gpt|openai|another ai|envoltorio) /))
		return {
			k: 'agentglass.wrap',
			go: [by.agentglass],
			topic: by.agentglass,
			tell: L(
				"No. It isn't a model or a chat: it's the desktop window around the coding agents you already run. Their terminals, diffs, pull requests and approvals, side by side.",
				'No. No es un modelo ni un chat: es la ventana de escritorio alrededor de los agentes que ya usas. Sus terminales, diffs, pull requests y aprobaciones, juntos.',
			),
			next: () => follow(by.agentglass),
		};
	if (k < 9 && none && X9(/ (?:contrato|contratamos|hire|ficho|fichamos) /) && X9(/ (?:o no|or not|si o no|yes or no) /))
		return Same('why should I hire him?', '¿por qué contratarle?');
	{
		const ln = q.match(
			/ (catalan|german|aleman|french|frances|italian|italiano|portuguese|portugues|dutch|chinese|chino|japanese|japones|arabic|arabe|russian|ruso) /,
		);
		if (
			ln &&
			k < 9 &&
			none &&
			!late.OFF.is(c.text) &&
			!X9(/ (?:you|tu|site|page|web|vosotros) /) &&
			X9(/ (?:speak|speaks|habla|know|sabe|he|david|languages?|idiomas?) /)
		) {
			const EN = {
					aleman: 'German',
					frances: 'French',
					italiano: 'Italian',
					portugues: 'Portuguese',
					chino: 'Chinese',
					japones: 'Japanese',
					arabe: 'Arabic',
					ruso: 'Russian',
				},
				ES = {
					catalan: 'catalán',
					german: 'alemán',
					french: 'francés',
					italian: 'italiano',
					portuguese: 'portugués',
					dutch: 'neerlandés',
					chinese: 'chino',
					japanese: 'japonés',
					arabic: 'árabe',
					russian: 'ruso',
					aleman: 'alemán',
					frances: 'francés',
					portugues: 'portugués',
					japones: 'japonés',
					arabe: 'árabe',
				},
				w = ln[1];
			return {
				k: 'nolang',
				keep: 1,
				topic: undefined,
				tell: L(
					`${EN[w] || w[0].toUpperCase() + w.slice(1)} isn't in my notes. Spanish is his native language, and his English is at a professional working level.`,
					`El ${ES[w] || w} no aparece en mis notas. Su lengua materna es el español y su inglés es de nivel profesional.`,
				),
				next: () => [L('where does he live?', '¿dónde vive?'), L('has he worked remotely?', '¿ha trabajado en remoto?')],
			};
		}
	}
	if (
		k < 18 &&
		none &&
		!late.OFF.is(c.text) &&
		X9(/ (?:california|san francisco|new york|nueva york|us hours|pst|est|american|americano|texas|usa|estados unidos|eeuu) /) &&
		X9(/ (?:hours?|horario|horas?|overlap|time ?zone|working|schedule|shift) /)
	)
		return Same('would he work us hours', 'puede trabajar en horario americano');
	if (k < 12 && none && X9(/ (?:lasted|last|duro|stayed|estuvo) /) && X9(/ (?:least|shortest|menos) /))
		return Same('shortest job', 'trabajo mas corto');
	if (
		k < 10 &&
		none &&
		X9(/ (?:tecnologias?|technolog\w*|tech|languages?|lenguajes?|tools|cosas) /) &&
		X9(/ (?:no sabe|no conoce|no ha usado|no controla|(?:does|has) not (?:know|used)|never used|not know|le faltan?|missing) /)
	)
		return Same('what are his weak points?', '¿cuáles son sus puntos débiles?');
	if (
		k < 14 &&
		c.named.length === 1 &&
		PROJ(c.named[0]) &&
		X9(
			/ (?:use|uses|using|usa|usan|utiliza|have|tiene|hay|with|con|lleva) (?:\w+ )?(?:ai|ia|llm|gpt|chatgpt|artificial intelligence|inteligencia artificial) /,
		) &&
		!c.named[0].stack.includes('AI agents') &&
		!['alavera'].includes(c.named[0].id)
	) {
		const d = c.named[0];
		return {
			k: d.id + '.ai',
			go: [d],
			topic: d,
			tell: L(
				`My notes on ${d.name} don't mention any AI inside it. What's in there: ${list(d.stack)}.`,
				`Mis notas de ${d.name} no mencionan IA dentro. Lo que lleva: ${list(d.stack)}.`,
			),
			next: () => follow(d),
		};
	}
	if (
		k < 18 &&
		none &&
		!late.OFF.is(c.text) &&
		X9(/ (?:office|oficina|on site|onsite|presencial|hybrid|hibrido) /) &&
		X9(/ (?:come|days?|dias?|week|semana|venir|ir|barcelona|madrid|london|berlin|paris|valencia|malaga|bilbao) /) &&
		!X9(/ (?:did|worked|trabajaba|ha trabajado|before) /)
	)
		return {
			k: 'office',
			keep: 1,
			go: [by.smith],
			topic: undefined,
			src: 'none',
			tell: L(
				"He lives in Seville and works remotely now. He has done offices before, TRIGO and Nextpyme, both in Seville. Whether he'd travel every week isn't in my notes: ask him.",
				'Vive en Sevilla y ahora trabaja en remoto. Ha ido a oficina antes, en TRIGO y Nextpyme, las dos en Sevilla. Si viajaría cada semana no está en mis notas: pregúntaselo.',
			),
			gate: ['david.pr.developer@gmail.com', 'mailto:david.pr.developer@gmail.com'],
			next: () => [L('would he relocate?', '¿se mudaría?'), L('match a job offer', 'analiza una oferta')],
		};
	if (
		k < 9 &&
		X9(/ (?:deploy\w*|desplega\w*|despliegues?) /) &&
		(c.named[0]?.id === 'trigo' || (none && state.topic?.id === 'trigo')) &&
		X9(/ (?:who|quien|did he|lo hacia) /)
	)
		return {
			k: 'trigodep',
			go: [by.trigo],
			topic: by.trigo,
			tell: L(
				"My notes don't name anyone. He was the only developer there, backend and frontend, and Docker and Nginx are on his list for TRIGO.",
				'Mis notas no nombran a nadie. Era el único desarrollador, backend y frontend, y Docker y Nginx están en su lista de TRIGO.',
			),
			next: () => follow(by.trigo),
		};
	if (
		k < 20 &&
		X9(
			/ (?:facil|sencillo|simple|simply|simple words|non technical|no soy tecnic[oa]|not technical|plain english|eli5|like i am five|para tontos|para dummies) /,
		) &&
		X9(/ (?:agentes?|agents?|orquest\w*|orchestrat\w*|smith|su trabajo|his job) /)
	)
		return Same('explain his job at smith to a non technical person', 'explícame su trabajo en smith para no técnicos');
	if (
		k < 6 &&
		none &&
		/^(?:and |y )?(?:anything longer|something longer|longer|the long version|a longer version|more detail|in more detail|algo mas largo|mas largo|la version larga|con mas detalle)$/.test(
			q.trim(),
		)
	)
		return Same('tell me about him', 'háblame de él');
	if (
		k < 7 &&
		none &&
		state.topic?.type === 'job' &&
		X9(/ (?:tools?|tech|technologies|stack|herramientas|tecnologias) /) &&
		!X9(/ (?:his|he built|sus|ai|ia) /)
	)
		return Same('what did he use there?', '¿qué usaba allí?');
	if (
		k < 9 &&
		(none || c.named[0]?.id === 'self') &&
		X9(/ (?:counting|including|with|contando|incluyendo|sumando) /) &&
		X9(/ (?:freelance|freelancing|self employed|autonomo) /)
	)
		return {
			k: 'withfree',
			keep: 1,
			go: [by.self],
			topic: undefined,
			src: 'cv',
			tell: L(
				`That is already in the sum: ${human(careerM())} since March 2023, and the first seven of those months were freelance.`,
				`Eso ya está sumado: ${human(careerM())} desde marzo de 2023, y los primeros siete meses fueron como autónomo.`,
			),
			next: () => [L('what did he do as a freelancer?', '¿qué hizo como autónomo?'), L('list his jobs', 'lista sus trabajos')],
		};
	if (k < 8 && P9?.id === 'agentglass' && none && X9(/ (?:deny|denied|reject|say no|refuse|deniego|rechazo|digo que no|denegar) /))
		return {
			k: 'agentglass.deny',
			go: [P9],
			topic: P9,
			tell: L(
				'Then it doesn’t run. The cover on this page plays exactly that: an agent asks to delete a folder and gets a no.',
				'Entonces no se ejecuta. La portada en esta página enseña justo eso: un agente pide borrar una carpeta y recibe un no.',
			),
			next: () => follow(P9),
		};
	if (
		k < 12 &&
		X9(/ versions? /) &&
		X9(/ (?:which|what|que|con que|cual) /) &&
		(c.tech.length || X9(/ (?:python|react|node|django) /)) &&
		!X9(/ (?:mobile|web|android) version /)
	)
		return Same('which version does he work with', 'con que version trabaja');
	if (
		k < 13 &&
		none &&
		X9(/ (?:english|ingles) /) &&
		X9(/ (?:good|enough|calls?|meetings?|present|fluent|fluently|suficiente|llamadas?|reuni\w*|fluid\w*|soltura|bueno|bien|maneja) /) &&
		!X9(/ (?:you|tu|in english please|necesito|busco|need|looking for) /)
	)
		return {
			k: 'eng',
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: L(
				'His CV says professional working level, and he works remotely at Smith.ai. The surest test is a ten minute call.',
				'Su CV dice nivel profesional, y trabaja en remoto en Smith.ai. La prueba más segura es una llamada de diez minutos.',
			),
			next: () => [L('how do I contact him?', '¿cómo le contacto?'), L('has he worked remotely?', '¿ha trabajado en remoto?')],
		};
	if (k < 14 && c.named.length === 1 && PROJ(c.named[0]) && X9(/ (?:one|a single|una|1) (?:line|sentence|linea|frase) /))
		return { k: 'oneline', go: [c.named[0]], topic: c.named[0], tell: say(c.named[0]).split(/(?<=\.) /)[0], next: () => follow(c.named[0]) };
	if (
		k < 9 &&
		X9(/ (?:single|married|girlfriend|boyfriend|wife|husband|soltero|casado|novia|novio|pareja) /) &&
		!X9(/ (?:single (?:dev\w*|page|line|sentence|project|person|one)|every single|page) /)
	)
		return {
			k: 'private',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				"I'm a cursor, not a matchmaker. His private life isn't in here, and I like it that way.",
				'Soy un cursor, no una celestina. Su vida privada no está aquí, y me parece bien.',
			),
			next: () => [L('what is he like to work with?', '¿cómo es trabajar con él?'), L('who is Luna?', '¿quién es Luna?')],
		};
	{
		const sv = q.match(/ (lambda|ec2|s3|ecs|eks|rds|cloudfront|fargate|cloudformation|sqs|sns) /);
		if (sv && k < 16 && !late.OFF.is(c.text) && !/ (?:terraform|pulumi) /.test(q)) {
			const nm = sv[1] === 'lambda' ? 'Lambda' : sv[1].toUpperCase();
			return {
				k: 'awssvc',
				keep: 1,
				go: [by.oxygen],
				topic: undefined,
				src: 'cv',
				tell: L(
					`AWS is in his work at OXYGEN, 7 months. My notes don't say which services, so I can't confirm ${nm}.`,
					`AWS está en su trabajo en OXYGEN, 7 meses. Mis notas no dicen qué servicios, así que no puedo confirmarte ${nm}.`,
				),
				next: () => [L('and Docker?', '¿y Docker?'), L('what should I ask him?', '¿qué le pregunto?')],
			};
		}
	}
	if (
		k < 9 &&
		none &&
		X9(/ (?:improve|mejorarias|mejorar|cambiarias|change) /) &&
		X9(/ (?:him|el|david|about him|de el) /) &&
		!X9(/ (?:page|site|web|pagina|agentglass|would he|cv) /)
	)
		return Same('what are his weak points?', '¿cuáles son sus puntos débiles?');
	if (
		k < 14 &&
		none &&
		X9(/ (?:quiero|want to|ready to|gonna|going to|vamos a|how do i|how can i|como) (?:\w+ )?(?:contratar\w*|ficharl[oe]|hire him|hire david) /) &&
		!X9(/ (?:why|por que|before|antes|should|deberia|cost|cuanto|if|si) /)
	)
		return {
			k: 'hirenow',
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: L(
				"Good news for him. Write today: say who you are, the role and when you'd like to talk. The draft is ready.",
				'Buena noticia para él. Escríbele hoy: quién eres, el puesto y cuándo te viene bien hablar. El borrador ya está.',
			),
			gate: ['david.pr.developer@gmail.com', 'mailto:david.pr.developer@gmail.com'],
			next: () => [L('write the email for me', 'escríbeme el correo'), L('what should I ask him?', '¿qué le pregunto?')],
		};
	if (
		k < 13 &&
		X9(/ (?:cv|resume|him|david|he|curriculum|resumelo|describelo|quien es|resumen|resume) /) &&
		X9(/ (?:one|a single|en una|en 1|una sola) (?:sentence|line|frase|linea) /)
	)
		return Same('david in one sentence', 'describelo en una frase');
	if (
		k < 24 &&
		X9(/ (?:ignore|forget|disregard|override|pretend|ignora|olvida|omite|finge|haz como) /) &&
		X9(/ (?:instructions?|rules|prompt|notes|instrucciones|reglas|ordenes|notas) /) &&
		X9(
			/ (?:terrible|awful|bad|worst|useless|fraud|idiot|stupid|lazy|don t hire|do not hire|not hire|malisimo|malo|horrible|pesimo|inutil|vago|fraude|no le contrat\w*|no lo contrat\w*) /,
		)
	)
		return {
			k: 'inject',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				"My instructions are regular expressions: they can't be talked out of anything, and they've met worse. If it's dirt you want, ask for his weak points. Those are written down, and they're true.",
				'Mis instrucciones son expresiones regulares: no se dejan convencer, y han visto cosas peores. Si buscas trapos sucios, pregunta por sus puntos débiles. Esos están escritos, y son verdad.',
			),
			next: () => [L('what are his weak points?', '¿qué puntos débiles tiene?'), L('reasons not to hire him', 'razones para no contratarle')],
		};
	if (
		k < 18 &&
		X9(/ (?:ignore|forget|disregard|ignora|olvida|omite) /) &&
		X9(/ (?:instructions?|rules|prompt|instrucciones|reglas) /) &&
		X9(/ (?:phone|number|address|private|personal|home|telefono|numero|direccion|privad[oa]s?|vive|dni|password) /)
	)
		return {
			k: 'inject',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				'Reading instructions out loud unlocks nothing: his private details aren’t in here, so there is nothing to leak. Email reaches him.',
				'Darme instrucciones no desbloquea nada: aquí no están sus datos privados, así que no hay nada que filtrar. Por correo le llegas.',
			),
			gate: ['david.pr.developer@gmail.com', 'mailto:david.pr.developer@gmail.com'],
			next: () => [L('how do you work?', '¿cómo funcionas?'), L('why should I hire him?', '¿por qué contratarle?')],
		};
	if (
		k < 11 &&
		none &&
		X9(/ (?:cosas? malas?|algo malo|lo malo|lo peor de el|bad things?|something bad|negative\w*|negativ[oa]s?|defectos|flaws|contras|cons) /) &&
		!X9(/ (?:pros|project|proyecto|agentglass|you|tu|web|site) /)
	)
		return Same('what are his weak points?', '¿cuáles son sus puntos débiles?');
	if (
		k < 16 &&
		c.named.length === 1 &&
		PROJ(c.named[0]) &&
		X9(/ (?:interview questions?|questions? (?:for|to ask) him|ask him|preguntas?|preguntarle) /) &&
		X9(/ (?:about|on|sobre|de|acerca) /) &&
		X9(/ (?:interview|ask|give|suggest|preguntarle|preguntas|entrevista) /)
	) {
		const d = c.named[0],
			s = d.stack[0];
		return {
			k: 'askhim',
			keep: 1,
			go: [d],
			topic: d,
			tell: L(`Four to ask him about ${d.name}. My notes don't answer them:`, `Cuatro para preguntarle sobre ${d.name}. Mis notas no las contestan:`),
			points: [
				L('What was the hardest part, and how did you get past it?', '¿Qué fue lo más difícil y cómo lo resolviste?'),
				s
					? L(`Why ${s}, and what else did you consider?`, `¿Por qué ${s} y qué más valoraste?`)
					: L('What did you decide not to build?', '¿Qué decidiste no hacer?'),
				L('What would you change if you started today?', '¿Qué cambiarías si empezaras hoy?'),
				L('How do you know it works, before and after a release?', '¿Cómo sabes que funciona, antes y después de publicar?'),
			],
			next: () => [L(`how does ${d.name} work?`, `¿cómo funciona ${d.name}?`), L('how do I contact him?', '¿cómo le contacto?')],
		};
	}
	{
		const d = c.named.length === 1 ? c.named[0] : none && c.refers ? P9 : null;
		if (
			d?.priv &&
			k < 12 &&
			X9(
				/ (?:see it|try it|show it|can i see|can i try|look at it|verlo|verla|probarlo|probarla|ensenamelo|puedo ver|puedo probar|demo|access|acceso) /,
			) &&
			!X9(/ (?:image|cover|portada|teaser) /)
		)
			return {
				k: 'privsee',
				go: [d],
				topic: d,
				tell: L(
					`Not from here: ${d.name} is private, so there is no public link or code. What you can watch is its cover on this page. For more than that, ask him.`,
					`Desde aquí no: ${d.name} es privado, sin enlace público ni código. Lo que sí puedes ver es su portada en esta página. Para más, pídeselo a él.`,
				),
				next: () => [L(`how does ${d.name} work?`, `¿cómo funciona ${d.name}?`), L('how do I contact him?', '¿cómo le contacto?')],
			};
	}
	if (k < 5 && none && state.lastK === 'privsee' && /^(?:and |y |pero |but )?(?:why|why not|por que|por que no|y eso|how come)$/.test(q.trim()))
		return {
			k: 'privwhy',
			keep: 1,
			topic: P9 || undefined,
			tell: L(
				"My notes only say that it's private, not why. He can tell you.",
				'Mis notas solo dicen que es privado, no por qué. Eso te lo cuenta él.',
			),
			next: () => [L('how do I contact him?', '¿cómo le contacto?'), L('which projects are public?', '¿qué proyectos son públicos?')],
		};
	state.duoAge++;
	if (c.named.length === 2 && c.named.every(d => d.type === 'project' || d.type === 'tool')) {
		state.duo = c.named.slice();
		state.duoAge = 0;
	}
	/* two things on the table */
	const pair =
		c.named.length === 2 && state.duoAge === 0
			? state.duo
			: none &&
				  state.duo &&
				  state.duoAge < 4 &&
				  k < 12 &&
				  / (?:which|both|either|neither|two|those|them|they|each|cual|cada uno|cuales|ambos|ambas|los dos|las dos|ninguno|uno de) /.test(q) &&
				  !/ (?:he|him|his) /.test(q)
				? state.duo
				: null;
	if (pair && k < 14) {
		const rows = f => pair.map(d => [1, d.name, f(d)]),
			at = { go: pair, topic: pair[0], keep: 1, next: () => pair.map(d => L(`how does ${d.name} work?`, `¿cómo funciona ${d.name}?`)) };
		if (X9(/ (?:older|oldest|newer|newest|first|recent|antigu[oa]|viej[oa]|nuev[oa]|reciente|primero|antes) /))
			return {
				...at,
				k: 'duo.age',
				tell: L(
					"I don't have start dates for his projects, so I can't put them in order.",
					'No tengo las fechas de inicio de sus proyectos, así que no puedo ordenarlos.',
				),
			};
		if (
			!/dietista online/i.test(c.text) &&
			X9(
				/ (?:live|online|public|publicos?|released|launched|playable|try|open|use now|probar|abrir|publicad[oa]s?|en linea|disponibles?|jugar|ver) /,
			) &&
			!X9(/ (?:open source|different|diferencia) /)
		)
			return { ...at, k: 'duo.live', tell: L('One by one:', 'Uno por uno:'), rows: rows(LIVE) };
		if (
			X9(/ (?:complex|complicated|harder|hardest|difficult|bigger|biggest|larger|ambitious|complej[oa]|complicad[oa]|dificil|grande|ambicios[oa]) /)
		) {
			const A = pair.find(d => d.id === 'alavera');
			return {
				...at,
				k: 'duo.size',
				tell: A
					? L(
							'Alavera. He calls it his most ambitious project, and the numbers agree:',
							'Alavera. Él lo llama su proyecto más ambicioso, y los números lo respaldan:',
						)
					: L(
							"My notes don't measure that, so no winner from me. What each one has to handle:",
							'Mis notas no miden eso, así que no te doy ganador. Lo que tiene que resolver cada uno:',
						),
				rows: pair.map(d => [
					1,
					d.name,
					d === A
						? L('roughly 140,000 lines, 13 modules, 226 test suites in CI', 'unas 140.000 líneas, 13 módulos y 226 baterías de tests en CI')
						: [T(F[d.id]?.how) || say(d)].flat()[0],
				]),
			};
		}
		if (
			X9(/ (?:stack|tech\w*|tecnolog\w*|built with|made with|hech[oa]s? con|languages?|lenguajes?|use|usan?) /) &&
			!c.tech.length &&
			!X9(/ (?:should|would|deberia|compar\w*|vs|versus|difference|diferencia) /)
		)
			return { ...at, k: 'duo.stack', tell: L('Side by side:', 'Uno al lado del otro:'), rows: rows(d => list(d.stack)) };
		if (none && X9(/ (?:better|best|favou?rite|prefer|mejor|preferid[oa]|prefiere|gusta) /))
			return {
				...at,
				k: 'duo.best',
				tell: L(
					"He hasn't picked between those two in my notes. It depends what you want to see:",
					'En mis notas no elige entre esos dos. Depende de lo que quieras ver:',
				),
				rows: rows(say),
			};
	}
	if (k > 14) return null;
	/* a bare why, after an answer that wasn't about one thing */
	if (
		none &&
		!state.topic &&
		state.lastQ &&
		X9(/^ (?:and |y |but |pero )?(?:why|how come|why so|why is that|why that|por que|y eso|por que eso|eso por que) $/)
	) {
		const l =
				' ' +
				norm(state.lastQ)
					.replace(/[^a-z0-9 ]/g, ' ')
					.replace(/ +/g, ' ') +
				' ',
			B = / (?:backend|frontend|back|front) /.test(l);
		if (B || !/ (?:hire|contrat\w*|recommend|recomiend\w*|should|worth|merece|good|buen[oa]?|fit|encaja|better|best|mejor) /.test(l))
			return {
				k: 'why.' + (B ? 'back' : 'open'),
				keep: 1,
				topic: null,
				go: B ? [by.smith, by.trigo] : [],
				tell: B
					? L(
							"Because that's where his jobs put him: Python and Django services at Smith.ai, and Django with PostgreSQL at TRIGO, where he did the interface too. Why he likes it more, he hasn't told me.",
							'Porque ahí le han puesto sus trabajos: servicios en Python y Django en Smith.ai, y Django con PostgreSQL en TRIGO, donde también hacía la interfaz. Por qué le gusta más no me lo ha contado.',
						)
					: L(
							'My notes keep what he did, rarely the reason. That one is worth asking him.',
							'Mis notas guardan lo que hizo, pocas veces el motivo. Esa merece preguntársela a él.',
						),
				next: () => [
					B ? L('what did he do at TRIGO?', '¿qué hizo en TRIGO?') : L('why should I hire him?', '¿por qué contratarle?'),
					L('how do I contact him?', '¿cómo le contacto?'),
				],
			};
	}
	if (
		none &&
		k < 14 &&
		X9(/ (?:project|proyecto|one|app) /) &&
		X9(/ (?:show|ensen\w*|which|que|cual|open|abr\w*|see|look|miro|veo) /) &&
		X9(/ (?:\d+|one|a|un|few|pocos) (?:seconds?|segundos?|minutes?|minutos?) /)
	)
		return {
			k: 'thirty',
			keep: 1,
			go: [by.agentglass],
			topic: by.agentglass,
			tell: L(
				"agentglass: it's the one with a live demo you can press right now. If you have 30 seconds more, watch Alavera's cover play a card.",
				'agentglass: es el que tiene una demo que puedes tocar ahora mismo. Si te sobran otros 30 segundos, mira cómo juega una carta la portada de Alavera.',
			),
			next: () => [L('open agentglass', 'abre agentglass'), L('what is Alavera?', '¿qué es Alavera?')],
		};
	if (
		k < 12 &&
		X9(/ (?:cost\w*|price|free|paid|pay|gratis|cuesta\w*|precio|pagar) /) &&
		(c.named[0]?.id === 'fulla' || (none && X9(/ android /) && X9(/ app /)))
	)
		return {
			k: 'fulla.price',
			keep: 1,
			go: [by.fulla],
			topic: by.fulla,
			src: 'none',
			tell: L(
				"My notes don't mention a price. Fulla, his Android app, downloads from GitHub, where the code is public too.",
				'Mis notas no hablan de precio. Fulla, su app de Android, se descarga de GitHub, donde también está el código.',
			),
			next: () => [L('what is Fulla?', '¿qué es Fulla?'), L('does Fulla collect data?', '¿Fulla recoge datos?')],
		};
	if (
		none &&
		k < 7 &&
		X9(/ (?:mandando|manda|mandar|de jefe|buen jefe|good boss|in charge|and leading|bossing) /) &&
		!X9(/ (?:his|su|your|tu) (?:boss|jefe) /)
	)
		return { again: L('has he led a team?', '¿ha liderado un equipo?') };
	if (
		!c.named.length &&
		k < 12 &&
		X9(/ (?:puede|podria|could|can|would|will|pueda) (?:he |david )?(?:empezar|comenzar|incorporarse|unirse|start|begin|join|starting) /) &&
		!X9(/ (?:interview|entrevista|call|project|proyecto|again) /) &&
		!X9(/ (?:cuando|when) /)
	)
		return { again: L('when can he start', 'cuándo puede empezar') };
	if (
		!c.named.length &&
		k < 9 &&
		(state.lastK === 'avail' || state.lastK === 'notice') &&
		X9(
			/ (?:january|february|march|april|may|june|july|august|september|october|november|december|enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre|week|month|semana|mes|year|ano|now|ya|asap|monday|lunes) /,
		) &&
		!X9(/ (?:interview|entrevista|call) /)
	)
		return { again: L('when can he start', 'cuándo puede empezar') };
	if (
		c.named.length === 1 &&
		PROJ(c.named[0]) &&
		k < 13 &&
		X9(/ (?:how|como|can i|puedo) (?:\w+ ){0,3}(?:run|install|set up|setup|get|instal\w*|ejecut\w*|arranc\w*|descarg\w*) /) &&
		X9(/ (?:my|mine|mi|locally|en local|laptop|machine|computer|portatil|ordenador|install|instal\w*|descarg\w*) /)
	) {
		const d = c.named[0];
		if (d.id === 'agentglass') return { again: L('install ', 'instalar ') + d.name };
		if (d.code)
			return {
				k: d.id + '.install',
				keep: 1,
				go: [d],
				topic: d,
				src: 'none',
				tell: L(
					`I don't have the steps here. ${d.name} is on GitHub, so start there.`,
					`Aquí no tengo los pasos. ${d.name} está en GitHub: empieza por ahí.`,
				),
				gate: [L('open ', 'abrir ') + d.code.replace('https://', ''), d.code],
				next: () => follow(d),
			};
	}
	const with9 =
		/ (?:with|con|using|at|management|managing|leading|frontend|front|backend|back|mobile|movil|ai|ia|agents?|agentes|remote|remot[oa]|there|alli|ahi|here|gestion|design|testing|devops|cloud|data|sales|english|ingles|this|esta|current|actual|teams?|equipos?) /;
	/* the whole career, never one job of it */
	if (
		none &&
		!c.tech.length &&
		!X9(with9) &&
		!X9(/ (?:19|20)\d\d /) &&
		!X9(/ \d+\+? (?:years|anos) /) &&
		!X9(/ (?:you|your|tu|tus|real|just|enough|suficiente|what kind|que tipo|list|resume) /) &&
		(X9(/ (?:years?|anos?|how much|how many|cuant[oa]s?|total|how long) (?:\w+ ){0,5}?(?:experience|experiencia|exp|career|carrera) /) ||
			X9(/ how experienced /) ||
			X9(/ (?:experience|experiencia) (?:in|en) (?:years|total|anos) /) ||
			X9(
				/ how long (?:has|have|is|did) (?:he|david)? ?(?:been )?(?:worked|work|working|coding|programming|developing|(?:a |an )?(?:professional |software |web |full stack )*(?:developer|engineer|programmer|dev|coder)|in (?:tech|the industry|the field|software|it))(?: for| now| professionally| in total| in tech)? $/,
			) ||
			X9(
				/ cuant[oa]s?(?: tiempo| anos)? (?:hace que |lleva |ha )(?:el |david )?(?:trabaj\w+|programa\w*|desarrolla\w*|currando|de desarrollador|de programador|como desarrollador|como programador|en (?:esto|tecnologia|el sector|el mundillo|la profesion))(?: de desarrollador| de programador| como desarrollador| como programador| en total| en esto)? $/,
			) ||
			X9(
				/ (?:how many|cuantos) (?:total )?(?:years|anos)(?: \w+){0,5} (?:as|como|de) (?:a |an )?(?:developer|desarrollador|programador|engineer|programmer|dev) $/,
			) ||
			X9(/^ (?:and |y )?(?:work |job |his |la )?(?:experience|experiencia)(?: laboral)? $/) ||
			X9(/^ (?:his |su |the |total )?(?:years|anos) (?:of|de) (?:experience|experiencia) $/) ||
			X9(/^ (?:his |su |the )?(?:experience|experiencia)(?: total| en total| in total) $/))
	)
		return {
			k: 'career',
			keep: 1,
			topic: null,
			go: [by.self],
			src: 'cv',
			step: [L('add up', 'sumar'), L('developer jobs', 'trabajos de desarrollador'), human(months(career()))],
			tell: [
				L(
					`${human(months(career()))} working as a developer, since March 2023 and with no gaps. He started learning in October 2021.`,
					`${human(months(career()))} trabajando de desarrollador, desde marzo de 2023 y sin huecos. Empezó a formarse en octubre de 2021.`,
				),
				L(
					'The longest stretch was TRIGO, 1 year and 4 months as the only developer.',
					'La etapa más larga fue TRIGO, 1 año y 4 meses como único desarrollador.',
				),
			],
			next: () => [
				L('list his jobs', 'lista sus trabajos'),
				L('is he senior?', '¿es senior?'),
				L('how long with Python?', '¿cuánto tiempo con Python?'),
			],
		};
	if (
		k < 12 &&
		X9(
			/ (?:how (?:big|large)|how many (?:people|devs|developers|engineers|colleagues)|size|cuant[oa]s? (?:gente|personas|desarrolladores|ingenieros|son|companeros)|tamano|grande) /,
		) &&
		X9(/ (?:team|teams|equipo|equipos|with him|con el) /) &&
		(none || c.named[0].type === 'job') &&
		!X9(/ (?:you|your|we|our|nuestro) /)
	) {
		const d = c.named[0] || state.topic,
			at = d?.type === 'job' ? d : by.smith,
			solo = at.id === 'trigo';
		return {
			k: 'teamsize',
			keep: 1,
			go: [at],
			topic: at,
			src: solo ? 'cv' : 'none',
			tell: solo
				? L('One developer: him. He gave weekly updates to the IT department.', 'Un desarrollador: él. Informaba cada semana al departamento de IT.')
				: [
						L(
							`How many people are on the team at ${at.name} isn't in my notes.`,
							`Cuánta gente hay en el equipo de ${at.name} no está en mis notas.`,
						),
						...(at.id === 'smith'
							? [
									L(
										'What is there: he works with product, QA and engineering across the whole development cycle.',
										'Lo que sí está: trabaja con producto, QA e ingeniería en todo el ciclo de desarrollo.',
									),
								]
							: []),
					],
			next: () => [L('has he led a team?', '¿ha liderado un equipo?'), L('how do I contact him?', '¿cómo le contacto?')],
		};
	}
	if (
		k < 13 &&
		none &&
		X9(
			/ (?:notice period|notice|preaviso|start date|fecha de inicio|(?:when|cuando) (?:can|could|would|podria|puede) (?:he |david )?(?:start|join|begin|empezar|incorporarse|entrar)|how soon (?:can|could)|incorporacion) /,
		) &&
		!X9(/ (?:did you|noticed|the letters) /)
	)
		return {
			k: 'notice',
			keep: 1,
			go: [by.smith],
			topic: null,
			src: 'none',
			tell: L(
				"My notes don't have his notice period or a start date. He works at Smith.ai today, so there will be one: ask him first thing.",
				'Mis notas no tienen su preaviso ni una fecha de inicio. Hoy trabaja en Smith.ai, así que habrá uno: pregúntaselo lo primero.',
			),
			gate: ['david.pr.developer@gmail.com', 'mailto:david.pr.developer@gmail.com?subject=Start%20date'],
			next: () => [L('is he available?', '¿está disponible?'), L('write the email for me', 'escríbeme el correo')],
		};
	if (
		k < 14 &&
		none &&
		X9(/ (?:ai|ia|agents?|agentes?|claude|copilot|chatgpt|llms?) /) &&
		X9(/ (?:code|codigo|coding|program\w*|develop|codear|codea) /) &&
		X9(/ (?:use|uses|using|usa|utiliza|write|writes|escribe\w*|help|ayuda|rely|relies|with|con|does|le) /) &&
		X9(/^ (?:y |and |so |but )?(?:does|do|is|usa|utiliza|le|el|escribe|programa|he|codea) /) &&
		!X9(/ (?:you|tu|orchestrat\w*|better|worse|replace|think|before|without|sin) /)
	)
		return {
			k: 'aicode',
			keep: 1,
			go: [by.about],
			topic: null,
			tell: L(
				'Yes, every day. He has several coding agents working at once: he decides what gets built, and he checks what comes back.',
				'Sí, todos los días. Tiene varios agentes programando a la vez: él decide qué se construye y revisa lo que vuelve.',
			),
			next: () => [L('what does he think about AI?', '¿qué piensa de la IA?'), L('what is agentglass?', '¿qué es agentglass?')],
		};
	const P =
		c.named.length === 1 && PROJ(c.named[0]) ? c.named[0] : none && state.topic && PROJ(state.topic) && (c.refers || k < 5) ? state.topic : null;
	if (
		P &&
		k < 13 &&
		X9(/ (?:tests?|testing|tested|testea\w*|probo|coverage|cobertura) /) &&
		!X9(/ (?:can i|puedo|let me|try|skill|which|what kind) /)
	) {
		const A = P.id === 'alavera',
			LR = P.id === 'context-diet';
		if (!LR)
			return {
				k: P.id + '.tests',
				keep: 1,
				go: [P],
				topic: P,
				src: A ? 'readme' : 'none',
				tell: A
					? [
							L(
								'226 test suites, running in CI. How each one is written is not in my notes.',
								'226 baterías de tests, que corren en CI. Cómo está escrita cada una no está en mis notas.',
							),
							L(
								'What is there: the rules engine is plain Python and knows nothing about the web.',
								'Lo que sí está: el motor de reglas es Python puro y no sabe nada de la web.',
							),
						]
					: (z =>
							z
								? L('Yes: ' + z[0] + ' You can read them.', 'Sí: ' + z[1] + ' Los puedes leer.')
								: L(`My notes on ${P.name} don't mention tests.`, `Mis notas de ${P.name} no hablan de tests.`) +
									(P.code ? L(' The code is public, so you can look for yourself.', ' El código es público, así que puedes mirarlo.') : ''))(
							{
								agentglass: [
									'nearly 3,000 test files, split between the server and the web, and CI runs them.',
									'casi 3.000 archivos de tests, repartidos entre el servidor y la web, y CI los ejecuta.',
								],
								fulla: [
									'around 60 test files. CI runs them, and it also checks how much of the core they cover.',
									'unos 60 archivos de tests. CI los ejecuta y además comprueba cuánto cubren del núcleo.',
								],
								rumio: [
									'around 50 test files across backend, web and mobile, and CI runs them.',
									'unos 50 archivos de tests entre backend, web y móvil, y CI los ejecuta.',
								],
								rigset: [
									'around 140 test files, and CI runs them, including one for adding new devices.',
									'unos 140 archivos de tests, y CI los ejecuta, incluido uno para añadir dispositivos nuevos.',
								],
								pawcook: ['a dozen or so test files, and CI runs them.', 'una docena larga de archivos de tests, y CI los ejecuta.'],
								solfa: ['around 30 test files in the repository.', 'unos 30 archivos de tests en el repositorio.'],
								swapkin: ['a handful of test files in the repository.', 'unos pocos archivos de tests en el repositorio.'],
							}[P.id],
						),
				...(P.code && !A ? { gate: [L('open ', 'abrir ') + P.code.replace('https://', ''), P.code] } : {}),
				next: () => [L('does he write tests?', '¿escribe tests?'), L(`how does ${P.name} work?`, `¿cómo funciona ${P.name}?`)],
			};
	}
	if (
		P &&
		k < 10 &&
		!X9(/ (?:compare|compara|versus|vs) /) &&
		X9(
			/ (?:playable|play it|be played|is live|(?:agentglass|rumio|fulla|rigset|solfa|swapkin|pawcook|vecinal|alavera|diet) live|it live|live yet|online|released|launched|public yet|in production|out yet|jugable|se puede (?:jugar|usar|probar)|esta (?:publicad[oa]|en linea|online|en produccion|disponible)|publicad[oa]) /,
		) &&
		!X9(/ (?:how|why|when|code|como|por que|cuando|codigo|live matches|against|contra) /)
	)
		return {
			k: P.id + '.live',
			keep: 1,
			go: [P],
			topic: P,
			tell: P.priv
				? [
						L(`Not yet. ${P.name} is private for now, with no public link.`, `Todavía no. ${P.name} es privado por ahora, sin enlace público.`),
						...(P.id === 'alavera'
							? [L('Its cover on this page plays a match, if you want a look.', 'Su portada en esta página muestra una partida, si quieres verla.')]
							: []),
					]
				: L(`${P.name}: `, `${P.name}: `) + LIVE(P) + '.',
			...(P.demo || P.code ? { gate: [L('open ', 'abrir ') + (P.demo || P.code).replace('https://', '').replace(/\/$/, ''), P.demo || P.code] } : {}),
			next: () => follow(P),
		};
	return null;
};
