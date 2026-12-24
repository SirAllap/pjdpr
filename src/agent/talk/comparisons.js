import { by, norm } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { PROJ } from '../memory.js';
import { state } from '../state.js';

/* ---- short follow-ups, and comparisons ---- */
let lastCompared = null,
	jokeAt = 0;
export const COMPARE = c => {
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
		P = c.named.find(PROJ),
		was = lastCompared,
		bare = !c.named.length;
	lastCompared = null;
	if (k > 26) return null;
	const say = (id, en, es_, next, o = {}) => {
			lastCompared = id;
			return {
				k: 'r20-' + id,
				keep: 1,
				topic: undefined,
				src: 'cv',
				tell: [].concat(L(en, es_)),
				next: () => next.map(p => L(...p.split('||'))),
				...o,
			};
		},
		H = 'how do I contact him?||¿cómo le contacto?',
		prev = norm(state.lastQ || ''),
		PT =
			P ||
			(state.topic && PROJ(state.topic)
				? state.topic
				: state.lastProject && state.lastProjectTurn - state.lastProject[1] < 3
					? state.lastProject[0]
					: null);
	const go20 = (a, b) =>
		norm(L(a, b))
			.replace(/[^a-z0-9ñ ]/g, '')
			.trim() === n.trim()
			? null
			: { again: L(a, b), keep: 1 };
	/* a slow backend, and then: how would he fix it? */
	if (
		k < 11 &&
		bare &&
		t(/ (?:how|como) /) &&
		t(/ (?:fix|solve|arregl\w*|solucion\w*|approach|enfoc\w*|speed|acelerar\w*|mejorar\w*) /) &&
		t(/ (?:he|would|it|lo|el|esto|eso) /) &&
		/slow|lent|perform|rendimiento|legacy|bug|django|backend/.test(prev) &&
		!t(/ (?:you|your|tu) /)
	)
		return say(
			'fix',
			[
				'I can’t speak for him on code he hasn’t seen. What I can say is that taking over what was already there is familiar ground: at TRIGO he was the only developer and refactored existing components.',
			],
			[
				'No puedo hablar por él sobre un código que no ha visto. Lo que sí sé es que coger algo que ya existía no le es nuevo: en TRIGO era el único desarrollador y refactorizó componentes existentes.',
			],
			['does he take freelance work?||¿acepta encargos?', H],
		);
	if (
		k < 8 &&
		bare &&
		/kafka|rabbit|kubernetes|k8s|graphql|fastapi|flask|angular|svelte|azure|gcp|terraform|elastic/.test(prev) &&
		t(/ (?:similar|parecid[oa]|equivalent\w*|close|cercan[oa]|like that|comparable) /)
	) {
		const x = /kafka|rabbit/.test(prev)
			? [
					'Celery with Redis as the queue: work that can wait goes there, at Smith.ai and in Alavera. It isn’t an event log like Kafka, but the idea of not making people wait is the same.',
					'Celery con Redis de cola: lo que puede esperar va ahí, en Smith.ai y en Alavera. No es un registro de eventos como Kafka, pero la idea de no hacer esperar a nadie es la misma.',
				]
			: /kube|k8s/.test(prev)
				? [
						'Docker every day, and Terraform at Smith.ai. The step from there to Kubernetes is real, but it isn’t from zero.',
						'Docker a diario y Terraform en Smith.ai. El salto a Kubernetes existe, pero no es desde cero.',
					]
				: /graphql/.test(prev)
					? ['REST APIs, for years, from both sides of the wire.', 'APIs REST, desde hace años y desde los dos lados.']
					: /fastapi|flask/.test(prev)
						? [
								'Django, which is Python too: the language and the habits carry over.',
								'Django, que también es Python: el lenguaje y las costumbres valen igual.',
							]
						: /angular|svelte/.test(prev)
							? ['Vue at Smith.ai and React before that, both with TypeScript.', 'Vue en Smith.ai y React antes, los dos con TypeScript.']
							: /azure|gcp/.test(prev)
								? ['AWS, at Smith.ai, with Terraform.', 'AWS, en Smith.ai, con Terraform.']
								: null;
		if (x) return say('near', x[0], x[1], ['what is his strongest skill?||¿cuál es su punto fuerte?', 'match a job offer||analiza una oferta']);
	}
	if (
		k < 14 &&
		bare &&
		t(/ (?:how long|cuanto (?:se tarda|tardo|tiempo|se tarda uno)|reading time|tiempo de lectura) /) &&
		t(/ (?:read|leer|leerla|leerlo|page|pagina|site|web|scroll) /) &&
		t(/ (?:read|leer|leerla|leerlo|scroll|see|ver|verla|take|tarda|tardo) /) &&
		!t(/ (?:build|built|make|made|did|hacer|hacerla|hizo|hecha) /)
	)
		return say(
			'read',
			'About three minutes if you read everything: it is some 600 words. The films and the keyboard are what slow people down. In a hurry? Type “tl;dr” and I’ll fold it into one screen.',
			'Unos tres minutos si lo lees todo: son unas 600 palabras. Lo que entretiene son las películas y el teclado. ¿Con prisa? Escribe «tl;dr» y te la pliego en una pantalla.',
			['tl;dr', 'give me the tour||hazme un tour'],
		);
	if (
		k < 20 &&
		!P &&
		t(/ (?:recruit\w*|recruiter|hr|sourcer|seleccion|reclutador|rrhh|recursos humanos|career change\w*|bootcamps?|self taught|autodidacta) /) &&
		t(/ (?:cant|cannot|cant be|not (?:really |that |very )?technical|isnt|doubt|no puede|no sera|no es|dudo|poco tecnico|not a real|no es un) /) &&
		t(/ (?:technical|tecnico|engineer|ingeniero|programmer|programador|developer|good|bueno|serio|real) /)
	)
		return say(
			'doubt',
			'Fair doubt, easy to settle. That was one year, and he has been writing code for a living since March 2023. The code is public: agentglass alone has over 3,000 commits. Read a file, any file, and decide for yourself.',
			'Duda razonable y fácil de resolver. Aquello fue un año, y desde marzo de 2023 vive de programar. El código es público: solo agentglass tiene más de 3.000 commits. Lee un archivo, el que quieras, y decide tú.',
			['his github?||¿su github?', 'why did he switch to code?||¿por qué se pasó a programar?'],
		);
	if (
		k < 9 &&
		bare &&
		PT &&
		t(/ (?:it|this|that|eso|esto|funciona|works?|va|sirve) /) &&
		t(/ (?:windows|mac|macos|ubuntu|gnome|kde|android|iphone|ios|linux) /) &&
		/^(?:solfa|rigset|swapkin)$/.test(PT.id)
	) {
		const li = t(/ (?:linux|ubuntu|gnome|kde) /);
		return say(
			'os',
			li
				? `Linux, yes, but with Omarchy: ${PT.name} lives in its bar. On another desktop it has nowhere to sit.`
				: `No. ${PT.name} needs Omarchy, which is a Linux desktop. From any computer you can try agentglass’s demo, in the browser.`,
			li
				? `Linux sí, pero con Omarchy: ${PT.name} vive en su barra. En otro escritorio no tiene dónde ponerse.`
				: `No. ${PT.name} necesita Omarchy, que es un escritorio de Linux. Desde cualquier ordenador puedes probar la demo de agentglass, en el navegador.`,
			['open agentglass||abre agentglass', 'why did he build it?||¿por qué lo hizo?'],
			{ topic: PT },
		);
	}
	if (
		k < 12 &&
		t(/ (?:hire|contratar|contratarte|ficharte|fichar) /) &&
		t(/ (?:you|te|ti|contratarte|ficharte) /) &&
		(t(/ (?:you instead|instead of him|contratarte|ficharte) /) ||
			/ (?:can i|could i|i want to|puedo|quiero) (?:hire you|contratarte|ficharte) /.test(n)) &&
		!t(/ (?:why should|would you hire|should i hire (?:him|david)) /)
	)
		return say(
			'hireme',
			'Tempting. I have no hands, I live in one tab and I’m paid in cursor blinks. But I come from the same workshop as someone who has hands, and he is worth knowing.',
			'Qué tentación. No tengo manos, vivo en una pestaña y cobro en parpadeos. Pero salgo del mismo taller que alguien que sí tiene manos, y a ese merece la pena conocerlo.',
			['who is he?||¿quién es?', 'is he open to offers?||¿está abierto a ofertas?'],
		);
	if (
		k < 14 &&
		bare &&
		t(/ (?:number|figure|stat|statistic|cifra|numero|dato) /) &&
		t(/ (?:impressive|best|biggest|favou?rite|coolest|impresionante|mejor|favorit[oa]|mas alt[oa]|mayor|bestia) /)
	)
		return say(
			'num',
			'140,000: the lines of code in Alavera, more or less, with 226 test suites behind them. My personal favourite is smaller: 1, the developers at TRIGO for 16 months.',
			'140.000: las líneas de código de Alavera, más o menos, con 226 baterías de pruebas detrás. Mi favorita es más pequeña: 1, los desarrolladores que hubo en TRIGO durante 16 meses.',
			['what did he do at TRIGO?||¿qué hizo en TRIGO?', 'how does Alavera work?||¿cómo funciona Alavera?'],
		);
	if (
		k < 7 &&
		bare &&
		t(/ (?:enseñamela|ensenamela|enseñamelo|ensenamelo|show me|show it|muestramela|muestramelo|llevame|take me there) /) &&
		/solo pudieras|if you could only|one thing|una cosa|solo una/.test(prev)
	)
		return { again: L('open agentglass', 'abre agentglass'), keep: 1 };
	if (
		k < 13 &&
		bare &&
		t(/ (?:he|david|el) /) &&
		t(/ (?:just|only|solo|simplemente|nada mas) /) &&
		t(/ (?:prompts?|prompting|promptea|pide|asks|vibe coding|vibe codes|chatgpt|ai|ia|copilot|agents?|agentes) /) &&
		t(/ (?:all day|todo el dia|for (?:him|everything)|codes?|does|writes?|hace|programa|vibe|so|entonces|prompts) /) &&
		!t(/ (?:project|proyecto|smith) /)
	)
		return say(
			'prompts',
			'No. At Smith.ai it is Python, Django, Vue and code reviews with a team. On his own projects he does work with agents, and that is where the tools come from: agentglass exists so that he reads every diff and every approval before anything goes in.',
			'No. En Smith.ai es Python, Django, Vue y revisiones de código con un equipo. En sus proyectos sí trabaja con agentes, y de ahí salen sus herramientas: agentglass existe para que él lea cada diff y cada permiso antes de que nada entre.',
			['how does agentglass work?||¿cómo funciona agentglass?', 'what does he do at Smith.ai?||¿qué hace en Smith.ai?'],
		);
	if (
		k < 13 &&
		bare &&
		t(
			/ (?:he|david) (?:ask|asks) me | me (?:preguntaria|preguntara|va a preguntar|puede preguntar) | (?:questions|preguntas) (?:would|will|does)? ?he /,
		) &&
		!t(/ (?:should|deberia|i ask|le pregunto) /)
	)
		return say(
			'asksyou',
			'I don’t have his list, but from what he likes and doesn’t, I’d get ready for three: what the product is for, how code gets from a branch to production, and what your meetings are for. That last one matters to him.',
			'No tengo su lista, pero por lo que le gusta y lo que no, me prepararía tres: para qué sirve el producto, cómo llega el código de una rama a producción y para qué son vuestras reuniones. La última le importa.',
			['what does he dislike?||¿qué es lo que menos le gusta?', 'is he open to offers?||¿está abierto a ofertas?'],
		);
	if (
		k < 18 &&
		bare &&
		t(/ (?:hij[oa]s?|son|daughter|kid|kids|child|sobrin[oa]|nephew|niece|herman[oa]|brother|sister|friend|amig[oa]|yo|i) /) &&
		t(/ (?:learn|aprender|start|empezar|empieza|empiezo|begin) /) &&
		t(/ (?:code|coding|programar|programming|programacion|to program) /) &&
		!t(/ (?:did he|david|why did|cuando empezo|como empezo) /)
	)
		return say(
			'kid',
			'With something they want to see moving: a small game or a page about what they like, in the browser, with HTML and JavaScript. Results show up in minutes and nothing needs installing. That is general advice, not David’s. What he has told me is that he has been into computers since he was a kid.',
			'Por algo que quiera ver moverse: un juego pequeño o una página sobre lo que le gusta, en el navegador, con HTML y JavaScript. Se ve el resultado en minutos y no hay que instalar nada. Es un consejo general, no de David. Lo que él sí me ha contado es que los ordenadores le tiran desde pequeño.',
			['how did he start?||¿cómo empezó él?', 'show me Frogger||enséñame Frogger'],
		);
	if (k < 11 && t(/ (?:98|98%|98 %|ninety eight) /) && !t(/ (?:year|born|nacio|windows) /))
		return say(
			'98',
			'It’s from context-diet. In a month of real use on one machine, 98% of the tokens went on the agent re-reading the conversation, and only 2% on what it wrote. The tool shows you where they go and moves the reading somewhere cheaper.',
			'Es de context-diet. En un mes de uso real en una máquina, el 98% de los tokens se fue en que el agente releyera la conversación, y solo el 2% en lo que escribía. La herramienta te enseña dónde se van y lleva la lectura a un sitio más barato.',
			['be the context window||sé la ventana de contexto', 'open context-diet||abre context-diet'],
			{ topic: by['context-diet'], go: [by['context-diet']] },
		);
	/* how long at Smith.ai, however the name is written */
	if (
		k < 12 &&
		t(/ smith ai /) &&
		t(/ (?:how long|since when|when did he (?:start|join)|cuanto (?:tiempo )?lleva|cuanto tiempo|desde cuando|cuando (?:empezo|entro)) /) &&
		!t(/ (?:notice|preaviso|take|tarda) /)
	)
		return go20('how long at smith?', '¿cuánto tiempo lleva en smith?');
	/* who codes better: him, or a … */
	if (
		k < 13 &&
		bare &&
		t(/ (?:better than (?:him|david|he)|mejor que (?:el|david)) /) &&
		t(/ (?:cod(?:e|es|ing|er)|program\w*|developer|engineer|desarrollador) /) &&
		t(
			/ (?:penguin|monkey|cat|dog|luna|fish|hamster|toddler|baby|potato|toaster|parrot|chicken|goldfish|pinguino|mono|gato|perr[oa]|pez|nino|bebe|patata|tostadora|loro|gallina) /,
		)
	)
		return say(
			'animal',
			'It would lose on code reviews: hard to leave a comment with those hands. In everything else my notes back David, but I admit I’m on his side.',
			'Perdería en las revisiones de código: con esas manos es difícil dejar un comentario. En lo demás mis notas apoyan a David, aunque reconozco que voy con él.',
			['what is his strongest skill?||¿cuál es su punto fuerte?', 'who is Luna?||¿quién es Luna?'],
		);
	/* "is it written in TypeScript?" right after a question about him: "it" is still the project */
	if (
		k < 10 &&
		bare &&
		PT &&
		!t(/ (?:he|his|him|website|site|page|web|pagina) /) &&
		t(/ (?:is it|it is|was it|esta) (?:written|made|built|done|coded|escrit[oa]|hech[oa]) (?:in|with|en|con) /) &&
		c.tech.length
	) {
		const T = c.tech.filter(x => PT.stack.includes(x)),
			N = c.tech.filter(x => !PT.stack.includes(x)),
			st = PT.stack
				.filter(x => !/^(?:Linux|Android|AI agents|CI\/CD)$/.test(x))
				.slice(0, 5)
				.join(', ');
		return say(
			'writ',
			T.length && !N.length ? `Yes. ${PT.name} is made with ${st}.` : `No. ${PT.name} is made with ${st}.`,
			T.length && !N.length ? `Sí. ${PT.name} está hecho con ${st}.` : `No. ${PT.name} está hecho con ${st}.`,
			['how does it work?||¿cómo funciona?', 'why did he build it?||¿por qué lo hizo?'],
			{ topic: PT, go: [PT] },
		);
	}
	if (k < 13 && P?.id === 'rumio' && t(/ (?:database|db|base de datos|postgis|postgres\w*) /) && t(/ (?:why|por que|porque) /))
		return say(
			'rumiodb',
			'PostgreSQL with PostGIS, because a route is a shape on a map: PostGIS stores the line and does the geography, so “routes near here” is a query and not a calculation in Python. Redis sits beside it.',
			'PostgreSQL con PostGIS, porque una ruta es una forma en un mapa: PostGIS guarda la línea y hace la geografía, así que «rutas cerca de aquí» es una consulta y no un cálculo en Python. Al lado hay un Redis.',
			['how does Rumio work?||¿cómo funciona Rumio?', 'what can Rumio do?||¿qué puede hacer Rumio?'],
			{ topic: P, go: [P] },
		);
	if (k < 15 && bare && t(/ (?:what time|que hora) /) && t(/ (?:call|llamar|llamarle|ring|phone) /)) {
		const h = new Intl.DateTimeFormat(state.es ? 'es-ES' : 'en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Madrid' }).format(
			new Date(),
		);
		return say(
			'timecall',
			`It’s ${h} in Seville. For the call, write to him first and agree an hour: he has a full-time job, so he picks the gaps.`,
			`En Sevilla son las ${h}. Para llamarle, escríbele antes y quedad a una hora: trabaja a jornada completa, así que él sabe qué huecos tiene.`,
			[H, 'is he open to offers?||¿está abierto a ofertas?'],
		);
	}
	/* about the project you were just on: who made it, how long it took, does he use it */
	if (k < 11 && !P && bare && PT) {
		if (
			t(/ (?:only one|alone|by himself|on his own|solo project|solo|with (?:a team|others|someone)|anyone else|el solo|con alguien|unico) /) &&
			t(/ (?:it|this|that|working|works|built|build|make|made|lo|eso|esto|hizo|proyecto|trabaja\w*) /) &&
			!t(/ (?:job|jobs|trigo|smith) /)
		)
			return go20(`did he build ${PT.name} alone?`, `¿hizo ${PT.name} él solo?`);
		if (t(/ (?:how long did (?:it|that|this) take|how long was (?:it|that) in|cuanto (?:tiempo )?(?:tardo|le llevo|llevo)) /))
			return go20(`how long did ${PT.name} take?`, `¿cuánto tardó en hacer ${PT.name}?`);
		if (
			t(/ (?:play|plays|use|uses|juega|usa|utiliza) (?:it|a el|lo|el)? ?(?:himself|himself every day|el mismo|a diario)? ?/) &&
			t(/ (?:himself|el mismo) /)
		) {
			const y = PT.id === 'agentglass';
			return say(
				'selfuse',
				y
					? 'Every day: it is where he works.'
					: `He hasn’t told me how much he uses ${PT.name} himself. The one I can vouch for is agentglass: he works inside it every day.`,
				y
					? 'Todos los días: es donde trabaja.'
					: `No me ha contado cuánto usa ${PT.name} él mismo. Del que sí respondo es de agentglass: trabaja dentro de él todos los días.`,
				[`how does ${PT.name} work?||¿cómo funciona ${PT.name}?`, 'why did he build agentglass?||¿por qué hizo agentglass?'],
				{ topic: PT },
			);
		}
		if (PT.id === 'rigset' && t(/ (?:mice|mouse|mouses|ratones|raton) /) && t(/ (?:which|what|que|cual|cuales|support\w*|soporta|compatible\w*) /))
			return say(
				'mice',
				'Two mice: the Logitech G PRO X SUPERLIGHT and the MX Master 3. Yours isn’t there? There is a guide for adding a device, with starter kits.',
				'Dos ratones: el Logitech G PRO X SUPERLIGHT y el MX Master 3. ¿No está el tuyo? Hay una guía para añadir dispositivos, con plantillas para empezar.',
				['which devices?||¿qué dispositivos?', 'open Rigset||abre Rigset'],
				{ topic: PT },
			);
	}
	if (
		k < 26 &&
		!P &&
		(t(/ (?:startup|company|small team|team of|empresa|equipo) /) || /^ (?:we|somos|we re|were) /.test(n)) &&
		t(/ (?:own|owns|everything|end to end|whole|toda) | de todo | todo el /) &&
		!t(/ un poco de todo /) &&
		t(/ (?:from|a|to|hasta|desde|everything|stack|producto|product) /) &&
		t(/ (?:him|he|el|david|someone|alguien) /)
	)
		return say(
			'ownall',
			[
				'For the skills, yes. At TRIGO he was the only developer for 1 year and 4 months, from the database to the screen, deployment included.',
				'The timing is his to answer: he works at Smith.ai today. Write to him.',
			],
			[
				'Por perfil, sí. En TRIGO fue el único desarrollador durante 1 año y 4 meses, de la base de datos a la pantalla, despliegue incluido.',
				'Lo del momento te lo contesta él: hoy trabaja en Smith.ai. Escríbele.',
			],
			['match a job offer||analiza una oferta', H],
			{ topic: by.trigo, go: [by.trigo] },
		);
	if (
		k < 13 &&
		bare &&
		t(/ (?:under the hood|regex|regexes|regexp|expresiones regulares|por dentro) /) &&
		t(/ (?:chat|bot|you|your|this|tu|eres|esto|este) /) &&
		!t(/ (?:he|does he|knows) /)
	)
		return say(
			'hood',
			'Some of it is regex, yes. I normalise what you type, fix the typos, look for who or what it is about, and pick from answers written beforehand. If the words don’t match, a small vector index looks for the closest meaning. No language model, and nothing leaves your browser.',
			'Una parte es regex, sí. Normalizo lo que escribes, corrijo las erratas, busco de quién o de qué va y elijo entre respuestas ya escritas. Si las palabras no encajan, un índice de vectores pequeño busca el significado más cercano. Sin modelo de lenguaje, y nada sale de tu navegador.',
			['what do you not know?||¿qué es lo que no sabes?', 'be the context window||sé la ventana de contexto'],
		);
	if (
		k < 14 &&
		bare &&
		t(/ (?:coffee|coffees|cafe|cafes|espresso|tea|te verde) /) &&
		t(/ (?:he|david|drink|drinks|bebe|toma|day|dia|cups?|tazas?) /) &&
		!t(/ (?:invite|invitar|quedar|have a|tomar un) /)
	)
		return say(
			'coffee',
			'He hasn’t told me, and I’d hate to get his dosage wrong. What I do know about his breaks: music, games, and more programming.',
			'No me lo ha contado, y no quiero equivocarme con la dosis. De sus descansos sí sé algo: música, juegos y más programar.',
			['who is Luna?||¿quién es Luna?', 'what does he do off work?||¿qué hace cuando no trabaja?'],
		);
	if (
		k < 22 &&
		!P &&
		t(/ (?:ai|ia|llm|copilot|claude|agents?|agentes|chatgpt) /) &&
		(t(/ (?:generated|generad[oa]s?|written|escrit[oa]s?|hech[oa]s? (?:con|por)|slop|wrote|writes) /) ||
			t(/ (?:test|tests|check|checks|review|reviews|revisa|comprueba|verifica) /)) &&
		t(/ (?:code|codigo|repos?|github|projects?|proyectos?|commits?) /) &&
		!t(/ (?:website|web|page|pagina|site|smith|job|offer|does he use|usa) /)
	)
		return say(
			'aicode',
			[
				'Yes, on his own projects he works with coding agents, and he doesn’t hide it. His part is deciding what gets built and checking what comes back.',
				'That is what the tests and agentglass are for: nearly 3,000 test files in that repository, and every diff waits for his yes.',
			],
			[
				'Sí, en sus proyectos trabaja con agentes de código, y no lo esconde. Su parte es decidir qué se construye y revisar lo que vuelve.',
				'Para eso están los tests y agentglass: casi 3.000 archivos de tests en ese repositorio, y cada diff espera su sí.',
			],
			['how does agentglass work?||¿cómo funciona agentglass?', 'his github?||¿su github?'],
		);
	if (
		k < 14 &&
		bare &&
		t(/ (?:anything|something|algo|nada|everything|todo) /) &&
		t(/ (?:true|false|lie|lies|made up|invented|verdad|mentira|falso|inventado|cierto) /) &&
		t(/ (?:page|site|here|this|web|pagina|aqui|cuentas) /)
	)
		return say(
			'truth',
			'Not that I know of. The jobs, dates and projects come from him, and most of the code is public so you can check. What is pretend: the figures inside the project covers, some of my jokes, and me having hands.',
			'Que yo sepa, no. Los trabajos, las fechas y los proyectos vienen de él, y casi todo el código es público, así que puedes comprobarlo. De mentira son las cifras de dentro de las portadas, algunos de mis chistes y que yo tenga manos.',
			['how do I check it?||¿cómo lo compruebo?', 'what do you not know?||¿qué es lo que no sabes?'],
		);
	if (
		k < 9 &&
		bare &&
		t(/ (?:turn|make|switch|put|pon|ponla|ponlo|cambia) /) &&
		t(/ (?:page|site|it|this|theme|web|pagina|tema|mode|modo) /) &&
		t(/ (?:dark|black|oscur[oa]|negr[oa]|light|white|clar[oa]|blanc[oa]) /)
	)
		return t(/ (?:dark|black|oscur[oa]|negr[oa]) /) ? go20('dark mode', 'modo oscuro') : go20('light mode', 'modo claro');
	if (
		k < 6 &&
		bare &&
		/^ (?:and |y |now |ahora )?(?:back|back again|undo|deshaz|go back|vuelve|y vuelta|put it back|como antes|dejalo como estaba) $/.test(n) &&
		/dark|light|oscur|clar|theme|tema/.test(prev)
	)
		return document.documentElement.dataset.mode === 'light' ? go20('dark mode', 'modo oscuro') : go20('light mode', 'modo claro');
	if (
		k < 12 &&
		bare &&
		t(/ (?:send|share|forward (?:it|this)|manda\w*|enviar?\w*|envia\w*|comparte\w*|pasa\w*) /) &&
		t(/ (?:page|site|portfolio|web|pagina|link|enlace|this|esto) /) &&
		!t(/ (?:he|cv|resume|curriculum) /)
	)
		return say(
			'share',
			'It’s one address and it works on any phone. I can start an email with the link in it; you write the name.',
			'Es una sola dirección y funciona en cualquier móvil. Te preparo un correo con el enlace; el nombre lo pones tú.',
			['open the cv||abre el cv', 'sum him up in 3 lines||resúmelo en 3 líneas'],
			{
				gate: [
					L('start an email with this link', 'empezar un correo con este enlace'),
					'mailto:?subject=' + encodeURIComponent('David Pallarés, Software Engineer') + '&body=' + encodeURIComponent(location.href.split('#')[0]),
				],
			},
		);
	if (
		k < 16 &&
		t(/ (?:chocolate|onion|onions|cebolla|garlic|ajo|grapes?|raisins?|uvas?|pasas|xylitol|xilitol|avocado|aguacate|macadamia) /) &&
		t(/ (?:dogs?|cats?|perr[oa]s?|gat[oa]s?|pets?|luna|eat|comer|dar|give) /)
	) {
		const f = n.match(/ (chocolate|onions?|cebolla|garlic|ajo|grapes?|raisins?|uvas?|pasas|xylitol|xilitol|avocado|aguacate|macadamia) /)[1];
		return say(
			'toxic',
			`No: ${f} is on the list of foods to keep away from dogs and cats. If they have already eaten some, call a vet now and don’t wait for a cursor’s opinion.`,
			`No: ${f} está en la lista de lo que no hay que dar a perros ni gatos. Si ya ha comido, llama a un veterinario ahora y no esperes la opinión de un cursor.`,
			['what is PawCook?||¿qué es PawCook?', 'who is Luna?||¿quién es Luna?'],
			{ topic: by.pawcook, go: [by.pawcook], src: 'none' },
		);
	}
	if (k < 13 && bare && t(/ (?:between|entre) /) && t(/ (?:2025|december|diciembre) /) && t(/ (?:2026|january|enero) /))
		return say(
			'dec25',
			'Nothing dramatic: he finished at TRIGO in December 2025 and started at Smith.ai in January 2026. One month to the next, no gap.',
			'Nada dramático: terminó en TRIGO en diciembre de 2025 y empezó en Smith.ai en enero de 2026. De un mes al siguiente, sin parón.',
			['why did he change jobs?||¿por qué cambió de trabajo?', 'longest job?||¿el trabajo más largo?'],
		);
	if (k < 9 && bare && t(/ (?:pronounce|pronunciation|pronuncia\w*) /) && t(/ (?:his|surname|name|last name|apellido|nombre|pallares|it) /))
		return go20('how do I say his name?', '¿cómo se dice su nombre?');
	/* jokes: on request, about what was asked, never the same one twice in a row */
	if (
		k < 12 &&
		(t(/ (?:joke|jokes|chiste|chistes) /) || (was === 'joke' && t(/ (?:another|otro|more|mas|one more|again) /))) &&
		!t(/ (?:your|bad|malo|stop|no more) /)
	) {
		const J = [
			[
				/django/,
				'A Django developer walks into a bar. The bar already has an admin panel.',
				'Entra un programador de Django en un bar. El bar ya trae panel de administración.',
			],
			[/python/, 'Python is easy to read. It’s what people indent that hurts.', 'Python se lee muy bien. Lo que duele son las sangrías ajenas.'],
			[/vue|react|front/, 'I asked a component how it felt. It re-rendered.', 'Le pregunté a un componente cómo estaba. Se volvió a pintar.'],
			[
				/git/,
				'I would tell you a git joke, but someone would have to resolve it.',
				'Te contaría un chiste de git, pero alguien tendría que resolverlo.',
			],
			[
				/recruit|reclut|hr/,
				'A recruiter asks for ten years of a three-year-old framework. The framework applies.',
				'Una empresa pide diez años con un framework que tiene tres. Se presenta el framework.',
			],
			[
				/ai|ia|llm|gpt|agent/,
				'An agent, a linter and a test suite walk into a bar. Only one of them says everything is fine.',
				'Entran en un bar un agente, un linter y una batería de tests. Solo uno dice que todo está bien.',
			],
			[
				/redis|cache/,
				'There are two hard things in computing: cache, names and counting to two.',
				'En informática hay dos cosas difíciles: la caché, los nombres y contar hasta dos.',
			],
			[
				/dog|luna|perr/,
				'Luna reviews code too. If she stays asleep, it’s approved.',
				'Luna también revisa código. Si no se despierta, está aprobado.',
			],
			[/meeting|reunion/, 'This joke could have been an email.', 'Este chiste podía haber sido un correo.'],
		];
		let i = J.findIndex(j => j[0].test(n));
		if (i < 0 || (was === 'joke' && !t(/ (?:about|sobre|de) /))) {
			i = (jokeAt || 3) % J.length;
		}
		jokeAt = i + 2;
		return say('joke', J[i][1], J[i][2], ['another one||otro', 'who is he?||¿quién es?'], { trick: 'wink' });
	}
	if (k < 9 && bare && t(/ (?:what does|what is|que significa|que es|meaning of) /) && t(/ (?:lorem|ipsum) /)) return null;
	return null;
};
