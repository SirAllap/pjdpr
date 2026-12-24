import { PATH, more } from '../knowledge/duties.js';
import { by } from '../knowledge/projects.js';
import { L, list } from '../language/language.js';
import { PROJ, follow, human, months } from '../memory.js';
import { close, node } from '../pane/answer.js';
import { gateMail } from '../plans/basics.js';
import { late } from '../late.js';
import { BOT } from '../../mascot/mascot.js';
import { state } from '../state.js';

/* ---- the parts of a conversation that are about the conversation ---- */
export const PLAIN = {
	smith: [
		'In plain words: businesses hire Smith.ai to answer their calls. Part of that work is done by AI agents, programs that carry out a task on their own. David is one of the engineers who build and look after the software behind it, from the server to the screens.',
		'En cristiano: las empresas contratan a Smith.ai para que atienda sus llamadas. Parte de ese trabajo lo hacen agentes de IA, programas que completan una tarea solos. David es uno de los ingenieros que construyen y cuidan el software que hay detrás, del servidor a las pantallas.',
	],
	trigo: [
		'In plain words: a company with its own web tool, and one person looking after all of it, from the database to the buttons. That was David.',
		'En cristiano: una empresa con su propia herramienta web y una sola persona cuidándola entera, de la base de datos a los botones. Esa persona era David.',
	],
	agentglass: [
		'In plain words: when several AI assistants write code for you at once, you lose track of them. agentglass is the one screen where you see them all and approve what they ask for.',
		'En cristiano: cuando varios asistentes de IA programan para ti a la vez, pierdes el hilo. agentglass es la pantalla donde los ves a todos y apruebas lo que piden.',
	],
	alavera: [
		'In plain words: a card game like the ones you had as a kid, but played live against someone else on the internet. The bigger number on the edge takes the card next to it.',
		'En cristiano: un juego de cartas como los de siempre, pero en directo y contra otra persona por internet. El número más alto del borde se lleva la carta de al lado.',
	],
	vecinal: [
		"In plain words: the building's noticeboard, the fees list and the booking sheet for the shared room, all in one app.",
		'En cristiano: el tablón del portal, la lista de cuotas y la hoja para reservar la sala, todo en una app.',
	],
	rumio: [
		'In plain words: you walk or ride somewhere nice, you share the route, and others can follow it.',
		'En cristiano: haces una ruta que merece la pena, la compartes y otros pueden seguirla.',
	],
	rigset: [
		"In plain words: one control panel for your mouse, keyboard and headphones, so you don't need an app for each.",
		'En cristiano: un solo panel para el ratón, el teclado y los auriculares, sin una app para cada uno.',
	],
	fulla: [
		'In plain words: a notebook for the money at home. What came in, what went out, and who owes whom.',
		'En cristiano: la libreta de las cuentas de casa. Lo que entra, lo que sale y quién debe a quién.',
	],
	solfa: [
		'In plain words: YouTube Music, but you control it from the keyboard without ever opening the page.',
		'En cristiano: YouTube Music, pero lo manejas con el teclado sin abrir la página.',
	],
	swapkin: [
		'In plain words: if you use several accounts of the same AI tool, one key takes you from one to the next.',
		'En cristiano: si usas varias cuentas de la misma herramienta de IA, una tecla te lleva de una a otra.',
	],
	pawcook: [
		'In plain words: it tells you how much of what to cook for your dog or cat, and what they must never eat.',
		'En cristiano: te dice qué cocinar para tu perro o tu gato, cuánto, y qué no pueden comer nunca.',
	],
	'context-diet': [
		'In plain words: AI assistants reread the whole conversation every time you say something, and you pay for it. This sends the heavy reading elsewhere, so there is less to reread.',
		'En cristiano: los asistentes de IA releen toda la conversación cada vez que dices algo, y eso se paga. Esto manda la lectura pesada a otro sitio, y queda menos que releer.',
	],
	'local-review': [
		'In plain words: a second pair of eyes for code, running on your own computer, before anyone else sees it.',
		'En cristiano: un segundo par de ojos para el código, en tu propio ordenador, antes de que lo vea nadie.',
	],
	keyboard: [
		'In plain words: a small split keyboard. Holding a thumb key turns the letters into arrows, numbers or symbols, so the hands never travel.',
		'En cristiano: un teclado pequeño partido en dos. Mantienes una tecla con el pulgar y las letras pasan a ser flechas, números o símbolos, así las manos no viajan.',
	],
};
export const plainOf = d => ({
	k: 'plain',
	go: [d],
	topic: d,
	src: 'cv',
	tell: L(...PLAIN[d.id]),
	next: () => (PATH.includes(d.id) ? more(d) : follow(d)),
});
const POEM = [
	[
		'He reads what the agents wrote,\nkeeps the half that will last:\nsix months, still makes sense.',
		'Lee lo que escribieron,\ndeja lo que aguantará:\nseis meses, y se entiende.',
	],
	[
		'Two hands, a split board.\nThe arrows live under h.\nThe mouse gathers dust.',
		'Teclado en dos partes.\nLas flechas, bajo la h.\nEl ratón, con polvo.',
	],
	[
		"Luna by the fence.\nA thousand cards on a server\nwait for someone's move.",
		'Luna junto a la valla.\nEn el tablero, una carta\nespera tu turno.',
	],
];
let poem = 0;
const sum = t => {
	const m = t
		.toLowerCase()
		.replace(/(\d)\s*[x×]\s*(\d)/g, '$1*$2')
		.replace(/\b(?:times|multiplied by|por)\b/g, '*')
		.replace(/\b(?:plus|mas|más)\b/g, '+')
		.replace(/\b(?:minus|menos)\b/g, '-')
		.replace(/\b(?:divided by|over|entre|dividido por)\b/g, '/')
		.replace(/,/g, '.')
		.match(/-?\d+(?:\.\d+)?(?:\s*[-+*/]\s*-?\d+(?:\.\d+)?)+/);
	if (!m || !/what|how much|cu[aá]nto|calc|=|\?|^\s*[\d(]/i.test(t)) return null;
	const k = m[0].match(/\d+(?:\.\d+)?|[-+*/]/g).map(x => (isNaN(x) ? x : +x));
	if (typeof k[0] === 'string') return null;
	for (const ops of ['*/', '+-'])
		for (let i = 1; i < k.length;)
			if (ops.includes(k[i])) {
				const a = k[i - 1],
					b = k[i + 1];
				if (typeof b !== 'number') return null;
				k.splice(i - 1, 3, k[i] === '*' ? a * b : k[i] === '/' ? a / b : k[i] === '+' ? a + b : a - b);
			} else i += 2;
	return k.length === 1 && isFinite(k[0]) ? [m[0].replace(/\*/g, '×').replace(/\s*([-+×/])\s*/g, ' $1 '), +k[0].toFixed(4)] : null;
};
export const TALK = c => {
	const n = c.n,
		w = c.w,
		k = w.length,
		none = !c.named.length && !c.tech.length,
		on = state.topic && (PROJ(state.topic) || state.topic.type === 'job' || state.topic.id === 'keyboard') ? state.topic : null;
	{
		const s = k < 14 && sum(c.text);
		if (s)
			return {
				k: 'math',
				keep: 1,
				topic: undefined,
				tell: L(
					`${s[0]} = ${s[1]}. That one I can do: I'm made of rules, and so is arithmetic.`,
					`${s[0]} = ${s[1]}. Eso sí me sale: estoy hecho de reglas, igual que la aritmética.`,
				),
				next: () => [L('how do you work?', '¿cómo funcionas?'), L('which project is best?', '¿cuál es el mejor proyecto?')],
			};
	}
	if (
		(k < 14 && / (?:haiku|poem|poema|verse|versos?|rhyme|rima|limerick|sonnet|soneto|poetry|poesia) /.test(n)) ||
		(state.lastK === 'poem' &&
			k < 6 &&
			!/ (?:he|his|him|el|habla|hablan?|speaks?|does|nivel|level|how good) /.test(n) &&
			/ (?:another|other|again|otro|otra|more|mas|spanish|english|espanol|ingles) /.test(n))
	) {
		if (state.lastK === 'poem' && / (?:spanish|espanol|english|ingles) /.test(n)) poem--;
		const p = POEM[((poem++ % POEM.length) + POEM.length) % POEM.length],
			e = / (?:spanish|espanol) /.test(n) ? 1 : / (?:english|ingles) /.test(n) ? 0 : state.es ? 1 : 0;
		return {
			k: 'poem',
			keep: 1,
			topic: null,
			tell: [L('Written in advance, I admit:', 'Escrito de antes, lo confieso:'), p[e]],
			next: () => [L('another one', 'otro'), L('what does he care about?', '¿qué le importa?')],
		};
	}
	if (
		k < 12 &&
		/ (?:sing|canta|cantame|song|cancion|rap|rapea) /.test(n) &&
		/ (?:sing|canta|cantame|write|escribe|make|haz|me|rap|rapea) /.test(n) &&
		!c.named.length
	)
		return {
			k: 'poem',
			keep: 1,
			topic: null,
			tell: L("No voice, sorry: I'm a cursor. I can do a haiku.", 'No tengo voz: soy un cursor. Un haiku sí te hago.'),
			next: () => [L('write a haiku', 'escribe un haiku'), L('dance', 'baila')],
		};
	if (
		k < 9 &&
		/ (?:guay|mola|chul[oa]|pasada|flipante|brutal|genial|impresionante|increible|awesome|amazing|so cool|very cool|love (?:it|this)|sick|dope|brilliant|gorgeous|precios[oa]|bonit[oa]|sweet) /.test(
			n,
		) &&
		!/ (?:no|not|which|what|cual|que proyecto|project|he|him|does|is there|para|for) /.test(n) &&
		none
	)
		return late.SAME('so cool');
	{
		const m = n.match(
			/ (?:remove|delete|take|steal|pull|hide|lose|quita|quitar|borra|roba|llevate|esconde|arranca)(?: (?:out|off|away))? (?:the |all the |every |la |las |todas las |a )?(?:letters? |keys? |letras? |teclas? )?([a-z])s? (?:key |keys |off |away |out |from |de |del |please |por favor |$)/,
		);
		if (m && k < 12 && !KEYCAP.on)
			return {
				k: 'cap',
				keep: 1,
				topic: undefined,
				tell: L(`Fine, taking the ${m[1].toUpperCase()}. You'll miss it.`, `Vale, me llevo la ${m[1].toUpperCase()}. La vas a echar de menos.`),
				act: () => {
					setTimeout(() => {
						if (innerWidth < 861) close();
						KEYCAP.take(m[1]);
					}, 900);
				},
				next: () => [L('put it back', 'devuélvela')],
			};
	}
	if (
		(KEYCAP.on || state.lastK === 'cap') &&
		k < 9 &&
		/ (?:back|return|undo|devuelv\w*|restore|fix|deshaz\w*|ponla|arregla\w*|missing|falta\w*|letters?|letras?) /.test(n)
	)
		return {
			k: 'cap',
			keep: 1,
			topic: undefined,
			tell: L('Back where it belongs.', 'De vuelta a su sitio.'),
			act: () => {
				setTimeout(() => KEYCAP.back(1), KEYCAP.on ? 0 : 1700);
			},
			next: () => [L('show the keyboard', 'enseña el teclado')],
		};
	if (
		BOT.bitten() &&
		k < 9 &&
		/ (?:happened|pasado|paso|fix|heal|mend|cura\w*|arregla\w*|repair|wrong|bitten|bite|bit|mordi\w*|corner|esquina|ok|bien|hurt|duele) /.test(n)
	)
		return {
			k: 'mend',
			keep: 1,
			topic: undefined,
			step: ['patch', 'bot.css', '+1 −1'],
			tell: L('Luna had a corner of me. She says I taste of semicolon.', 'Luna se ha comido una esquina. Dice que sé a punto y coma.'),
			act: R => {
				const d = node('div', 'diff', null, R.r);
				node('p', 'f', 'bot.css', d);
				node('p', 'd', '- mask: var(--luna-was-here);', d);
				node('p', 'a', '+ mask: none;', d);
				setTimeout(() => {
					BOT.mend();
					BOT.hint('');
				}, 900);
			},
			next: () => [L('who is Luna?', '¿quién es Luna?'), L('do a flip', 'haz una voltereta')],
		};
	/* "and that means?" "in plain words" */
	if (
		k < 16 &&
		(/ (?:what does (?:that|this|it|all that|any of that) (?:even |actually |really )?mean|que significa (?:eso|esto)|(?:eso|esto) que (?:significa|quiere decir)|que quiere decir (?:eso|esto)|(?:in|en) (?:plain|simple|normal|human|cristiano|castellano|sencillo|facil)(?: words| terms| english| palabras)?|en palabras (?:sencillas|simples)|para tontos|for dummies|explain (?:it )?like|like i am (?:five|5|a child)|as if i (?:were|was)|como si tuviera|non technical (?:terms|words)|layman\w*|simpler|mas sencillo|mas simple|i (?:do )?not (?:understand|get) (?:it|that|this|any)|no (?:lo |me )?(?:entiendo|he entendido|enter\w*)(?: nada)?) /.test(
			n,
		) ||
			/^ (?:meaning|es decir|o sea|which means|significa) $/.test(n)) &&
		!/ (?:you|tu) (?:understand|entiendes) /.test(n)
	) {
		const d = c.named.find(x => PLAIN[x.id]) || (on && PLAIN[on.id] ? on : null) || (/ smith | job | work | trabajo /.test(n) ? by.smith : null);
		if (d) return plainOf(d);
		if (state.lastK !== 'offer')
			return {
				k: 'plain',
				go: [by.smith],
				topic: by.smith,
				tell: L(
					'He writes software. The part he likes most is the one you never see: what makes an app keep its promises. Right now that means building and looking after a cloud product at Smith.ai.',
					'Hace software. Lo que más le gusta es la parte que no se ve: la que hace que una app cumpla lo que promete. Ahora mismo eso es construir y cuidar un producto en la nube en Smith.ai.',
				),
				next: () => [L('what does he do at Smith.ai?', '¿qué hace en Smith.ai?'), L('something for normal people', 'algo para gente normal')],
			};
	}
	/* tastes: not that, something else */
	if (
		k < 20 &&
		/ (?:not (?:a (?:big )?fan|like|care (?:about|for)|interested|into|my thing)|do not like|hate|boring|bored|no me (?:gusta\w*|interesa\w*|van?|llama\w*)|odio|paso de|aburr\w+|not for me|no es lo mio) /.test(
			n,
		) &&
		(/ (?:games?|juegos?|cards?|cartas|it|this|that|esto|eso|ese|este|agents?|agentes|linux|projects?) /.test(n) ||
			c.named.some(PROJ) ||
			/ (?:else|other|otra cosa|otro|different|distinto) /.test(n)) &&
		!/ (?:he|him|david) /.test(n)
	) {
		const out =
				c.named.find(PROJ) ||
				(/ (?:game|games|card|cards|juego|juegos|cartas) /.test(n)
					? by.alavera
					: / (?:agents?|agentes|ai|ia) /.test(n)
						? by.agentglass
						: / linux /.test(n)
							? by.rigset
							: on && PROJ(on)
								? on
								: by.alavera),
			ds = ['rumio', 'fulla', 'pawcook', 'agentglass']
				.filter(i => i !== out.id && !(/ (?:ai|ia|agents?|agentes) /.test(n) && i === 'agentglass'))
				.slice(0, 3)
				.map(i => by[i]);
		return {
			k: 'pickelse',
			go: [ds[0]],
			topic: ds[0],
			tell: L(
				`Then skip ${out.name}. Three with nothing to do with it: outdoor routes, money at home, and cooking for pets.`,
				`Pues fuera ${out.name}. Tres que no tienen nada que ver: rutas por el monte, cuentas de casa y cocina para mascotas.`,
			),
			chips: ds,
			next: () => [L('tell me about Rumio', 'háblame de Rumio'), L('surprise me', 'sorpréndeme')],
		};
	}
	if (
		k < 18 &&
		none &&
		/ (?:something|anything|one|algo|alguno|alguna|project|projects|proyecto|proyectos|app|apps|show me|which|cual|que) /.test(n) &&
		/ (?:normal people|non (?:technical|tech|developers?|devs?|programmers?)|not (?:a )?(?:technical|developer|programmer|tech)|my (?:mum|mom|mother|dad|father|wife|husband|girlfriend|boyfriend|grandma|granny|kids?|family)|everyday|daily life|ordinary people|regular people|gente normal|no tecnic\w+|mi (?:madre|padre|mujer|marido|novia|novio|abuela|familia|hijo|hija)|dia a dia|vida diaria|persona normal|personas normales|not for (?:nerds|developers|geeks)|que no sea (?:de|para) (?:programadores|informaticos|frikis)|normal person|less (?:nerdy|technical|geeky)|menos (?:friki|tecnico)) /.test(
			n,
		)
	) {
		const ds = ['fulla', 'pawcook', 'rumio', 'vecinal'].map(i => by[i]);
		return {
			k: 'pickelse',
			go: [by.fulla],
			topic: by.fulla,
			tell: L(
				"Four that need no terminal: money at home, cooking for pets, outdoor routes, and running a residents' community.",
				'Cuatro que no piden terminal: las cuentas de casa, cocinar para mascotas, rutas por el monte y llevar una comunidad de vecinos.',
			),
			chips: ds,
			next: () => [L('what is Fulla?', '¿qué es Fulla?'), L('open PawCook', 'abre PawCook')],
		};
	}
	if (
		k < 18 &&
		none &&
		/ (?:something|one|algo|project|projects|proyecto|show me|which) /.test(n) &&
		/ (?:for (?:developers?|devs?|programmers?|coders|nerds|geeks)|para (?:programadores|desarrolladores|frikis|devs)|nerdy|geeky|friki) /.test(n)
	) {
		const ds = ['agentglass', 'context-diet', 'rigset', 'solfa'].map(i => by[i]);
		return {
			k: 'pickelse',
			go: [by.agentglass],
			topic: by.agentglass,
			tell: L('You are in good company. Start with these:', 'Estás en buena compañía. Empieza por estos:'),
			chips: ds,
			next: () => [L('how does agentglass work?', '¿cómo funciona agentglass?'), L('show the keyboard', 'enseña el teclado')],
		};
	}
	/* the offer we just read */
	if (
		late.OFF.last &&
		state.offerAge < 6 &&
		k < 18 &&
		/ (?:deal ?breakers?|deal breakers?|biggest (?:gap|problem|risk|issue|concern)|main (?:gap|problem|risk|concern)|most important (?:one|gap|thing)|matters? most|worst (?:one|gap|of)|critical|worry\w*|worried|mas grave|lo peor|preocup\w*|problema gordo|descarta\w*|pega mas) /.test(
			n,
		)
	) {
		const o = late.OFF.last,
			m = o.miss.filter(Boolean);
		if (!m.length)
			return {
				k: 'offer',
				keep: 1,
				topic: null,
				tell: L('None that I can see: everything I could check, he has.', 'Ninguna que yo vea: todo lo que he podido comprobar, lo tiene.'),
			};
		const yrs = m.find(x => /year|a[nñ]os/i.test(x));
		if (yrs) m.splice(m.indexOf(yrs), 1);
		if (!m.length)
			return {
				k: 'offer',
				keep: 1,
				topic: null,
				tell: L(
					`The years: it asks for ${yrs}. Every technology I recognise in it, he has used.`,
					`Los años: pide ${yrs}. Todas las tecnologías que reconozco las ha usado.`,
				),
				next: () => [L('should I still interview him?', '¿le entrevisto igualmente?'), L('what matches?', '¿qué encaja?')],
			};
		const soft = {
				Kubernetes: 'Docker',
				FastAPI: 'Django',
				Flask: 'Django',
				Angular: 'React',
				Svelte: 'React',
				Vue: 'React',
				GraphQL: 'REST APIs',
			},
			near1 = m.filter(x => soft[x]),
			far = m.filter(x => !soft[x]);
		return {
			k: 'offer',
			keep: 1,
			topic: null,
			src: 'cv',
			tell: far.length
				? L(
						`${yrs ? `He is short of the ${yrs} it asks for. After that, it` : 'That'} depends on what you can't wait for. ${list(far.slice(0, 3))} ${far.length > 1 ? 'are' : 'is'} the real gap: nothing in his work comes close.${near1.length ? ` ${list(near1)} ${near1.length > 1 ? 'worry' : 'worries'} me less, because he already works with ${list([...new Set(near1.map(x => soft[x]))])}.` : ''}`,
						`${yrs ? `No llega a los ${yrs} que pide. Aparte de eso, depende` : 'Depende'} de para qué no puedas esperar. El hueco de verdad es ${list(far.slice(0, 3))}: en su trabajo no hay nada parecido.${near1.length ? ` ${list(near1)} me preocupa menos, porque ya trabaja con ${list([...new Set(near1.map(x => soft[x]))])}.` : ''}`,
					)
				: L(
						`${yrs ? `Mostly the years: it asks for ${yrs}.` : "I don't see one."} He is missing ${list(near1)}, but he already works with ${list([...new Set(near1.map(x => soft[x]))])}, which is the nearest thing. Whether that is close enough is your call.`,
						`${yrs ? `Sobre todo los años: pide ${yrs}.` : 'No veo ninguna.'} Le falta ${list(near1)}, pero ya trabaja con ${list([...new Set(near1.map(x => soft[x]))])}, que es lo más parecido. Si te vale o no, lo decides tú.`,
					),
			next: () => [L('should I still interview him?', '¿le entrevisto igualmente?'), L('what matches?', '¿qué encaja?')],
		};
	}
	if (
		late.OFF.last &&
		state.offerAge < 6 &&
		((k < 4 && /^ (?:so|and|and so|then|entonces|y entonces|y|well|verdict|veredicto|so what)(?: then)? $/.test(n)) ||
			(k < 14 &&
				/ (?:still|anyway|even so|igualmente|aun asi|de todas formas|entonces|so should|worth (?:it|talking|a call|a chat)) /.test(n) &&
				/ (?:talk|interview|call|meet|chat|speak|contact|consider|hablar|hablo|entrevist\w*|llam\w*|contact\w*|merece|worth) /.test(n)))
	) {
		const o = late.OFF.last,
			r = o.of ? o.yes.length / o.of : 0.5,
			cov = L(
				o.yes.length === o.of && o.of > 1 ? 'all ' + o.of : o.yes.length + ' of the ' + o.of,
				o.yes.length === o.of && o.of > 1 ? 'las ' + o.of : o.yes.length + ' de las ' + o.of,
			),
			eye = list(o.miss.slice(0, 2));
		return {
			k: 'offer',
			keep: 1,
			topic: null,
			src: 'cv',
			tell: [
				L(
					`Start with the present: he works at Smith.ai, fully remote.${o.face ? ` And ${o.face}. Fully remote is what he prefers.` : ''}`,
					`Primero, el presente: trabaja en Smith.ai, 100% en remoto.${o.face ? ` Además, ${o.face}. Lo que prefiere es el remoto total.` : ''}`,
				),
				r >= 0.75 || (r >= 0.6 && !o.miss.length)
					? L(
							`On the technical side I would talk to him: he covers ${cov} technologies${eye ? `, with one eye on ${eye}` : ' and I found nothing missing'}.`,
							`En lo técnico yo sí hablaría con él: cubre ${cov} tecnologías${eye ? `, sin perder de vista esto: ${eye}` : ' y no he visto que falte nada'}.`,
						)
					: r >= 0.35
						? L(
								`On the technical side it’s a partial match, ${o.yes.length} of ${o.of}. It works only if ${eye || 'the rest'} can be learned on the job.`,
								`En lo técnico encaja a medias, ${o.yes.length} de ${o.of}. Solo tiene sentido si ${eye || 'lo demás'} se puede aprender en el puesto.`,
							)
						: L(
								`On the technical side it isn’t his job either: ${o.yes.length} of ${o.of}. Keep him in mind for Python, Django or React.`,
								`En lo técnico tampoco es su puesto: ${o.yes.length} de ${o.of}. Tenlo en cuenta para Python, Django o React.`,
							),
				...(r >= 0.35
					? [
							L(
								'If you still want to open the conversation, say both things in the first line.',
								'Si aun así quieres abrir la conversación, dile las dos cosas en la primera línea.',
							),
						]
					: []),
			],
			gate: gateMail('An interview', 'Una entrevista'),
			next: () => [L('what matches?', '¿qué encaja?'), L('and his strengths?', '¿y sus puntos fuertes?')],
		};
	}
	/* who plays it */
	if (
		k < 12 &&
		/ (?:how many (?:people|players|users)|cuant[oa]s? (?:gente|jugadores|personas|usuarios)) /.test(n) &&
		/ (?:play|plays|playing|juegan|juega|jugadores|players) /.test(n)
	)
		return {
			k: 'users',
			go: [by.alavera],
			topic: by.alavera,
			src: 'none',
			tell: L(
				"Nobody outside yet: Alavera isn't public. A match is one against one, or against an AI.",
				'De fuera, nadie todavía: Alavera no es público. Una partida es uno contra uno, o contra una IA.',
			),
			next: () => [L('how does Alavera work?', '¿cómo funciona Alavera?'), L('what can I try now?', '¿qué puedo probar ya?')],
		};
	if (
		k < 9 &&
		/ (?:play|jugar|juego) /.test(n) &&
		/ (?:can i|could i|how do i|where|puedo|se puede|donde|now|ya|let me) /.test(n) &&
		!c.named.some(d => d.id === 'frogger') &&
		!/ (?:rigset|music|musica) /.test(n)
	)
		return {
			k: 'play',
			go: [by.alavera],
			topic: by.alavera,
			src: 'cv',
			tell: L(
				'Not yet: Alavera has no public link. If you want a game right now, his Frogger from class runs in the browser. And I can always do a flip.',
				'Todavía no: Alavera no tiene enlace público. Si quieres jugar ya, su Frogger de clase funciona en el navegador. Y yo siempre puedo dar una voltereta.',
			),
			chips: [by.alavera, by.frogger],
			next: () => [L('open Frogger', 'abre Frogger'), L('do a flip', 'haz una voltereta')],
		};
	/* dates between two months: a gap question */
	if (
		k < 18 &&
		!c.tech.length &&
		/ (?:between|entre|from|desde) /.test(n) &&
		(
			n.match(
				/ (?:jan|january|feb|february|mar|march|apr|april|may|jun|june|jul|july|aug|august|sept?|september|oct|october|nov|november|dec|december|enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre|20[12]\d)(?= )/g,
			) || []
		).length > 1 &&
		/ (?:happen\w*|gap|do|doing|paso|hizo|hacia|break|why|what|que) /.test(n)
	)
		return { again: L('any gaps?', '¿algún parón?'), keep: 1 };
	return null;
};

/* role is what you do, level is how far along you are: never answer one with the other */
export const LEVEL = c => {
	const dev = months(late.career()),
		Y = human(dev),
		q = c.n,
		T = late.OFF.last && state.offerAge < 9 ? late.OFF.last.text : '',
		J = / (?:junior|trainee|intern|becari\w+) /.test(q),
		S = / (?:senior|staff|principal) /.test(q);
	const ol = /\b(senior|sr\.?|staff|principal|lead)\b/i.test(T)
			? 'senior'
			: /\b(junior|jr\.?|trainee|intern|graduate|entry[- ]level|becari[oa]|pr[aá]cticas)\b/i.test(T)
				? 'junior'
				: /\b(mid|middle|mid-?level|semi-?senior|intermediate|intermedio)\b/i.test(T)
					? 'mid'
					: '',
		y = Math.max(
			0,
			...[...T.matchAll(/(\d{1,2})\s*(?:\+|or more|o más)?\s*(?:-|to|–|a)?\s*\d*\s*\+?\s*(?:years?|yrs?|años)/gi)]
				.map(m => +m[1])
				.filter(n => n < 21),
		);
	const rows = [
		[1, L('Years', 'Años'), L(`${Y} as a developer, since March 2023`, `${Y} como desarrollador, desde marzo de 2023`)],
		[
			1,
			L('Responsibility', 'Responsabilidad'),
			L('a whole product on his own at TRIGO, 1 year and 4 months', 'un producto entero él solo en TRIGO, 1 año y 4 meses'),
		],
		[1, L('Now', 'Ahora'), L('full-stack on a cloud SaaS product at Smith.ai', 'full-stack en un producto SaaS en la nube, en Smith.ai')],
		[1, L('On his own', 'Por su cuenta'), L('agentglass, and Alavera with 226 test suites', 'agentglass, y Alavera con 226 baterías de pruebas')],
	];
	const base = {
		k: 'level',
		keep: 1,
		go: [by.smith],
		topic: by.smith,
		src: 'cv',
		step: [L('weigh', 'sopesar'), L('years and responsibility', 'años y responsabilidad'), Y],
		rows,
	};
	if (T && (ol || y)) {
		const ask = [ol ? L(ol === 'mid' ? 'mid-level' : ol, ol === 'mid' ? 'nivel medio' : ol) : '', y ? L(`${y}+ years`, `${y}+ años`) : '']
				.filter(Boolean)
				.join(L(' and ', ' y ')),
			ok = !y || dev >= y * 12;
		return {
			...base,
			tell: !ol
				? L(
						`That offer names no level, only ${ask}, and ${ok ? 'he has them: ' + Y : 'he has ' + Y}. What backs him:`,
						`Esa oferta no dice nivel, solo ${ask}, y él ${ok ? 'los tiene' : 'tiene'}: ${Y}. Lo que lo respalda:`,
					)
				: ol === 'junior'
					? L(`The offer asks for ${ask}, and he is past that. What he brings:`, `La oferta pide ${ask}, y él ya ha pasado por ahí. Lo que trae:`)
					: ok
						? L(
								`For that offer, ${ask}: ${y ? 'he has the years' : 'worth a conversation'}. This is what backs it:`,
								`Para esa oferta, ${ask}: ${y ? 'los años los tiene' : 'da para hablarlo'}. Esto lo respalda:`,
							)
						: L(
								`That offer asks for ${ask}. He has ${Y}, so on years alone he falls short. What argues for him:`,
								`Esa oferta pide ${ask}. Él tiene ${Y}, así que solo por años no llega. Lo que juega a su favor:`,
							),
			end:
				ol === 'senior'
					? L(
							"No company has given him the word Senior yet. If you go by the word, it's a no; if you go by what he has carried, interview him.",
							'Ninguna empresa le ha puesto todavía la palabra Senior. Si te guías por la palabra, no; si te guías por lo que ha llevado, entrevístale.',
						)
					: null,
			next: () => [
				L('should I interview him?', '¿le entrevisto?'),
				L('what is missing?', '¿qué le falta?'),
				L('how do I contact him?', '¿cómo le contacto?'),
			],
		};
	}
	return {
		...base,
		tell:
			J && !S
				? L(
						'No, he is past junior. Junior was the name of his job at Nextpyme, in 2024. Since then:',
						'No, junior ya no. Lo ponía su puesto en Nextpyme, en 2024. Desde entonces:',
					)
				: L(
						'By years, many companies would say mid-level. By what he has been responsible for, he has a case for senior. What you’d weigh:',
						'Por años, muchas empresas dirían nivel medio. Por lo que ha tenido a su cargo, tiene argumentos para senior. Lo que pesa:',
					),
		end:
			J && !S
				? L(
						'By years, many companies would say mid-level. By what he has been responsible for, he has a case for senior. If you have an offer, paste it and I measure him against that.',
						'Por años, muchas empresas dirían nivel medio. Por lo que ha tenido a su cargo, tiene argumentos para senior. Si tienes una oferta, pégala y lo mido contra ella.',
					)
				: L('If you have an offer, paste it and I measure him against that.', 'Si tienes una oferta, pégala y lo mido contra ella.'),
		next: () => [
			L('match a job offer', 'analiza una oferta'),
			L('has he led a team?', '¿ha liderado un equipo?'),
			L('how long with Python?', '¿cuánto tiempo con Python?'),
		],
	};
};

Object.assign(late, { LEVEL });
