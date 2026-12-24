import { evidence } from '../knowledge/evidence.js';
import { by, has, norm } from '../knowledge/projects.js';
import { ESW, L, list } from '../language/language.js';
import { PROJ } from '../memory.js';
import { RECRUIT_FROM, RECRUIT_TO } from '../phrases/recruiters.js';
import { OWN } from '../plans/own-words.js';
import { late } from '../late.js';
import { state } from '../state.js';

/* ---- two questions in one, and whom "it" stands for ---- */
let lastPair = null;
const isJob = d => d?.type === 'job';
export const WHOLE = c => {
	const n =
			' ' +
			norm(c.text)
				.replace(/[’']/g, '')
				.replace(/[^a-z0-9ñ ]/g, ' ')
				.replace(/ +/g, ' ')
				.trim() +
			' ',
		t = r => r.test(n);
	if (n.length < 150 && t(/ (?:english|ingles) /) && t(/ (?:calls?|clients?|clientes|customers?|meetings?|llamadas|reuniones) /))
		return OWN({ ...c, named: [] });
	if (
		n.length < 150 &&
		c.tech.length === 1 &&
		t(/ (?:mentioned|said|dijiste|has dicho|mencionaste|hablaste|talked about) /) &&
		t(/ (?:what (?:is|are|does)|whats|que (?:es|son|hace)|explain|explica\w*) /)
	)
		return { again: L(`what is ${c.tech[0]}?`, `¿qué es ${c.tech[0]}?`), keep: 1 };
	/* two halves that already have one written answer */
	if (
		state.V &&
		n.length < 130 &&
		!(c.named.length && t(/ (?:gana|cobra|sueldo|salary|earns?|paid|salario) /)) &&
		/(?:,|\?| and | y ).+/i.test(c.text.trim())
	) {
		const v = late.embed(late.lex(c.text, state.es)),
			g = v.w.length && late.nearest(v, state.V.bank[0], c.n);
		if (g && g.b.i >= RECRUIT_FROM && g.b.i < RECRUIT_TO && g.s > 0.9 && typeof g.b.t === 'function') return g.b.t();
	}
	return null;
};
export const MISSL = a =>
	(a || []).map(m =>
		state.es
			? m
					.replace(/^a degree$/i, 'titulación')
					.replace(/(\d\+?) years of /i, '$1 años de ')
					.replace(/(\d\+?) years/i, '$1 años')
			: m
					.replace(/^titulaci[oó]n$/i, 'a degree')
					.replace(/(\d\+?) años de /i, '$1 years of ')
					.replace(/(\d\+?) años/i, '$1 years'),
	);
/* one half of a two-part question that only the search would have answered */
export const HALF = c => {
	const n = c.n;
	if (
		c.tech.length === 1 &&
		!c.named.length &&
		c.w.length < 8 &&
		/ (?:know\w*|knows|used?|uses|sabe|usa|usado|conoce|worked|trabajado|experience|experiencia|good|tiene|has) /.test(n)
	) {
		const t = c.tech[0],
			u = evidence(t);
		if (!u.length)
			return { k: 'half-' + t, keep: 1, src: 'none', tell: L(`${t}: I find none in his work.`, `${t}: no aparece en su trabajo.`), next: () => [] };
		const nm = u.slice(0, 3).map(d => d.name),
			l = nm.length > 1 ? nm.slice(0, -1).join(', ') + L(' and ', ' y ') + nm.at(-1) : nm[0];
		return {
			k: 'half-' + t,
			keep: 1,
			src: 'cv',
			tell: L(`${t}, yes: in ${l}${u.length > 3 ? ', among others' : ''}.`, `${t}, sí: en ${l}${u.length > 3 ? ', entre otros' : ''}.`),
			next: () => [L(`how long with ${t}?`, `¿cuánto tiempo con ${t}?`)],
		};
	}
	return null;
};
export const PAIRS = c => {
	const n =
			' ' +
			norm(c.text)
				.replace(/[’']/g, '')
				.replace(/[^a-z0-9ñ+# ]/g, ' ')
				.replace(/ +/g, ' ')
				.trim() +
			' ',
		k = n.split(' ').length - 2,
		t = r => r.test(n),
		P = c.named.find(PROJ),
		was = lastPair;
	lastPair = null;
	if (
		k > 12 &&
		k < 70 &&
		c.text.split('\n').length < 4 &&
		c.tech.length &&
		c.tech.length < 3 &&
		t(/ (?:startup|empresa|company|somos|we are|were|small team|equipo) /) &&
		t(/ (?:buscamos|busco|looking for|we need|necesitamos|need someone|hace falta) /) &&
		!t(/ (?:years|anos|requirements|requisitos|must|nice to have|plus|office|oficina|days|dias|senior|junior) /) &&
		c.tech.every(x => has.has(x))
	) {
		const T = c.tech.map(
			x =>
				x +
				' (' +
				evidence(x)
					.slice(0, 2)
					.map(d => d.name)
					.join(', ') +
				')',
		);
		lastPair = 'pitch';
		return {
			k: 'r18-pitch',
			keep: 1,
			topic: undefined,
			src: 'cv',
			go: evidence(c.tech[0]).slice(0, 3),
			tell: [
				L(
					'On skills, yes: he has worked with ' + list(T) + ', and he does backend and frontend.',
					'Por perfil, sí: ha trabajado con ' + list(T) + ', y hace backend y frontend.',
				),
				L('On timing, that’s his to answer: he works at Smith.ai today.', 'Lo del momento te lo contesta él: hoy trabaja en Smith.ai.'),
			],
			next: () => [L('does he take freelance work?', '¿acepta encargos?'), L('what did he do at TRIGO?', '¿qué hizo en TRIGO?')],
		};
	}
	if (k > 22) return null;
	const say = (id, en, es_, next, o = {}) => {
			lastPair = id;
			return {
				k: 'r18-' + id,
				keep: 1,
				topic: undefined,
				src: 'cv',
				tell: [].concat(L(en, es_)),
				next: () => next.map(p => L(...p.split('||'))),
				...o,
			};
		},
		H = 'how do I contact him?||¿cómo le contacto?',
		on = /^r18-/.test(state.lastK || '');
	const PT = P || (state.topic && PROJ(state.topic) ? state.topic : null),
		bare = !c.named.length;
	/* a question about the person is never answered about the project he was talking about */
	if (
		bare &&
		state.topic &&
		PROJ(state.topic) &&
		!t(/ (?:it|its|this|that|there|ahi|alli|esto|eso|este|ese) /) &&
		t(/ (?:he|his|him|david) /) &&
		t(
			/ (?:team|teams|led|lead|leads|leading|managed?|manager|mentor\w*|disagree\w*|conflicts?|feedback|colleagues|coworkers|boss|pressure|deadlines?|stress|personality|hobbies|kids|live|lives|age|old|english|languages speak) /,
		)
	)
		state.topic = undefined;
	if (
		bare &&
		state.topic &&
		PROJ(state.topic) &&
		!t(/ (?:ahi|alli|esto|eso|este|ese|lo) /) &&
		t(/ (?:equipos?|liderado|lider|gestionado|jefe|desacuerdos?|conflictos?|presion|caracter|edad|ingles|tiempo libre|aficiones) /)
	)
		state.topic = undefined;
	if (
		bare &&
		k < 9 &&
		t(/ (?:see|view|read|look at|show|open|ver|enseñ\w*|ensen\w*|leer|mirar|where is|donde esta) /) &&
		t(/ (?:code|source|repo|codigo|repositorio) /) &&
		PT &&
		/^(?:alavera|vecinal)$/.test(PT.id) &&
		!t(/ (?:chat|page|site|pagina|web|your|tu) /)
	)
		return say(
			'priv',
			`No, ${PT.name} is private: no public link and no code to read. The other covers on this page are public, if you want to see how he writes.`,
			`No, ${PT.name} es privado: no hay enlace ni código que leer. Si quieres ver cómo escribe, los demás proyectos de esta página sí son públicos.`,
			[`how does ${PT.name} work?||¿cómo funciona ${PT.name}?`, 'which projects are open source?||¿qué proyectos son open source?'],
			{ topic: PT },
		);
	if (
		bare &&
		k < 8 &&
		t(/ (?:which|what|que|cuales|cual) /) &&
		t(/ (?:projects|proyectos|ones) /) &&
		t(/ (?:open source|public|publicos|codigo abierto) /) &&
		state.topic &&
		PROJ(state.topic)
	) {
		state.topic = undefined;
		return null;
	}
	if (
		k < 12 &&
		t(/ (?:que edad tiene|cuantos anos tiene|que edad tendra|how old is he|his age|su edad) /) &&
		(bare || / david /.test(n)) &&
		state.lastK !== 'luna' &&
		!/luna/.test(norm(state.lastQ || ''))
	)
		return say(
			'age',
			[
				'My notes don’t give his age. Dates I do have: he has worked as a developer since March 2023, and in tech since April 2022.',
				...(t(/ (?:live|lives) /) ? ['He lives in Seville and works remotely.'] : []),
			],
			[
				'Su edad no está en mis notas. Fechas sí tengo: trabaja de desarrollador desde marzo de 2023, y en empresas de tecnología desde abril de 2022.',
				...(t(/ (?:vive|donde) /) ? ['Vive en Sevilla y trabaja en remoto.'] : []),
			],
			['how many years of experience?||¿cuántos años de experiencia?', 'where does he live?||¿dónde vive?'],
		);
	if (
		k < 11 &&
		bare &&
		t(/ (?:start|join|begin|empezar|incorporar\w*|empieza) /) &&
		t(/ (?:he|can|when|could|puede|podria|cuando) /) &&
		t(
			/ (?:january|february|march|april|may|june|july|august|september|october|november|december|enero|febrero|marzo|abril|mayo|junio|julio|septiembre|octubre|noviembre|diciembre|monday|lunes|next|proxim\w*|now|ya|soon|when|cuando|immediately|inmediat\w*) /,
		) &&
		!t(/ (?:did|code|coding|programar|programming|project|proyecto|career|carrera|smith) /)
	)
		return say(
			'start',
			'He works at Smith.ai today, and I have no start dates in my notes. Ask him.',
			'Hoy trabaja en Smith.ai, y en mis notas no hay fechas. Pregúntaselo a él.',
			['does he take freelance work?||¿acepta encargos?', H],
		);
	if (
		k < 20 &&
		t(/ (?:degree|cs|computer science|graduate|carrera|titulo|titulado|ingenier\w+|universitari\w+) /) &&
		t(/ (?:over|instead|rather|better|antes que|en vez|frente a|mejor que|why|por que) /) &&
		t(/ (?:hire|pick|choose|contratar\w*|elegir\w*|him|someone|alguien) /)
	)
		return say(
			'degree',
			[
				'First, the honest part: there is no degree in my notes. Two full-stack bootcamps, yes.',
				'What he has instead is work you can check: 1 year and 4 months as the only developer of a company’s product, a full-stack job at Smith.ai, and public code you can read before you meet him.',
			],
			[
				'Primero, lo honesto: en mis notas no hay carrera. Sí dos bootcamps full-stack.',
				'Lo que tiene a cambio es trabajo que puedes comprobar: 1 año y 4 meses como único desarrollador del producto de una empresa, un puesto full-stack en Smith.ai y código público que puedes leer antes de conocerle.',
			],
			['open agentglass||abre agentglass', 'does he keep learning?||¿sigue formándose?'],
		);
	if (
		k < 12 &&
		t(/ (?:site|website|page|portfolio|web|pagina|this|esto) /) &&
		t(/ (?:made|built|done|created|hecho|hecha|hizo) /) &&
		t(/ (?:by him|he|himself|him|el|david) /) &&
		/^ (?:is|was|did|has|so|esta|es|lo|la|y) /.test(n) &&
		!P
	)
		return say(
			'made',
			'Yes, it’s his. The 3D is three.js and I’m plain JavaScript: no server and no language model behind me. The code of his portfolio is on GitHub.',
			'Sí, es suya. El 3D es three.js y yo soy JavaScript a secas: sin servidor y sin modelo de lenguaje detrás. El código de su portfolio está en GitHub.',
			['how do you work?||¿cómo funcionas?', 'did an AI write it?||¿la escribió una IA?'],
		);
	if (
		bare &&
		PT &&
		k < 10 &&
		t(/ (?:who (?:else )?(?:worked|helped|built|made)|with him|with whom|quien (?:mas|le ayudo|trabajo)|con quien|alone|solo|by himself) /) &&
		!isJob(state.topic) &&
		t(/ (?:worked|work|helped|with|else|alone|himself|solo|trabajo|ayudo|quien) /)
	)
		return say(
			'who',
			`My notes don’t name anyone else on ${PT.name}.` +
				(/^(?:alavera|vecinal)$/.test(PT.id) ? '' : ' The commit history is public, and that is where you would see it.'),
			`En mis notas no aparece nadie más en ${PT.name}.` +
				(/^(?:alavera|vecinal)$/.test(PT.id) ? '' : ' El historial de commits es público, y ahí se vería.'),
			[`how does ${PT.name} work?||¿cómo funciona ${PT.name}?`, 'does he work well in a team?||¿trabaja bien en equipo?'],
			{ topic: PT },
		);
	if (k < 7 && /^own-(?:why0|story|love)$/.test(state.lastK || '') && t(/ (?:antes|before) /) && t(/ (?:que hacia|hacia|did|do|trabajaba|que) /))
		return say(
			'before',
			'Talent acquisition at Clarity AI, from April 2022 to March 2023: finding candidates and holding the first interviews. Before that, my notes only have the bootcamp, from October 2021.',
			'Selección de talento en Clarity AI, de abril de 2022 a marzo de 2023: buscaba candidatos y hacía las primeras entrevistas. De antes, mis notas solo tienen el bootcamp, desde octubre de 2021.',
			['why did he switch to code?||¿por qué se pasó a programar?', 'where did he learn to code?||¿dónde aprendió a programar?'],
			{ go: [by.clarity] },
		);
	if (PT?.id === 'alavera' && k < 10 && t(/ (?:learn|learned|learnt|aprendio|aprendido|aprendiste) /))
		return { again: L('what was the hardest part of Alavera?', '¿qué fue lo más difícil de Alavera?'), keep: 1 };
	if (
		bare &&
		k < 10 &&
		t(/ (?:tiempo libre|ratos libres|free time|spare time|fuera del trabajo|outside work|when hes not working|weekends?|fines? de semana) /) &&
		t(/ (?:he|his|le|su|hace|hacer|does|gusta|he do) /)
	)
		return say(
			'off',
			'Music, games, and more programming: his own projects this time. Luna supervises.',
			'Música, juegos y más programación, esta vez en sus propios proyectos. Luna supervisa.',
			['who is Luna?||¿quién es Luna?', 'which project is best?||¿cuál es el mejor proyecto?'],
		);
	if (
		bare &&
		k < 8 &&
		t(/ (?:contento|a gusto|feliz|happy|satisfied|enjoying) /) &&
		(state.topic?.type === 'job' && state.topic.id !== 'smith') === false &&
		!t(/ (?:you|estas|eres) /)
	)
		return say(
			'happy',
			'That’s one to ask him. What I can tell you is what he does there.',
			'Eso, mejor a él. Lo que sí te puedo contar es lo que hace allí.',
			['is he open to offers?||¿está abierto a ofertas?', 'what does he do at Smith.ai?||¿qué hace en Smith.ai?'],
		);
	if (
		PT &&
		bare &&
		k < 9 &&
		t(/ (?:he|el|lo|david) /) &&
		t(/ (?:use|uses|usa|using|utiliza) /) &&
		t(/ (?:it|himself|lo|el mismo|daily|every day|a diario) /)
	)
		return PT.id === 'agentglass'
			? say(
					'uses',
					'Every day. It replaced the terminal as his main tool.',
					'A diario. Sustituyó a la terminal como su herramienta principal.',
					['how does agentglass work?||¿cómo funciona agentglass?', H],
					{ topic: PT },
				)
			: say(
					'uses',
					`He hasn’t told me about ${PT.name}. The one he says he uses every day is agentglass.`,
					`De ${PT.name} no me lo ha dicho. La que sí dice que usa a diario es agentglass.`,
					[`why did he build ${PT.name}?||¿por qué hizo ${PT.name}?`, 'what is agentglass?||¿qué es agentglass?'],
					{ topic: PT },
				);
	if (k < 12 && t(/ (?:investors?|investment|funding|invest|inversor\w*|inversion|invertir|financiacion) /))
		return say(
			'invest',
			'My notes say nothing about investors, for any project. If you’re serious about one, write to him.',
			'Mis notas no dicen nada de inversores, en ningún proyecto. Si vas en serio con alguno, escríbele.',
			['which project is best?||¿cuál es el mejor proyecto?', H],
		);
	/* "it" still means the project after a question or two about the person */
	if (
		!(state.topic && (PROJ(state.topic) || state.topic.type === 'job')) &&
		bare &&
		!c.tech.length &&
		state.lastProject &&
		state.lastProjectTurn - state.lastProject[1] < 4 &&
		k < 9 &&
		t(/ (?:it|its) /) &&
		!t(/ (?:he|his|him|weather|time|is it (?:true|ok|hard|possible)) /)
	)
		state.topic = state.lastProject[0];

	if (
		!P &&
		k < 14 &&
		t(/ (?:design\w*|model\w*|disen\w*) /) &&
		t(/ (?:databases?|db|schemas?|data models?|bases? de datos|esquemas?|modelos? de datos) /)
	)
		return say(
			'db',
			'Yes. PostgreSQL behind Django is what he works with every day, and his own backends use it too. Vecinal is a good one to ask him about: each community sees only its own data.',
			'Sí. PostgreSQL detrás de Django es su día a día, y sus propios backends también lo usan. De Vecinal merece la pena preguntarle: cada comunidad ve solo sus datos.',
			['the hardest problem he has solved?||¿el problema más difícil que ha resuelto?', 'what databases?||¿qué bases de datos?'],
			{ go: [by.smith, by.trigo, by.vecinal].filter(Boolean) },
		);
	if (on && was === 'db' && k < 9 && t(/ (?:example|ejemplo|instance|such as) /))
		return { again: L('what is the hardest problem he has solved?', '¿cuál es el problema más difícil que ha resuelto?'), keep: 1 };
	if (
		k < 10 &&
		!P &&
		!c.tech.length &&
		t(/ (?:which|what|cual|que|when|cuando) /) &&
		t(/ (?:oldest|first|earliest|mas antiguo|mas viejo|primer|primero) /) &&
		t(/ (?:projects?|proyectos?) /)
	)
		return say(
			'oldest',
			'Going by public history, PawCook: May 2026. Then Rumio in June, agentglass in July, Fulla and Solfa in September and Rigset in December. The class projects are older, from 2021 to 2023, and the private ones leave no dates I can quote.',
			'Por el historial público, PawCook: mayo de 2026. Después, Rumio en junio, agentglass en julio, Fulla y Solfa en septiembre y Rigset en diciembre. Los de clase son anteriores, de 2021 a 2023, y de los privados no tengo fechas que pueda citar.',
			['which project is the newest?||¿cuál es el proyecto más nuevo?', 'the class projects?||¿los proyectos de clase?'],
		);
	if (
		k < 12 &&
		t(/ (?:tiempo real|real time|realtime|live|websockets?) /) &&
		t(/ (?:he|ha|his|has|built|hecho|done|ever|experience|experiencia|trabajado|sabe) /) &&
		!t(/ (?:solfa|peekbeats|demo|lives|where|donde) /) &&
		!P
	)
		return say(
			'rt',
			'Yes, twice. In Alavera, matches run live over WebSockets: two players who must see the same table at the same time. PeekBeats, a class project built by three, was live streaming for music producers.',
			'Sí, dos veces. En Alavera las partidas van en directo por WebSockets: dos jugadores que tienen que ver la misma mesa a la vez. PeekBeats, un proyecto de clase hecho entre tres, era de emisiones en directo para productores de música.',
			['what was the hardest part of Alavera?||¿qué fue lo más difícil de Alavera?', 'what are WebSockets?||¿qué son los WebSockets?'],
			{ go: [by.alavera] },
		);
	if (on && was === 'rt' && k < 9 && t(/ (?:tecnologi\w*|technolog\w*|tech|stack|con que|what with|with what|como|how) /))
		return say(
			'rttech',
			'WebSockets for the live part, Django and Python for the rules, Redis in between and Celery for what can wait.',
			'WebSockets para lo que va en directo, Django y Python para las reglas, Redis en medio y Celery para lo que puede esperar.',
			['what are WebSockets?||¿qué son los WebSockets?', 'how does Alavera work?||¿cómo funciona Alavera?'],
			{ go: [by.alavera] },
		);
	if (on && /^rt/.test(was || '') && k < 8 && t(/ (?:why|por ?que) /))
		return say(
			'rtwhy',
			'He hasn’t told me how he chose it. The general reason is that a WebSocket stays open, so the server can speak first: your rival plays a card and you see it without asking.',
			'No me ha contado cómo lo eligió. La razón general: un WebSocket se queda abierto, así que el servidor puede hablar primero. Tu rival juega una carta y tú la ves sin preguntar.',
			['what was the hardest part of Alavera?||¿qué fue lo más difícil de Alavera?', H],
		);
	if (
		k < 9 &&
		t(/ (?:harder|tougher|mas dificil|otra mas dificil|mas dura|another|otra) /) &&
		/interview|entrevista|ask him/.test(norm(state.lastQ || '')) &&
		!P
	)
		return say(
			'hardq',
			'Ask how two players see the same card at the same moment in Alavera. Real time was the hardest part for him. Or this one: what do you never let an agent decide?',
			'Pregúntale cómo ven dos jugadores la misma carta a la vez en Alavera. El tiempo real fue lo que más le costó. O esta: ¿qué no dejas nunca que decida un agente?',
			['what is the answer to the first one?||¿y la respuesta a la primera?', H],
		);
	if (on && was === 'hardq' && k < 11 && t(/ (?:answer|respuesta|first|primera) /))
		return { again: L('what is the hardest problem he has solved?', '¿cuál es el problema más difícil que ha resuelto?'), keep: 1 };
	if (
		k < 9 &&
		/salary|sueldo|cobra|gana |earn|salario|money/.test(norm(state.lastQ || '')) &&
		t(/ (?:pista|hint|clue|rough|roughly|aprox\w*|rango|range|ballpark|mas o menos|venga|come on) /)
	)
		return say(
			'hint',
			'Nice try. No hint either: he hasn’t given me a figure, so there is nothing to leak.',
			'Buen intento. Ni pista: no me ha dado ninguna cifra, así que no hay nada que filtrar.',
			['is he open to offers?||¿está abierto a ofertas?', 'tell me a secret||cuéntame un secreto'],
		);
	if (k < 14 && t(/ (?:equity|shares|stock|participaciones|acciones|stock options) /))
		return say(
			'eq',
			'Shares or no shares, that conversation is his. Write to him.',
			'Con participaciones o sin ellas, ahora no cambia de trabajo. En Smith.ai le gustan el equipo, el proyecto y las condiciones.',
			['does he take freelance work?||¿acepta encargos?', 'which projects are open source?||¿qué proyectos son open source?'],
		);
	if (
		k < 10 &&
		t(/ (?:translate|traduc\w*|in spanish|en espanol|al espanol|to spanish) /) &&
		t(/ (?:page|site|website|web|pagina|todo|everything|this) /)
	)
		return say(
			'trpage',
			'I can turn the whole page over: English or Spanish, buttons included. Say which one.',
			'Puedo darle la vuelta a la página entera: español o inglés, botones incluidos. Dime cuál.',
			['put the page in Spanish||pon la página en español', '¿qué hace en Smith.ai?||¿qué hace en Smith.ai?'],
		);
	if (
		k < 14 &&
		c.tech.length === 1 &&
		t(/ (?:you|antes|before|mentioned|dijiste|has dicho|mencionaste) /) &&
		t(/ (?:mentioned|said|dijiste|has dicho|mencionaste|hablaste) /)
	)
		return { again: L(`what is ${c.tech[0]}?`, `¿qué es ${c.tech[0]}?`), keep: 1 };
	if (
		k < 20 &&
		t(/ (?:advice|consejos?|tips?|recomienda|recommend) /) &&
		!t(/ (?:me lo|lo recomiendas|recommend him|puesto|role|position|job|contratar\w*) /) &&
		t(/ (?:student|estudiante|junior|get into|start(?:ing)?|empezar|empiezo|beginner|principiante|tech|programar|code) /)
	)
		return say(
			'advice',
			'He hasn’t written any advice, and I won’t sign some in his name. What he did, you can copy: a part-time bootcamp while he worked, then small apps, then jobs where he did a bit of everything. And he has kept building his own things after work ever since.',
			'No ha escrito ningún consejo, y no voy a firmar uno en su nombre. Lo que hizo sí se puede copiar: un bootcamp a tiempo parcial mientras trabajaba, luego aplicaciones pequeñas y después trabajos donde hacía de todo. Y desde entonces, sus propios proyectos al salir.',
			['how did he get into coding?||¿cómo empezó a programar?', 'the class projects?||¿los proyectos de clase?'],
		);
	if (
		k < 10 &&
		t(/ (?:cuter|cutest|prettier|mas mono|mas mona|mas guapo|mas guapa|prefier\w*|better|mejor) /) &&
		t(/ luna /) &&
		t(/ (?:you|tu|or|o) /)
	)
		return say(
			'cute',
			'Luna, and it isn’t close. She has ears. I have two pixels and a good attitude.',
			'Luna, y por mucho. Ella tiene orejas. Yo tengo dos píxeles y buena actitud.',
			['can I pet her?||¿puedo acariciarla?', 'who is Luna?||¿quién es Luna?'],
		);
	if (
		k < 16 &&
		P?.id === 'rigset' &&
		t(/ (?:compatible|work with|works with|support\w*|funciona con|sirve|soporta|my mouse|mi raton|logitech|razer|corsair|keychron) /) &&
		!t(/ (?:windows|mac|macos|gnome|kde|ubuntu) /)
	) {
		const R = [
			[/ (?:superlight|pro x) /, 'Logitech G PRO X SUPERLIGHT'],
			[/ (?:mx master|master 3) /, 'MX Master 3'],
			[/ mx keys /, 'MX Keys Mini'],
			[/ (?:keychron|q3) /, 'Keychron Q3'],
			[/ (?:yeti|nano) /, 'Blue Yeti Nano'],
			[/ (?:xm4|wh 1000) /, 'Sony WH-1000XM4'],
		].find(([r]) => t(r));
		return R
			? say(
					'rig',
					`Yes, the ${R[1]} is one of the exact models it was built around.`,
					`Sí, el ${R[1]} es uno de los modelos exactos con los que está hecho.`,
					['how does Rigset work?||¿cómo funciona Rigset?', 'open Rigset||abre Rigset'],
					{ topic: P, go: [P] },
				)
			: say(
					'rig',
					[
						'I don’t see that one on the list of models it knows, and Rigset goes by exact model. The mice it has are the Logitech G PRO X SUPERLIGHT and the MX Master 3.',
						'There is a “New device” card, with starter kits and a guide, for adding your own.',
					],
					[
						'Ese no lo veo en la lista de modelos que conoce, y Rigset va por modelo exacto. Los ratones que trae son el Logitech G PRO X SUPERLIGHT y el MX Master 3.',
						'Para añadir el tuyo tiene una tarjeta de «New device», con plantillas y una guía.',
					],
					['how does Rigset work?||¿cómo funciona Rigset?', 'open Rigset||abre Rigset'],
					{ topic: P, go: [P] },
				);
	}
	if (
		k < 8 &&
		t(/ (?:prove it|demuestralo|pruebalo|show me proof|proof|pruebas) /) &&
		/belie|creo|trust|fio|mentir|lying|liar/.test(norm(state.lastQ || ''))
	)
		return say(
			'proof',
			'Fine. Open agentglass on GitHub: over 3,000 public commits, with dates, that I couldn’t fake with two eyes and no hands. His jobs are on LinkedIn, where former colleagues can see them too.',
			'Vale. Abre agentglass en GitHub: más de 3.000 commits públicos, con fecha, que yo no podría falsificar con dos ojos y sin manos. Sus trabajos están en LinkedIn, donde también los ven sus antiguos compañeros.',
			['open agentglass||abre agentglass', 'his linkedin?||¿su linkedin?'],
		);
	if (
		k < 16 &&
		t(/ (?:your|ur|tu|which|cual) /) &&
		t(/ (?:favou?rite|favorito|preferido) /) &&
		t(/ (?:project|proyecto|one|uno) /) &&
		t(/ (?:one|only|single|pick|not all|dont say all|uno|solo|elige) /)
	)
		return say(
			'fav',
			'agentglass. I’m biased: it is a home for terminal creatures.',
			'agentglass. No soy imparcial: es una casa para bichos de terminal.',
			['how does agentglass work?||¿cómo funciona agentglass?', 'and yours second?||¿y el segundo?'],
			{ topic: by.agentglass, go: [by.agentglass] },
		);
	if (on && was === 'fav' && k < 7 && t(/ (?:second|segundo) /))
		return say(
			'fav2',
			'Alavera. Somebody has to look after the cards while he sleeps.',
			'Alavera. Alguien tiene que cuidar de las cartas mientras él duerme.',
			['how does Alavera work?||¿cómo funciona Alavera?', H],
			{ topic: by.alavera, go: [by.alavera] },
		);
	return null;
};
for (const w of 'trece puntos ventana contexto automatizados automatizado automaticos pruebas somos mira venga jefe jefa reunion reuniones aficiones jugar juego vale entiendo pregunta preguntas respuesta seguridad velocidad rapido lento todavia siempre nunca nada todo todos cuesta gratis ahora manana ayer hoy luego despues antes entre sobre hasta desde sin'.split(
	' ',
))
	ESW.add(w);

Object.assign(late, { MISSL });
