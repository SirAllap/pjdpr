import { KB, by, norm } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { MISSL } from './pairs.js';
import { late } from '../late.js';
import { state } from '../state.js';

/* ---- code, hours, languages and offers ---- */
export const CODE_HOURS = c => {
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
			k: 'r21-' + id,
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
		H = 'how do I contact him?||¿cómo le contacto?',
		prev = norm(state.lastQ || '');
	/* show me the code: only what can be opened, with the door */
	if (
		k < 13 &&
		bare &&
		c.tech.length &&
		c.tech[0] !== 'Git' &&
		t(
			/ (?:show|see|read|look at|open|view|sample|samples|example|examples|enseñame|enseña|ver|veo|leer|leo|mirar|muestra|ejemplo|ejemplos|where) /,
		) &&
		t(/ (?:code|codigo|repo|repos|source|github|script|scripts) /) &&
		!late.OFF?.is?.(c.text)
	) {
		const T = c.tech[0];
		if (T === 'Vue')
			return say(
				'pk',
				'Yes, one: PeekBeats, live streaming for music producers, a class project built by three with Vue and Socket.IO. The Vue he writes now is at Smith.ai, and that stays private.',
				'Sí, uno: PeekBeats, streaming en directo para productores de música, un proyecto de clase hecho entre tres con Vue y Socket.IO. El Vue que escribe ahora está en Smith.ai, y eso es privado.',
				['which projects are open source?||¿qué proyectos son de código abierto?', 'what does he do at Smith.ai?||¿qué hace en Smith.ai?'],
				{
					topic: null,
					gate: [L('open the PeekBeats code', 'abrir el código de PeekBeats'), 'https://github.com/JuanAntonioLeonOjeda/Project-3---Streaming-App'],
				},
			);
		const V = KB.filter(d => d.type !== 'job' && d.type !== 'fact' && d.code && /github/.test(d.code) && d.stack.includes(T)),
			jobs = KB.filter(d => d.type === 'job' && d.stack.includes(T)),
			priv = KB.filter(d => d.type === 'project' && !d.code && d.stack.includes(T));
		if (V.length)
			return say(
				'code',
				`${T} you can open and read: ${V.map(d => d.name)
					.slice(0, 5)
					.join(', ')
					.replace(/, ([^,]*)$/, ' and $1')}.${
					jobs.length || priv.length
						? ` The rest is private: ${[...priv.map(d => d.name), ...jobs.slice(0, 2).map(d => d.name)]
								.slice(0, 3)
								.join(', ')
								.replace(/, ([^,]*)$/, ' and $1')}.`
						: ''
				}`,
				`Código de ${T} que puedes abrir y leer: ${V.map(d => d.name)
					.slice(0, 5)
					.join(', ')
					.replace(/, ([^,]*)$/, ' y $1')}.${
					jobs.length || priv.length
						? ` El resto es privado: ${[...priv.map(d => d.name), ...jobs.slice(0, 2).map(d => d.name)]
								.slice(0, 3)
								.join(', ')
								.replace(/, ([^,]*)$/, ' y $1')}.`
						: ''
				}`,
				[`open ${V[0].name}||abre ${V[0].name}`, 'his github?||¿su github?'],
				{ topic: V[0], go: V.slice(0, 2), gate: [L('open ', 'abrir ') + V[0].code.replace('https://', ''), V[0].code] },
			);
		return say(
			'nocode',
			`Not in public: ${T} shows up in his work, but in code I can’t open for you. The public repositories are the best way to see how he writes.`,
			`En público, no: ${T} aparece en su trabajo, pero en código que no puedo abrirte. Lo mejor para ver cómo escribe son sus repositorios públicos.`,
			['which projects are open source?||¿qué proyectos son de código abierto?', 'his github?||¿su github?'],
		);
	}
	/* hours across the ocean, however it is asked */
	if (
		k < 16 &&
		bare &&
		t(
			/ (?:time ?zones?|timezone|huso|husos|franja horaria|zona horaria|est|pst|cst|edt|pdt|us hours|american hours|horario americano|horario de (?:nueva york|eeuu|estados unidos)|east coast|west coast|eastern time|pacific time|overlap) /,
		) &&
		t(/ (?:us|usa|est|pst|cst|edt|pdt|american\w*|new york|nueva york|california|eeuu|estados unidos|east|west|eastern|pacific|overlap|solap\w*) /)
	) {
		const h = z => new Intl.DateTimeFormat(state.es ? 'es-ES' : 'en-GB', { hour: '2-digit', minute: '2-digit', timeZone: z }).format(new Date());
		return say(
			'tz',
			[
				`He is in Seville, on Central European Time. New York runs six hours behind him and California nine, so his afternoon is the East Coast’s morning. Right now it’s ${h('Europe/Madrid')} there and ${h('America/New_York')} in New York.`,
				'Whether he’d move his hours is for him to say; it isn’t in my notes.',
			],
			[
				`Está en Sevilla, en hora de Europa central. Nueva York va seis horas por detrás y California, nueve: su tarde es la mañana de la costa este. Ahora mismo allí son las ${h('Europe/Madrid')} y en Nueva York las ${h('America/New_York')}.`,
				'Si movería su horario lo tiene que decir él; en mis notas no está.',
			],
			['is he open to offers?||¿está abierto a ofertas?', H],
		);
	}
	if (
		k < 14 &&
		bare &&
		t(/ (?:which|what|where|que|cual|por donde|por cual|donde) /) &&
		t(/ (?:first|start|begin|primero|empiezo|empezar|empezamos) /) &&
		t(/ (?:look|see|check|open|read|start|begin|review|visit|try|miro|mirar|ver|veo|abro|abrir|empiezo|empezar) /) &&
		t(/ (?:project|projects|proyecto|proyectos|one|should|deberia|recommend|recomiendas) /) &&
		!t(/ (?:he|did|ship|job|his career|trabajo|commit) /)
	)
		return go('what should I open first', '¿qué abro primero?');
	/* after an offer, "his weakness" is about him too, not only the list */
	if (
		k < 9 &&
		bare &&
		late.OFF?.last &&
		/offer|oferta|experience|requis/.test(prev + norm(late.OFF.last.text || '')) &&
		t(/ (?:weakness\w*|weak points?|weak spots?|punto debil|puntos debiles|debilidad\w*) /)
	) {
		const m = MISSL(late.OFF.last.miss);
		return say(
			'weakoffer',
			[
				m.length ? `For that offer, the gap I can see: ${m.join(', ')}.` : 'For that offer I see no gap in the technologies.',
				'About him: Kubernetes, Azure and Go aren’t in his work yet. And he likes meetings with a clear goal.',
			],
			[
				m.length ? `Para esa oferta, el hueco que veo: ${m.join(', ')}.` : 'Para esa oferta no veo huecos en las tecnologías.',
				'Sobre él: Kubernetes, Azure y Go aún no salen en su trabajo. Y le gustan las reuniones con un objetivo claro.',
			],
			['should I interview him?||¿le entrevisto?', 'and his strengths?||¿y sus puntos fuertes?'],
		);
	}
	if (
		k < 9 &&
		bare &&
		t(/ (?:write|compose|make|escribe|escribeme|haz|hazme|dime|tell|give) /) &&
		t(/ (?:poem|poema|verse|versos|haiku|poetry|poesia) /) &&
		!t(/ (?:love|amor) /)
	)
		return go('a haiku about him', 'un haiku sobre él');
	const P = c.named.find(d => d.type === 'project'),
		PT = P || (state.topic && state.topic.type === 'project' ? state.topic : null),
		short = t(/ (?:short|quick|cortit[oa]|corto|breve|resum\w*|sum up|summar\w*|rapid[oa]) /);
	/* a language he writes: say where, best first, SQL included */
	if (
		k < 14 &&
		bare &&
		t(/ (?:sql|queries) /) &&
		t(/ (?:good|any good|know|knows|strong|bueno|sabe|maneja|se le da|bien|solid) /) &&
		!t(/ (?:which|what|que|cual\w*|nosql) /)
	)
		return say(
			'sql',
			'Yes, it’s daily work. PostgreSQL is what he has used at Smith.ai and TRIGO, and what runs under Alavera, Vecinal and Rumio.',
			'Sí, es su día a día. PostgreSQL es lo que ha usado en Smith.ai y en TRIGO, y lo que hay debajo de Alavera, Vecinal y Rumio.',
			['how long with PostgreSQL?||¿cuánto tiempo con PostgreSQL?', 'which databases?||¿qué bases de datos?'],
		);
	/* a link to something made in X, or "and in React?" right after */
	if (
		k < 14 &&
		bare &&
		c.tech.length &&
		(t(/ (?:link|links|enlace|enlaces|url) /) || (k < 6 && /^r21-(?:no)?code|^r21-pk/.test(state.lastK || '') && t(/ (?:and|y|what about|que tal) /)))
	)
		return CODE_HOURS({ ...c, text: L('show me his code in ', 'enséñame su código en ') + c.tech[0] });
	/* agentglass, from its own repository */
	if (
		k < 16 &&
		PT?.id === 'agentglass' &&
		t(/ (?:how|como) /) &&
		t(/ (?:know|knows|see|sees|find out|sabe|ve|entera|detect\w*|track\w*|watch\w*) /) &&
		t(/ (?:agents?|agentes?|doing|hacen|haciendo|happening|pasa) /)
	)
		return say(
			'hooks',
			'The agents tell it. A small hook, in plain Python, runs at each step of the agent and sends a note to agentglass on the same machine: which tool, which session, whether it is waiting for you. Nothing goes to a cloud.',
			'Se lo cuentan los propios agentes. Un hook pequeño, en Python a secas, corre en cada paso del agente y le manda una nota a agentglass en la misma máquina: qué herramienta, qué sesión y si te está esperando. A la nube no va nada.',
			['does it slow them down?||¿los ralentiza?', 'open agentglass||abre agentglass'],
			{ topic: PT },
		);
	if (k < 11 && PT?.id === 'agentglass' && t(/ (?:slow|slows|slower|slowdown|overhead|ralentiz\w*|lent[oa]s?|frena\w*) /))
		return say(
			'slow',
			'I have no measurement to quote. What the repository says: it doesn’t sit between you and the agent, it listens. Close agentglass and every agent keeps running, and if it can’t be reached, they carry on without it.',
			'No tengo una medida que darte. Lo que dice el repositorio: no se pone en medio, escucha. Si cierras agentglass, los agentes siguen, y si no lo encuentran, tiran sin él.',
			['how does it know what they do?||¿cómo sabe lo que hacen?', 'open agentglass||abre agentglass'],
			{ topic: PT },
		);
	if (k < 16 && PT?.id === 'fulla' && t(/ (?:offline|internet|connection|conexion|wifi|unplug|plane|avion|sin red|signal|cobertura|datos moviles) /))
		return say(
			'offline',
			'It carries on. Everything is written on the phone first, so you can add expenses in a tunnel. When the connection comes back it syncs, and if two phones changed the same thing, both settle on the same answer.',
			'Sigue como si nada. Todo se apunta primero en el móvil, así que puedes meter gastos en un túnel. Cuando vuelve la conexión, sincroniza, y si dos móviles cambiaron lo mismo, los dos acaban con la misma respuesta.',
			['what can Fulla do?||¿qué hace Fulla?', 'where is my data?||¿dónde están mis datos?'],
			{ topic: PT },
		);
	if (
		k < 14 &&
		t(/ (?:convince me|sell him to me|sell me|persuade me|convenceme|vendemelo|vendeme) /) &&
		!t(/ (?:in one|one sentence|una frase|otherwise|lo contrario) /)
	)
		return say(
			'convince',
			[
				'Three things. He carried a company’s whole product alone for 1 year and 4 months. He is building Alavera, a live card game with 226 test suites. And he built agentglass, the tool he works in all day, and gave the code away.',
				'If that convinced you, write to him.',
			],
			[
				'Tres cosas. Llevó él solo el producto entero de una empresa durante 1 año y 4 meses. Está haciendo Alavera, un juego de cartas en directo con 226 baterías de pruebas. Y construyó agentglass, la herramienta en la que trabaja todo el día, y regaló el código.',
				'Si te he convencido, escríbele.',
			],
			['open agentglass||abre agentglass', 'match a job offer||analiza una oferta'],
		);
	if (
		k < 16 &&
		/smith/.test(n) &&
		t(/ (?:exactly|exactamente|que hace|what does|what is|a que se dedica) /) &&
		t(/ (?:and|y) /) &&
		t(/ (?:he|his|him|pinta|el|david|papel|role) /)
	)
		return say(
			'smithrole',
			'Smith.ai answers calls for other businesses, day and night, with AI agents and live receptionists. He is one of the software engineers behind the product: Python and Django services at the back, Vue and TypeScript in front, plus tests, cloud and the LLM integrations.',
			'Smith.ai contesta las llamadas de otras empresas, de día y de noche, con agentes de IA y recepcionistas de verdad. Él es uno de los ingenieros que hacen el producto: servicios en Python y Django por detrás, Vue y TypeScript por delante, y además tests, nube e integraciones con LLM.',
			['what stack do they use?||¿qué tecnologías usan?', 'and before that?||¿y antes de eso?'],
			{ topic: KB.find(d => d.id === 'smith'), go: KB.filter(d => d.id === 'smith') },
		);
	if (
		k < 10 &&
		(PT?.id === 'alavera' || /alavera/.test(prev)) &&
		t(/ (?:when|cuando|fecha|release|date|sale|saldra) /) &&
		!t(/ (?:start|started|empezo|began|empezaste) /)
	)
		return (
			go('when is alavera coming out', '¿cuándo sale Alavera?') ||
			say(
				'avdate',
				'No release date yet. It’s his most ambitious project, and it comes out when it’s ready.',
				'Todavía no hay fecha. Es su proyecto más ambicioso y saldrá cuando esté listo.',
				['what was the hardest part?||¿qué fue lo más difícil?', 'how does it work?||¿cómo funciona?'],
			)
		);
	if (
		k < 14 &&
		bare &&
		t(/ (?:who|quien|tu|you|did you|has) /) &&
		t(/ (?:wrote|written|escrito|escribio|redactado) /) &&
		t(/ (?:this|that|these|esto|eso|estas|respuestas|answers|you|tu) /) &&
		!t(/ (?:about him|sobre el|function|funcion) /) &&
		!t(/ (?:code|codigo|cv|poem|poema|haiku|cards?|cartas) /)
	)
		return say(
			'wrote',
			'He built me and checks what I say; the words were written with coding agents and I pick which ones to use. The facts are his: his CV, his repositories and what he answered when I had gaps. I add nothing of my own except the somersaults.',
			'Me hizo él y él revisa lo que digo; los textos se escribieron con agentes de código y yo elijo cuáles usar. Los datos son suyos: su CV, sus repositorios y lo que contestó cuando me faltaba algo. De mi cosecha solo pongo las volteretas.',
			['how do you work?||¿cómo funcionas?', 'what do you not know?||¿qué no sabes?'],
		);
	if (
		k < 9 &&
		t(/ (?:layer|layers|capa|capas) /) &&
		t(/ (?:what|whats|que|explain|explica) /) &&
		!t(/ (?:show|open|base|arrows?|num\w*|mouse|symbols?|media|function|which|how many|cuant\w*) /)
	)
		return say(
			'layer',
			'Think of Shift: hold it and every key means something else. A layer is that, with more than one Shift. Hold a thumb key and the letters under your fingers become arrows, or numbers, or a mouse. His board has six.',
			'Piensa en la tecla Mayús: la mantienes y cada tecla pasa a ser otra cosa. Una capa es eso, con más de una Mayús. Mantienes un pulgar y las letras bajo tus dedos se vuelven flechas, números o un ratón. Su teclado tiene seis.',
			['show the arrows layer||enséñame la capa de flechas', 'why so few keys?||¿por qué tan pocas teclas?'],
		);
	if (
		k < 12 &&
		bare &&
		t(/ (?:websockets?|web sockets?) /) &&
		t(/ (?:explain|explica\w*|what is|what are|whats|que es|que son|like im|como si|five|cinco|kid|nino) /)
	)
		return say(
			'ws',
			'Normally a page works like the post: you ask, you wait, you get one letter back. A WebSocket is a phone call that nobody hangs up: either side can speak at any time. That’s how you see your rival’s card land in Alavera the moment it’s played. He learned it building that.',
			'Lo normal es que una web funcione por carta: preguntas, esperas y te llega una respuesta. Un WebSocket es una llamada que nadie cuelga: cualquiera de los dos puede hablar cuando quiera. Así ves caer la carta del rival en Alavera en el momento en que la juega. Lo aprendió haciéndolo.',
			['open Alavera||abre Alavera', 'what was the hardest part of Alavera?||¿qué fue lo más difícil de Alavera?'],
		);
	if (
		k < 16 &&
		bare &&
		t(
			/ (?:race conditions?|condicion(?:es)? de carrera|deadlocks?|memory leaks?|big o|solid|design patterns?|patrones de diseno|acid|idempoten\w*|n\+1|cap theorem|dependency injection|inyeccion de dependencias) /,
		) &&
		t(/ (?:know|knows|sabe|conoce|understand\w*|entiende|familiar|suena) /)
	) {
		const n1 = t(/ n\+1 /),
			rc = t(/ (?:race|carrera|deadlock\w*) /);
		return say(
			'concept',
			rc
				? 'I can’t sit the exam for him, but he works where they live: Alavera is a live game with two players and one server, and that is the project that taught him real time. Ask him how the server decides who moved first. Good interview question.'
				: n1
					? 'Django is his daily work, and N+1 is the classic trap there. How he deals with it isn’t in my notes, so ask him: it’s a good question.'
					: 'My notes list what he built, not the theory he can recite. Ask him to explain it with one of his own projects: agentglass is open, so you can check the answer in the code.',
			rc
				? 'No puedo examinarme por él, pero trabaja donde viven: Alavera es un juego en directo con dos jugadores y un servidor, y es el proyecto con el que aprendió tiempo real. Pregúntale cómo decide el servidor quién movió primero. Buena pregunta de entrevista.'
				: n1
					? 'Django es su día a día, y ahí el N+1 es la trampa clásica. Cómo la evita no está en mis notas: pregúntaselo, que es buena pregunta.'
					: 'Mis notas dicen lo que ha construido, no la teoría que sabe recitar. Pídele que te lo explique con un proyecto suyo: agentglass es abierto, así que puedes comprobar la respuesta en el código.',
			['what should I ask him in an interview?||¿qué le pregunto en una entrevista?', 'his most ambitious project?||¿su proyecto más ambicioso?'],
		);
	}
	if (k < 16 && !t(/ (?:tl dr) /) && bare && short && t(/ (?:trayectoria|carrera|career|background|historial|recorrido|path) /))
		return say(
			'path',
			'2022, a full-stack bootcamp. Then a year recruiting developers at Clarity AI. Since March 2023, writing the code himself: OXYGEN, Nextpyme, TRIGO as the only developer, and Smith.ai since January 2026.',
			'2022, bootcamp full-stack. Un año seleccionando desarrolladores en Clarity AI. Desde marzo de 2023, escribiendo él el código: OXYGEN, Nextpyme, TRIGO como único desarrollador y Smith.ai desde enero de 2026.',
			['how did he go from recruiting to coding?||¿cómo pasó de recruiter a programar?', 'what does he do at Smith.ai?||¿qué hace en Smith.ai?'],
		);
	if (
		k < 10 &&
		bare &&
		t(/ (?:tired|bored|burnt|burned|burnout|cansa|cansado|aburre|aburrid[oa]|quemad[oa]|harto) /) &&
		t(/ (?:he|him|el|se|no|le|does|program\w*|code|coding) /) &&
		!t(/ (?:im|i am|estoy|me) /)
	)
		return say(
			'tired',
			'Doesn’t look like it: he finishes work and carries on with his own projects. He says it doesn’t feel like a job, it’s a passion. For a break there’s music, games and Luna, who decides when the lap is hers.',
			'No lo parece: termina de trabajar y sigue con sus proyectos. Dice que no lo vive como un trabajo, que es una pasión. Para descansar tiene la música, los juegos y a Luna, que es quien decide cuándo toca regazo.',
			['what does he do for fun?||¿qué hace para divertirse?', 'who is Luna?||¿quién es Luna?'],
		);
	if (k < 12 && bare && t(/ (?:dark|oscuro|light|claro) /) && t(/ (?:hate|dont like|odio|no me gusta|cant stand|prefer|prefiero|molesta) /)) {
		const d = document.documentElement.dataset.mode === 'light',
			w = t(/ (?:dark|oscuro) /) !== t(/ (?:prefer|prefiero) /);
		return d === w
			? say(
					'mode',
					'You’re already on the right one: I follow your device, and you can change it with the half-moon at the top.',
					'Ya estás en el bueno: sigo lo que diga tu dispositivo, y lo cambias con la media luna de arriba.',
					['who is he?||¿quién es?'],
				)
			: go(w ? 'light mode' : 'dark mode', w ? 'modo claro' : 'modo oscuro');
	}
	if (
		k < 12 &&
		bare &&
		t(/ (?:your|this|tu|esta|the|la) (?:site|page|website|web|pagina|link|button|boton) /) &&
		t(/ (?:broken|broke|doesnt work|not working|buggy|bug|crashed|rota|roto|no funciona|falla|se cuelga|va mal) /)
	)
		return say(
			'broken',
			'Ouch. Which part? He’d want to know: ask me for his contact and I’ll open the email for you. Reloading fixes the shy ones.',
			'Ay. ¿Qué parte? Querrá saberlo: pídeme el contacto y te abro el correo. Recargar arregla los fallos tímidos.',
			[H, 'back to David||volvamos a David'],
		);
	if (k < 14 && bare && t(/ (?:dont|do not|cant|no) (?:speak|hablo|know) /) && t(/ (?:spanish|espanol|castellano) /))
		return say(
			'nospanish',
			'Not at all. His English is at a professional level, this page is in English, and so am I until you write to me in Spanish.',
			'Ningún problema: su inglés es de nivel profesional.',
			['what does he do at Smith.ai?||¿qué hace en Smith.ai?', H],
		);
	if (
		k < 16 &&
		bare &&
		t(/ (?:university|universidad|uni|college|degree|carrera universitaria|grado|informatica|computer science|cs) /) &&
		t(/ (?:study|studied|studies|have|has|estudio|estudiado|tiene|did|go to|fue) /)
	)
		return say(
			'uni',
			'I have no university degree in my notes. What I have: Reboot Academy, full-stack, October 2021 to May 2022, and OXYGEN Academy, MERN, April to June 2023. The rest he learned by building, and most of that code is public.',
			'En mis notas no hay carrera universitaria. Lo que hay: Reboot Academy, full-stack, de octubre de 2021 a mayo de 2022, y OXYGEN Academy, MERN, de abril a junio de 2023. El resto lo aprendió construyendo, y casi todo ese código es público.',
			['his class projects?||¿sus proyectos de clase?', 'how did he get into tech?||¿cómo empezó en esto?'],
		);
	/* someone who hires, and then "does he fit?" */
	if (
		k < 16 &&
		bare &&
		t(/ (?:im|i am|we are|were|estoy|estamos) (?:hiring|recruiting|looking|searching|contratando|buscando) /) &&
		t(/ (?:role|position|developer|engineer|dev|job|puesto|perfil|desarrollador\w*|programador\w*|ingenier\w*) /) &&
		c.tech.length < 3
	) {
		const T = c.tech[0],
			J = T ? KB.filter(d => d.type === 'job' && d.stack.includes(T)) : [];
		return say(
			'hiring',
			[
				T
					? J.length
						? `Then you’re in the right place: he has used ${T} at ${J.slice(0, 3)
								.map(d => d.name)
								.join(', ')
								.replace(/, ([^,]*)$/, ' and $1')}.`
						: `${T} isn’t in his jobs, and better you hear it now.`
					: 'Then paste the offer and I’ll check it line by line, gaps included.',
				'Paste the offer and I’ll tell you what fits and what doesn’t.',
			],
			[
				T
					? J.length
						? `Pues estás en el sitio: ha usado ${T} en ${J.slice(0, 3)
								.map(d => d.name)
								.join(', ')
								.replace(/, ([^,]*)$/, ' y $1')}.`
						: `${T} no aparece en sus trabajos, y mejor que lo sepas ya.`
					: 'Entonces pega la oferta y la repaso línea a línea, huecos incluidos.',
				'Pégame la oferta y te digo qué encaja y qué no.',
			],
			['match a job offer||analiza una oferta', 'what are his weak points?||¿cuáles son sus puntos débiles?'],
			{ go: J.slice(0, 2) },
		);
	}
	if (k < 7 && bare && state.lastK === 'r21-hiring' && t(/ (?:fit|fits|match|good fit|encaja|encajaria|vale|sirve|suit\w*) /))
		return say(
			'fit',
			[
				'On paper, yes: full-stack developer since March 2023, backend first, and one product carried alone. What an offer usually asks and I can’t show: a Senior title, Kubernetes, managing people.',
				'For a real answer I need the text. Paste it and I’ll go line by line.',
			],
			[
				'Sobre el papel, sí: desarrollador full-stack desde marzo de 2023, sobre todo backend, y un producto llevado él solo. Lo que las ofertas suelen pedir y no puedo enseñar: un título de Senior, Kubernetes y dirigir gente.',
				'Para una respuesta de verdad necesito el texto. Pégalo y voy línea a línea.',
			],
			['match a job offer||analiza una oferta', 'should I interview him?||¿le entrevisto?'],
		);
	if (
		k < 16 &&
		t(/ (?:plugins?|extensions?|extensiones) /) &&
		(PT?.id === 'agentglass' || /plugin|agentglass/.test(n)) &&
		t(/ (?:how|como) /) &&
		t(/ (?:work|works|connect|connects|run|runs|talk|install|funcionan?|conectan?|comunican?|instalan?) /)
	)
		return say(
			'plugins',
			'Each plugin runs as its own process, with a token that only opens the doors you granted. You can revoke it whenever you like, and there is a market inside the app to find them. He has written several himself.',
			'Cada plugin corre como un proceso aparte, con un token que solo abre las puertas que le has dado. Se lo quitas cuando quieras, y dentro de la app hay una tienda para encontrarlos. Él mismo ha escrito varios.',
			['his smaller tools?||¿sus herramientas pequeñas?', 'open agentglass||abre agentglass'],
			{ topic: by.agentglass },
		);
	if (
		k < 16 &&
		bare &&
		t(/ (?:3|three|tres|some|a few|unas|give|dame|dime|which|que) /) &&
		t(/ (?:questions?|preguntas?) /) &&
		t(/ (?:test|legit|real|check|catch|trap|pillar\w*|comprobar|probar\w*|verdad|bluff\w*|farol) /)
	)
		return say(
			'three',
			[
				'Three he can’t bluff through:',
				'“In Alavera, how do two players see the same card at the same moment?”',
				'“You were the only developer at TRIGO. What would you do differently?”',
				'“Open agentglass. Show me a part you’re not happy with.”',
			],
			[
				'Tres en las que no vale un farol:',
				'«En Alavera, ¿cómo ven dos jugadores la misma carta a la vez?»',
				'«En TRIGO eras el único desarrollador. ¿Qué harías distinto?»',
				'«Abre agentglass y enséñame una parte que no te convenza.»',
			],
			['his hardest problem?||¿su problema más difícil?', 'should I interview him?||¿le entrevisto?'],
		);
	if (
		k < 12 &&
		P?.id === 'agentglass' &&
		t(/ (?:bad|wrong|worst|downside|downsides|negative|cons|limits|malo|peor|negativo|pegas?|defectos?|inconvenientes?) /)
	)
		return say(
			'cons',
			[
				'Three real ones. The Windows build exists, but nobody has confirmed it on a real machine. On a Mac you have to clear the download warning by hand once. And it assumes you live in a terminal with coding agents: if you don’t, it’s a very pretty window for nothing.',
			],
			[
				'Tres de verdad. La versión de Windows existe, pero nadie la ha confirmado en una máquina real. En Mac hay que quitar a mano, una vez, el aviso de la descarga. Y da por hecho que vives en una terminal con agentes de código: si no, es una ventana muy bonita para nada.',
			],
			['and the good part?||¿y lo bueno?', 'open agentglass||abre agentglass'],
			{ topic: P },
		);
	if (
		k < 10 &&
		bare &&
		t(/ (?:video|videos|youtube|podcast) /) &&
		!t(/ (?:blog|talks?|charlas?) /) &&
		t(/ (?:any|some|is there|are there|his|have|has|hay|algun|suyo|suyos|tiene|him) /)
	)
		return say(
			'video',
			'None of him talking, that I know of. The ones that move are on this page: agentglass, Alavera, Rigset and Solfa each have a short film on their cover.',
			'De él hablando, ninguno que yo sepa. Los que se mueven están en esta página: agentglass, Alavera, Rigset y Solfa tienen un vídeo corto en la portada.',
			['open agentglass||abre agentglass', 'open Rigset||abre Rigset'],
			{ go: [by.agentglass, by.rigset] },
		);
	if (
		k < 14 &&
		bare &&
		t(/ (?:why|pq|porque|por que) /) &&
		t(/ (?:not|dont|no|without|arent|sin) /) &&
		t(/ (?:ai|ia|llm|gpt|chatgpt|model|modelo) /) &&
		t(/ (?:you|contestas|usas|respondes|eres|answer|use|using|contesta|funcionas) /)
	)
		return say(
			'noai',
			'Because I talk about a real person. A model can make up a job he never had and sound sure of it; I can only say what is written down. And there’s no server, no bill and nothing you type leaves this tab. The price: sometimes I don’t get you.',
			'Porque hablo de una persona de verdad. Un modelo puede inventarle un trabajo y sonar muy seguro; yo solo puedo decir lo que está escrito. Y no hay servidor, ni factura, ni sale de esta pestaña nada de lo que escribes. El precio: a veces no te pillo.',
			['how do you work?||¿cómo funcionas?', 'what do you not know?||¿qué no sabes?'],
		);
	if (k < 5 && t(/^ (?:knock knock|toc toc|knock knock knock|toc toc toc) $/))
		return say('kk', 'Who’s there? If it’s Luna, she can’t reach the handle.', '¿Quién es? Si es Luna, no llega al pomo.', [
			'Luna||Luna',
			'it’s a recruiter||soy recruiter',
		]);
	if (k < 5 && state.lastK === 'r21-kk')
		return say(
			'kk2',
			/luna/.test(n)
				? 'Luna who? Exactly. She’s asleep again. She only wanted to know whether the lap was free.'
				: 'Come in, it’s open. There’s a dog on the good chair, so mind where you sit.',
			/luna/.test(n)
				? '¿Qué Luna? Pues eso. Ya se ha vuelto a dormir. Solo quería saber si el regazo estaba libre.'
				: 'Pasa, está abierto. En la silla buena hay una perra, así que mira dónde te sientas.',
			['who is he?||¿quién es?', 'who is Luna?||¿quién es Luna?'],
		);
	if (
		k < 18 &&
		c.named.some(d => d.id === 'trigo') &&
		t(/ (?:compare|compara|difference|diferencia|versus|vs) /) &&
		t(/ (?:today|now|current|ahora|hoy|actual) /)
	)
		return go('compare TRIGO and Smith.ai', 'compara TRIGO y Smith.ai');
	if (
		k < 20 &&
		t(/ (?:repo|repository|repositorio|code|codigo|agentglass) /) &&
		t(/ (?:file|files|archivo|fichero|ficheros|archivos) /) &&
		t(/ (?:first|which|open|start|read|que|cual|primero|leer|abro) /)
	)
		return say(
			'file',
			'In agentglass, hooks/gate_event.py. It is one short Python file with no dependencies, and it opens by explaining itself: how to hold an agent until you say yes, and why it never blocks one by accident. You learn how he thinks in five minutes.',
			'En agentglass, hooks/gate_event.py. Es un archivo de Python corto, sin dependencias, y empieza explicándose: cómo frenar a un agente hasta que digas que sí, y por qué nunca bloquea a ninguno sin querer. En cinco minutos ves cómo piensa.',
			['open agentglass||abre agentglass', 'which projects are open source?||¿qué proyectos son de código abierto?'],
			{
				topic: by.agentglass,
				gate: [L('open that file on GitHub', 'abrir ese archivo en GitHub'), 'https://github.com/SirAllap/agentglass/blob/main/hooks/gate_event.py'],
			},
		);
	if (k < 16 && bare && t(/ (?:convince me|convenceme) /) && t(/ (?:otherwise|lo contrario) /))
		return go(/senior/.test(n) ? 'is he senior?' : 'is he a junior?', /senior/.test(n) ? '¿es senior?' : '¿es junior?');
	if (k < 9 && bare && state.lastK === 'r21-uni' && t(/ (?:problem\w*|matter\w*|issue|importa\w*|malo|bad|grave|pega) /))
		return say(
			'unimatter',
			'That’s for you to weigh. Instead of a diploma I can show you developer jobs since March 2023, one of them as the only developer, and code on GitHub you can read tonight.',
			'Eso lo pesas tú. En lugar de un título puedo enseñarte trabajos de desarrollador desde marzo de 2023, uno de ellos como único desarrollador, y código en GitHub que puedes leer esta noche.',
			['which projects are open source?||¿qué proyectos son de código abierto?', 'why should I hire him?||¿por qué contratarle?'],
		);
	if (
		k < 26 &&
		bare &&
		t(
			/ (?:un poco de todo|poco de todo|de todo un poco|bit of everything|little of everything|jack of all trades|polivalente|todoterreno|generalist\w*|wear many hats|many hats) /,
		)
	)
		return say(
			'generalist',
			[
				'For the skills, yes: at TRIGO he was the only developer for 1 year and 4 months, and at Nextpyme he worked directly with the CEO. Django at the back, React or Vue in front, Docker to ship it.',
				'The timing is his to answer: he works at Smith.ai today.',
			],
			[
				'Por perfil, sí: en TRIGO fue el único desarrollador durante 1 año y 4 meses, y en Nextpyme trabajaba directamente con el CEO. Django por detrás, React o Vue por delante y Docker para sacarlo a la calle.',
				'Lo del momento te lo contesta él: hoy trabaja en Smith.ai.',
			],
			['match a job offer||analiza una oferta', H],
		);
	return null;
};
