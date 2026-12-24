import { ROLE } from '../knowledge/duties.js';
import { F } from '../knowledge/notes.js';
import { KB, by, norm } from '../knowledge/projects.js';
import { L, list } from '../language/language.js';
import { PROJ, follow, nowYM } from '../memory.js';
import { aspect } from '../plans/aspects.js';
import { go } from '../plans/intents.js';
import { state } from '../state.js';

/* third table */
export const MON = {
	jan: 1,
	january: 1,
	enero: 1,
	feb: 2,
	february: 2,
	febrero: 2,
	mar: 3,
	march: 3,
	marzo: 3,
	apr: 4,
	april: 4,
	abril: 4,
	may: 5,
	mayo: 5,
	jun: 6,
	june: 6,
	junio: 6,
	jul: 7,
	july: 7,
	julio: 7,
	aug: 8,
	august: 8,
	agosto: 8,
	sep: 9,
	sept: 9,
	september: 9,
	septiembre: 9,
	oct: 10,
	october: 10,
	octubre: 10,
	nov: 11,
	november: 11,
	noviembre: 11,
	dec: 12,
	december: 12,
	diciembre: 12,
};
export const FLOW3 = c => {
	const n = c.n,
		q = n,
		k = c.w.length,
		none = !c.named.length && !c.tech.length,
		P = c.named.find(PROJ) || (state.topic && PROJ(state.topic) && !c.named.length ? state.topic : null),
		Q0 = state.lastQ
			? ' ' +
				norm(state.lastQ)
					.replace(/[^a-z0-9 ]/g, ' ')
					.replace(/ +/g, ' ')
					.trim() +
				' '
			: '';
	const A = (key, en, es_, nx, o = {}) => ({ k: key, keep: 1, topic: undefined, tell: L(en, es_), next: () => nx, ...o }),
		again = (a, b) => ({ again: L(a, b), keep: 1 }),
		mail = () => L('how do I contact him?', '¿cómo le contacto?'),
		best = () => L('which project is best?', '¿cuál es el mejor proyecto?');
	/* a month and a year */
	{
		const m = / (\w+) (?:de |of |del )?(20[12]\d) /.exec(q);
		if (m && MON[m[1]] && k < 14 && !/ (?:between|entre|from|desde|since|to|until|hasta) /.test(q) && !c.named.length) {
			const t = +m[2] * 12 + MON[m[1]],
				js = KB.filter(d => d.type === 'job' && d.from[0] * 12 + d.from[1] <= t && (d.to || nowYM())[0] * 12 + (d.to || nowYM())[1] >= t);
			const M = new Intl.DateTimeFormat(state.es ? 'es' : 'en', { month: 'long', year: 'numeric' }).format(new Date(+m[2], MON[m[1]] - 1));
			return js.length
				? {
						k: 'month',
						go: [js[0]],
						topic: js[0],
						src: 'cv',
						step: [L('look up', 'consultar'), M, String(js.length)],
						tell: js.map(d =>
							L(
								`${d.name}, ${ROLE[d.id] || (d.id === 'self' ? 'Web developer' : 'full-stack bootcamp')}.`,
								`${d.name}, ${ROLE[d.id] || (d.id === 'self' ? 'desarrollador web' : 'bootcamp full-stack')}.`,
							),
						),
						next: () => [L('what did he do there?', '¿qué hacía allí?'), L('and after that?', '¿y después?')],
					}
				: A('month', `Nothing in my notes for ${M}.`, `En mis notas no hay nada de ${M}.`, [L('any gaps?', '¿hay parones?')], { src: 'none' });
		}
	}
	/* reasons against */
	if (
		k < 12 &&
		none &&
		/ (?:not to|against|to say no|to reject|no contratar\w*|en contra|para no) /.test(q) &&
		/ (?:reasons?|razones|motivos|hire|contratar\w*|why|por que|and|y) /.test(q)
	)
		return again('what is wrong with him?', '¿qué tiene de malo?');
	if (
		k < 7 &&
		none &&
		/ (?:suspicious|sketchy|shady|fishy|weird|sospechos\w*|raro|huele mal|dodgy) /.test(q) &&
		!/ (?:english|ingles|you|site|page) /.test(q)
	)
		return A(
			'sus',
			"I can only show you the dates, and they have no hole in them. If something still bothers you, it's a good thing to ask him to his face.",
			'Solo te puedo enseñar las fechas, y no tienen huecos. Si algo te sigue sin cuadrar, es una buena pregunta para hacérsela a la cara.',
			[L('any gaps?', '¿hay parones?'), mail()],
		);
	/* tech ideas that are not a product name */
	if (
		k < 12 &&
		!c.named.length &&
		/ (?:queues?|message brokers?|background jobs?|async tasks?|kafka|rabbitmq|rabbit|sqs|colas|tareas en segundo plano|event driven|pub ?sub) /.test(
			q,
		) &&
		!c.tech.some(t => !/^(?:Kafka|RabbitMQ|Celery|Redis|SQS)$/.test(t))
	)
		return {
			k: 'queue',
			go: [by.alavera],
			topic: by.alavera,
			src: 'cv',
			tell: L(
				'Celery with Redis: at Smith.ai, and in Alavera, for the work that should not make a player wait. No Kafka or RabbitMQ.',
				'Celery con Redis: en Smith.ai, y en Alavera, para lo que no debe hacer esperar a un jugador. Ni Kafka ni RabbitMQ.',
			),
			next: () => [L('how does Alavera work?', '¿cómo funciona Alavera?'), L('match a job offer', 'analiza una oferta')],
		};
	if (
		k < 14 &&
		/ (?:scale|scaling|scales|escalar\w*|escala|load|traffic|trafico) /.test(q) &&
		/ (?:how|would|can|has|does|como|puede|sabe|app|django|backend) /.test(q) &&
		!P
	)
		return {
			k: 'scale',
			go: [by.alavera],
			topic: by.alavera,
			src: 'cv',
			tell: L(
				"I can't speak for his plan, but I can show what he has done: Alavera runs behind three load-balanced workers, with Redis keeping track of who is connected. My notes say nothing about large traffic.",
				'No puedo hablar por él, pero sí enseñarte lo que ha hecho: Alavera va con tres procesos balanceados y Redis controla quién está conectado. Mis notas no dicen nada de mucho tráfico.',
			),
			next: () => [
				L('how does Alavera work?', '¿cómo funciona Alavera?'),
				L('what should I ask him in an interview?', '¿qué le pregunto en una entrevista?'),
			],
		};
	if (
		k < 14 &&
		/ (?:what (?:is|are)|que (?:es|son)|explain|explicame|que significa|what does) /.test(q) &&
		/ (?:ai agents?|agentes? de ia|agentes?|agents?|coding agents?) /.test(q) &&
		!c.named.length &&
		!/ (?:he|his|him|el|usa|use|uses|does he|you|tu) /.test(q.replace(/ (?:es|que) eso de /, ' '))
	)
		return A(
			'whatagent',
			'An AI agent is a program that gets a goal instead of a click: it reads, decides the next step and does it, then checks. David uses several at once to write code, and built agentglass to keep an eye on them.',
			'Un agente de IA es un programa al que le das un objetivo en vez de un clic: lee, decide el siguiente paso, lo hace y lo comprueba. David usa varios a la vez para programar, y se hizo agentglass para tenerlos controlados.',
			[L('what does he do at Smith.ai?', '¿qué hace en Smith.ai?'), L('what is agentglass?', '¿qué es agentglass?')],
			{ topic: by.smith },
		);
	if (
		k < 14 &&
		none &&
		/ (?:different|diferencia\w*|distin\w*|stand out|stands out|special|especial|unique|unico|sobresale|destaca) /.test(q) &&
		/ (?:other|others|another|else|any|rest|otro|otros|resto|cualquier|demas|him|he|el|david|full|developer\w*|candidat\w*) /.test(q) &&
		!P &&
		!/ (?:project|proyecto|site|web|page) /.test(q)
	)
		return {
			k: 'diff',
			topic: null,
			src: 'cv',
			tell: [L('Three things you can check:', 'Tres cosas que puedes comprobar:')],
			rows: [
				[
					1,
					L('He has carried a product alone', 'Ha llevado un producto él solo'),
					L('TRIGO, 1 year and 4 months, backend and frontend', 'TRIGO, 1 año y 4 meses, backend y frontend'),
				],
				[
					1,
					L('He builds for agents, and with them', 'Construye para agentes, y con agentes'),
					L('LLM integrations at Smith.ai, agentglass on his own', 'integraciones con LLM en Smith.ai, agentglass por su cuenta'),
				],
				[
					1,
					L('He finishes things', 'Termina lo que empieza'),
					L('agentglass, Fulla and PawCook are out and usable', 'agentglass, Fulla y PawCook están fuera y se pueden usar'),
				],
			],
			next: () => [L('and his weak points?', '¿y sus puntos débiles?'), L('match a job offer', 'analiza una oferta')],
		};
	if (state.lastK === 'diff' && k < 6 && / (?:example|ejemplo|concret\w*|show|prove|prueba) /.test(q))
		return again('open agentglass', 'abre agentglass');
	if (
		k < 12 &&
		none &&
		/ (?:bug|bugs|error|fallo|incident\w*|debug\w*|outage) /.test(q) &&
		/ (?:hardest|worst|tell|fixed|solved|story|stories|dificil|peor|resuelto|arreglado|cuenta\w*|hard|tricky) /.test(q)
	)
		return A(
			'bug',
			"He hasn't written down any war stories, so I have none to retell. Ask him for one: the best answer has a cause, not only a fix.",
			'No ha apuntado ninguna batallita, así que no tengo ninguna que contarte. Pídesela a él: la buena respuesta tiene una causa, no solo un arreglo.',
			[L('what should I ask him in an interview?', '¿qué le pregunto en una entrevista?'), L('does he write tests?', '¿escribe tests?')],
			{ src: 'none' },
		);
	if (
		k < 8 &&
		none &&
		/ (?:which|cual|which one) /.test(q) &&
		/ (?:harder|hardest|easier|better|liked|mas dificil|mas duro|mejor|gusto mas|enjoyed) /.test(q) &&
		/ (?:compare|compara|vs|versus|difference|diferencia|smith|trigo|nextpyme|oxygen) /.test(Q0)
	)
		return A(
			'whichjob',
			"He hasn't compared them for me. On paper TRIGO asked for more on his own, and Smith.ai asks for more with other people.",
			'No me los ha comparado. Sobre el papel, TRIGO pedía más él solo, y Smith.ai pide más con otra gente.',
			[L('what did he do at TRIGO?', '¿qué hacía en TRIGO?'), L('what does he do at Smith.ai?', '¿qué hace en Smith.ai?')],
			{ src: 'cv' },
		);
	if (k < 14 && / (?:accessib\w*|a11y|wcag|screen readers?|accesib\w*|lectores? de pantalla) /.test(q))
		return A(
			'a11y',
			"My notes don't list it, so I won't claim it. This page tries: it works from the keyboard, describes its pictures, and stops moving if your system asks for less motion.",
			'Mis notas no lo mencionan, así que no lo afirmo. Esta página lo intenta: funciona con teclado, describe sus imágenes y se queda quieta si tu sistema pide menos movimiento.',
			[L('has he worked with several languages?', '¿ha hecho apps en varios idiomas?'), mail()],
			{ src: 'none' },
		);
	if (
		k < 14 &&
		/ (?:i18n|l10n|internationali[sz]ation|internacionalizacion|locali[sz]ation|translations?|traducciones|multi ?language|multilingual|multiidioma|several languages|varios idiomas) /.test(
			q,
		) &&
		!/ (?:speak|habla) /.test(q)
	)
		return {
			k: 'i18n',
			go: [by.pawcook],
			topic: null,
			src: 'cv',
			tell: L(
				'Yes, in his own apps: PawCook speaks eight languages, and Fulla six with any currency.',
				'Sí, en sus propias apps: PawCook está en ocho idiomas, y Fulla en seis y con cualquier moneda.',
			),
			chips: [by.pawcook, by.fulla],
			next: () => [L('what is Fulla?', '¿qué es Fulla?'), best()],
		};
	if (
		k < 14 &&
		none &&
		/ (?:talks?|articles?|blog|blogs|posts?|conference\w*|podcasts?|charlas?|articulos?|conferencias?|newsletter|speaker) /.test(q) &&
		/ (?:he|him|his|david|ha|tiene|any|algun\w*|write|written|writes|give|given|el) /.test(q) &&
		!/ (?:let|talk to|talks to|want to talk|about) /.test(q)
	)
		return again('any awards or a blog?', '¿tiene premios o blog?');
	/* small things about the person */
	if (
		k < 9 &&
		/ (?:surname|last name|apellidos?|spell\w*|escribe|deletrea\w*|full name|nombre completo) /.test(q) &&
		/ (?:his|su|name|nombre|surname|apellidos?|spell|se escribe) /.test(q) &&
		!/ (?:my|mi|test\w*|code|codigo|english|ingles) /.test(q)
	)
		return A(
			'spell',
			'David Pallarés Robaina. Two Ls, one R, and the accent on the é.',
			'David Pallarés Robaina. Con elle, una sola erre y tilde en la é.',
			[L('how do I say his name?', '¿cómo se pronuncia su nombre?'), mail()],
		);
	if (
		k < 12 &&
		none &&
		/ (?:laptop|portatil|macbook|thinkpad|computer|ordenador|pc|machine|what phone|que movil|monitor) /.test(q) &&
		/ (?:what|which|que|cual|model|modelo|use|uses|usa|tiene) /.test(q) &&
		!/ (?:work|funciona|run|you) /.test(q)
	)
		return A(
			'laptop',
			'My notes give the system, not the machine: Linux, with Omarchy and Hyprland. The part he does care to describe is the keyboard.',
			'Mis notas dicen el sistema, no la máquina: Linux, con Omarchy y Hyprland. Lo que sí describe con cariño es el teclado.',
			[L('show the keyboard', 'enseña el teclado'), L('what is Omarchy?', '¿qué es Omarchy?')],
			{ src: 'cv' },
		);
	if (/miryoku|keyboard|teclado|split/.test(Q0) && k < 9 && / (?:need|buy|worth|should|necesito|comprar\w*|merece|vale la pena|get one) /.test(q))
		return A(
			'needkb',
			'No. Nobody needs one, and everyone who has one will tell you that you do. Press the layers below and decide.',
			'No. Nadie lo necesita, y todo el que tiene uno te dirá que sí. Prueba las capas aquí abajo y decide.',
			[L('show the arrows layer', 'enseña la capa de flechas'), L('why that layout?', '¿por qué esa distribución?')],
			{ go: [by.keyboard] },
		);
	if (k < 5 && / (?:which|what|cuales|que) (?:games?|juegos?) /.test(q))
		return {
			k: 'games',
			go: [by.alavera],
			topic: null,
			src: 'cv',
			tell: L(
				"What he plays isn't in my notes, only what he has made: Alavera, and Frogger as a class project.",
				'A qué juega no está en mis notas, solo lo que ha hecho: Alavera, y un Frogger de clase.',
			),
			chips: [by.alavera, by.frogger].filter(Boolean),
			next: () => [L('how does Alavera work?', '¿cómo funciona Alavera?')],
		};
	if (
		k < 5 &&
		none &&
		/^ (?:mad |much |wow |uf |oh )?(?:respect|kudos|props|chapeau|fair play|respeto|ole|bravo|enhorabuena|congrats|congratulations|impressive|olé) $/.test(
			q,
		)
	)
		return A('kudos', "I'll pass it on. He'll pretend it's nothing.", 'Se lo digo. Hará como que no es para tanto.', [best(), mail()], {
			move: 'jump',
		});
	/* projects */
	if (
		P?.id === 'pawcook' ||
		(/ (?:perro|gato|dog|cat|mascota|pet) /.test(q) &&
			/ (?:come|eat|eats|eating|comer|cebolla|onion|chocolate|uvas|grapes|ajo|garlic|chicken|pollo|allerg\w*|alergi\w*) /.test(q))
	) {
		if (k < 14 && / (?:onions?|cebollas?|garlic|ajo|chocolate|grapes?|uvas?|toxic|toxico|veneno|poison\w*) /.test(q))
			return {
				k: 'toxic',
				go: [by.pawcook],
				topic: by.pawcook,
				src: 'cv',
				tell: / (?:onions?|cebollas?) /.test(q)
					? L(
							"Yes, onion is toxic for dogs and cats. PawCook warns about it, but I'm a cursor: if yours has eaten some, call a vet now.",
							'Sí, la cebolla es tóxica para perros y gatos. PawCook avisa de ella, pero yo soy un cursor: si el tuyo la ha comido, llama ya a un veterinario.',
						)
					: L(
							"Don't trust a cursor with that one: ask a vet, and quickly if it has already happened. PawCook does warn about toxic food, and you can check it there.",
							'Con eso no te fíes de un cursor: pregunta a un veterinario, y rápido si ya ha pasado. PawCook avisa de los alimentos tóxicos, míralo ahí.',
						),
				gate: by.pawcook.demo ? [L('open PawCook', 'abrir PawCook'), by.pawcook.demo] : null,
				next: () => follow(by.pawcook),
			};
		if (k < 14 && / (?:allerg\w*|alergi\w*|intoleran\w*|sick|ill|enferm\w*|diet|dieta|puppy|cachorro) /.test(q))
			return {
				k: 'petcare',
				go: [by.pawcook],
				topic: by.pawcook,
				src: 'none',
				tell: L(
					"My notes on PawCook don't mention that, and it says itself that it doesn't replace a vet. Ask one first.",
					'Mis notas de PawCook no hablan de eso, y ella misma avisa de que no sustituye a un veterinario. Pregunta primero a uno.',
				),
				next: () => follow(by.pawcook),
			};
	}
	if (P && k < 10 && / (?:mac|macos|windows|linux|iphone|ios|ubuntu|gnome) /.test(q) && F[P.id]?.plat && !/ (?:code|built|hecho) /.test(q))
		return aspect(P, 'plat');
	if (P && k < 9 && / (?:who (?:is|s) (?:it|this|that) for|for whom|para quien|who would use|quien lo usa\w*|who uses|target|publico) /.test(q))
		return F[P.id]?.who
			? aspect(P, 'who')
			: P.id === 'swapkin'
				? {
						k: 'swapkin.who',
						go: [P],
						topic: P,
						src: 'cv',
						tell: L(
							'For anyone paying for more than one coding-agent account, on Omarchy.',
							'Para quien paga más de una cuenta de agente de código, en Omarchy.',
						),
						next: () => follow(P),
					}
				: null;
	if (
		P &&
		k < 12 &&
		/ (?:real (?:people|users|community|communities|customers)|anyone (?:use|using)|in production|en produccion|gente real|usuarios reales|alguien (?:lo|la)? ?usa|used by|people use) /.test(
			q,
		) &&
		!F[P.id]?.status
	)
		return {
			k: 'realuse',
			go: [P],
			topic: P,
			src: 'none',
			tell: L(`My notes don't say who uses ${P.name}, and I'd rather not guess.`, `Mis notas no dicen quién usa ${P.name}, y prefiero no adivinar.`),
			next: () => follow(P),
		};
	/* the chat itself */
	if (
		k < 13 &&
		/ (?:recorded|record|stored|logged|tracked|tracking|saved|guarda\w*|graba\w*|registra\w*|rastrea\w*|spying|espia\w*|who (?:can )?(?:reads?|sees?)|quien (?:puede )?(?:lee|leer|ve|ver)|private|privad[oa]|cookies?|analytics) /.test(
			q,
		) &&
		(/ (?:conversation|chat|this|messages?|what i (?:type|write|say)|conversacion|mensajes?|esto|lo que escribo|me|here|cookies?|page|site) /.test(
			q,
		) ||
			/ (?:recorded|stored|logged|saved|graba\w*|guarda\w*) /.test(Q0) ||
			state.lastK === 'privacy') &&
		!P &&
		none
	)
		return A(
			'privacy',
			'Nobody but you. The chat lives in this tab: nothing you type is sent anywhere, and when you reload I forget all of it.',
			'Nadie más que tú. El chat vive en esta pestaña: nada de lo que escribes se envía, y si recargas se me olvida todo.',
			[L('prove it', 'demuéstralo'), L('how do you work?', '¿cómo funcionas?')],
			{ src: 'none' },
		);
	if (k < 14 && / (?:press|hit|click|send|pulso|pulsar|doy|envio|mando) /.test(q) && / (?:enter|empty|nothing|vacio|nada|intro) /.test(q))
		return A(
			'empty',
			'I run the question you see in the bar. They change as you scroll, so it is a fair way to read this page.',
			'Ejecuto la pregunta que ves en la barra. Van cambiando según bajas, así que no es mala forma de leer la página.',
			[L('what can you do?', '¿qué puedes hacer?'), L('give me the tour', 'hazme un tour')],
		);
	if (k < 9 && / (?:3d|three ?js|webgl) /.test(q) && / (?:show|something|see|ensename|algo|ver|muestra\w*|made|did|hecho) /.test(q))
		return A(
			'three',
			'Two, both on this page: the lit letters at the top and his keyboard, key by key. Hold a key down and take it.',
			'Dos, las dos en esta página: las letras de luz de arriba y su teclado, tecla a tecla. Mantén una tecla y llévatela.',
			[L('take the E', 'quita la letra E'), L('how is this site made?', '¿cómo está hecha esta web?')],
			{ go: [by.keyboard] },
		);
	if (
		k < 14 &&
		none &&
		/ (?:book|order|buy|play|call|reserve|remind|weather|reserva\w*|pide|pideme|compra\w*|recuerdame|tiempo hace) /.test(q) &&
		/ (?:me|table|pizza|taxi|flight|uber|music|song|weather|alarm|mesa|vuelo|musica|cancion|hotel|dinner|cena|lluvia) /.test(q) &&
		!/ (?:he|him|david|alavera|call me|el|solfa) /.test(q)
	)
		return A(
			'butler',
			"Wrong agent: I only do David. Interviews I can arrange, dinners you'll have to.",
			'Agente equivocado: yo solo llevo a David. Entrevistas te organizo; las cenas, tú.',
			[L('schedule an interview', 'agenda una entrevista'), L('what can you do?', '¿qué puedes hacer?')],
			{ src: 'none' },
		);
	/* two links in one breath */
	{
		const w = [
			[/ (?:linkedin) /, 'LinkedIn', 'https://www.linkedin.com/in/davidpallaresrobaina/'],
			[/ (?:github|git hub) /, 'GitHub', 'https://github.com/SirAllap'],
			[/ (?:cv|resume|curriculum) /, 'CV', null],
			[/ (?:email|mail|correo) /, 'email', 'mailto:david.pr.developer@gmail.com'],
		].filter(x => x[0].test(q));
		if (w.length > 1 && k < 16 && !/ (?:in|on|en) (?:his|su|the|el) /.test(q))
			return {
				k: 'links',
				keep: 1,
				topic: null,
				go: [go('#hola', 'contact', 'contacto')],
				tell: L(
					`${list(w.map(x => x[1]))}, all in one place. They're right here, at the end of the page.`,
					`${list(w.map(x => x[1]))}, todo en el mismo sitio. Lo tienes aquí, al final de la página.`,
				),
				next: () =>
					w
						.slice(0, 3)
						.map(x =>
							x[1] === 'CV'
								? L('open the cv', 'abre el cv')
								: x[1] === 'email'
									? L('how do I contact him?', '¿cómo le contacto?')
									: L(`his ${x[1]}?`, `¿su ${x[1]}?`),
						),
			};
	}
	return null;
};
