import { evidence } from '../knowledge/evidence.js';
import { KB, by, norm } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { vary } from '../memory.js';
import { stackPlan } from '../plans/basics.js';
import { lackPlan } from './context.js';
import { late } from '../late.js';
import { THEME } from '../../page/theme.js';
import { state } from '../state.js';

/* ---- facts from the repositories, side by side ---- */
let lastList = [];
let lastListAge = 0;
let MYNAME = '',
	askedTech = [],
	askedJobs = [];
export const noteWith = (r, c) => {
	if (r?.again) return;
	const nm = c.named.filter(d => d.type !== 'fact');
	if (nm.length > 1) {
		lastList = nm;
		lastListAge = 0;
		return;
	}
	if (!r) return;
	const t =
			' ' +
			[r.tell || '', ...(r.points || []), ...(r.rows || []).map(x => (Array.isArray(x) ? x.slice(1).join(' ') : x))]
				.flat(3)
				.filter(x => typeof x === 'string')
				.join(' ') +
			' ',
		K = KB.filter(d => d.type !== 'fact'),
		m = K.map(d => [t.indexOf(d.name.replace(/ TCG$/, '')), d])
			.filter(x => x[0] >= 0)
			.sort((a, b) => a[0] - b[0])
			.map(x => x[1]),
		g = (r.chips || r.go || []).filter(d => d && d.name);
	const nw = m.length > 1 && !/^r22-short/.test(r.k || '') ? m : g.length > 1 ? g : null;
	if (nw && !(nw.length < 4 && /^r22/.test(r.k || ''))) {
		lastList = nw;
		lastListAge = 0;
	} else if (++lastListAge > 3) lastList = [];
};
const ROLE_FITS = [
	[
		/data (?:engineer\w*|scien\w*|analyst\w*)|machine learning|\bml\b|cientific\w* de datos|ingenier\w+ de datos|analista de datos/,
		'data',
		'datos',
		'He has Python and a lot of PostgreSQL, and no data pipelines or model training to show.',
		'Tiene Python y mucho PostgreSQL, y nada de pipelines de datos ni de entrenar modelos que enseñar.',
		0,
	],
	[
		/dev ?ops|\bsre\b|platform engineer|cloud engineer|infrastructure/,
		'DevOps',
		'DevOps',
		'Halfway. Docker, AWS, Terraform and GitHub Actions are part of his job at Smith.ai, but as a developer who ships, not as the person on call for the platform. No Kubernetes.',
		'A medias. Docker, AWS, Terraform y GitHub Actions son parte de su trabajo en Smith.ai, pero como desarrollador que despliega, no como responsable de la plataforma. Kubernetes, no.',
		1,
	],
	[
		/mobile|android|\bios\b|movil\w*/,
		'mobile',
		'móvil',
		'Partly. Fulla is a native Android app in Kotlin and Rumio has a React Native client. All of it is his own work, none of it in a job, and no Swift.',
		'En parte. Fulla es una app nativa de Android en Kotlin y Rumio tiene un cliente en React Native. Todo es suyo, nada en un trabajo, y Swift no hay.',
		1,
	],
	[
		/\bqa\b|tester|test engineer|quality assurance/,
		'QA',
		'QA',
		'Not as a job title. He writes his own tests and reviews code at Smith.ai, but he’d be a developer who tests, not a tester.',
		'Como puesto, no. Escribe sus tests y revisa código en Smith.ai, pero sería un desarrollador que prueba, no un tester.',
		0,
	],
	[
		/designer|\bux\b|\bui\b|disenador\w*/,
		'design',
		'diseño',
		'No design job in his notes. He designs his own projects, and this page is one of them, so judge with your eyes.',
		'No hay ningún puesto de diseño en sus notas. Diseña sus proyectos, y esta página es uno, así que júzgalo con los ojos.',
		0,
	],
	[
		/manager|team lead|tech lead|\bcto\b|jefe|head of|\blider\b/,
		'management',
		'gestión',
		'Managing people isn’t on his CV. What is there: carrying a whole product as its only developer.',
		'Dirigir gente no sale en su CV. Lo que sí sale: llevar un producto entero como único desarrollador.',
		0,
	],
	[
		/security|seguridad|pentest\w*|cyber\w*|ciberseguridad/,
		'security',
		'seguridad',
		'Not yet. Security is one of the parts of the job he likes most and he wants to learn more, but he isn’t a specialist.',
		'Todavía no. La seguridad es de lo que más le gusta y quiere aprender más, pero no es especialista.',
		0,
	],
	[
		/game (?:dev\w*|programmer)|gameplay|unity|unreal|videojuegos/,
		'games',
		'videojuegos',
		'Alavera is a live game with its own rules engine, in Python and for the browser. No Unity and no Unreal.',
		'Alavera es un juego en directo con su propio motor de reglas, en Python y para el navegador. Ni Unity ni Unreal.',
		1,
	],
	[
		/full ?-?stack/,
		'full-stack',
		'full-stack',
		'Yes, that is his job now. Python and Django at the back, Vue and TypeScript in front, at Smith.ai. At TRIGO he did both halves alone, with React.',
		'Sí, es su trabajo ahora. Python y Django por detrás, Vue y TypeScript por delante, en Smith.ai. En TRIGO hizo las dos mitades él solo, con React.',
		2,
	],
	[
		/back ?-?end/,
		'backend',
		'backend',
		'Yes, it’s his home turf: Python, Django and PostgreSQL at Smith.ai and TRIGO, and the rules engine of Alavera.',
		'Sí, es su terreno: Python, Django y PostgreSQL en Smith.ai y TRIGO, y el motor de reglas de Alavera.',
		2,
	],
	[
		/front ?-?end/,
		'frontend',
		'frontend',
		'Yes, though he leans to the back. Vue and TypeScript at Smith.ai, React at TRIGO, Nextpyme and OXYGEN.',
		'Sí, aunque tira más a backend. Vue y TypeScript en Smith.ai, React en TRIGO, Nextpyme y OXYGEN.',
		2,
	],
];
/* two projects side by side. T: test files in the repository. try: can you open it today */
const PAIR_FACTS = {
	agentglass: {
		t: [3000, 'about 3,000 test files, run on every change', 'unos 3.000 archivos de test, y se pasan con cada cambio'],
		tr: ['yes, there is a live demo', 'sí, hay una demo en directo'],
		o: ['MIT', 'MIT'],
		s: [2026, 7],
		n: ['the one he uses every day', 'el que usa él todos los días'],
		k: 1,
	},
	alavera: {
		t: [226, '226 test suites, run on every change', '226 baterías de pruebas, y se pasan con cada cambio'],
		tr: ['not yet, it is private', 'todavía no, es privado'],
		o: 0,
		s: 0,
		n: ['the one he calls his most ambitious', 'el que llama su proyecto más ambicioso'],
		k: 1,
	},
	vecinal: {
		t: 0,
		tr: ['no, it is private', 'no, es privado'],
		o: 0,
		s: 0,
		n: ['the business one: fees, repairs, bookings', 'el de negocio: cuotas, averías, reservas'],
		k: 0.8,
	},
	rumio: {
		t: [48, 'about 50 test files, across backend, web and mobile', 'unos 50 archivos de test, entre backend, web y móvil'],
		tr: ['only by running the code', 'solo ejecutando el código'],
		o: ['public, no licence file', 'público, sin archivo de licencia'],
		s: [2026, 6],
		n: ['maps, a Django backend and two clients', 'mapas, un backend en Django y dos clientes'],
		k: 0.7,
	},
	rigset: {
		t: [138, 'about 140 test files', 'unos 140 archivos de test'],
		tr: ['yes, on Omarchy', 'sí, en Omarchy'],
		o: ['MIT', 'MIT'],
		s: [2026, 12],
		n: ['the newest, and it talks to real hardware', 'el más nuevo, y habla con hardware de verdad'],
		k: 0.6,
	},
	fulla: {
		t: [59, 'about 60 test files', 'unos 60 archivos de test'],
		tr: ['yes, on Android', 'sí, en Android'],
		o: ['GPL-3.0', 'GPL-3.0'],
		s: [2026, 9],
		n: ['the one with people using it on real phones', 'el que ya se usa en móviles de verdad'],
		k: 0.7,
	},
	solfa: {
		t: [34, 'about 35 test files', 'unos 35 archivos de test'],
		tr: ['yes, on Omarchy', 'sí, en Omarchy'],
		o: ['MIT', 'MIT'],
		s: [2026, 9],
		n: ['music without leaving the keyboard', 'música sin soltar el teclado'],
		k: 0.5,
	},
	swapkin: {
		t: [5, '5 test files', '5 archivos de test'],
		tr: ['yes, on Omarchy', 'sí, en Omarchy'],
		o: ['MIT', 'MIT'],
		s: [2026, 9],
		n: ['the small one: one job, done with one key', 'el pequeño: hace una cosa y con una tecla'],
		k: 0.3,
	},
	pawcook: {
		t: [13, '13 test files', '13 archivos de test'],
		tr: ['yes, in the browser', 'sí, en el navegador'],
		o: ['MIT', 'MIT'],
		s: [2026, 5],
		n: ['the oldest of the public ones', 'el más antiguo de los públicos'],
		k: 0.5,
	},
};
const monthNames = es =>
	es
		? ['', 'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
		: ['', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const SIDE_BY_SIDE = c => {
	const n =
			' ' +
			norm(c.text)
				.replace(/[’']/g, '')
				.replace(/[^a-z0-9ñ+#% ]/g, ' ')
				.replace(/ +/g, ' ')
				.trim() +
			' ',
		k = n.split(' ').length - 2,
		t = r => r.test(n),
		bare = !c.named.length;
	if (k > 22) return null;
	const say = (id, en, es_, next, o = {}) => ({
			k: 'r22-' + id,
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: [].concat(L(en, es_)),
			next: () => next.map(p => L(...p.split('||'))),
			...o,
		}),
		go = (a, b) =>
			norm(L(a, b))
				.replace(/[^a-z0-9ñ ]/g, '')
				.trim() === n.trim()
				? null
				: { again: L(a, b), keep: 1 },
		M = 'match a job offer||analiza una oferta';
	const prev = norm(state.lastQ || ''),
		PT = c.named.find(d => d.type === 'project') || (k < 12 && bare && state.topic?.type === 'project' ? state.topic : null),
		pid = PT?.id,
		O = N => `open ${N}||abre ${N}`;
	/* facts read from the public repositories */
	if (
		k < 18 &&
		pid === 'rumio' &&
		t(/ (?:difficult\w*|dificultad\w*|dificil\w*|hard|grade|graded|rates?|slope|pendiente) /) &&
		t(/ (?:how|como|calcul\w*|work\w*|decid\w*|know\w*|sabe|compute\w*|measure\w*|mide) /)
	)
		return say(
			'diff',
			[
				'Two numbers from the GPX: metres climbed and average slope. Each one gives a level, and the harder of the two wins. So a short, brutal ramp is never called easy.',
				'Under 200 m of climb and 5% is easy. Over 1,200 m or 20% is very hard.',
			],
			[
				'Dos números del GPX: metros de subida y pendiente media. Cada uno da un nivel y manda el más duro. Así, una rampa corta y brutal nunca sale como fácil.',
				'Menos de 200 m y de un 5 % es fácil. Más de 1.200 m o de un 20 %, muy difícil.',
			],
			['what can Rumio do?||¿qué hace Rumio?', O('Rumio')],
			{ topic: PT },
		);
	if (k < 18 && pid === 'pawcook' && t(/ (?:allerg\w*|alerg\w*|intoleran\w*) /))
		return say(
			'allergy',
			'You mark what your pet reacts to on its profile, and the planner leaves those ingredients out of every plan. It doesn’t replace a vet, and it says so itself.',
			'Marcas en su ficha a qué reacciona y el planificador deja esos ingredientes fuera de todos los planes. No sustituye al veterinario, y lo dice ella misma.',
			['what else can PawCook do?||¿qué más hace PawCook?', O('PawCook')],
			{ topic: PT },
		);
	if (k < 9 && pid === 'pawcook' && bare && t(/ (?:chocolate|onions?|garlic|grapes?|cebolla|ajo|uvas?) /) && !t(/ (?:dogs?|perros?|cats?|gatos?) /)) {
		const f = / (chocolate|onions?|garlic|grapes?|cebolla|ajo|uvas?) /.exec(n)[1];
		return { again: L('can a dog eat ' + f + '?', '¿un perro puede comer ' + f + '?'), keep: 1 };
	}
	if (k < 14 && pid === 'pawcook' && t(/ (?:toxic\w*|poison\w*|veneno\w*|peligros\w*|dangerous|safe|segur[oa]) /))
		return say(
			'toxic',
			'It warns about foods that are toxic for dogs and cats, and tells you how to cook the rest safely. For anything urgent, a vet and not a website.',
			'Avisa de los alimentos tóxicos para perros y gatos, y te dice cómo cocinar el resto sin riesgo. Si es urgente, un veterinario y no una web.',
			['how are the portions calculated?||¿cómo calcula las raciones?', O('PawCook')],
			{ topic: PT },
		);
	if (k < 14 && pid === 'pawcook' && t(/ (?:portions?|raciones|racion|cantidad\w*|amounts?|how much|calcul\w*|nutrition\w*|nutricion\w*) /))
		return say(
			'portion',
			'Against three published nutrition standards: AAFCO, NRC and FEDIAF. From there it works out the daily portion for each pet and plans the week.',
			'Con tres guías de nutrición publicadas: AAFCO, NRC y FEDIAF. A partir de ahí calcula la ración diaria de cada animal y organiza la semana.',
			['what if my dog has an allergy?||¿y si mi perro tiene alergia?', O('PawCook')],
			{ topic: PT },
		);
	if (
		(pid === 'contextdiet' || pid === 'context-diet' || /context ?diet/.test(n)) &&
		k < 14 &&
		t(/ (?:care|important|matter\w*|need|point|why|worth|importa|importar|necesito|por que) /) &&
		!t(/ (?:para q|para que|build|built|hizo|make|made) /)
	)
		return say(
			'diet',
			[
				'Because an agent mostly pays for re-reading. On his machine, 98% of a month of tokens was the conversation read again, turn after turn.',
				'context-diet sends the reading to cheaper helpers that throw it away afterwards, and shows you where the tokens went.',
			],
			[
				'Porque un agente gasta sobre todo en releer. En su máquina, el 98 % de los tokens de un mes fue la conversación leída otra vez, turno tras turno.',
				'context-diet manda la lectura a ayudantes más baratos que luego la tiran, y te enseña en qué se fueron los tokens.',
			],
			['open context-diet||abre context-diet', 'what is agentglass?||¿qué es agentglass?'],
			{ topic: PT || state.topic },
		);
	if (k < 14 && pid === 'agentglass' && t(/ (?:ssh|remote server|servidor remoto|headless|vps) /))
		return say(
			'ssh',
			'The desktop app wants a desktop. For a machine without a screen, the repository says to run it from source, with Bun and Python 3. I have nothing on using it across ssh, so check there first.',
			'La app de escritorio quiere un escritorio. Para una máquina sin pantalla, el repositorio dice que la ejecutes desde el código, con Bun y Python 3. De usarla por ssh no tengo nada, así que míralo allí antes.',
			[O('agentglass'), 'does it run on Windows?||¿funciona en Windows?'],
			{ topic: PT },
		);
	if (
		k < 14 &&
		pid === 'alavera' &&
		t(/ (?:try|play|test|probar|pruebo|probarlo|jugar|juego|juegar|download|descargar|descargo) /) &&
		t(/ (?:how|where|can|como|donde|puedo|quiero|se) /) &&
		!t(/ (?:either|both|ambos|cualquiera|tests|david|he|does|many|cuant\w*|pruebas|he tested|funciona) /)
	)
		return say(
			'try',
			'Not yet: it isn’t public and there is no release date. What you can do is watch the cover play a match, or ask him for a walkthrough.',
			'Todavía no: no es pública y no tiene fecha. Lo que sí puedes es ver la portada jugar una partida, o pedirle que te la enseñe.',
			['how does Alavera work?||¿cómo funciona Alavera?', 'how do I contact him?||¿cómo le contacto?'],
			{ topic: PT, go: [PT] },
		);
	if (k < 12 && pid === 'fulla' && t(/ (?:import|importar|importo|bank|banco|csv|excel) /))
		return say(
			'import',
			'Yes, from a file: CSV, OFX or QIF, from your bank or another app. Import the same file twice and nothing is doubled. It doesn’t connect to your bank by itself.',
			'Sí, con un archivo: CSV, OFX o QIF, de tu banco o de otra app. Si importas el mismo dos veces, no se duplica nada. No se conecta sola a tu banco.',
			['is my data safe?||¿mis datos están seguros?', O('Fulla')],
			{ topic: PT },
		);
	if (k < 14 && pid === 'rigset' && t(/ (?:safe|break|brick|damage|warranty|firmware|segur[oa]|romper|rompe|estropear|garantia|cargar\w*) /))
		return say(
			'rigsafe',
			'It never writes firmware. Before the first change it saves the settings your device had, reads back every write, and one button puts the originals back.',
			'Nunca escribe firmware. Antes del primer cambio guarda los ajustes que tenía tu dispositivo, comprueba cada escritura, y un botón devuelve los originales.',
			['which devices does Rigset support?||¿qué dispositivos soporta Rigset?', O('Rigset')],
			{ topic: PT },
		);
	if (
		k < 12 &&
		pid === 'alavera' &&
		t(/ (?:hearthstone|magic|pokemon|yugioh|yu gi oh|gwent|triple triad|marvel snap|chess|ajedrez|rules|reglas|how do you play|como se juega) /) &&
		!t(/ (?:engine|motor|python) /)
	)
		return say(
			'avrules',
			'Two people and a hand of cards, like the famous ones, but on a board. You place a card on a 5×5 grid, its edges meet the neighbours, and the higher number takes the card.',
			'Dos personas y una mano de cartas, como los famosos, pero con tablero. Pones una carta en una cuadrícula de 5×5, sus bordes tocan los de al lado y el número más alto se queda la carta.',
			['how does Alavera work?||¿cómo funciona Alavera?', 'is it public?||¿es pública?'],
			{ topic: PT },
		);
	if (
		k < 12 &&
		pid === 'alavera' &&
		t(/ (?:pay|p2w|money|monetis\w*|monetiz\w*|microtransactions?|micropagos?|pagar|dinero|gana dinero|loot|sobres) /)
	)
		return say(
			'p2w',
			'How it will make money isn’t in my notes: it isn’t out yet. What decides a match today is the board: two cards touch, and the higher edge wins.',
			'Cómo ganará dinero no está en mis notas: aún no ha salido. Lo que decide una partida hoy es el tablero: dos cartas se tocan y gana el lado más alto.',
			['how does Alavera work?||¿cómo funciona Alavera?', 'is it public?||¿es pública?'],
			{ topic: PT },
		);
	if (k < 9 && pid === 'fulla' && t(/ (?:who|quien|quienes|users?|usuarios|people|gente|real) /) && t(/ (?:uses?|using|usa|usan|usuarios|users?) /))
		return say(
			'fullawho',
			'Its README says it’s in daily use on real phones. How many, it doesn’t say, and it couldn’t know: the app collects nothing.',
			'Su README dice que se usa a diario en móviles de verdad. Cuántos, no lo dice, ni podría saberlo: la app no recoge nada.',
			['is my data safe?||¿mis datos están seguros?', O('Fulla')],
			{ topic: PT },
		);
	if (
		k < 14 &&
		pid === 'agentglass' &&
		t(
			/ (?:two people|several people|multiple users|multiplayer|my team|a team|teams?|equipo|varias personas|dos personas|compartir|share|shared|multi ?user) /,
		) &&
		!t(/ (?:he|his team|did) /)
	)
		return say(
			'aguser',
			'I find nothing about sharing it. It’s a desktop app for one person with many agents, not many people with one agent. The second pair of hands is your phone: it pairs with a code.',
			'De compartirlo no encuentro nada. Es una app de escritorio para una persona con muchos agentes, no para muchas personas con uno. La segunda mano es tu móvil: se empareja con un código.',
			['can I use it from my phone?||¿se puede usar desde el móvil?', O('agentglass')],
			{ topic: PT },
		);
	if (
		k < 12 &&
		PT?.type === 'project' &&
		t(
			/ (?:change|improve|improved|missing|next for|roadmap|regrets?|different|differently|cambiaria|mejoraria|mejorar|falta|le falta|haria distinto) /,
		) &&
		t(/ (?:he|would|what|que|whats|roadmap) /) &&
		!t(/ (?:account|theme|tema|from|than|makes|make|is|es) /)
	) {
		const pub = !/alavera|vecinal/.test(pid);
		return say(
			'change',
			`He hasn’t told me what he’d change in ${PT.name}.${pub ? ' The honest list is on GitHub, in its open issues.' : ' Its code is private, so that one is for him.'}`,
			`No me ha contado qué cambiaría de ${PT.name}.${pub ? ' La lista sincera está en GitHub, en sus issues abiertas.' : ' El código es privado, así que eso solo lo sabe él.'}`,
			[`how does ${PT.name} work?||¿cómo funciona ${PT.name}?`, pub ? O(PT.name) : 'how do I contact him?||¿cómo le contacto?'],
			{ topic: PT },
		);
	}
	if (k < 12 && bare && t(/ (?:last|latest|most recent|newest|ultimo|ultima|recent) /) && t(/ (?:commit|commits|push|pushed|activity|actividad) /))
		return say(
			'lastcommit',
			'My copy of his history is from December 2026, so the live answer is on his GitHub. In that copy, the newest project was Rigset, and the busiest was agentglass.',
			'Mi copia de su historial es de diciembre de 2026, así que la respuesta al día está en su GitHub. En esa copia, lo más nuevo era Rigset y lo que más se movía, agentglass.',
			['which project is the newest?||¿cuál es el proyecto más nuevo?', 'what is agentglass?||¿qué es agentglass?'],
			{ gate: [L('open github.com/SirAllap', 'abrir github.com/SirAllap'), 'https://github.com/SirAllap'] },
		);
	if (
		k < 8 &&
		/ (?:luna|perra|dog) /.test(' ' + prev.replace(/[^a-z0-9ñ ]/g, ' ') + ' ') &&
		t(/ (?:anos|old|age|edad) /) &&
		!t(/ (?:he|david|experience|experiencia|el) /)
	)
		return say(
			'lunaage',
			'Her age isn’t in my notes. Her hours are: all day, on David’s lap.',
			'Su edad no está en mis notas. Horario, eso sí: todo el día en las piernas de David.',
			['tell me more about Luna||cuéntame más de Luna', 'can I pet her?||¿la puedo acariciar?'],
			{ src: 'none' },
		);
	if (
		k < 12 &&
		t(/ (?:how (?:big|heavy|large)|size|weigh\w*|cuanto (?:pesa|ocupa)|megas?|mb|kb|kilobytes?|megabytes?) /) &&
		t(/ (?:page|site|website|web|portfolio|this|pagina|esto|esta) /) &&
		!t(/ (?:codebase|project|alavera|team) /)
	) {
		const R = performance.getEntriesByType('resource').concat(performance.getEntriesByType('navigation')),
			b = R.reduce((s, e) => s + (e.encodedBodySize || 0), 0) / 1048576;
		if (b > 0.2) {
			const m = b.toFixed(1);
			return say(
				'weight',
				`So far your browser has read ${m} MB, films included. The first screen is much less: the rest loads as you get near it, and my own brain only when you speak to me.`,
				`De momento tu navegador ha leído ${m.replace('.', ',')} MB, con vídeos y todo. La primera pantalla es mucho menos: el resto se carga según te acercas, y mi cerebro solo cuando me hablas.`,
				['how was this site made?||¿cómo está hecha esta web?', 'how do you work?||¿cómo funcionas?'],
				{ src: 'none' },
			);
		}
	}
	if (
		k < 16 &&
		bare &&
		!late.OFF.last &&
		t(
			/ (?:weak\w*|flaws?|shortcoming\w*|struggles?|worst at|bad at|debilidad\w*|defectos?|flaquea|punto flaco|puntos? debil\w*|peor se le da|cojea) /,
		) &&
		!t(
			/ (?:strengths?|strong|fuertes?|virtudes?|your|tus?|agentglass|cv|page|web|pagina|project|proyecto|technolog\w*|tecnologia\w*|language|lenguaje|stack|three|tres|3) /,
		)
	)
		return say(
			'weak',
			[
				'What you won’t find in his work yet: Kubernetes, Azure and Go. When a project has asked for something new he has learned it: that’s how Kotlin and WebSockets arrived.',
				'And he likes meetings to have a clear goal.',
			],
			[
				'Lo que aún no sale en su trabajo: Kubernetes, Azure y Go. Cuando un proyecto le ha pedido algo nuevo, lo ha aprendido: así llegaron Kotlin y los WebSockets.',
				'Y le gusta que las reuniones tengan un objetivo claro.',
			],
			['and his strengths?||¿y sus puntos fuertes?', 'is he senior?||¿es senior?'],
		);
	if (
		k < 16 &&
		bare &&
		t(/ (?:queries|consultas|n ?1|n ?\+ ?1|n plus 1) /) &&
		!t(/ (?:sql|write|escrib\w*|optimi[sz]\w* queries in|index\w*|graphql|redis|media) /) &&
		state.lastK !== 'own-story'
	)
		return { again: L('tell me about a performance problem he solved', 'cuéntame un problema de rendimiento que resolvió'), keep: 1 };
	if (
		k < 14 &&
		bare &&
		t(/ (?:database|base de datos) (?:problem|issue|problema|story) | problema (?:de|con) la base de datos /) &&
		t(/ (?:how|como|solve\w*|fix\w*|arregl\w*|resolv\w*) /)
	)
		return { again: L('tell me about a performance problem he solved', 'cuéntame un problema de rendimiento que resolvió'), keep: 1 };
	if (
		k < 16 &&
		bare &&
		t(/ (?:availab\w*|disponible|open to (?:work|offers)|abierto a ofertas) /) &&
		t(/ (?:notice|preaviso|start date|when could he start) /)
	)
		return say(
			'availnotice',
			'He works at Smith.ai today, and start dates or notice aren’t in my notes. That one is his to answer: write to him.',
			'Hoy trabaja en Smith.ai, y ni fechas ni preavisos están en mis notas. Eso te lo contesta él: escríbele.',
			['what does he do at Smith.ai?||¿qué hace en Smith.ai?', 'does he take freelance work?||¿acepta encargos?'],
		);
	if (k < 14 && pid === 'agentglass' && t(/ (?:approv\w*|permissions?|gates?|aprobacion\w*|aprueb\w*|aprobar|permisos?) /))
		return say(
			'approve',
			'You choose which kinds of action need your yes. When an agent tries one, it stops, a red light goes up and you answer from the desk or the phone. The queue is saved to disk, so a crash doesn’t lose what was waiting.',
			'Tú eliges qué acciones necesitan tu sí. Cuando un agente intenta una, se para, se enciende un aviso rojo y contestas desde el escritorio o desde el móvil. La cola se guarda en disco, así que un fallo no pierde lo que esperaba.',
			['does it work on my phone?||¿funciona en el móvil?', O('agentglass')],
			{ topic: PT },
		);
	if (k < 14 && pid === 'agentglass' && t(/ (?:worktrees?|branch|branches|ramas?) /))
		return say(
			'worktree',
			'One per agent. A task or a GitHub issue becomes a worktree, a branch and an agent working in it, so several run at once without stepping on each other. It also copies the files git leaves out, like your local settings.',
			'Uno por agente. Una tarea o una issue de GitHub se convierte en un worktree, una rama y un agente trabajando en ella, así que van varios a la vez sin pisarse. También copia lo que git deja fuera, como tus ajustes locales.',
			['what can agentglass do?||¿qué hace agentglass?', O('agentglass')],
			{ topic: PT },
		);
	if (
		k < 14 &&
		bare &&
		t(/ (?:cv|curriculum|resume|curriculo) /) &&
		t(/ (?:mandar\w*|enviar\w*|pasar\w*|send|email|manda|envia|pasa|mail) /) &&
		!t(/ (?:mio|my|mi) /)
	)
		return go('open the cv', 'abre el cv');
	if (
		k < 12 &&
		t(/ (?:puesto|cargo|position|job title|role) /) &&
		t(/ (?:actual|actualmente|current|now|ahora|hoy) /) &&
		t(/ (?:desde cuando|since when|cuanto tiempo|how long) /)
	)
		return say(
			'nowrole',
			'Software Engineer at Smith.ai, since January 2026. Full-stack: Python and Django behind, TypeScript and Vue in front.',
			'Software Engineer en Smith.ai, desde enero de 2026. Full-stack: Python y Django por detrás, TypeScript y Vue por delante.',
			['what does he do there?||¿qué hace allí?', 'and before that?||¿y antes de eso?'],
			{ go: [by.smith], topic: by.smith },
		);
	if (
		k < 9 &&
		pid === 'rumio' &&
		bare &&
		t(/ (?:app|movil|mobile|phone|telefono|android) /) &&
		!t(/ (?:store|iphone|ios|play) /) &&
		t(/ (?:tiene|hay|has|have|is there|does|para|for|en|on) /)
	)
		return say(
			'rumioapp',
			'Yes, a client in React Native next to the web one. Both use the same API. You build it from the repository: I find no store link.',
			'Sí, un cliente en React Native al lado del de la web. Los dos usan la misma API. Se compila desde el repositorio: no encuentro enlace a ninguna tienda.',
			['how does it work?||¿cómo funciona?', O('Rumio')],
			{ topic: PT },
		);
	if (
		k < 11 &&
		c.tech.length === 1 &&
		c.named.length === 1 &&
		c.named[0].type === 'job' &&
		t(/^ (?:did|does|has|was|he|uso|usa|usaba|ha|y|and) /) &&
		t(/ (?:use\w*|uso|usa|usaba|usado|worked with) /)
	) {
		const d = c.named[0],
			T = c.tech[0],
			y = d.stack.includes(T),
			u = evidence(T)
				.filter(x => x !== d)
				.slice(0, 3)
				.map(x => x.name)
				.join(', ')
				.replace(/, ([^,]*)$/, L(' and ', ' y ') + '$1');
		return say(
			'techat',
			y
				? `Yes, ${T} was part of his work at ${d.name}.${u ? ` Also at ${u}.` : ''}`.replace('was', d.to ? 'was' : 'is')
				: `My notes on ${d.name} don’t list ${T}.${u ? ` You’ll find it in ${u}.` : ''}`,
			y
				? `Sí, ${T} ${d.to ? 'formaba' : 'forma'} parte de su trabajo en ${d.name}.${u ? ` También en ${u}.` : ''}`
				: `Mis notas de ${d.name} no incluyen ${T}.${u ? ` Está en ${u}.` : ''}`,
			['what did he do there?||¿qué hacía allí?', `how long with ${T}?||¿cuánto tiempo con ${T}?`],
			{ go: [d], topic: d },
		);
	}
	if (
		k < 9 &&
		t(/^ (?:hey |hi |hello |hola |there |oye |and |so )*(?:whats this|what is this|que es esto)(?: page| web| website| place)? $/) &&
		!prev
	)
		return say(
			'this',
			'David’s portfolio: his job, his projects and, at the bottom, how to reach him. I’m the guide. Ask me anything, or drag me around.',
			'El portfolio de David: su trabajo, sus proyectos y, al final, cómo escribirle. Yo soy el guía. Pregúntame lo que quieras o arrástrame por ahí.',
			['give me the tour||hazme un tour', 'who is he?||¿quién es?'],
		);
	if (
		k < 9 &&
		bare &&
		t(/^ (?:and |y |but |so )?(?:would|could|can|will|podria|puede|lo|seria) /) &&
		t(/ (?:learn|learn it|aprenderia|aprenderlo|aprender) /) &&
		!t(/ (?:want|wants|like to|quiere|gustaria) /)
	)
		return say(
			'learnit',
			'My notes don’t say, so this is me talking: he learned Kotlin, WebSockets and QML because a project needed them. Give him a reason and he usually turns up with a repository.',
			'Mis notas no lo dicen, así que hablo yo: aprendió Kotlin, WebSockets y QML porque un proyecto los pedía. Dale un motivo y suele aparecer con un repositorio.',
			['what does he want to learn?||¿qué quiere aprender?', 'what does he not know?||¿qué no sabe hacer?'],
		);
	if (k < 9 && bare && t(/ (?:de fiar|trustworthy|reliable|fiarme|confianza|trust him) /))
		return say(
			'trust',
			'You don’t have to take my word for it, and that’s the good part: his code is public, the dates are on LinkedIn, and I say so when I don’t know.',
			'No hace falta que te fíes de mí, y eso es lo bueno: su código es público, las fechas están en LinkedIn y, cuando no sé algo, lo digo.',
			['which projects are open source?||¿qué proyectos son open source?', 'what are his weak points?||¿y sus puntos débiles?'],
		);
	if (
		k < 24 &&
		t(/ (?:small|tiny|agency|startup|agencia|empresa|company|studio|estudio|team|equipo|need|necesit\w*|busc\w*) /) &&
		t(
			/ (?:(?:one|two|three|1|2|3|un|dos|tres|couple of) (?:days?|dias?) (?:a|per|por|a la|each) (?:week|semana)|few hours a week|unas horas a la semana|part time|media jornada) /,
		) &&
		!t(/ (?:did|was|fue|estuvo) /)
	)
		return say(
			'parttime',
			'No, I’m afraid: he works full-time at Smith.ai and doesn’t take jobs on the side. The one exception is something connected to his open source projects.',
			'Me temo que no: trabaja a jornada completa en Smith.ai y no coge encargos aparte. La única excepción es algo relacionado con sus proyectos open source.',
			['which projects are open source?||¿qué proyectos son open source?', 'how do I contact him?||¿cómo le contacto?'],
		);
	if (k < 13 && bare && t(/ (?:dockerfiles?|docker compose|compose file) /) && !t(/ (?:what is|que es|kubernetes|k8s) /))
		return say(
			'dockerfile',
			'Yes. Docker has been part of his work at TRIGO and now at Smith.ai, and Alavera runs in it too.',
			'Sí. Docker ha sido parte de su trabajo en TRIGO y ahora en Smith.ai, y Alavera también corre con él.',
			['how does he deploy?||¿cómo despliega?', 'what is Docker?||¿qué es Docker?'],
		);
	if (
		k < 22 &&
		(pid === 'agentglass' || c.named.some(d => d.id === 'agentglass')) &&
		t(/ (?:code|data|codigo|datos|privacy|privado|privacidad|telemetry|telemetria) /) &&
		t(
			/ (?:server|servidor|servidores|cloud|nube|sent|send|sends|leave|leaves|sale|salen|envia|envian|goes|go|safe|seguro|seguros|upload|uploads|stored|guarda|happens|pasa|see|collect\w*|sending|enviando|mandando|anywhere|phone home) /,
		)
	)
		return say(
			'agdata',
			[
				'It stays on your computer. agentglass runs there and keeps its records in a local file. Your agents still talk to their own providers, as they did before.',
				'Two things can leave, a webhook and the “explain” button, and both are off until you turn them on.',
			],
			[
				'Se queda en tu ordenador. agentglass corre ahí y guarda sus registros en un archivo local. Tus agentes siguen hablando con sus proveedores, como antes.',
				'Dos cosas pueden salir, un webhook y el botón «explain», y las dos vienen apagadas.',
			],
			['how does agentglass work?||¿cómo funciona agentglass?', 'can I see the code?||¿puedo ver el código?'],
			{ topic: by.agentglass },
		);
	if (
		k < 9 &&
		bare &&
		t(/ (?:help|helps|useful|ayuda|sirve|vale) /) &&
		t(/ (?:him|now|he|le|ahora) /) &&
		t(/ (?:that|does it|it|eso|esto|le) /) &&
		/recruit|clarity|switch|before programming|antes de programar|cambio/.test(state.lastK + ' ' + prev)
	)
		return say(
			'rechelp',
			'I’d say it shows. He has read job offers from the other side of the table, and he spent a year asking people what they do and listening to the answer. Not many developers have.',
			'Diría que se nota. Ha leído ofertas desde el otro lado de la mesa y pasó un año preguntando a la gente qué hace y escuchando la respuesta. No muchos desarrolladores pueden decirlo.',
			['how did he get into tech?||¿cómo llegó a la tecnología?', 'what is he like to work with?||¿qué tal es trabajar con él?'],
		);
	if (
		k < 9 &&
		bare &&
		t(/ (?:good|great|bueno|se le da|se le dan|llev\w*) /) &&
		t(/ (?:ppl|people|gente|personas|clients?|clientes) /) &&
		!t(/ (?:you|tu|users?) /)
	)
		return { again: L('is he a good communicator?', '¿es bueno comunicando?'), keep: 1 };
	if (k < 8 && bare && /websocket/.test(prev + state.lastK) && t(/ (?:where|donde|when|cuando) /) && t(/ (?:use|used|uso|usa|usado|utiliz\w*) /))
		return say(
			'wsuse',
			'In Alavera, for the live matches, and in PeekBeats before that, a class project for streaming music live, with Socket.IO.',
			'En Alavera, para las partidas en directo, y antes en PeekBeats, un proyecto de clase para emitir música en directo, con Socket.IO.',
			['how does Alavera work?||¿cómo funciona Alavera?', 'what is PeekBeats?||¿qué es PeekBeats?'],
			{ chips: [by.alavera] },
		);
	if (
		k < 6 &&
		bare &&
		/^ (?:and |y )?(?:before that|antes de eso|before|antes) $/.test(n) &&
		/since when|how long with|desde cuando|cuanto tiempo con|cuanto lleva con/.test(prev)
	)
		return { again: L('and before Smith?', '¿y antes de Smith?') };
	if (
		k < 8 &&
		!c.named.length &&
		t(/ (?:solve|solved|resolvio|resolver|soluciono|arreglo|fix|fixed|overcome|supero) /) &&
		/hardest|costo|dificil/.test(prev + state.lastK) &&
		pid === 'alavera'
	)
		return say(
			'avsolved',
			'By learning it while building it. What came out: the rules live apart, in plain Python, matches run over WebSockets, and 226 test suites run on every change. He leaned on AI along the way, and says so.',
			'Aprendiéndolo mientras lo construía. Lo que salió: las reglas viven aparte, en Python puro, las partidas van por WebSockets, y 226 baterías de pruebas corren con cada cambio. Se apoyó en la IA por el camino, y lo dice.',
			['how does Alavera work?||¿cómo funciona Alavera?', 'what is a WebSocket?||¿qué es un WebSocket?'],
			{ topic: PT },
		);
	if (
		k < 7 &&
		pid &&
		PT &&
		t(/ (?:en uso|in use|se usa|la usa alguien|lo usa alguien|usuarios|anyone use|anybody use|being used|live|en produccion|in production) /) &&
		/^(?:vecinal|alavera)$/.test(pid)
	)
		return say(
			'inuse',
			pid === 'alavera'
				? 'Not yet. It’s private and has no release date.'
				: 'Not in public. It’s private for now, and my notes don’t say who has tried it.',
			pid === 'alavera'
				? 'Todavía no. Es privada y no tiene fecha de salida.'
				: 'En público, no. De momento es privada, y mis notas no dicen quién la ha probado.',
			[`how does ${PT.name} work?||¿cómo funciona ${PT.name}?`, 'what can I try now?||¿qué puedo probar ahora?'],
			{ topic: PT },
		);
	if (
		k < 10 &&
		t(/ (?:get used|used to it|acostumbrarse|acostumbro|acostumbrar|adaptarse|learn it|aprenderlo) /) &&
		/keyboard|teclado/.test(prev + state.lastK)
	)
		return say(
			'kbused',
			'He hasn’t told me. Six layers and letters in a new place: I’d count it in weeks, but that’s my guess, not his.',
			'No me lo ha contado. Seis capas y las letras en otro sitio: yo lo contaría en semanas, pero eso es cosa mía, no suya.',
			['why no letters on the keys?||¿por qué las teclas no tienen letras?', 'show the mouse layer||enseña la capa del ratón'],
		);
	{
		const m =
			/^(?:hi|hello|hey|hola|buenas|good (?:morning|afternoon|evening)|buenos d[ií]as|buenas tardes)?[,.! ]*(?:i'?m|i am|this is|my name is|soy|me llamo) ([\p{Lu}][\p{L}'’-]+)(?: [\p{Lu}][\p{L}'’-]+)?,? (?:and i work |y trabajo )?(?:from|at|for|with|de|en|para) (.{2,60})$/u.exec(
				c.text.trim().replace(/[.!]+$/, ''),
			);
		if (m && !/\?/.test(c.text) && !late.OFF.is(c.text)) {
			state.guestName = m[1];
			const w = m[2].replace(/^(?:a|an|the|una|un|la|el) /i, '');
			return say(
				'visitor',
				`Hi ${m[1]}. Good to have ${/^[A-ZÁÉÍÓÚ]/.test(w) ? w : 'someone from ' + m[2]} here. Tell me what you work with, or paste a job offer, and I’ll check it against his work.`,
				`Hola, ${m[1]}. Dime con qué trabajáis, o pega una oferta, y lo comparo con lo suyo.`,
				[M, 'what does he do at Smith.ai?||¿qué hace en Smith.ai?'],
				{ src: 'none' },
			);
		}
	}
	if (
		k < 18 &&
		c.tech.length &&
		t(/^ (?:and |y |ok |well |bueno |pues )*(?:we|our|my|nosotros|nuestro|nuestra|mi|aqui|usamos|trabajamos|tiramos|in my|en mi|here) /) &&
		t(/ (?:use|using|work|run|stack|usamos|trabajamos|tiramos|usa|equipo|team|company|empresa|built|hecho) /) &&
		!/\?/.test(c.text) &&
		!late.OFF.is(c.text) &&
		!t(/ (?:he|need|looking|necesitamos|buscamos|hiring|problem|problema) /)
	) {
		const ys = c.tech.filter(x => evidence(x).length),
			no = c.tech.filter(x => !evidence(x).length),
			J = x =>
				evidence(x)
					.slice(0, 2)
					.map(d => d.name)
					.join(L(' and ', ' y '));
		askedTech = c.tech.slice();
		return say(
			'westack',
			[
				ys.length
					? (ys.length > 1 ? 'Then you share a lot. ' : 'Then you share something. ') + ys.map(x => `${x}: ${J(x)}`).join('. ') + '.'
					: 'Not his ground, then.',
				no.length ? `${no.join(' and ')}: not in his work.` : '',
			].filter(Boolean),
			[
				ys.length
					? (ys.length > 1 ? 'Entonces compartís bastante. ' : 'Entonces algo compartís. ') + ys.map(x => `${x}: ${J(x)}`).join('. ') + '.'
					: 'Entonces no es su terreno.',
				no.length ? `${no.join(' y ')}: no aparece en su trabajo.` : '',
			].filter(Boolean),
			['would he fit?||¿encajaría?', M],
		);
	}
	if (askedTech.length && !late.OFF.last && k < 8 && bare && t(/ (?:fit|fits|match|encaja|encajaria|suitable|serviria|valdria) /)) {
		const ys = askedTech.filter(x => evidence(x).length);
		return say(
			'wefit',
			ys.length === askedTech.length
				? `On the tools, yes: ${ys.join(' and ')} are in his work already. On timing, ask him. Paste the offer and I’ll be stricter.`
				: `Partly: ${ys.join(' and ') || 'none of it'} is in his work, ${askedTech.filter(x => !ys.includes(x)).join(' and ')} isn’t.`,
			ys.length === askedTech.length
				? `Por herramientas, sí: ${ys.join(' y ')} ya están en su trabajo. El momento, pregúntaselo a él. Pega la oferta y seré más estricto.`
				: `En parte: ${ys.join(' y ') || 'nada de eso'} está en su trabajo, y ${askedTech.filter(x => !ys.includes(x)).join(' y ')} no.`,
			[M, 'what would worry you?||¿qué te preocuparía?'],
		);
	}
	{
		const D24 = { smith: 0, trigo: 16, nextpyme: 7, oxygen: 7, self: 7, clarity: 12, reboot: 8 };
		if (
			k < 10 &&
			bare &&
			t(/ (?:longer|longest|mas tiempo|mas larg[oa]|duro mas|estuvo mas) /) &&
			t(/ (?:which|cual|where|donde|en cual) /) &&
			askedJobs.length > 1
		) {
			const P = askedJobs
				.slice(-2)
				.map(d => [d, D24[d.id] || 0])
				.sort((a, b) => b[1] - a[1]);
			if (P.every(x => x[1]))
				return P[0][1] === P[1][1]
					? say('joblong', `A tie: ${P[0][1]} months at each.`, `Empate: ${P[0][1]} meses en cada una.`, [
							'his longest job?||¿su trabajo más largo?',
							'and after that?||¿y después?',
						])
					: say(
							'joblong',
							`${P[0][0].name}: ${P[0][1]} months. ${P[1][0].name}: ${P[1][1]}.`,
							`${P[0][0].name}: ${P[0][1]} meses. ${P[1][0].name}: ${P[1][1]}.`,
							['his longest job?||¿su trabajo más largo?', 'and after that?||¿y después?'],
						);
		}
	}
	for (const d of c.named)
		if (d.type === 'job') {
			askedJobs = askedJobs.filter(x => x !== d);
			askedJobs.push(d);
		}
	if (k < 10 && pid === 'alavera' && t(/ (?:illustrat\w*|artwork|art|ilustracion\w*|dibuj\w*|artista|artist|drew|draws|drawings?) /))
		return say(
			'avart',
			'My notes don’t say who draws the cards, and that deserves a proper answer, so ask David. I can tell you about the engine under them.',
			'Mis notas no dicen quién dibuja las cartas, y eso merece una respuesta de verdad, así que pregúntaselo a David. Del motor que llevan debajo sí te hablo.',
			['how does Alavera work?||¿cómo funciona Alavera?', 'how do I contact him?||¿cómo le contacto?'],
			{ topic: PT },
		);
	if (
		k < 10 &&
		PT &&
		PT.type === 'project' &&
		(state.topic === PT || !bare) &&
		t(/ (?:who|quien) /) &&
		t(/ (?:design\w*|disen\w*|made|make|makes|hizo|hecho|built|build|creo|creado|behind|detras) /) &&
		!/peekbeats|localhost|oxygenshop/.test(pid || '') &&
		!t(/ (?:page|pagina|site|web|portfolio|you|te) /)
	)
		return say(
			'whomade',
			`David. ${PT.name} is his own project, and my notes name nobody else in it.`,
			`David. ${PT.name} es un proyecto suyo y mis notas no nombran a nadie más.`,
			[`how does ${PT.name} work?||¿cómo funciona ${PT.name}?`, 'why did he build it?||¿por qué lo hizo?'],
			{ topic: PT },
		);
	if (
		k < 11 &&
		pid === 'alavera' &&
		t(
			/ (?:alone|solo|sola|single player|solitario|against (?:the computer|an ai|ai|bots?)|contra (?:la maquina|la ia|un bot|el ordenador)|offline) /,
		) &&
		!t(/ (?:he|david|hizo|built|build|hecho|construyo) /)
	)
		return say(
			'avsolo',
			'Yes, against an AI, or live against another person. Not today, though: it isn’t public yet.',
			'Sí, contra una IA, o en directo contra otra persona. Pero hoy todavía no: aún no es pública.',
			['how does Alavera work?||¿cómo funciona Alavera?', 'when is it out?||¿cuándo sale?'],
			{ topic: PT },
		);
	if (
		k < 9 &&
		bare &&
		!late.OFF.last &&
		/like|likes|least|gusta|likejob|passion|own-/.test(state.lastK + ' ' + prev) &&
		t(/ (?:what would he change|que cambiaria|would he change) /)
	)
		return say(
			'changejob',
			'The meetings without a clear goal. It’s the only thing he has told me he doesn’t enjoy, and he says he doesn’t have many.',
			'Las reuniones sin un objetivo claro. Es lo único que me ha dicho que no disfruta, y dice que no tiene muchas.',
			['what does he do at Smith.ai?||¿qué hace en Smith.ai?', 'what does he want to learn?||¿qué quiere aprender?'],
		);
	if (k < 14 && bare && t(/ (?:multi ?tenant|multitenant|multi ?tenancy|tenants?|multi ?inquilino|multiempresa) /))
		return say(
			'tenant',
			'Yes: Vecinal. Many residents’ communities live in one app, and each one only ever sees its own data.',
			'Sí: Vecinal. Muchas comunidades conviven en una sola aplicación, y cada una solo ve sus propios datos.',
			['how does Vecinal work?||¿cómo funciona Vecinal?', M],
			{ chips: [by.vecinal] },
		);
	if (
		k < 14 &&
		t(/ (?:pull requests?|prs?|commits?|code sample|muestra de codigo) /) &&
		t(/ (?:see|show|look|can i|ver|ensena\w*|puedo|mirar|read|sample|muestra) /) &&
		!t(/ (?:review|agentglass show|last|latest|ultimo) /) &&
		bare
	)
		return say(
			'seepr',
			'Pick a repository on his GitHub and open its history: every change is there, with its message. agentglass is the busiest, and Fulla is the quickest to read.',
			'Elige un repositorio en su GitHub y abre el historial: está cada cambio, con su mensaje. agentglass es el que más se mueve y Fulla el más rápido de leer.',
			['which projects are open source?||¿qué proyectos son open source?', 'does he write tests?||¿escribe tests?'],
			{ gate: [L('open github.com/SirAllap', 'abrir github.com/SirAllap'), 'https://github.com/SirAllap'] },
		);
	if (k < 7 && t(/ (?:linkdin|linkedn|linkdn|linkedi|linkein|linkendin|lindkedin|linkin|likedin|linkeding) /))
		return { again: L('his linkedin?', '¿su linkedin?'), keep: 1 };
	if (k < 13 && bare && t(/ (?:how many|cuantos) /) && t(/ (?:projects?|proyectos) /) && t(/ (?:this year|2026|este ano|ultimo ano) /))
		return say(
			'thisyear',
			'Eight went public in 2026, counting from their first public commit: PawCook in May, Rumio in June, agentglass in July, four more in September and Rigset in December.',
			'En 2026 se hicieron públicos ocho, por su primer commit público: PawCook en mayo, Rumio en junio, agentglass en julio, cuatro más en septiembre y Rigset en diciembre.',
			['which is the newest?||¿cuál es el más nuevo?', 'what can I try now?||¿qué puedo probar ahora?'],
		);
	if (
		k < 13 &&
		t(/ (?:three|3|tres|some|unas|algunas|five|cinco|2|two|dos) (?:good |buenas )?(?:questions|preguntas) /) &&
		t(/ (?:ask|preguntar\w*|hacerle|interview|entrevista|him|le) /)
	)
		return say(
			'ask3',
			['Three that the page can’t answer:'],
			['Tres que esta página no puede contestar:'],
			['what are his weak points?||¿y sus puntos débiles?', M],
			{
				points: [
					L(
						'At TRIGO he was the only developer. What did he do when he was stuck?',
						'En TRIGO era el único desarrollador. ¿Qué hacía cuando se atascaba?',
					),
					L(
						'Alavera is live. How do two players see the same card at the same moment?',
						'Alavera es en directo. ¿Cómo ven dos jugadores la misma carta a la vez?',
					),
					L(
						'He works with several coding agents at once. What has he had to throw away?',
						'Trabaja con varios agentes a la vez. ¿Qué ha tenido que tirar a la basura?',
					),
				],
			},
		);
	if (
		k < 12 &&
		bare &&
		t(
			/ (?:from|desde) (?:the )?(?:canarias|canary islands|las palmas|tenerife|gran canaria|madrid|barcelona|valencia|malaga|portugal|lisbon|lisboa|london|londres|berlin|paris|mexico|argentina|abroad|el extranjero|otro pais|anywhere|cualquier sitio|cualquier parte) /,
		) &&
		t(/ (?:work|works|working|trabajar|trabaja|trabajaria) /) &&
		!t(/ (?:did|was|has|ha|trabajo en|you|busco|oferta|office|oficina) /)
	)
		return say(
			'wherework',
			'He works remotely today, from Seville. Doing it from somewhere else is technically the same job; whether he’d want to isn’t in my notes.',
			'Hoy trabaja en remoto, desde Sevilla. Hacerlo desde otro sitio sería técnicamente lo mismo; si le apetece, no lo dicen mis notas.',
			['would he move?||¿se mudaría?', 'what time is it there?||¿qué hora es allí?'],
		);
	if (k < 18 && t(/ (?:nosql|no sql) /))
		return say(
			'nosql',
			[
				'SQL is the bigger half. PostgreSQL at Smith.ai and TRIGO, 2 years and 4 months in all, and MySQL at Nextpyme and OXYGEN.',
				'NoSQL: MongoDB at OXYGEN for 7 months, and at the bootcamp before. Redis every day now, next to Postgres.',
			],
			[
				'SQL es la mitad grande. PostgreSQL en Smith.ai y TRIGO, 2 años y 4 meses en total, y MySQL en Nextpyme y OXYGEN.',
				'NoSQL: MongoDB en OXYGEN durante 7 meses, y antes en el bootcamp. Redis lo usa ahora, junto a Postgres.',
			],
			['has he designed one from scratch?||¿ha diseñado alguna desde cero?', M],
		);
	if (
		k < 14 &&
		bare &&
		t(/ (?:agents?|agentes) /) &&
		t(/ (?:organi[sz]\w*|coordina\w*|coordinate\w*|manage\w*|gestiona\w*|reparte|split\w*) /) &&
		!t(/ (?:you|tu|people|gente) /)
	)
		return say(
			'agorg',
			'One task, one branch, one agent. Each works in its own copy of the code, so they don’t step on each other. When one wants to do something delicate it stops and waits for his yes, and nothing goes in before he has read it.',
			'Una tarea, una rama, un agente. Cada uno trabaja en su propia copia del código, así que no se pisan. Si uno quiere hacer algo delicado, se para y espera su sí, y nada entra sin que él lo haya leído.',
			['what is agentglass?||¿qué es agentglass?', 'does he check what they write?||¿revisa lo que escriben?'],
		);
	if (
		k < 14 &&
		bare &&
		t(/ (?:ai|ia|agents?|agentes?|model|modelo) /) &&
		t(/ (?:wrong|mistakes?|breaks?|fails?|equivoca\w*|falla\w*|rompe|la lia|se inventa|hallucinat\w*) /) &&
		t(/ (?:he|what|does|que|hace|si|when|cuando|if) /) &&
		!t(/ (?:you|your|tu|eres) /)
	)
		return say(
			'aiwrong',
			'It doesn’t get in. He reads what comes back, the tests run on every change, and each agent works on its own branch, so a bad idea is thrown away without touching the rest.',
			'No entra. Él lee lo que vuelve, los tests corren con cada cambio y cada agente trabaja en su propia rama, así que una mala idea se tira sin tocar lo demás.',
			['how does he use AI?||¿cómo usa la IA?', 'how does agentglass work?||¿cómo funciona agentglass?'],
		);
	if (
		k < 9 &&
		t(/ (?:cookies?|tracking|trackers?|analytics|rastreadores|rgpd|gdpr) /) &&
		!t(/ (?:recipe|receta|eat|comer|bake|agentglass|fulla) /) &&
		!c.named.some(d => d.type === 'project')
	)
		return say(
			'cookies',
			'The page counts visits with Google Analytics, which uses cookies. The chat is not part of it: what you type stays in this tab. In your own browser I only keep whether you prefer light or dark, and English or Spanish.',
			'La página cuenta las visitas con Google Analytics, que usa cookies. El chat no entra ahí: lo que escribes se queda en esta pestaña. En tu navegador solo guardo si prefieres claro u oscuro, y español o inglés.',
			['do you save what I write?||¿guardas lo que escribo?', 'how was this site made?||¿cómo está hecha esta web?'],
			{ src: 'none' },
		);
	if (k < 5 && t(/ (?:hazme reir|make me laugh|haz que me ria) /))
		return { again: L('tell me a programmer joke', 'cuéntame un chiste de programadores'), keep: 1 };
	if (
		late.OFF.last &&
		state.offerAge < 9 &&
		k < 13 &&
		t(/ (?:missing|lacks?|lacking|gaps?|falta|faltan|le falta|carencias?|red flags?|short of|not have|no tiene) /) &&
		!c.named.some(d => d.type === 'project') &&
		!t(/ (?:you|your|tu|te) /)
	)
		return lackPlan();
	if (
		k < 14 &&
		bare &&
		t(
			/ (?:not|shouldnt|dont|against|no|never|nunca) (?:i |we |to )?(?:deberia\w* |debo |habria que |tendria que )?(?:hire|hiring|contratar\w*|contrates?|contratemos|ficharle|ficharlo|fichar) /,
		) &&
		t(/ (?:why|should|por que|porque|deberia\w*) /) &&
		!t(/ (?:reasons?|razon\w*|motivos?|why not|por que no contrat\w+ a|looking|busca|offer|oferta) /)
	)
		return { again: L('reasons not to hire him', 'razones para no contratarle'), keep: 1 };
	if (
		k < 14 &&
		bare &&
		t(/ (?:system design|coding (?:interview|challenge)|live coding|whiteboard|leetcode|pizarra) /) &&
		!t(/ (?:when|cuando|availab\w*|ask him|preguntar\w*|prepare|you|tu) /)
	)
		return say(
			'sysdesign',
			[
				'He has the material for a system design one: Alavera, with its rules engine kept apart from the live matches.',
				'How he does on a whiteboard, I haven’t seen. You’d have to ask him.',
			],
			[
				'Para una de diseño de sistemas tiene material: Alavera, con el motor de reglas separado de las partidas en directo.',
				'Cómo se le da la pizarra, no lo he visto. Eso, a él.',
			],
			['what was the hardest part of Alavera?||¿qué fue lo más difícil de Alavera?', 'how does Alavera work?||¿cómo funciona Alavera?'],
		);
	if (
		k < 18 &&
		bare &&
		t(
			/ (?:conflicts?|disagree\w*|argument|clash|difficult (?:coworker|colleague|person|teammate)|conflictos?|desacuerdos?|discusion|discutio|bronca) /,
		) &&
		!t(/ (?:merge|git|you|tu) /)
	)
		return say(
			'conflict',
			'No story like that in my notes, and that’s one to hear in his own words. What I do have: code reviews at Smith.ai, pair programming at OXYGEN, and months working side by side with a CEO at Nextpyme.',
			'No tengo ninguna historia así en mis notas, y esa es mejor oírsela a él. Lo que sí tengo: revisiones de código en Smith.ai, programación en pareja en OXYGEN y meses trabajando codo con codo con un CEO en Nextpyme.',
			['what should I ask him in an interview?||¿qué le pregunto en una entrevista?', 'what is he like to work with?||¿qué tal es trabajar con él?'],
		);
	if (
		k < 12 &&
		bare &&
		t(/ (?:communicator|communicates?|communication|comunica|comunicarse|comunicacion|se explica) /) &&
		!t(/ (?:websocket\w*|between|entre|how do i|you) /)
	)
		return say(
			'comms',
			'Judge by this: he worked straight with a CEO at Nextpyme, had a stand-up every day at TRIGO, and was a recruiter first, so talking to people was the job. Spanish is his first language, and he works in English.',
			'Júzgalo por esto: trató directamente con un CEO en Nextpyme, tuvo daily cada día en TRIGO y antes fue recruiter, así que hablar con gente era el trabajo. Es hispanohablante y trabaja en inglés.',
			['how good is his English?||¿qué tal su inglés?', 'what is he like to work with?||¿qué tal es trabajar con él?'],
		);
	{
		const PQ = lastList.filter(d => d.type === 'project' && PAIR_FACTS[d.id]),
			two = c.named.filter(d => d.type !== 'fact');
		if (
			two.length === 2 &&
			k < 16 &&
			two.every(d => PAIR_FACTS[d.id]) &&
			!c.tech.length &&
			t(/ (?:vs|versus|compare|compara|comparar|comparame|comparalos|difference|differences|diferencia|diferencias) /)
		) {
			const [a, b] = two,
				A = PAIR_FACTS[a.id],
				B = PAIR_FACTS[b.id],
				i = L(0, 1),
				both = a.stack.filter(x => b.stack.includes(x) && !/^(?:Linux|Git)$/.test(x)),
				nm = d => d.name.replace(/ TCG$/, ''),
				row = (h, g) => [1, h, `${nm(a)}: ${g(A)}. ${nm(b)}: ${g(B)}.`];
			return {
				k: 'pair24',
				keep: 1,
				topic: a,
				src: 'cv',
				tell: [L(`${nm(a)} is ${A.n[0]}. ${nm(b)} is ${B.n[0]}.`, `${nm(a)} es ${A.n[1]}. ${nm(b)} es ${B.n[1]}.`)],
				rows: [
					row(L('Try it today', 'Probarlo hoy'), x => x.tr[i]),
					row(L('Tests', 'Tests'), x => (x.t ? x.t[i + 1] : L('not in my notes', 'no está en mis notas'))),
					row(L('Code', 'Código'), x => (x.o ? x.o[i] : L('private', 'privado'))),
					[1, L('In common', 'En común'), both.length ? both.join(', ') : L('no technology', 'ninguna tecnología')],
				],
				chips: [a, b],
				next: () => [
					L('which one is harder?', '¿cuál es más difícil?'),
					L(`how does ${nm(a)} work?`, `¿cómo funciona ${nm(a)}?`),
					L(`how does ${nm(b)} work?`, `¿cómo funciona ${nm(b)}?`),
				],
			};
		}
		if (
			PQ.length > 1 &&
			PQ.length < 4 &&
			(bare || c.named.every(d => d.type === 'fact' || (d.id === 'clarity' && t(/ (?:recruiter|reclutador\w*) /)))) &&
			k < 13 &&
			(t(/ (?:which|cual|cuales|who has|quien tiene) /) ||
				/^ (?:and |y )?(?:can i|puedo) (?:try|use|play|probar|usar|jugar) (?:either|both|alguno|alguna|ambos|los dos|cualquiera) /.test(n)) &&
			!t(/ (?:job|trabajo|company|empresa|projects|proyectos|se le da|is he|he is) /)
		) {
			const i = L(0, 1),
				nm = d => d.name.replace(/ TCG$/, ''),
				P = PQ.map(d => [d, PAIR_FACTS[d.id]]),
				list = f => P.map(([d, x]) => `${nm(d)}: ${f(x)}.`).join(' '),
				nx = [`how does ${nm(PQ[0])} work?||¿cómo funciona ${nm(PQ[0])}?`, `how does ${nm(PQ[1])} work?||¿cómo funciona ${nm(PQ[1])}?`],
				T = (id, en, es_) => {
					lastListAge = 0;
					return say(id, en, es_, nx, { chips: PQ });
				};
			if (t(/ (?:tests?|tested|pruebas|probado) /)) {
				const w = P.filter(x => x[1].t).sort((a, b) => b[1].t[0] - a[1].t[0]),
					o24 = [...w, ...P.filter(x => !w.includes(x))],
					l0 = o24
						.map(
							([d, x], j) =>
								`${nm(d)}${j ? '' : L(' has more', ' tiene más')}: ${x.t ? x.t[i + 1] : L('nothing about it in my notes', 'no lo dicen mis notas')}.`,
						)
						.join(' ');
				if (w.length) return T('pairtest', l0, l0);
			}
			if (t(/ (?:older|oldest|newer|newest|first|before|antiguo|antiguos|nuevo|viejo|primero|antes|reciente) /)) {
				const w = P.filter(x => x[1].s);
				if (w.length === P.length) {
					const o = [...w].sort((a, b) => a[1].s[1] - b[1].s[1]),
						l = o.map(([d, x]) => `${nm(d)}, ${monthNames(state.es)[x.s[1]]} ${L('', 'de ')}${x.s[0]}`).join('. ');
					return T('pairage', `By their first public commit: ${l}.`, `Por su primer commit público: ${l}.`);
				}
				{
					const no = P.filter(x => !x[1].s).map(x => nm(x[0])),
						da = w
							.map(([d, x]) =>
								L(
									`${nm(d)} went public in ${monthNames(0)[x.s[1]]} ${x.s[0]}. `,
									`${nm(d)} se hizo público en ${monthNames(1)[x.s[1]]} de ${x.s[0]}. `,
								),
							)
							.join('');
					return T(
						'pairage',
						`${da}${no.join(' and ')} ${no.length > 1 ? 'are' : 'is'} private and I have no start date, so I can’t order them.`,
						`${da}${no.join(' y ')} ${no.length > 1 ? 'son privados' : 'es privado'} y no tengo fecha de inicio, así que no los puedo ordenar.`,
					);
				}
			}
			if (t(/ (?:bigger|biggest|larger|largest|grande|grandes|lines|lineas|codigo tiene mas|size) /)) {
				const al = P.find(x => x[0].id === 'alavera'),
					o = P.filter(x => x !== al).map(x => nm(x[0]));
				return al
					? T(
							'pairbig',
							`Alavera. He calls it his most ambitious, and it runs to about 140,000 lines. My notes don’t count the lines of ${o.join(' or ')}.`,
							`Alavera. Lo llama su proyecto más ambicioso y tiene unas 140.000 líneas. Las de ${o.join(' o ')} no están contadas en mis notas.`,
						)
					: T(
							'pairbig',
							`My notes don’t count lines for either. What I can compare is tests. ${list(x => (x.t ? x.t[1] : 'nothing in my notes'))}`,
							`Mis notas no cuentan las líneas de ninguno. Lo que sí puedo comparar son los tests. ${list(x => (x.t ? x.t[2] : 'nada en mis notas'))}`,
						);
			}
			if (t(/ (?:open source|public|publico|codigo abierto|licen[cs]e|licencia|free|gratis|source) /))
				return T(
					'pairsrc',
					list(x => (x.o ? L('public code, ', 'código público, ') + x.o[i].replace(/^(?:public|público), /, '') : L('private', 'privado'))),
					list(x => (x.o ? 'código público, ' + x.o[i].replace(/^(?:public|público), /, '') : 'privado')),
				);
			if (t(/ (?:try|use today|use now|can i use|install|download|probar|usar|instalar|descargar|disponible|play) /) && !t(/ (?:he|does he|usa el) /))
				return T(
					'pairtry',
					list(x => x.tr[i]),
					list(x => x.tr[i]),
				);
			if (
				t(
					/ (?:recruiter|show|ensenar\w*|ensenarias|impress\w*|recommend|recomiend\w*|start with|empiezo|empezar|best|better|mejor|prefer|important) /,
				) &&
				!t(/ (?:he|david|el) (?:prefer|like|proud)/)
			) {
				const w = [...P].sort((a, b) => b[1].k - a[1].k),
					y = P.find(x => /^(?:yes|sí)/.test(x[1].tr[i])) || w[0];
				return T(
					'pairbest',
					`${nm(y[0])} first: ${/^yes/.test(y[1].tr[0]) ? 'you can open it and judge' : 'it is the one with most to show'}. ${P.filter(x => x !== y)
						.map(x => `${nm(x[0])} is ${x[1].n[0]}`)
						.join('. ')}.`,
					`${nm(y[0])} primero: ${/^yes/.test(y[1].tr[0]) ? 'se puede abrir y juzgar' : 'es el que más tiene que enseñar'}. ${P.filter(x => x !== y)
						.map(x => `${nm(x[0])} es ${x[1].n[1]}`)
						.join('. ')}.`,
				);
			}
		}
		if (PQ.length > 1 && PQ.length < 4 && !c.named.some(d => d.type !== 'fact') && k < 10 && c.tech.length === 1 && t(/ (?:which|cual|cuales) /)) {
			const T1 = c.tech[0],
				y = PQ.filter(d => d.stack.includes(T1)),
				nm = d => d.name.replace(/ TCG$/, '');
			lastListAge = 0;
			return say(
				'pairtech',
				y.length === PQ.length
					? `All of them: ${y.map(nm).join(' and ')} use ${T1}.`.replace('All of them', y.length === 2 ? 'Both' : 'All of them')
					: y.length
						? `${y.map(nm).join(' and ')}. ${PQ.filter(d => !y.includes(d))
								.map(nm)
								.join(' and ')} doesn’t.`
						: `Neither uses ${T1}.`,
				y.length === PQ.length
					? `${y.length === 2 ? 'Los dos' : 'Todos'}: ${y.map(nm).join(' y ')} usan ${T1}.`
					: y.length
						? `${y.map(nm).join(' y ')}. ${PQ.filter(d => !y.includes(d))
								.map(nm)
								.join(' y ')}, no.`
						: `Ninguno usa ${T1}.`,
				[`how does ${nm(PQ[0])} work?||¿cómo funciona ${nm(PQ[0])}?`, `how does ${nm(PQ[1])} work?||¿cómo funciona ${nm(PQ[1])}?`],
				{ chips: PQ },
			);
		}
	}
	{
		const J = c.named.find(d => d.type === 'job') || (k < 9 && bare && state.topic?.type === 'job' ? state.topic : null),
			R = {
				smith: [
					'Software Engineer',
					'since January 2026',
					'desde enero de 2026',
					'Full-stack on a cloud SaaS product: Python and Django behind, TypeScript and Vue in front',
					'Full-stack en un producto SaaS en la nube: Python y Django por detrás, TypeScript y Vue por delante',
					'',
				],
				trigo: [
					'Full-stack Developer',
					'September 2024 to December 2025',
					'de septiembre de 2024 a diciembre de 2025',
					'He was the only developer, so backend and frontend were both his',
					'Era el único desarrollador, así que el backend y el frontend eran suyos',
					'',
				],
				nextpyme: [
					'Junior Full-stack Developer',
					'February to August 2024',
					'de febrero a agosto de 2024',
					'He worked with the CEO to turn what clients needed into web apps',
					'Trabajaba con el CEO para convertir lo que pedían los clientes en apps web',
					'p',
				],
				oxygen: [
					'Full-stack Developer',
					'July 2023 to January 2024',
					'de julio de 2023 a enero de 2024',
					'Web apps built mobile-first, with code reviews and pair programming',
					'Apps web pensadas primero para el móvil, con revisiones de código y programación en pareja',
					'',
				],
				clarity: [
					'Talent Acquisition Associate',
					'April 2022 to March 2023',
					'de abril de 2022 a marzo de 2023',
					'He joined as a Junior Sourcer and moved up in October 2022',
					'Entró como Junior Sourcer y ascendió en octubre de 2022',
					'',
				],
			},
			key = J && Object.keys(R).find(x => norm(J.name).includes(x)),
			r = key && R[key];
		if (
			r &&
			k < 11 &&
			t(/ (?:role|position|job title|title|puesto|cargo|rol) /) &&
			!t(/ (?:now|current|actual|ahora|senior|compare|compara|match|encaja|this|este) /)
		)
			return say(
				'jobrole',
				[`${r[0]} at ${J.name}${r[5] ? ', part-time' : ''}, ${r[1]}. ${r[3]}.`],
				[`${r[0]} en ${J.name}${r[5] ? ', a media jornada' : ''}, ${r[2]}. ${r[4]}.`],
				['what did he do there?||¿qué hizo allí?', 'what did he use there?||¿qué usaba allí?'],
				{ topic: J },
			);
		if (r && k < 9 && t(/ (?:full ?time|part ?time|jornada|media jornada|tiempo completo) /))
			return r[5]
				? say(
						'jobpart',
						`Part-time. ${r[0]} at ${J.name}, on site in Seville, ${r[1]}.`,
						`A media jornada. ${r[0]} en ${J.name}, presencial en Sevilla, ${r[2]}.`,
						['what did he do there?||¿qué hizo allí?', 'and after that?||¿y después?'],
						{ topic: J },
					)
				: say(
						'jobfull',
						`My notes only call one job part-time, and that is Nextpyme. For ${J.name} they just say ${r[0]}, ${r[1]}.`,
						`Mis notas solo llaman media jornada a un puesto, el de Nextpyme. De ${J.name} dicen ${r[0]}, ${r[2]}.`,
						['what did he do there?||¿qué hizo allí?', 'his CV||su cv'],
						{ topic: J },
					);
	}
	if (k < 10 && bare && /own-story/.test(state.lastK || '') && t(/ (?:learn\w*|lesson\w*|aprendi\w*|leccion\w*|takeaway) /))
		return say(
			'lesson',
			'WebSockets, for a start. He began Alavera knowing little about them. The rest of the lesson he hasn’t written down.',
			'WebSockets, para empezar. Comenzó Alavera sabiendo poco de ellos. El resto de la lección no la dejó escrita.',
			['how does Alavera work?||¿cómo funciona Alavera?', 'what does he like most about the job?||¿qué es lo que más le gusta?'],
		);
	if (
		k < 10 &&
		pid === 'agentglass' &&
		t(/ (?:install\w*|instal\w*|set ?up|get it|download|descarg\w*) /) &&
		!t(/ (?:windows|mac|macos|linux|phone|movil|android) /)
	)
		return say(
			'aginstall',
			[
				'Linux: an AppImage or a .deb. Mac: a .dmg that isn’t signed, so the first launch needs one command, and the page gives it to you. Windows: there is a build, not confirmed on a real machine.',
				'You bring your own coding agent: it doesn’t include a model.',
			],
			[
				'Linux: un AppImage o un .deb. Mac: un .dmg sin firmar, así que la primera vez pide un comando, y la página te lo da. Windows: hay versión, sin confirmar en una máquina real.',
				'El agente de código lo pones tú: no trae ningún modelo.',
			],
			['is it free?||¿es gratis?', 'is my data safe?||¿mis datos están seguros?'],
			{
				topic: PT,
				gate: [L('open github.com/SirAllap/agentglass', 'abrir github.com/SirAllap/agentglass'), 'https://github.com/SirAllap/agentglass'],
			},
		);
	if (
		k < 10 &&
		!c.named.some(d => d.type !== 'fact') &&
		t(/ (?:keyboard|teclado) /) &&
		t(/ (?:why|por que|porque) /) &&
		t(/ (?:here|there|aqui|ahi|this page|esta pagina|page|web|pagina|site|big|grande) /)
	)
		return say(
			'kbwhy',
			'Because it’s the thing he touches most in a day. It’s his real layout, 56 keys and six layers, and you can press them: the layer buttons above change what each key does.',
			'Porque es lo que más toca en todo el día. Es su distribución de verdad, 56 teclas y seis capas, y se pueden pulsar: los botones de arriba cambian lo que hace cada una.',
			['show the mouse layer||enséñame la capa del ratón', 'why Miryoku?||¿por qué Miryoku?'],
		);
	if (
		k < 16 &&
		!late.OFF.is(c.text) &&
		t(/ (?:busco|buscamos|necesito|necesitamos|looking for|we need|i need|hiring|contratar) /) &&
		t(/ (?:desarrollador\w*|programador\w*|developer|engineer|ingenier\w*|dev) /) &&
		!t(/ (?:he|esta|is|busca|does|his|quien|who) /)
	) {
		const T = c.tech[0],
			u = T
				? evidence(T)
						.slice(0, 3)
						.map(x => x.name)
						.join(', ')
						.replace(/, ([^,]*)$/, L(' and ', ' y ') + '$1')
				: '';
		return say(
			'seekdev',
			[
				u ? `On paper he fits: ${T} is in his work at ${u}.` : 'He is a full-stack engineer: Python and Django behind, Vue or React in front.',
				'He works at Smith.ai today, so ask him about the timing. Freelance, only around his open source projects.',
			],
			[
				u
					? `Sobre el papel encaja: ${T} está en su trabajo en ${u}.`
					: 'Es ingeniero full-stack: Python y Django por detrás, Vue o React por delante.',
				'Hoy trabaja en Smith.ai, así que el momento háblalo con él. Como freelance, solo cosas de sus proyectos open source.',
			],
			[M, 'how do I contact him?||¿cómo le contacto?'],
		);
	}
	if (
		k < 8 &&
		bare &&
		t(
			/ (?:lunes|martes|miercoles|jueves|viernes|sabados?|domingos?|mondays?|tuesdays?|wednesdays?|thursdays?|fridays?|saturdays?|sundays?|weekends?|fines? de semana|finde) /,
		) &&
		t(/ (?:trabaja\w*|works?|working|curra) /)
	)
		return say(
			'days',
			'His timetable isn’t in my notes. His evenings are: his own projects, music and games, with Luna on his lap.',
			'Su horario no está en mis notas. Lo que hace fuera de él, sí: sus proyectos, música y juegos, con Luna en las piernas.',
			['what does he do for fun?||¿qué hace en su tiempo libre?', 'what time is it there?||¿qué hora es allí?'],
		);
	if (
		k < 12 &&
		t(/ (?:close|cierro|cerrar|cierre|closing) /) &&
		t(/ (?:tab|pestana|window|ventana|page|pagina|browser|navegador) /) &&
		t(/ (?:what|happens|if|que|pasa|si) /)
	)
		return say(
			'closetab',
			'I go with it. Nothing we said is sent anywhere, so there’s nothing left to delete. Open the page again and I start fresh, with the same notes.',
			'Me voy con ella. Nada de lo que hemos hablado sale de aquí, así que no queda nada que borrar. Si vuelves a abrir, empiezo de cero, con las mismas notas.',
			['do you save what I write?||¿guardas lo que escribo?', 'what can you do?||¿qué puedes hacer?'],
			{ src: 'none' },
		);
	if (k < 9 && t(/ (?:ola k ase|ola ke ase|hola k ase|ola que ase|ola q ase) /))
		return say(
			'olakase',
			'Vigilando un portfolio o k ase.',
			'Vigilando un portfolio, ¿o k ase?',
			['¿quién es?||¿quién es?', '¿qué puedes hacer?||¿qué puedes hacer?'],
			{ src: 'none' },
		);
	if (k < 8 && c.tech.length === 1 && t(/^ (?:q|que|k|ke) tal (?:se le da |lleva |va |con |el |de )*\S+(?: y tal)? $/))
		return go('how long with ' + c.tech[0], 'cuánto tiempo con ' + c.tech[0]);
	if (k < 9 && c.tech.length === 1 && t(/^ (?:how much|cuant[oa]) \S+(?: \S+)? (?:has|have|did|does|ha|tiene|sabe) /))
		return go('how long with ' + c.tech[0], 'cuánto tiempo con ' + c.tech[0]);
	if (
		k < 20 &&
		t(/ (?:resumen|summary|explica\w*|explain|cuentame|tell|describe) /) &&
		t(/ (?:jefe|jefa|boss|madre|mother|mom|padre|father|abuela|abuelo|grandma|grandmother|hr|rrhh|recursos humanos|ceo) /) &&
		t(
			/ (?:no (?:sabe|entiende|es)|sin (?:saber|idea|tecnicismos)|non ?technical|not technical|doesnt (?:know|understand)|isnt technical|plain|simple|sencillo) /,
		)
	)
		return say(
			'plainsum',
			[
				'David makes the programs companies use through the browser, both what you see and what runs behind it.',
				'Today he does that at Smith.ai, which answers phone calls for businesses. Before, he looked after one company’s whole product alone for 16 months.',
				'He lives in Seville, works remotely, speaks Spanish and English, and spends his free time building his own tools.',
			],
			[
				'David hace los programas que las empresas usan desde el navegador: lo que se ve y lo que funciona por detrás.',
				'Hoy lo hace en Smith.ai, que atiende las llamadas de otras empresas. Antes llevó él solo el producto entero de una empresa durante 16 meses.',
				'Vive en Sevilla, trabaja en remoto, habla español e inglés, y en su tiempo libre construye sus propias herramientas.',
			],
			['copy it||cópialo', 'why should I hire him?||¿por qué contratarle?'],
		);
	if (
		k < 16 &&
		bare &&
		t(/ (?:contract|contractor|contrato|gig|temporary|temporal|for \d+ months|por \d+ meses|\d+ month|side work|encargo) /) &&
		t(/ (?:he|would|david|haria|aceptaria|cogeria|acepta|take|consider) /) &&
		!t(/ (?:open source|did he|was|why|por que) /)
	)
		return say(
			'contract',
			'He works at Smith.ai. The one kind he’s open to is work around his open source projects.',
			'Trabaja en Smith.ai. Lo que sí acepta es algo relacionado con sus proyectos open source.',
			['which projects are open source?||¿qué proyectos son open source?', 'how do I contact him?||¿cómo le contacto?'],
		);
	if (k < 16 && bare && t(/ (?:one|a single|una|sola) (?:sentence|line|frase|linea) /) && t(/ (?:stack|tech|technologies|tecnologia\w*) /))
		return say(
			'stack1',
			'Python and Django behind, TypeScript with Vue or React in front, PostgreSQL underneath, Docker and AWS around it.',
			'Python y Django por detrás, TypeScript con Vue o React por delante, PostgreSQL debajo, y Docker y AWS alrededor.',
			['the whole list||¿qué stack usa?', 'how long with Python?||¿cuánto tiempo con Python?'],
		);
	if (
		k < 13 &&
		bare &&
		t(/ (?:improve|change|better|fix|mejoraria|cambiaria|mejorar|cambiar) /) &&
		t(/ (?:this|the|esta|la) (?:site|page|website|web|pagina|portfolio) /) &&
		t(/ (?:he|would|what|que) /) &&
		!t(/ (?:colou?r|theme|tema) /)
	)
		return say(
			'siteimprove',
			'He hasn’t told me, and I’m part of the site, so I’m not neutral. My own wish: a real language model’s vocabulary without the invoice. Yours goes to him by email.',
			'No me lo ha contado, y yo soy parte de la web, así que neutral no soy. Mi deseo: el vocabulario de un modelo de lenguaje sin su factura. El tuyo le llega por correo.',
			['how was this site made?||¿cómo está hecha esta web?', 'how do I contact him?||¿cómo le contacto?'],
			{ src: 'none' },
		);
	{
		const m =
			/^(?:ok(?:ay)?,? |vale,? )?(?:i(?:'|’)?(?:ll| will| am going to|m going to)? (?:call|name) you|your (?:new )?name is|you are now called|te (?:llamar[eé]|llamo|voy a llamar|bautizo)|(?:ahora )?te llamas|tu nombre es) ([\p{L}\d][\p{L}\d' -]{0,17})[.!]*$/iu.exec(
				c.text.trim(),
			);
		if (m && !/^(?:later|back|tomorrow|now|luego|mañana|por|al|si|a|the|un|una)\b/i.test(m[1])) {
			MYNAME = m[1].trim().replace(/^./, x => x.toUpperCase());
			return say(
				'named',
				`${MYNAME}. I’ll take it. It lasts as long as this tab does.`,
				`${MYNAME}. Me lo quedo. Dura lo que dure esta pestaña.`,
				['what’s your name?||¿cómo te llamas?', 'who is he?||¿quién es él?'],
				{ src: 'none' },
			);
		}
		if (MYNAME && k < 8 && t(/ (?:your name|tu nombre|te llamas|you called|are you named|call you) /))
			return say(
				'named2',
				`${MYNAME}, since you said so.`,
				`${MYNAME}, desde que lo dijiste tú.`,
				['do a flip||haz una voltereta', 'who is he?||¿quién es él?'],
				{ src: 'none' },
			);
	}
	if (
		k < 10 &&
		t(/ (?:mascot|mascota|cursor|bot|you|tu|your|thing|bicho) /) &&
		t(/ (?:named?|names?|nombre|llamas|llama|called) /) &&
		!t(/ (?:his|agentglass|fulla|rigset|project|proyecto|who named|call him|perr[oa]|dog|luna) /) &&
		!c.named.some(d => d.type !== 'fact')
	)
		return say(
			'myname',
			'No name. I’m the cursor of this page, and I answer to a click. If you give me one, I’ll keep it until you close the tab.',
			'No tengo nombre. Soy el cursor de esta página y respondo a un clic. Si me pones uno, me dura lo que tardes en cerrar la pestaña.',
			['do a flip||haz una voltereta', 'what can you do?||¿qué puedes hacer?'],
			{ src: 'none' },
		);
	if (
		k < 18 &&
		bare &&
		t(/ (?:recommend|recommendation|which (?:project|one)|for me|recomiendas?|recomiendame|que proyecto|cual|if i|si (?:me|tengo)) /)
	) {
		const F = [
				[
					/ (?:hik\w+|trek\w*|mountains?|running|cycling|bikes?|senderismo|montana|monte|correr|bici|rutas|trail) /,
					'rumio',
					'Rumio. You upload a route and it tells you the distance, the climb, how hard it is and the best hour to set off.',
					'Rumio. Subes una ruta y te dice la distancia, el desnivel, lo dura que es y la mejor hora para salir.',
				],
				[
					/ (?:dogs?|cats?|pets?|puppy|perr[oa]s?|gat[oa]s?|mascotas?) /,
					'pawcook',
					'PawCook. Home-cooked meals for dogs and cats, with portions worked out and their allergies kept off the menu.',
					'PawCook. Comida casera para perros y gatos, con las raciones calculadas y sus alergias fuera del menú.',
				],
				[
					/ (?:music|musica|songs?|canciones) /,
					'solfa',
					'Solfa, if you’re on Omarchy. It plays YouTube Music from the bar, and you never touch the mouse.',
					'Solfa, si usas Omarchy. Pone YouTube Music desde la barra, sin tocar el ratón.',
				],
				[
					/ (?:flatmates?|roommates?|savings?|save money|budget|expenses|compis?|pareja|gastos|ahorrar|presupuesto) /,
					'fulla',
					'Fulla. It keeps the household money, tells you who owes whom, and works offline.',
					'Fulla. Lleva el dinero de casa, dice quién debe a quién y funciona sin conexión.',
				],
				[
					/ (?:cards?|card games?|board games?|cartas|juegos? de mesa) /,
					'alavera',
					'Alavera. A live card game on a board. It isn’t public yet, so for now the cover plays a match for you.',
					'Alavera. Un juego de cartas en directo, sobre un tablero. Aún no es público, así que de momento la portada juega una partida por ti.',
				],
				[
					/ (?:mouse|gaming|gamer|headphones|raton|cascos) /,
					'rigset',
					'Rigset, on Omarchy. One panel for mouse, keyboard and headphones, and it changes the mouse when a game opens.',
					'Rigset, en Omarchy. Un panel para ratón, teclado y cascos, que cambia el ratón cuando abres un juego.',
				],
				[
					/ (?:claude code|coding agents?|agentes|codex) /,
					'agentglass',
					'agentglass. All your coding agents in one window: terminals, diffs, pull requests and what is waiting for your yes.',
					'agentglass. Todos tus agentes de código en una ventana: terminales, diffs, pull requests y lo que espera tu visto bueno.',
				],
			],
			f = F.find(x => t(x[0])),
			d = f && by[f[1]];
		if (d && !t(/ (?:he|have|has|does|tiene|usa) /))
			return say('foryou', f[2], f[3], [`how does ${d.name} work?||¿cómo funciona ${d.name}?`, 'surprise me||sorpréndeme'], { topic: d, go: [d] });
	}
	if (
		k < 6 &&
		!c.named.some(d => d.type !== 'fact') &&
		t(/^ (?:y |and |what )*(?:si tengo|if i have|if i had|what if i have|para) (?:un |una |a )?(?:dog|cat|perro|perra|gato|gata|mi perro|mi gato) $/)
	)
		return { again: L('which project do you recommend for me, I have a dog', 'qué proyecto me recomiendas si tengo un perro'), keep: 1 };
	if (
		k < 18 &&
		bare &&
		t(/ (?:ai|ia|chatgpt|claude|copilot|robots?|inteligencia artificial) /) &&
		t(
			/ (?:alone|himself|himself or|solo|el solo|todo esto|all this|really (?:write|build|make|made)|actually (?:write|build|made)|de verdad|es verdad|lo hizo|did the) /,
		) &&
		!t(/ (?:site|page|web|pagina|opinion|think|piensa|opina|usa|uses|experiencia|experience|sabe|knows?) /)
	)
		return say(
			'aior',
			'He works with several coding agents at once, and he says so in About. He decides what gets built and checks what comes back. The proof you can open: the code and its history are public.',
			'Trabaja con varios agentes de código a la vez, y lo cuenta él mismo en About. Decide qué se construye y revisa lo que vuelve. La prueba la puedes abrir tú: el código y su historial son públicos.',
			['how does he use AI?||¿cómo usa la IA?', 'which projects are open source?||¿qué proyectos son open source?'],
		);
	if (
		k < 6 &&
		bare &&
		/joke|chiste/.test(state.lastK || '') &&
		t(/ (?:bad|terrible|awful|malo|malisimo|malisima|horrible|not funny|worst|peor|gracia) /)
	)
		return say(
			'badjoke',
			'It was. The good ones cost tokens, and I run on none.',
			'Lo era. Los buenos gastan tokens y yo funciono sin ninguno.',
			['another one||otro', 'who is he?||¿quién es?'],
			{ src: 'none' },
		);
	if (k < 8 && t(/ (?:quien eres|who are you|que eres|what are you) /) && !t(/ (?:talking|hablas|hiding|working|doing|not|no|made|hecho|good) /))
		return say(
			'whoami',
			'The cursor of this page, with eyes. I know David’s work and I show you around. No language model: 32 notes and quite a lot of rules, all in your browser.',
			'El cursor de esta página, con ojos. Me sé el trabajo de David y te enseño el sitio. Sin modelo de lenguaje: 32 notas y bastantes reglas, todo en tu navegador.',
			['who is he?||¿quién es él?', 'what can you do?||¿qué puedes hacer?', 'how do you work?||¿cómo funcionas?'],
			{ src: 'none' },
		);
	if (
		k < 18 &&
		bare &&
		t(/ (?:cto|co ?founder|cofundador\w*|socio tecnico) /) &&
		t(/ (?:need|looking|want|interested|busco|necesito|interesa|would|querria|startup) /)
	)
		return say(
			'cto',
			'Whether it interests him is his to say. On paper: he carried a whole product alone for 16 months, and managing people isn’t on his CV.',
			'Si le interesa, lo dice él. Sobre el papel: llevó él solo un producto entero 16 meses, y dirigir gente no sale en su CV.',
			[M, 'how do I contact him?||¿cómo le contacto?'],
		);
	if (k < 16 && pid === 'swapkin' && t(/ (?:one account|single account|only one|una cuenta|una sola|1 account) /))
		return say(
			'swap1',
			'Less. Switching is the point, and with one account there’s nothing to switch. You’d still get the weekly pace: whether you’re ahead of your limit or behind it.',
			'De menos. Lo suyo es cambiar, y con una cuenta no hay a dónde. Te quedaría el ritmo semanal: si vas por delante o por detrás de tu límite.',
			[O('Swapkin'), 'why did he build it?||¿por qué lo hizo?'],
			{ topic: PT },
		);
	/* questions that used to land next door */
	if (
		k < 11 &&
		bare &&
		t(/ (?:dark|light|oscuro|claro) (?:mode|theme) | (?:modo|tema) (?:oscuro|claro) /) &&
		t(/ (?:he|david|prefer|prefers|prefiere|usa|uses) /)
	)
		return say(
			'hismode',
			'My notes don’t say. This page has both, and it follows whatever your device is set to.',
			'Mis notas no lo dicen. Esta página tiene los dos, y sigue lo que tenga puesto tu dispositivo.',
			['dark mode||modo oscuro', 'light mode||modo claro'],
		);
	if (
		k < 9 &&
		t(/ (?:tema|theme|modo|mode) /) &&
		t(/ (?:claro|light|white|blanco|dia|day|oscuro|dark|black|negro|noche|night) /) &&
		!t(
			/ (?:letters?|letras|pink|keyboard|teclado|he|his|david|agentglass|why|por que|does|tiene|has|prefiere|prefer|every|cada|or|o|tambien|too|hate|odio|cv|cvs) /,
		)
	) {
		const to = t(/ (?:claro|light|white|blanco|dia|day) /) ? 'light' : 'dark',
			cur = THEME.now(),
			o = to === 'light' ? 'dark mode||modo oscuro' : 'light mode||modo claro';
		return cur === to
			? say(
					'theme',
					to === 'light' ? 'This is the light one. Any lighter and we’d be a sheet of paper.' : 'Already in the dark. My natural habitat.',
					to === 'light' ? 'Este es el claro. Más claro ya sería un folio.' : 'Ya estamos a oscuras. Mi hábitat natural.',
					[o, 'lights off||apaga la luz'],
					{ src: 'none' },
				)
			: say(
					'theme',
					to === 'light' ? 'Lights up. I’ve turned dark so you can still find me.' : 'Back to graphite. Much better for my eyes, all two of them.',
					to === 'light' ? 'Modo claro. Yo me he vuelto oscuro para que me sigas viendo.' : 'De vuelta al grafito. Mis dos ojos lo agradecen.',
					[o, 'make it green||ponlo verde'],
					{
						src: 'none',
						step: [L('set', 'poner'), 'theme', to],
						act: async () => {
							THEME.set(to);
						},
					},
				);
	}
	if (
		k < 12 &&
		c.tech.length === 1 &&
		!late.OFF.is(c.text) &&
		t(/ (?:cuant[oa]s? (?:anos|tiempo|meses|experiencia)|how (?:many years|long|much experience)|years of|anos de) /) &&
		t(/ (?:experien\w*|usando|using|con|with|en|in|lleva) /) &&
		!t(/ (?:old|edad|tiene el|project|proyecto) /)
	)
		return go('how long with ' + c.tech[0], 'cuánto tiempo con ' + c.tech[0]);
	if (
		k < 5 &&
		bare &&
		/ (?:languages?|idiomas?|english|ingles) /.test(' ' + prev + ' ') &&
		t(/ (?:code|coding|programming|programacion|codigo|programar) /) &&
		!t(/ (?:languages?|lenguajes?) /)
	)
		return { again: L('what programming languages?', '¿qué lenguajes de programación?'), keep: 1 };
	if (k < 14 && pid === 'agentglass' && t(/ (?:phone|mobile|movil|android|iphone|telefono) /))
		return say(
			'phone',
			t(/ (?:iphone|ios) /)
				? 'There’s an Android app, and I find no iPhone one. On Android you pair by scanning a code and answer the approvals from the sofa.'
				: 'Yes, from Android. You pair the app by scanning a code, and then you have the terminal panes, the approvals that are waiting, the pull requests and the changes. You choose how much it can touch.',
			t(/ (?:iphone|ios) /)
				? 'Hay app de Android, y de iPhone no encuentro ninguna. En Android la emparejas escaneando un código y respondes a las aprobaciones desde el sofá.'
				: 'Sí, desde Android. Emparejas la app escaneando un código y ya tienes las terminales, las aprobaciones que esperan, los pull requests y los cambios. Tú decides cuánto puede tocar.',
			[O('agentglass'), 'is it free?||¿es gratis?'],
			{ topic: PT },
		);
	if (k < 14 && pid === 'fulla' && t(/ (?:iphone|ios|apple|ipad|web|desktop|ordenador) /))
		return say(
			'fullaios',
			'No, only Android. You download the APK from its GitHub page.',
			'No, solo Android. El APK se descarga desde su página de GitHub.',
			[O('Fulla'), 'is it free?||¿es gratis?'],
			{ topic: PT },
		);
	if (k < 9 && pid === 'alavera' && t(/ (?:why|por que|porque) /) && t(/ (?:websockets?|web sockets?) /))
		return say(
			'avws',
			'Because a match is live: when your rival plays a card, you have to see it land at once, without asking the server again and again. He had never built real time before and learned it there.',
			'Porque la partida es en directo: cuando el rival juega una carta, tienes que verla caer al momento, sin preguntarle al servidor una y otra vez. Nunca había hecho tiempo real y lo aprendió ahí.',
			['how does Alavera work?||¿cómo funciona Alavera?', 'what is a WebSocket?||¿qué es un WebSocket?'],
			{ topic: PT },
		);
	if (
		k < 10 &&
		PT &&
		PT.type === 'project' &&
		t(/ (?:alone|by himself|on his own|solo|sola|el solo) /) &&
		t(/ (?:build|built|make|made|did|hizo|hecho|construyo|creo) /) &&
		!/peekbeats|localhost|oxygenshop/.test(pid || '')
	)
		return say(
			'alone',
			`As far as my notes say, yes: ${PT.name} is his own project and they name nobody else.`,
			`Por lo que dicen mis notas, sí: ${PT.name} es un proyecto suyo y no nombran a nadie más.`,
			[`how does ${PT.name} work?||¿cómo funciona ${PT.name}?`, 'which project is best?||¿cuál es el mejor proyecto?'],
			{ topic: PT },
		);
	if (
		k < 14 &&
		bare &&
		t(/ (?:builder|building|construir|constructor|greenfield|crear) /) &&
		t(/ (?:or|o|vs) /) &&
		t(/ (?:maintainer|maintain\w*|maintenance|mantener|mantenimiento|brownfield) /)
	)
		return say(
			'builder',
			'Both, and he likes the first one more: new projects while they’re still being discussed are his favourite part. But he looked after TRIGO’s product alone for 1 year and 4 months, and that is mostly the second one.',
			'Las dos, y le gusta más la primera: los proyectos nuevos, cuando todavía se están hablando, son su parte favorita. Pero cuidó él solo del producto de TRIGO 1 año y 4 meses, y eso es sobre todo la segunda.',
			['what did he do at TRIGO?||¿qué hizo en TRIGO?', 'what does he like least?||¿qué es lo que menos le gusta?'],
		);
	if (
		k < 16 &&
		bare &&
		t(/ (?:race conditions?|condicion(?:es)? de carrera|deadlocks?) /) &&
		!t(/ (?:know|knows|sabe|conoce|understand\w*|entiende) /)
	)
		return say(
			'race',
			[
				'Two people grab the last ticket at the same second, and the system sells it twice. That’s a race condition: the result depends on who gets there first.',
				'I can’t speak for how he explains it, but Alavera, with two players and one server, is where he has had to think about it.',
			],
			[
				'Dos personas cogen la última entrada en el mismo segundo y el sistema la vende dos veces. Eso es una condición de carrera: el resultado depende de quién llegue antes.',
				'No sé cómo lo explica él, pero Alavera, con dos jugadores y un servidor, es donde le ha tocado pensarlo.',
			],
			['how does Alavera work?||¿cómo funciona Alavera?', 'what is a WebSocket?||¿qué es un WebSocket?'],
		);
	if (k < 5 && bare && / (?:private|privad\w+) /.test(' ' + prev + ' ') && t(/ (?:which|cual|cuales|what) /) && !t(/ (?:private|privad\w+) /))
		return { again: L('which projects are private?', '¿qué proyectos son privados?'), keep: 1 };
	if (k < 11 && bare && t(/ (?:which|what|cual|cuales|que) /) && t(/ (?:private|privados?|closed) /) && t(/ (?:projects?|proyectos?|ones) /))
		return say(
			'private',
			'Two: Alavera, the live card game, and Vecinal, which runs residents’ communities. Their code stays closed; he can walk you through them if you write to him.',
			'Dos: Alavera, el juego de cartas en directo, y Vecinal, para llevar comunidades de vecinos. El código no se enseña, pero si le escribes te los puede enseñar él.',
			['why are they private?||¿por qué son privados?', 'which projects are open source?||¿qué proyectos son open source?'],
			{ go: KB.filter(d => /^(?:alavera|vecinal)$/.test(d.id)) },
		);
	if (((k < 4 && /^r22-private/.test(state.lastK || '')) || (k < 9 && t(/ (?:private|privados?) /))) && bare && t(/ (?:why|por que|porque) /))
		return say(
			'whypriv',
			'He hasn’t given me a reason, only the fact: that code isn’t public. The other eight you can read from top to bottom.',
			'No me ha dado el motivo, solo el dato: ese código no es público. Los otros ocho los puedes leer de arriba abajo.',
			['which projects are open source?||¿qué proyectos son open source?', 'how do I contact him?||¿cómo le contacto?'],
		);
	if (
		k < 9 &&
		t(/ (?:why|por que|porque) /) &&
		t(/ (?:leave|left|leaving|quit|fue|dejo|marcho|salio) /) &&
		(state.topic?.type === 'job' || c.named[0]?.type === 'job')
	) {
		const J = c.named[0]?.type === 'job' ? c.named[0] : state.topic;
		if (J.id === 'trigo' || /TRIGO/.test(J.name))
			return say(
				'left',
				'I don’t have the reason, so ask him. The dates I do have: TRIGO until December 2025, Smith.ai from January 2026.',
				'El motivo no lo tengo, así que pregúntaselo a él. Las fechas sí: TRIGO hasta diciembre de 2025 y Smith.ai desde enero de 2026.',
				['what does he do at Smith?||¿qué hace en Smith?', 'any gaps?||¿hay parones?'],
				{ topic: J },
			);
	}
	if (
		k < 22 &&
		bare &&
		!late.OFF.is(c.text) &&
		((t(/ (?:mvp|prototype|prototipo) /) && t(/ (?:need|build|help|necesito|quiero|hacer|ayud\w*|startup|months?|meses) /)) ||
			t(/ (?:encargo|encargos|side gig|contract work) /))
	)
		return say(
			'mvp',
			'Not as a job on the side: he’s at Smith.ai and doesn’t take freelance work, unless it has to do with one of his open source projects. If it does, write to him.',
			'Como encargo, no: está en Smith.ai y no coge trabajos freelance, salvo que tengan que ver con alguno de sus proyectos open source. Si es el caso, escríbele.',
			['which projects are open source?||¿qué proyectos son open source?', 'how do I contact him?||¿cómo le contacto?'],
		);
	/* "I'm X and I'm looking for Y": Y is the question */
	if (
		k < 20 &&
		bare &&
		c.tech.length &&
		t(/ (?:busco|buscamos|necesito|need|looking for|searching for|want) /) &&
		t(/ (?:encaja|fit|fits|sirve|vale|match|right|suit\w*) /) &&
		!late.OFF.is(c.text)
	) {
		const T = c.tech.filter(x => evidence(x).length),
			N = c.tech.filter(x => !evidence(x).length),
			J = T.map(
				x =>
					x +
					' (' +
					evidence(x)
						.slice(0, 2)
						.map(d => d.name)
						.join(', ') +
					')',
			).join(', '),
			S = t(/ senior /);
		return say(
			'lookfor',
			[
				T.length ? `On the technology, yes: ${J}.${N.length ? ` I find no ${N.join(' or ')}.` : ''}` : `I find no ${N.join(' or ')} in his work.`,
				`${S ? 'On the word senior: he looked after a whole product alone at TRIGO. ' : ''}For the timing, ask him.`,
			],
			[
				T.length ? `Por tecnología, sí: ${J}.${N.length ? ` No encuentro ${N.join(' ni ')}.` : ''}` : `No encuentro ${N.join(' ni ')} en su trabajo.`,
				`${S ? 'Por lo de senior: llevó él solo un producto entero en TRIGO. ' : ''}El momento, háblalo con él.`,
			],
			[M, S ? 'is he senior?||¿es senior?' : 'what does he do best?||¿qué se le da mejor?'],
		);
	}
	if (
		(k < 16 && bare && t(/ what does he do and /) && t(/ (?:available|free|open to work|looking|hireable) /)) ||
		(k < 16 && bare && t(/ (?:que hace|a que se dedica) y /) && t(/ (?:disponible|libre|busca|abierto) /))
	)
		return say(
			'two',
			'He’s a full-stack engineer at Smith.ai: Python and Django at the back, Vue and TypeScript in front. Whether he’s available, he’ll tell you himself.',
			'Es ingeniero full-stack en Smith.ai: Python y Django por detrás, Vue y TypeScript por delante. Si está disponible, te lo dice él.',
			['what does he do at Smith?||¿qué hace en Smith?', 'which project is best?||¿cuál es el mejor proyecto?'],
		);
	{
		const m = /^\D*?(\d+(?:[.,]\d+)?) ?([*x×+\-/]) ?(\d+(?:[.,]\d+)?) *\??,? *(?:and|y|&) +(.{6,})$/i.exec(c.text.trim());
		if (m && c.tech.length) {
			const [x, y] = [+m[1].replace(',', '.'), +m[3].replace(',', '.')],
				v = { '*': x * y, x: x * y, X: x * y, '×': x * y, '+': x + y, '-': x - y, '/': x / y }[m[2]],
				T = c.tech[0],
				E = evidence(T)
					.map(d => d.name)
					.slice(0, 3)
					.join(', ')
					.replace(/, ([^,]*)$/, L(' and $1', ' y $1'));
			if (isFinite(v))
				return say(
					'sumtech',
					[`${Math.round(v * 1e4) / 1e4}. That was the easy half.`, E ? `And ${T}, yes: ${E}.` : `And ${T}, no: it isn’t in his work.`],
					[`${Math.round(v * 1e4) / 1e4}. Esa era la mitad fácil.`, E ? `Y ${T}, sí: ${E}.` : `Y ${T}, no: no sale en su trabajo.`],
					[`how long with ${T}?||¿cuánto tiempo con ${T}?`, M],
				);
		}
	}
	if (
		k < 18 &&
		bare &&
		t(/ (?:non technical|non tech|nontechnical|no tecnic\w+|sin conocimientos|business people|stakeholders?|not technical|gente normal) /)
	)
		return say(
			'explain',
			'He has had to. At Nextpyme he worked with the CEO to turn what clients asked for into software. His first client he met twice a week. And before programming he interviewed people at Clarity AI. How well he does it, judge in the first call.',
			'Le ha tocado. En Nextpyme trabajaba con el CEO para convertir en software lo que pedían los clientes. A su primer cliente lo veía dos veces por semana. Y antes de programar entrevistaba a gente en Clarity AI. Si lo hace bien, júzgalo en la primera llamada.',
			['what is he like to work with?||¿cómo es trabajar con él?', 'how do I contact him?||¿cómo le contacto?'],
		);
	if (
		k < 9 &&
		bare &&
		/first (?:real |proper )?job|primer (?:trabajo|empleo)/.test(prev) &&
		t(/ (?:how long|last|lasted|cuanto (?:duro|tiempo|estuvo)|duro) /)
	)
		return / (?:developer|dev|programmer|programador|desarrollador)/.test(' ' + prev)
			? say(
					'first',
					'Seven months, March to September 2023, self-employed and remote. Clarity AI came before, but that was recruiting.',
					'Siete meses, de marzo a septiembre de 2023, por su cuenta y en remoto. Antes estuvo en Clarity AI, pero en selección.',
					['and after that?||¿y después?', 'his career so far?||¿su trayectoria?'],
				)
			: null;
	if (
		k < 18 &&
		bare &&
		t(/ django /) &&
		t(/ (?:upgrad\w*|migrat\w*|migrar\w*|migracion|actualiz\w*|subir|from \d|de la \d) /) &&
		(/\d/.test(n) || t(/ (?:version|versions|versiones|old|antigu\w+|legacy) /)) &&
		!t(/ (?:pay|salary|sueldo) /)
	)
		return say(
			'upgrade',
			[
				'The Django part, yes: it is his daily work at Smith.ai, and at TRIGO he took over an existing app and refactored it alone.',
				'A version upgrade as such isn’t in my notes. Ask him that one directly.',
			],
			[
				'La parte de Django, sí: es su día a día en Smith.ai, y en TRIGO heredó una aplicación y la refactorizó él solo.',
				'Una subida de versión como tal no sale en mis notas. Eso pregúntaselo a él.',
			],
			['what did he do at TRIGO?||¿qué hizo en TRIGO?', 'how do I contact him?||¿cómo le contacto?'],
		);
	if (k < 12 && bare && t(/ (?:legacy|old|antiguo|viejo|heredado) /) && t(/ (?:php|laravel) /))
		return say(
			'php',
			'PHP, yes: at Nextpyme he built with Laravel for seven months. Whether that code was old, my notes don’t say. Taking over someone else’s app is something he did later, at TRIGO, in Django.',
			'PHP sí: en Nextpyme trabajó con Laravel siete meses. Si aquel código era antiguo, mis notas no lo dicen. Heredar una aplicación ajena lo hizo después, en TRIGO, con Django.',
			['what did he do at Nextpyme?||¿qué hizo en Nextpyme?', 'what did he do at TRIGO?||¿qué hizo en TRIGO?'],
		);
	if (k < 12 && bare && t(/ (?:whatsapp|whats app|wasap|whatsap|guasap|telegram|sms|signal) /) && !t(/ (?:built|made|stack|clone|como) /))
		return say(
			'chat',
			'No number here, on purpose. Email reaches him, and LinkedIn does too.',
			'Aquí no hay número, y es a propósito. Por correo le llega, y por LinkedIn también.',
			['open an email||escríbele un correo', 'his linkedin?||¿su linkedin?'],
		);
	if (
		k < 11 &&
		bare &&
		t(/ (?:hate|hates|dislike\w*|least|annoy\w*|odia|menos le gusta|no soporta|detesta|le molesta) /) &&
		t(/ (?:he|his|programming|coding|job|work|odia|programar|trabajo|soporta|detesta|gusta|molesta) /) &&
		!t(/ (?:you|tu|cat|luna) /)
	)
		return say(
			'hate',
			'Meetings without a clear goal. That’s the only one he gave me. New projects, long-stuck problems, security and deploying all the time are on the other list.',
			'Las reuniones sin un objetivo claro. Es lo único que me dijo. Los proyectos nuevos, los problemas atascados, la seguridad y el despliegue continuo van en la otra lista.',
			['what does he like most?||¿qué es lo que más le gusta?', 'what does he do at Smith?||¿qué hace en Smith?'],
		);
	if (k < 6 && t(/ (?:me aburro|estoy aburrid[oa]|que aburrimiento) /))
		return say(
			'bored',
			['Three cures, all on this page:'],
			['Tres remedios, todos en esta página:'],
			['play noughts and crosses||tres en raya', 'take the E||llévate la E', 'draw Luna without looking||dibuja a Luna sin mirar'],
		);
	if (k < 4 && /^r22-bored/.test(state.lastK || '') && t(/ (?:otra|otro|another|else|mas|more) /)) return go('surprise me', 'sorpréndeme');
	if (
		k < 9 &&
		bare &&
		t(/ (?:just kidding|jk|only joking|was joking|a joke|era broma|es broma|broma|bromeaba|de cona) /) &&
		t(/ (?:sorry|perdon\w*|kidding|joking|jk|era|bromeaba|just|only) /) &&
		!t(/ (?:tell|cuenta\w*|dime|another|otra) /)
	)
		return say(
			'jk',
			vary('r22jk', ...[['I knew. My face did this for effect.', 'Forgiven. I keep no grudges, mostly because I have nowhere to store them.']][0]),
			vary(
				'r22jk',
				...[['Ya lo sabía. La cara la he puesto por darle emoción.', 'Perdonado. No guardo rencor, más que nada porque no tengo dónde.']][0],
			),
			['what can you do?||¿qué puedes hacer?', 'a joke||un chiste'],
		);
	if (k < 9 && bare && t(/ (?:second best|segundo mejor|2nd best) /) && t(/ (?:project|proyecto) /))
		return say(
			'second',
			'Alavera, by his own order: agentglass goes first because he opens it every day, and Alavera second because it is his most ambitious one.',
			'Alavera, según su propio orden: agentglass va primero porque lo abre cada día, y Alavera después porque es el más ambicioso.',
			['how does Alavera work?||¿cómo funciona Alavera?', 'compare agentglass and alavera||compara agentglass y alavera'],
			{ topic: KB.find(d => d.id === 'alavera'), go: [KB.find(d => d.id === 'alavera')] },
		);
	/* does he fit an X role: the role or the technology decides, not the word "fit" */
	if (
		k < 18 &&
		bare &&
		!late.OFF.is(c.text) &&
		t(
			/ (?:fit|fits|suit|suited|suitable|right|good|qualified|match|apply|work|hire|encaja|encajaria|sirve|serviria|vale|valdria|bueno|cualificado|preparado|contratar\w*) /,
		) &&
		t(
			/ (?:role|roles|position|job|seat|developer|dev|engineer|engineering|programmer|scientist|analyst|designer|manager|lead|tester|cto|puesto|perfil|rol|vacante|desarrollador\w*|programador\w*|ingenier\w+|disenador\w*|analista|jefe) /,
		) &&
		t(/ (?:as|for|a|an|fit|de|para|como|en) /) &&
		!t(/ (?:what|which|why|how|que|cual|como de|por que|senior|junior|current|actual|smith) /)
	) {
		const R = ROLE_FITS.find(r => r[0].test(n)),
			T = c.tech,
			own = T.filter(x => evidence(x).length),
			no = T.filter(x => !evidence(x).length);
		if (T.length) {
			const ev = x =>
				evidence(x)
					.slice(0, 3)
					.map(d => d.name)
					.join(', ')
					.replace(/, ([^,]*)$/, L(' and $1', ' y $1'));
			return say(
				'fit',
				[
					own.length
						? `For the ${own.join(' and ')} part, yes: ${ev(own[0])}.`
						: `Not on paper: I find no ${no.join(' or ')} in his work, and better you hear it now than in the interview.`,
					own.length && no.length
						? `No ${no.join(' or ')} in his work, though.`
						: !own.length
							? 'His ground is Python and Django, with Vue, React and TypeScript. From job to job he has gone from PHP and Node to Python, so he has changed languages before.'
							: 'Paste the offer and I’ll check the rest.',
				],
				[
					own.length
						? `Por la parte de ${own.join(' y ')}, sí: ${ev(own[0])}.`
						: `Sobre el papel, no: no encuentro ${no.join(' ni ')} en su trabajo, y mejor que lo sepas ahora que en la entrevista.`,
					own.length && no.length
						? `De ${no.join(' y ')}, en cambio, no hay nada.`
						: !own.length
							? 'Lo suyo es Python y Django, con Vue, React y TypeScript. De un trabajo a otro ha pasado de PHP y Node a Python, así que cambiar de lenguaje no le pilla de nuevas.'
							: 'Pega la oferta y reviso el resto.',
				],
				[M, own.length ? `how long with ${own[0]}?||¿cuánto tiempo con ${own[0]}?` : 'what does he do best?||¿qué se le da mejor?'],
				own.length ? { go: evidence(own[0]).slice(0, 1) } : {},
			);
		}
		if (R)
			return say('role', R[3], R[4], [
				M,
				R[5] === 2 ? 'what are his weak points?||¿cuáles son sus puntos débiles?' : 'backend or frontend?||¿backend o frontend?',
			]);
		if (t(/ (?:role|position|puesto|vacante|perfil) /) && !t(/ (?:this|the|that|la|el|este|esta) (?:role|position|puesto|vacante|perfil) /)) {
			const m = /(?:an?|un|una|de) ((?:\w+ ){1,3})(?:role|position)|(?:puesto|vacante|perfil) de ((?:\w+ ?){1,3})/.exec(n.trim()),
				w = (m?.[1] || m?.[2] || '').trim();
			if (w && !/^(?:good|new|remote|big|small|un|una|buen|nuevo)$/.test(w))
				return say(
					'norole',
					[
						`I have nothing on “${w}”, so I won’t guess. The nearest thing he does is full-stack work, backend first: Python and Django, with Vue or React in front.`,
						'Paste the text of the offer and I’ll go line by line.',
					],
					[
						`De «${w}» no tengo nada, así que no adivino. Lo más cercano que hace es full-stack, sobre todo backend: Python y Django, con Vue o React por delante.`,
						'Pega el texto de la oferta y voy línea a línea.',
					],
					[M, 'what does he do best?||¿qué se le da mejor?'],
				);
		}
	}
	/* the hardest thing he has fixed is a story, not a project */
	if (
		k < 16 &&
		bare &&
		t(/ (?:hardest|toughest|trickiest|worst|most difficult|nastiest|mas dificil|mas complicad[oa]|mas chung[oa]|peor) /) &&
		t(
			/ (?:fix|fixed|fixing|solve|solved|bug|bugs|problem|problema|debug|debugged|issue|arregl\w*|resuelto|resolvio|resolver|solucion\w*|fallo|lio) /,
		) &&
		!t(/ (?:interview|part|parte|about him|you|your|tu) /)
	)
		return go('hardest problem', 'su problema más difícil');
	/* first, second, the other one: whatever was listed last */
	if (k < 9 && bare && !c.tech.length && lastList.length > 1) {
		const o = t(/ (?:second|2nd|segund[oa]) /)
			? 1
			: t(/ (?:third|3rd|tercer[oa]?) /)
				? 2
				: t(/ (?:fourth|4th|cuart[oa]) /)
					? 3
					: t(/ (?:first|1st|primer[oa]?) (?:one|project|job|proyecto|trabajo|$)/) || / (?:the first|el primero|la primera) $/.test(n)
						? 0
						: t(/ (?:last|ultim[oa]) (?:one )?$/)
							? lastList.length - 1
							: t(/ (?:the other|other one|el otro|la otra) /)
								? 1
								: -1;
		if (
			o >= 0 &&
			/^ (?:and |y |ok |vale |so |what about |tell me about |que tal |hablame de |cuentame |dime |open |abre |how about |what s |whats |que es |the |el |la |now )+/.test(
				n,
			) &&
			!t(/ (?:thing|cosa|step|time|vez|question|pregunta|commit|year|ano|language|round|interview|entrevista|name|apellido) /)
		) {
			const d = lastList[o];
			if (!d)
				return say(
					'short',
					`I only listed ${lastList.length}: ${lastList.map(x => x.name).join(', ')}.`,
					`Solo he nombrado ${lastList.length}: ${lastList.map(x => x.name).join(', ')}.`,
					lastList.slice(0, 2).map(x => `what is ${x.name}?||¿qué es ${x.name}?`),
				);
			const N = d.name;
			return t(/ (?:open|abre) /)
				? { again: L('open ' + N, 'abre ' + N), keep: 1 }
				: d.type === 'job'
					? { again: L('what did he do at ' + N + '?', '¿qué hizo en ' + N + '?'), keep: 1 }
					: { again: L('what is ' + N + '?', '¿qué es ' + N + '?'), keep: 1 };
		}
	}
	/* the stack, by halves, today's job first */
	if (
		k < 11 &&
		bare &&
		!c.tech.length &&
		state.topic &&
		(state.topic.type === 'job' || PT) &&
		state.topic.stack.length > 1 &&
		t(
			/ (?:tech ?stack|stack|tecnologias?|technolog(?:y|ies)|tech|frameworks?|tools|herramientas|built with|made with|made of|hecho con|hecha con|esta hech[oa]) /,
		) &&
		(t(/ (?:it|its|there|that|this|alli|ahi|lleva|tiene) /) ||
			(state.es && t(/ (?:usa|usaba|uso|que|con) /) && !t(/ (?:sabe|conoce|domina|maneja|el|david|sus) /))) &&
		!t(/ (?:he know|does he use|his|site|page|web|pagina|why|por que) (?!.*there)/)
	) {
		const p = stackPlan(state.topic);
		if (p) return { ...p, keep: 1 };
	}
	if (
		k < 11 &&
		bare &&
		!c.tech.length &&
		t(/ (?:tech ?stack|stack|tecnologias|technologies|tech) /) &&
		t(/ (?:his|he|know|knows|use|uses|su|sabe|usa|domina|maneja|conoce) /) &&
		!t(
			/ (?:into|background|entro|this|page|site|web|your|tu|they|here|pagina|new|learn|next|favou?rite|favorit\w*|best|years|long|most|mas|why|por que|changed?|cambi\w*|job|trabajo|company|empresa) /,
		)
	)
		return {
			k: 'r22-stack',
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: L('Grouped, with what he uses today at Smith.ai first:', 'Por grupos, y primero lo que usa hoy en Smith.ai:'),
			rows: [
				[1, L('Backend', 'Backend'), 'Python, Django, REST APIs, Celery · Node.js, PHP'],
				[1, L('Frontend', 'Frontend'), 'Vue, TypeScript · React, Next.js, Redux'],
				[1, L('Data', 'Datos'), 'PostgreSQL, Redis · MySQL, MongoDB'],
				[1, L('Shipping', 'Despliegue'), 'Docker, AWS, Terraform, GitHub Actions · Nginx'],
				[1, L('On his own', 'Por su cuenta'), L('Kotlin for Android, QML for Linux, WebSockets', 'Kotlin para Android, QML para Linux, WebSockets')],
			],
			next: () => [
				L('how long with Python?', '¿cuánto tiempo con Python?'),
				L('backend or frontend?', '¿backend o frontend?'),
				L('match a job offer', 'analiza una oferta'),
			],
		};
	/* the chip of the answer must not be the question again */
	if (/^ (?:so |and |y |ok )?(?:what does he do|what is he doing|what he does|que hace) (?:at|in|en) smith(?: ai)? $/.test(n) && t(/ ai /))
		return { again: L('what does he do at Smith?', '¿qué hace en Smith?'), keep: 1 };
	return null;
};
