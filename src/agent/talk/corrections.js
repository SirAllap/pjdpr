import { PATH } from '../knowledge/duties.js';
import { F } from '../knowledge/notes.js';
import { by } from '../knowledge/projects.js';
import { L, say } from '../language/language.js';
import { PROJ, follow, human, months, when } from '../memory.js';
import { close } from '../pane/answer.js';
import { aspect } from '../plans/aspects.js';
import { gateMail, intro1 } from '../plans/basics.js';
import { late } from '../late.js';
import { BOT } from '../../mascot/mascot.js';
import { state } from '../state.js';

/* fifth table */
export const FLOW5 = c => {
	const n = c.n,
		q = n,
		k = c.w.length,
		none = !c.named.length && !c.tech.length,
		PN = c.named.find(PROJ),
		P = PN || (state.topic && PROJ(state.topic) && !c.named.length ? state.topic : null),
		J = c.named.find(d => d.type === 'job');
	const A = (key, en, es_, nx, o = {}) => ({ k: key, keep: 1, topic: undefined, tell: L(en, es_), next: () => nx, ...o }),
		again = (a, b) => ({ again: L(a, b), keep: 1 }),
		mail = () => L('how do I contact him?', '¿cómo le contacto?'),
		offer = () => L('match a job offer', 'analiza una oferta'),
		best = () => L('which project is best?', '¿cuál es el mejor proyecto?');
	/* the three switches: the light, the length, the slips */
	if (
		k < 9 &&
		/ (?:lights?|luz|luces|dark|oscuras|lampara|linterna|flashlight|torch) /.test(q) &&
		/ (?:off|out|apaga\w*|fuera|a oscuras|turn|kill|switch|linterna|flashlight|torch) /.test(q) &&
		!/ (?:on|enciende|mode|modo|why|por que) /.test(q)
	)
		return A('lamp', 'Mind your step.', 'Cuidado al andar.', [L('surprise me', 'sorpréndeme')], {
			close: true,
			act: async () => {
				close();
				scrollTo({ top: 0, behavior: 'instant' });
				LAMP.on();
			},
		});
	if (
		/^\s*\/?compact(?:ar|a)?\b/i.test(c.text) ||
		(k < 14 &&
			none &&
			/ (?:compact|compacta|compactar|tldr|tl dr|shorter|too long|muy larga|demasiado larga|mas corta|acorta|resume la pagina|resume la web|resume esta pagina|summari[sz]e (?:the|this) (?:page|site)|(?:10|ten|diez|20|30|veinte|treinta) (?:seconds|segundos)|in a hurry|tengo prisa|con prisa) /.test(
				q,
			) &&
			!(/ (?:tldr|tl dr|shorter|mas corta) /.test(q) && state.lastSay) &&
			!/ (?:answer|respuesta|vim|project|proyecto|vecinal|alavera) /.test(q))
	) {
		if (COMPACT.is)
			return A('compact2', "Any shorter and it's a business card.", 'Más corta y es una tarjeta de visita.', [
				L('expand the page', 'amplía la página'),
			]);
		return A('compact', '', '', [L('expand the page', 'amplía la página'), L('why should I hire him?', '¿por qué contratarle?')], {
			tell: [],
			close: true,
			act: async R => {
				close();
				const r = await COMPACT.on();
				if (r)
					R.tell(
						L(
							`Done: ${r[0]} words down to ${r[1]}. Tap a project to open it.`,
							`Hecho: de ${r[0]} palabras a ${r[1]}. Toca un proyecto para abrirlo.`,
						),
					);
				BOT.react('context-diet');
			},
		});
	}
	if (k < 8 && / (?:expand|uncompact|amplia|expande|full page|whole page|pagina entera|everything back|devuelvela|normal) /.test(q) && COMPACT.is)
		return A('expand', 'All of it is back.', 'Ya está entera otra vez.', [L('give me the tour', 'hazme un tour')], {
			close: true,
			act: async () => {
				close();
				await COMPACT.off();
			},
		});
	if (k < 12 && SLIPS.n && / (?:send|manda\w*|envia\w*|pass) /.test(q) && / (?:questions?|preguntas?|slips?|them|those|notas) /.test(q))
		return A(
			'slips',
			`Here they are, ready to go: ${SLIPS.n}.`,
			`Aquí están, listas para salir: ${SLIPS.n}.`,
			[L('how do I contact him?', '¿cómo le contacto?')],
			{ gate: ['david.pr.developer@gmail.com', SLIPS.mail()] },
		);
	if (
		k < 18 &&
		/ (?:fintech|banking|bank|banks|finance|financial|healthcare|health|medical|insurance|ecommerce|e commerce|retail|edtech|gambling|crypto|blockchain|web3|automotive|telecom|banca|banco|bancos|finanzas|salud|sanidad|seguros|comercio|educacion|cripto) /.test(
			q,
		) &&
		/ (?:experience|experiencia|worked|trabajado|sector|industry|industria|background|domain|knows?|sabe|any) /.test(q) &&
		!PN &&
		(!J || J.id === 'clarity')
	) {
		const m = / (fintech|banking|banks?|financ\w+|banca|bancos?|finanzas) /.test(q)
			? 0
			: / (healthcare|health|medical|salud|sanidad) /.test(q)
				? 1
				: / (insurance|seguros) /.test(q)
					? 2
					: 3;
		return [
			() =>
				A(
					'sector',
					'No bank or payment company in his timeline. The closest: Clarity AI, where he was in recruiting rather than code, and Fulla, his own household-money app.',
					'Ningún banco ni empresa de pagos en su cronología. Lo más cerca: Clarity AI, donde estuvo en selección y no programando, y Fulla, su propia app para el dinero de casa.',
					[L('what is Fulla?', '¿qué es Fulla?'), offer()],
					{ src: 'cv', chips: [by.clarity, by.fulla] },
				),
			() =>
				A(
					'sector',
					"Nothing in healthcare. PawCook checks pet meals against veterinary standards, and Tu Dietista Online is a dietitian's site. That's as near as it gets.",
					'Nada en sanidad. PawCook compara comidas de mascotas con estándares veterinarios y Tu Dietista Online es la web de una dietista. Hasta ahí llega.',
					[L('what is PawCook?', '¿qué es PawCook?'), offer()],
					{ src: 'cv', chips: [by.pawcook, by.dietista] },
				),
			() =>
				A(
					'sector',
					'Yes, once: GMF Mediación, his first client as a freelancer.',
					'Sí, una vez: GMF Mediación, su primer cliente como autónomo.',
					[L('what did he do as a freelancer?', '¿qué hizo como autónomo?'), offer()],
					{ src: 'cv', go: [by.self] },
				),
			() =>
				A(
					'sector',
					'Not in my notes. What he has touched: AI call answering at Smith.ai, aerospace and rail at TRIGO, and his own projects on games, communities, routes and household money.',
					'En mis notas no está. Lo que ha tocado: atención de llamadas con IA en Smith.ai, aeroespacial y ferroviario en TRIGO, y en sus proyectos, juegos, comunidades, rutas y dinero de casa.',
					[L('where has he worked?', '¿dónde ha trabajado?'), offer()],
					{ src: 'cv' },
				),
		][m]();
	}
	if (
		k < 12 &&
		none &&
		/ (?:users?|usuarios?|gente|people|downloads?|descargas) /.test(q) &&
		/ (?:which|any|anyone|how many|has|have|cual\w*|alguna?|cuant\w*|mucha|real|tiene|usa|use|usan) /.test(q) &&
		/ (?:users?|usuarios|use|usa|usan|usado|downloads?|descargas) /.test(q) &&
		!/ (?:who|quien|he use|does he) /.test(q) &&
		!P
	)
		return A(
			'users',
			"I have no user counts for any of them. His tools are for people who work like him, and GitHub shows their stars. Alavera and Vecinal aren't public yet.",
			'No tengo cifras de usuarios de ninguno. Sus herramientas son para gente que trabaja como él, y GitHub enseña sus estrellas. Alavera y Vecinal aún no son públicos.',
			[L('his github?', '¿su github?'), L('which projects are open source?', '¿qué proyectos son open source?')],
			{ src: 'none' },
		);
	if (k < 14 && / (?:ceo) /.test(q) && !/ (?:non|smith) /.test(q))
		return {
			k: 'ceo',
			src: 'cv',
			go: [by.nextpyme],
			topic: by.nextpyme,
			tell: L(
				'That was Nextpyme, for 7 months: the CEO brought what clients needed and David turned it into web apps with React, Next.js, Node.js and Laravel.',
				'Eso fue en Nextpyme, 7 meses: el CEO traía lo que necesitaban los clientes y David lo convertía en aplicaciones web con React, Next.js, Node.js y Laravel.',
			),
			next: () => [L('what else did he do there?', '¿qué más hizo allí?'), L('and after that?', '¿y después?')],
		};
	if (
		k < 10 &&
		none &&
		/ (?:diseno|design|ux|ui) /.test(q) &&
		/ (?:se le da|good at|good with|sabe|knows?|eye for|does he|can he|nivel|maneja|how is he|bueno|buen) /.test(q) &&
		!/ (?:who|quien|portrait|patterns?|patrones|system|sistemas?|database|architecture) /.test(q)
	)
		return A(
			'design',
			"He has practised UX and UI in Figma and Miro, and designed Tu Dietista Online for a client. He builds the screens too, in React and TypeScript. My notes don't call him a designer, so I won't either.",
			'Ha practicado UX y UI con Figma y Miro, y diseñó Tu Dietista Online para un cliente. Las pantallas también las programa él, con React y TypeScript. Mis notas no le llaman diseñador, así que yo tampoco.',
			[L('show me something visual', 'enséñame algo visual'), L('how was this site made?', '¿cómo está hecha esta web?')],
			{ src: 'cv', chips: [by.dietista] },
		);
	if (
		k < 12 &&
		/ (?:ganaba|cobraba|cobro|gano|earned|earn|made|salary|sueldo|paid|pagaban|got paid) /.test(q) &&
		(J || / (?:there|alli|ahi|antes|before|last job) /.test(q)) &&
		/ (?:how much|cuanto|what|que|salary|sueldo) /.test(q)
	)
		return A(
			'pastpay',
			"His old payslips aren't in my notes, and they shouldn't be. What a job should pay is a conversation for the two of you.",
			'Sus nóminas antiguas no están en mis notas, y mejor así. Lo que debe pagar un puesto se habla entre los dos.',
			[L('what did he do at TRIGO?', '¿qué hacía en TRIGO?'), mail()],
			{ src: 'none' },
		);
	if (k < 9 && none && / (?:cobras|te pagan|cobrais|charge|do you cost|are you paid|you get paid|get paid for this|cuestas|ganas) /.test(q))
		return A(
			'mypay',
			'Nothing. I run in your browser, with no server and no bill at the end of the month. I accept compliments.',
			'Nada. Funciono en tu navegador, sin servidor y sin factura a fin de mes. Acepto halagos.',
			[L('how do you work?', '¿cómo funcionas?'), L('can I tip you?', '¿te dejo propina?')],
		);
	if (
		k < 8 &&
		/ (?:do you|you have|have you got|tienes|is there|hay) /.test(q) &&
		/ (?:an? api|api|una api|sdk|mcp|webhook|endpoint) /.test(q) &&
		!PN
	)
		return A(
			'noapi',
			"I don't. I'm a few files of JavaScript in your browser: ask me here and I'll answer here. David does build APIs, though, for a living.",
			'Yo no. Soy unos archivos de JavaScript en tu navegador: me preguntas aquí y te contesto aquí. David sí hace APIs, y le pagan por ello.',
			[L('has he built APIs?', '¿ha hecho APIs?'), L('how do you work?', '¿cómo funcionas?')],
		);
	if (
		P &&
		k < 13 &&
		/ (?:target|audience|user|users|aimed|meant|publico|dirigido|pensado|for who|for whom|para quien) /.test(q) &&
		/ (?:target|audience|aimed|meant|publico|dirigido|pensado|para quien|for who|for whom) /.test(q)
	)
		return F[P.id]?.who
			? aspect(P, 'who')
			: {
					k: P.id + '.who',
					go: [P],
					topic: P,
					src: 'none',
					tell: [
						L("My notes don't name an audience, but what it does gives it away:", 'Mis notas no dicen para quién es, pero lo que hace lo delata:'),
						say(P),
					],
					next: () => follow(P),
				};
	if (
		k < 14 &&
		/ (?:boss|bosses|manager|managers|colleagues?|coworkers?|teammates?|jefes?|jefa|companeros?|references?) /.test(q) &&
		/ (?:say|think|tell|describe|diria\w*|dice\w*|piensa\w*|opina\w*|cuenta\w*) /.test(q)
	)
		return A(
			'boss',
			"I'd be making it up: no boss has left me a quote. LinkedIn is where people sign what they say about him, and you can always ask him for a reference.",
			'Me lo estaría inventando: ningún jefe me ha dejado una frase. En LinkedIn la gente firma lo que dice, y siempre puedes pedirle una referencia.',
			[L('his linkedin?', '¿su linkedin?'), L('what is he like to work with?', '¿cómo es trabajando?')],
			{ src: 'none' },
		);
	if (
		k < 11 &&
		none &&
		/ (?:weather|raining|rain|sunny|temperature|tiempo hace|llueve|lloviendo|temperatura|calor|frio|hot|cold) /.test(q) &&
		!/ (?:how long|sandwich|dog) /.test(q)
	)
		return A(
			'weather',
			"I have a clock but no window. Seville, though: bet on sun and you'll be right most days.",
			'Tengo reloj, pero no ventana. Eso sí, Sevilla: apuesta por el sol y acertarás casi siempre.',
			[L('what time is it there?', '¿qué hora es allí?'), L('where does he live?', '¿dónde vive?')],
		);
	if (
		k < 11 &&
		/ (?:compare|difference|versus|vs|compara|diferencia|which|cual) /.test(q) &&
		/ (?:academ\w+|bootcamps?|courses|cursos|schools|escuelas) /.test(q) &&
		!PN
	)
		return {
			k: 'twoschools',
			src: 'cv',
			tell: L('Side by side:', 'Una al lado de la otra:'),
			rows: [
				[
					1,
					'Reboot Academy',
					L(
						'full-stack web development, October 2021 to May 2022, part-time and on top of a job',
						'desarrollo web full-stack, de octubre de 2021 a mayo de 2022, a media jornada y con un trabajo encima',
					),
				],
				[1, 'OXYGEN Academy', L('full-stack MERN, April to June 2023', 'full-stack MERN, de abril a junio de 2023')],
			],
			chips: [by.frogger, by.miranda].filter(Boolean),
			next: () => [L('his class projects?', '¿sus proyectos de clase?'), L('where did he study?', '¿dónde estudió?')],
		};
	if (
		k < 9 &&
		P?.priv &&
		/ (?:why|por que|porque) /.test(q) &&
		/ (?:private|closed|secret|privado|cerrado|secreto|public|publico|open source) /.test(q)
	)
		return {
			k: P.id + '.whypriv',
			go: [P],
			topic: P,
			src: 'none',
			tell: L("It is private for now. My notes don't say why.", 'De momento es privado. Mis notas no dicen por qué.'),
			next: () => follow(P),
			gate: gateMail(P.name, P.name),
		};
	if (k < 9 && / (?:sync\w*|sincroniza\w*) /.test(q) && (c.named.some(d => d.id === 'fulla') || P?.id === 'fulla'))
		return {
			k: 'fulla.sync',
			go: [by.fulla],
			topic: by.fulla,
			tell: L(
				'Yes, if you want it to. It works offline, and two phones can stay in step through a Supabase project of your own.',
				'Sí, si quieres. Funciona sin conexión, y dos móviles pueden ir al día con un proyecto de Supabase tuyo.',
			),
			next: () => follow(by.fulla),
		};
	if (
		k < 13 &&
		none &&
		/ (?:real|professional|profesional|commercial|laboral) /.test(q) &&
		/ (?:experience|experiencia) /.test(q) &&
		/ (?:personal|side|hobby|own|propios|personales|solo|only|just) /.test(q)
	)
		return late.SAME('does he have real experience or only personal projects');
	if (
		k < 11 &&
		none &&
		/ (?:alone|by himself|on his own|single handed\w*|solo|el solito|por su cuenta) /.test(q) &&
		/ (?:all this|all of this|all that|everything|all these|todo esto|todo eso|todo|these projects|this site) /.test(q)
	)
		return A(
			'allalone',
			"The projects, yes: my notes show them as his own. These days he works with coding agents, and checks what comes back. Two weren't solo: PeekBeats, which three people built, and Frogger, a class team. The jobs were a mix, and at TRIGO he was the only developer.",
			'Los proyectos, sí: en mis notas aparecen como suyos. Ahora trabaja con agentes de código y revisa lo que le devuelven. Hay dos que no: PeekBeats, que hicieron tres personas, y Frogger, con un equipo de clase. En los trabajos hay de todo, y en TRIGO era el único desarrollador.',
			[L('does he work well in a team?', '¿trabaja bien en equipo?'), best()],
			{ src: 'cv' },
		);
	if (
		k < 8 &&
		none &&
		/ (?:hablas|sabes hablar|entiendes|do you speak|do you understand|you speak) /.test(q) &&
		/ (?:catalan\w?|frances|french|aleman|german|italiano?|italian|portugu\w+|euskera|gallego|chinese|chino|ingles|english|espanol|spanish) /.test(q)
	)
		return late.SAME('do you speak catalan');
	if (
		k < 8 &&
		none &&
		/ (?:recomiendas|recomendarias|recomendais|recommend|would you hire|contratarias) /.test(q) &&
		!/ (?:project|proyecto|first|primero) /.test(q)
	)
		return A(
			'reco',
			"Yes, but I'm a cursor he drew, so weigh that. Two things you can check without me: he carried a company's product alone at TRIGO, and his code is on GitHub.",
			'Sí, pero soy un cursor que ha dibujado él, así que descuéntalo. Dos cosas que puedes comprobar sin mí: en TRIGO llevó solo el producto de una empresa, y su código está en GitHub.',
			[L('what are his weak points?', '¿cuáles son sus puntos débiles?'), L('his github?', '¿su github?')],
			{ src: 'cv' },
		);
	if (
		k < 11 &&
		/ (?:us|american|americano|americana|usa|eeuu|new york|nueva york|pst|est|california|asian|asia) /.test(q) &&
		/ (?:hours?|time|timezone|shift|horario|horas|franja|turno) /.test(q) &&
		none
	)
		return late.SAME('would he work us hours');
	if (
		P &&
		k < 9 &&
		/ (?:make money|makes money|earn\w*|profitable|revenue|monetiz\w+|gana dinero|rentable|da dinero|business model|ingresos) /.test(q)
	)
		return {
			k: P.id + '.money',
			go: [P],
			topic: P,
			src: 'none',
			tell: P.priv
				? L(
						`Nothing in my notes about ${P.name} earning anything. It isn't public yet.`,
						`En mis notas no hay nada de que ${P.name} gane dinero. Aún no es público.`,
					)
				: L(
						`It doesn't look like it: ${P.name} is public and my notes list no price.`,
						`No lo parece: ${P.name} es público y en mis notas no hay ningún precio.`,
					),
			next: () => follow(P),
		};
	if (
		P &&
		k < 9 &&
		/ (?:have|has|is there|got|tiene|hay|existe) /.test(q) &&
		/ (?:an? app|app|mobile|movil|una app|aplicacion) /.test(q) &&
		/ (?:app|mobile|movil|aplicacion) $/.test(q)
	) {
		const mob = P.stack.some(t => /React Native|Expo|Android|Kotlin/.test(t));
		return {
			k: P.id + '.app',
			go: [P],
			topic: P,
			src: mob ? 'cv' : 'none',
			tell: mob
				? L(`Yes, ${P.name} has a mobile app.`, `Sí, ${P.name} tiene app móvil.`)
				: L(`My notes don't mention a mobile app for ${P.name}.`, `Mis notas no hablan de una app móvil de ${P.name}.`),
			next: () => follow(P),
		};
	}
	{
		const m = / (?:before|antes de|previo a|prior to) (?:trigo|smith(?: ai)?|nextpyme|oxygen|clarity(?: ai)?) $/.exec(q),
			i = m && J && J.from ? PATH.indexOf(J.id) : -1;
		if (i >= 0 && k < 9 && PATH[i + 1] && by[PATH[i + 1]]) return { ...intro1(by[PATH[i + 1]]), topic: by[PATH[i + 1]] };
	}
	if (
		k < 4 &&
		/^ (?:salu2|saludos|un saludo|regards|cheers|best|ciao|chao|nos vemos|hasta luego|a cuidarse|cya|see ya|see you) (?:david |bot |crack )?$/.test(q)
	)
		return A('bye2', "See you. I'll be here, blinking.", 'Hasta luego. Aquí me quedo, parpadeando.', [L('open the cv', 'abre el cv'), mail()], {
			move: 'jump',
		});
	/* a wrong number about a job gets corrected, kindly */
	if (J && J.from && k < 16) {
		const m =
			/ (?:only |just |solo |apenas )?(?:lasted |stayed |was |duro |estuvo |aguanto )?(?:for |only |just |solo )?(\d+|one|two|three|four|five|six|un|dos|tres|cuatro|cinco|seis) (months?|mes(?:es)?|years?|anos?|weeks?|semanas?) /.exec(
				q,
			);
		if (m && / (?:only|just|lasted|stayed|solo|duro|apenas|aguanto|estuvo) /.test(q) && !/ (?:did|what|que) /.test(q)) {
			const N = { one: 1, un: 1, two: 2, dos: 2, three: 3, tres: 3, four: 4, cuatro: 4, five: 5, cinco: 5, six: 6, seis: 6 }[m[1]] || +m[1],
				given = /^(year|ano)/.test(m[2]) ? N * 12 : /^(week|semana)/.test(m[2]) ? N / 4 : N,
				real = months(J),
				same = Math.abs(given - real) <= 1;
			return {
				k: J.id + '.fix',
				go: [J],
				topic: J,
				src: 'cv',
				tell: same
					? L(`Yes, ${human(real)}. My notes don't say why it ended.`, `Sí, ${human(real)}. Mis notas no dicen por qué acabó.`)
					: L(
							`It was ${human(real)}: ${when(J.from)} to ${J.to ? when(J.to) : 'today'}. ${given < real ? 'Still short, I grant you, and' : 'And'} my notes don't say why it ended.`,
							`Fueron ${human(real)}: de ${when(J.from)} a ${J.to ? when(J.to) : 'hoy'}. ${given < real ? 'Sigue siendo poco, te lo concedo, y' : 'Y'} mis notas no dicen por qué acabó.`,
						),
				next: () => [L('why so many jobs?', '¿por qué tantos trabajos?'), L('what did he do there?', '¿qué hizo allí?')],
			};
		}
	}
	if (
		k < 12 &&
		/ (?:dont believe|don t believe|not believe|no me creo|no creo|doubt|dudo|bullshit|really|seriously|en serio|de verdad|exagerad\w*|exaggerat\w*) /.test(
			q,
		) &&
		/ (?:lines?|lineas|140|000|suites?|tests?|models?|modelos) /.test(q)
	)
		return A(
			'doubtloc',
			"Fair. That one you can't check from here, because Alavera is private: about 140,000 lines, counted in the repository. Ask him to scroll through it on a call.",
			'Normal. Esa no la puedes comprobar desde aquí, porque Alavera es privado: unas 140.000 líneas, contadas en el repositorio. Pídele que te lo enseñe en una llamada.',
			[L('which projects are open source?', '¿qué proyectos son open source?'), L('prove it', 'demuéstralo')],
			{ go: [by.alavera], src: 'cv', gate: gateMail('Show me Alavera', 'Enséñame Alavera') },
		);
	if (
		k < 9 &&
		none &&
		state.lastSay &&
		/ (?:before|earlier|last answer|just say|just said|antes|hace un momento|acabas de|repeat|repite|again|otra vez) /.test(q) &&
		/ (?:say|said|answer|tell|told|dijiste|dicho|decir|respuesta|repeat|repite) /.test(q) &&
		!/ (?:joke|chiste|translate|traduce) /.test(q)
	)
		return {
			k: 'said',
			keep: 1,
			topic: undefined,
			tell: [L('I said:', 'He dicho:'), String(state.lastSay)],
			next: () => [best(), L('who is he?', '¿quién es?')],
		};
	if (
		k < 13 &&
		!c.named.length &&
		/ (?:most|mas) (?:complicated|complex|difficult|impressive|ambitious|technical|advanced|complejo|complicado|dificil|impresionante|ambicioso|tecnico|avanzado) /.test(
			q,
		) &&
		/ (?:thing|project|shipped|built|made|done|work|cosa|proyecto|hecho|lo) /.test(q)
	)
		return again('his most ambitious project?', '¿su proyecto más ambicioso?');
	return null;
};
