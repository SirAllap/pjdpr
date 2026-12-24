import { by, norm } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { PROJ } from '../memory.js';
import { gateMail } from './basics.js';
import { state } from '../state.js';

/* ---- David's own answers. They go before anything the notes would guess ---- */
let ownLast = null;
const OWN_SEEN = new Set();
export const OWN = c => {
	const n =
			' ' +
			norm(c.text)
				.replace(/[’']/g, '')
				.replace(/[^a-z0-9ñ+# ]/g, ' ')
				.replace(/ +/g, ' ')
				.trim() +
			' ',
		k = n.split(' ').length - 2,
		t = r => r.test(n);
	if (k > 26) return null;
	const you = / (?:are you|do you|would you|can you|estas|buscas|aceptas|haces|eres|escuchas) /.test(n),
		named = c.named.some(PROJ),
		job = c.named.some(d => d.type === 'job' && d.id !== 'smith');
	const say = (id, en, es_, next, o = {}) => {
		ownLast = id;
		OWN_SEEN.add(id);
		return {
			k: 'own-' + id,
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: [].concat(L(en, es_)),
			next: () => {
				const z = next.filter(
					p =>
						!(
							(/open to offers/.test(p) && OWN_SEEN.has('avail')) ||
							(/freelance work/.test(p) && OWN_SEEN.has('free')) ||
							(/remote or office/.test(p) && OWN_SEEN.has('remote'))
						),
				);
				return (z.length ? z : next.slice(0, 1)).map(p => L(...p.split('||')));
			},
			...o,
		};
	};
	const mail = (a, b) => ({ gate: gateMail(a, b) }),
		M = 'match a job offer||analiza una oferta',
		H = 'how do I contact him?||¿cómo le contacto?',
		D = 'what does he do at Smith.ai?||¿qué hace en Smith.ai?',
		O = 'which projects are open source?||¿qué proyectos son open source?',
		F = 'does he take freelance work?||¿acepta encargos?',
		R = 'remote or office?||¿remoto u oficina?',
		A = 'is he open to offers?||¿está abierto a ofertas?';
	if (/^own-/.test(state.lastK || '') && k < 8) {
		if (
			t(
				/^ (?:(?:and|but|y|pero|ok|oh|ah|vaya|oye) )*(?:why|why not|how come|por ?que|por ?que no|porque|porque no|y eso|and why)(?: (?:is that|not|no|then|entonces|asi))? $/,
			)
		) {
			if (/avail|happy/.test(ownLast))
				return say(
					'why',
					'That’s one to ask him. What I can tell you is what he does there.',
					'Eso, mejor a él. Lo que sí te puedo contar es lo que hace allí.',
					[D, F],
				);
			if (ownLast === 'free')
				return say(
					'why',
					'Because his evenings are taken: after work he builds his own projects. Everything on this page that isn’t a job comes from those hours.',
					'Porque las tardes ya las tiene cogidas: después del trabajo hace sus propios proyectos. Todo lo que ves aquí que no es un empleo sale de esas horas.',
					[O, 'which project is best?||¿cuál es el mejor proyecto?'],
				);
			if (/^(?:least|most|love)$/.test(ownLast))
				return say(
					'why',
					ownLast === 'least'
						? 'He didn’t tell me the reason. My guess, as a cursor: a meeting has no undo.'
						: 'It goes back a long way: machines had him since he was a kid. Making an app out of an idea is what hooked him.',
					ownLast === 'least'
						? 'La razón no me la ha dado. Mi teoría de cursor: una reunión no tiene deshacer.'
						: 'Le viene de lejos: de pequeño ya le tiraban las máquinas. Convertir una idea en una aplicación fue lo que le enganchó.',
					['how did he get into coding?||¿cómo empezó a programar?', D],
				);
			if (ownLast === 'remote')
				return say(
					'why',
					'He hasn’t given me the reason, only the preference. What I can see is that it works: most of his jobs have been remote, and he is remote now.',
					'La razón no me la ha dado, solo la preferencia. Lo que sí veo es que le funciona: casi todos sus trabajos han sido en remoto, y el de ahora también.',
					['where does he live?||¿dónde vive?', A],
				);
		}
		if (
			/avail|free|happy/.test(ownLast) &&
			t(/ (?:contact|write|email|escrib\w*|contact\w*) /) &&
			t(/ (?:still|anyway|why|even|aun asi|igual|para que|por que) /)
		)
			return say(
				'still',
				'Yes, write to him. If it’s about agentglass or another of his open-source projects, even better.',
				'Sí, escríbele. Y si es sobre agentglass u otro de sus proyectos open source, mejor todavía.',
				[O],
				mail('Hello', 'Hola'),
			);
	}
	const P9 = c.named.find(PROJ);
	/* a "why" that brings its own question is not a follow-up */
	if (
		k < 16 &&
		!P9 &&
		!job &&
		t(/ (?:why|por ?que|reasons?|razones|motivos) /) &&
		t(/ (?:hire|hiring|choose|pick|contratar\w*|elegir\w*|ficharl\w*|contrataria\w*) /) &&
		t(/ (?:him|david|this guy|he|contratarl\w*|contratarte|ficharl\w*|elegirl\w*|el|you) /) &&
		!t(/ (?:not|no|shouldnt|over|instead|than|en vez|antes que|did|names?) /)
	) {
		const w = L('why should I hire him?', '¿por qué contratarle?');
		if (c.text !== w) {
			state.lastK = null;
			return { again: w, keep: 1 };
		}
	}
	if (
		!P9 &&
		!job &&
		k < 12 &&
		t(/ (?:tests?|testing|tested|pruebas automat\w*) /) &&
		t(/ (?:experience|experiencia|background|does he|has he|know\w*|sabe|tiene|hace|escribe|automated|automatizad\w*|good at|write\w*) /) &&
		!t(/ (?:tdd|first|e2e|unit|cypress|jest|pytest|playwright|selenium|vitest|framework|tools?|herramientas?|which|que usa|how many|cuant\w*) /)
	) {
		const w = L('does he write tests?', '¿hace tests en sus trabajos?');
		if (!/^(?:does he write tests\?|¿hace tests en sus trabajos\?)$/.test(c.text)) return { again: w, keep: 1 };
	}
	if (
		!P9 &&
		!job &&
		c.tech.length &&
		k < 12 &&
		t(/ (?:background|bakground|backgroud|backround|trayectoria|experince|experiense) /) &&
		t(/ (?:what|wat|whats|hows|how|cual|que|tell) /) &&
		!t(/ (?:years|anos|long|cuant\w*|much) /)
	) {
		const w = L('where has he used ', '¿dónde ha usado ') + c.tech[0] + '?';
		return { again: w, keep: 1 };
	}
	/* Alavera, in his words */
	const ALA = P9?.id === 'alavera' || (!P9 && !job && state.topic?.id === 'alavera' && k < 8);
	if (
		ALA &&
		k < 16 &&
		t(/ (?:hardest|hard|difficult|toughest|trickiest|challeng\w*|struggl\w*|dificil\w*|complicad\w*|reto|costo|cost|duro|trouble|problems?) /) &&
		!t(/ (?:his most|mas dificil que ha|interview|game|partida|win|ganar|play|cost me) /)
	)
		return say(
			'alahard',
			[
				'Real time. He started out knowing little about WebSockets, and a live card game is a tough way to learn them: messages, events, and two players who must see the same thing at once.',
				'He learned it on the way, and he also leans on AI to make the product more reliable.',
			],
			[
				'El tiempo real. Empezó sabiendo poco de WebSockets, y un juego de cartas en directo es una forma dura de aprenderlos: mensajes, eventos y dos jugadores que tienen que ver lo mismo a la vez.',
				'Lo fue aprendiendo sobre la marcha, y también se apoya en la IA para que el producto sea más fiable.',
			],
			['how does it work?||¿cómo funciona?', 'when does it come out?||¿cuándo sale?'],
			{ topic: by.alavera, go: [by.alavera] },
		);
	if (
		ALA &&
		k < 14 &&
		t(
			/ (?:release\w*|launch\w*|come out|comes out|coming out|out yet|when can i play|when will|publish\w*|sale|saldra|lanza\w*|estrena\w*|publica\w*|fecha de (?:salida|lanzamiento)|available|disponible|jugar ya|play it|play now|finished|terminad[oa]|lista|beta) /,
		) &&
		!t(/ (?:code|codigo|how do (?:you|i) play|como se juega|source|deploy\w*) /)
	)
		return say(
			'aladate',
			'No release date yet. It’s his most ambitious project, and it comes out when it’s ready.',
			'Todavía no hay fecha. Es su proyecto más ambicioso y saldrá cuando esté listo.',
			['what was the hardest part?||¿qué fue lo más difícil?', 'how does it work?||¿cómo funciona?'],
			{ topic: by.alavera, go: [by.alavera] },
		);
	/* money */
	if (
		!P9 &&
		!job &&
		k < 16 &&
		t(
			/ (?:salary|salaries|sueldo|salario|pretensiones|compensation|day rate|cuanto (?:cobra|gana|pide|quiere ganar)|how much (?:does he|would he|is he) (?:earn|make|want|charge|cost|ask\w*)) /,
		) &&
		!t(/ (?:k|000|smith pay|range is|rango) /)
	)
		return say(
			'money',
			'That number isn’t in my notes, and it’s his to discuss. Write to him.',
			'Esa cifra no está en mis notas, y eso lo habla él. Escríbele.',
			[A, F],
		);
	/* does he love it */
	if (
		!job &&
		!named &&
		k < 12 &&
		t(
			/ (?:does he (?:really |still |even )?(?:love|enjoy|like) (?:coding|programming|to code|his (?:job|work)|what he does|developing)|le (?:apasiona|gusta|encanta) (?:mucho |de verdad )?(?:programar|la programacion|su trabajo|lo que hace|su curro)|is he passionate|passion|apasionado|pasion|since he was (?:a kid|little|young|a child)|desde (?:pequeno|nino|chico)|as a (?:kid|child)|de (?:pequeno|nino)) /,
		) &&
		!t(/ (?:smith|smithai|most|least|mas|menos|part|parte) /)
	)
		return say(
			'love',
			'He does. Machines had him since he was a kid: the hardware, the software, taking things apart. In his words, it isn’t like a job to him, it’s a passion.',
			'Sí. De pequeño ya le tiraban las máquinas: el hardware, el software, el cacharreo. Dice que para él no es como un trabajo, es una pasión.',
			['how did he get into coding?||¿cómo empezó a programar?', 'what does he like most about it?||¿qué es lo que más le gusta?'],
		);
	/* helping with one of his projects, or asking whether you can have it */
	if (
		P9 &&
		k < 14 &&
		t(/ (?:contribut\w*|contribuir|colabora\w*|pull requests?|open an issue|help (?:with|out)|ayudar) /) &&
		t(/ (?:can|could|may|how|i|we|puedo|podemos|podria|como) /) &&
		!/^(?:alavera|vecinal)$/.test(P9.id)
	)
		return say(
			'help',
			`Yes, the code is public: open an issue or a pull request on GitHub. And if you want to talk about ${P9.name} first, write to him. His open-source projects are what he makes time for.`,
			`Sí, el código es público: abre una issue o un pull request en GitHub. Y si antes quieres hablar de ${P9.name}, escríbele. Para sus proyectos open source sí saca tiempo.`,
			['how does it work?||¿cómo funciona?', H],
			{ topic: P9, go: [P9] },
		);
	if (P9 && k < 8 && t(/ (?:available|disponible) /)) return { again: L(`can I download ${P9.name}?`, `¿se puede descargar ${P9.name}?`), keep: 1 };
	if (
		!P9 &&
		t(/ (?:available|disponible|free|libre|time|hueco|can (?:he|we|i)|podria\w*|puede|puedo|podemos) /) &&
		t(/ (?:call|chat|meeting|coffee|videocall|interview|llamada|cafe|reunion|charla|entrevista|hablar) /) &&
		k < 18 &&
		!t(/ (?:video ?call app|phone number|telefono|smith) /)
	)
		return say(
			'call',
			'His calendar isn’t something I can see. Write to him with two or three times that work for you. Say what it’s about and he’ll answer you himself.',
			'Su agenda no la veo. Escríbele con dos o tres huecos que te vengan bien. Cuéntale de qué va y te contesta él.',
			[A, 'what time is it there?||¿qué hora es allí?'],
			mail('A call', 'Una llamada'),
		);
	if (
		t(/ (?:why|how come|por ?que|para que) /) &&
		t(/ (?:contact\w*|write|email|escrib\w*|contratar\w*) /) &&
		t(/ (?:not looking|isnt looking|not available|isnt available|no busca|no esta buscando|no quiere cambiar) /)
	)
		return say(
			'still',
			'Because he reads it and answers himself. And if it’s about agentglass or another of his open-source projects, even better.',
			'Porque lo lee y contesta él mismo. Y si es sobre agentglass u otro de sus proyectos open source, mejor todavía.',
			[O],
			mail('Hello', 'Hola'),
		);
	/* how he got here */
	if (
		!named &&
		!t(/ (?:trigo|oxygen|nextpyme|language|lenguaje|python|django|react|vue) /) &&
		(t(
			/ (?:did he always want|siempre quiso|why recruit\w*|why (?:was|did) he (?:a )?(?:recruiter|work as a recruiter|work in (?:recruiting|hr|talent))) /,
		) ||
			(t(/ (?:why|how come|how|what made|por ?que|como|que le (?:hizo|llevo)|motivo|razon) /) &&
				((t(/ (?:switch\w*|chang\w*|leave|left|quit|dejar|move[ds]?|go|went|jump\w*|get|got|paso|pasar|cambi\w*|salto|dejo) /) &&
					t(
						/ (?:recruit\w*|recruiting|recruiter|talent|clarity|hr|rrhh|human resources|recursos humanos|seleccion|career|careers|carrera|into (?:tech|coding|programming|software|development|it)|sector|a programar|a la programacion) /,
					)) ||
					t(
						/ (?:become|became|start\w*|begin|began|empez\w*|hizo|hacerse|metio|dedica\w*) (?:\w+ ){0,3}(?:coding|programming|programar|programacion|programador|developer|desarrollador|engineer|software|tech|informatica|code|esto) /,
					))))
	)
		return say(
			'why0',
			[
				'Almost the other way round: he got into recruiting because of his technical side. He was already starting to study programming.',
				'Machines had him since he was a kid: hardware, software, taking things apart. So he went deeper, built his first apps and was hooked. In his words, it isn’t like a job to him, it’s a passion.',
			],
			[
				'Casi fue al revés: entró en selección gracias a su parte técnica, porque ya estaba empezando a estudiar programación.',
				'De pequeño ya le tiraban las máquinas: el hardware, el software, el cacharreo. Así que fue más a fondo, montó sus primeras aplicaciones y se enganchó. Dice que para él no es como un trabajo, es una pasión.',
			],
			['where did he learn to code?||¿dónde aprendió a programar?', 'what did he do in recruiting?||¿qué hacía en selección?'],
			{ go: [by.clarity] },
		);
	/* what he likes most and least */
	if (
		/^own-(?:most|least|love|happy)$/.test(state.lastK || '') &&
		k < 8 &&
		t(/ (?:least|less|menos|worst|peor) /) &&
		!t(/ (?:years|anos|problem|bug|problema) /)
	)
		return say(
			'least',
			'Meetings without a clear goal. He says he doesn’t have many, so he’s doing fine.',
			'Las reuniones sin un objetivo claro. Dice que no tiene muchas, así que lo lleva bien.',
			['what is the hardest thing he has built?||¿qué es lo más difícil que ha hecho?', D],
		);
	const least = t(
		/ (?:least|hates?|dislik\w*|worst|boring|bores?|annoy\w*|cant stand|doesnt (?:he )?(?:like|enjoy)|(?:doesnt|does he not|not) (?:like|enjoy)|menos (?:le )?(?:gusta|disfruta|mola)|gusta menos|odia|detesta|aburre|no le gusta|no soporta|molesta|peor) /,
	);
	if (
		!job &&
		!named &&
		k < 16 &&
		t(
			/ (?:work|job|working|coding|programming|day to day|at smith|part|parte|trabajo|curro|programar|dia a dia|most|mas|menos|least|kind of (?:work|problems?|tasks?)|tareas?|problemas?|he|le|lo q|that|odia|hates?) /,
		) &&
		(least ||
			t(
				/ (?:(?:like|likes|enjoys?|loves?) (?:the )?(?:most|best|doing)|favou?rite (?:part|kind|type|thing)|what does he (?:like|enjoy|love) (?:about|in|at|when)|mas (?:le )?(?:gusta|disfruta|apasiona)|(?:gusta|disfruta|apasiona|mola) mas|mas (?:le )?mola|(?:enjoys?|likes?|loves?) (?:solving|working on)|(?:problems?|tasks?|work) (?:does|do) (?:he|you) (?:like|enjoy|love)|parte favorita|motivates? him|le motiva|que le gusta (?:de|del|hacer en|cuando)|gets him (?:excited|going)|excites? him) /,
			)) &&
		!t(
			/ (?:project|proyecto|dog|luna|editor|language|lenguaje|colou?r|keyboard|teclado|music|musica|game|juego|food|comida|book|libro|worst (?:project|job|bug)|peor (?:proyecto|trabajo|bug)|company|empresa) /,
		)
	) {
		if (least && !t(/ (?:most|mas) /))
			return say(
				'least',
				'Meetings without a clear goal. He says he doesn’t have many, so he’s doing fine.',
				'Las reuniones sin un objetivo claro. Dice que no tiene muchas, así que lo lleva bien.',
				['and what does he like most?||¿y lo que más le gusta?', D],
			);
		return say(
			'most',
			[
				'A new project while it is still a conversation: what it could be, where it could go. And the opposite, the problem that has been stuck for a long time.',
				'Security and continuous deployment too.',
			].concat(least ? ['The part he likes least: meetings without a clear goal.'] : []),
			[
				'Un proyecto nuevo cuando todavía es una conversación: qué podría ser, por dónde podría salir. Y lo contrario, el problema que lleva mucho tiempo atascado.',
				'También la seguridad y el despliegue continuo.',
			].concat(least ? ['Lo que menos: las reuniones sin un objetivo claro.'] : []),
			least ? [D] : ['and what does he like least?||¿y lo que menos le gusta?', D],
		);
	}
	if (
		!P9 &&
		k < 12 &&
		t(/ (?:meetings?|reuniones|reunion) /) &&
		t(/ (?:like|likes|hate|hates|enjoy\w*|love|loves|gustan?|odia|soporta|lleva|think of|opina) /)
	)
		return say(
			'least',
			'The ones with a clear goal, fine. The ones without it are the part he likes least. He says he doesn’t have many.',
			'Las que tienen un objetivo claro, bien. Las que no lo tienen son lo que menos le gusta. Dice que no tiene muchas.',
			['and what does he like most?||¿y lo que más le gusta?', D],
		);
	if (
		k < 16 &&
		!t(/ (?:week one|first week|day one|month|primera semana|primer dia|primer mes|what can he do|que haria|que puede hacer) /) &&
		t(/ (?:contratarl\w*|ficharl\w*|hire him|recruit him) /) &&
		t(/ (?:quiero|queremos|want|lets|how do i|how can i|que hago|como (?:lo|le)|i will|ya) /) &&
		!t(/ (?:why|por que|should|no quiero|dont) /)
	)
		return say(
			'avail',
			'I’d pack that enthusiasm in an email: he works at Smith.ai today, and he’ll answer you himself.',
			'Esas ganas, a un correo: hoy trabaja en Smith.ai, y te contesta él.',
			[O, R],
			mail('Hello', 'Hola'),
		);
	if (/^own-(?:remote|avail)$/.test(state.lastK || '') && k < 9 && t(/ (?:remote|remoto) /) && t(/ (?:if|si|what about|and|y) /))
		return say(
			'avail',
			'Then the place would be right. The rest is for him to answer: write to him.',
			'Entonces el sitio encajaría. Lo demás te lo contesta él: escríbele.',
			[M, F],
		);
	if (!P9 && k < 16 && t(/ (?:english|ingles) /) && t(/ (?:calls?|clients?|clientes|meetings?|llamadas|reuniones) /))
		return say(
			'eng',
			'Yes. Spanish is his first language and his English is at a professional level. For calls with clients in particular, ask him: it isn’t something he has told me about.',
			'Sí. El español es su lengua materna y su inglés es de nivel profesional. De llamadas con clientes en concreto no me ha contado nada: pregúntaselo.',
			[H, 'has he worked remotely?||¿ha trabajado en remoto?'],
		);
	if (
		!P9 &&
		k < 12 &&
		t(/ (?:vecinos|neighbou?rs?|residents|comunidad de vecinos|vecindario) /) &&
		t(/ (?:proyecto|project|app|ensen\w*|show|ver|see|el de|the one) /)
	)
		return { again: L('what is Vecinal?', '¿qué es Vecinal?'), keep: 1 };
	if (P9?.id === 'vecinal' || (state.topic?.id === 'vecinal' && !P9 && !job && k < 8)) {
		const V9 = by.vecinal;
		if (t(/ (?:public|publico|private|privado|open source|codigo|code|link|enlace|see it|verlo|probarlo|try it) /) && k < 12)
			return say(
				'vecpriv',
				'No, it’s private: there is no public link and no code to read. What you see on the page is its cover.',
				'No, es privado: no hay enlace público ni código que leer. Lo que ves en la página es su portada.',
				['how does it work?||¿cómo funciona?', H],
				{ topic: V9, go: [V9] },
			);
	}
	if (ownLast === 'vecpriv' && state.lastK === 'own-vecpriv' && t(/ (?:why|por ?que) /) && k < 8)
		return say(
			'vecpriv',
			'He hasn’t told me the reason. With the private ones I show the cover and what it does, and I stop there.',
			'El motivo no me lo ha contado. De los privados enseño la portada y lo que hacen, y ahí me paro.',
			['how does it work?||¿cómo funciona?', H],
			{ topic: by.vecinal },
		);
	if (
		k < 9 &&
		!P9 &&
		t(
			/ (?:which|cual|what) (?:one )?(?:does he use|is he using|usa|utiliza|of them)?(?: \w+)? ?(?:now|ahora|today|hoy|at the moment|actualmente|currently) /,
		) &&
		(c.tech.length > 1 || / (?:react|vue) /.test(' ' + norm(state.lastQ || '') + ' '))
	)
		return say(
			'uinow',
			'Vue, at Smith.ai, with TypeScript. React is what his own projects use: agentglass, Alavera and Rumio.',
			'Vue, en Smith.ai, con TypeScript. React es lo que usan sus proyectos: agentglass, Alavera y Rumio.',
			[D, 'which project is best?||¿cuál es el mejor proyecto?'],
		);
	if (t(/ windows /) && k < 16 && (P9?.id === 'agentglass' || (!P9 && state.topic?.id === 'agentglass')))
		return say(
			'win',
			'agentglass has a Windows build, but nobody has confirmed it on a real machine yet. Linux and macOS work today. And it’s free, with public code.',
			'agentglass tiene versión para Windows, pero nadie la ha confirmado todavía en una máquina de verdad. En Linux y macOS funciona hoy. Y es gratis, con el código a la vista.',
			['how does agentglass work?||¿cómo funciona agentglass?', 'open agentglass||abre agentglass'],
			{ topic: by.agentglass },
		);
	/* names */
	if (
		k < 14 &&
		t(/ (?:name|names|named|called|nombre|nombres|llama|llaman|naming) /) &&
		t(
			/ (?:why|where|how|who|mean|means|meaning|story|origin|come|came|from|por que|porque|de donde|donde|quien|como|significa\w*|viene|vienen|origen|historia|elig\w*|chose|choose|pick\w*) /,
		) &&
		(P9 ||
			t(/ (?:projects?|proyectos?|names|nombres|apps?) /) ||
			(state.topic && PROJ(state.topic) && t(/ (?:it|its|the name|ese|este|el nombre|se llama|that name) /))) &&
		!t(/ (?:his name|your name|tu nombre|su nombre|sirallap|te llamas|luna|dpr|omarchy|variable|variables) /)
	) {
		const d = P9 || (!t(/ (?:projects|proyectos|names|nombres) /) && state.topic && PROJ(state.topic) ? state.topic : null);
		return say(
			'name',
			d
				? `There’s no big story behind “${d.name}”. It took a lot of going round in circles, and it stayed because it sounded right.`
				: 'No big story behind them. It took a lot of going round in circles, and the ones that sounded right stayed.',
			d
				? `Detrás de «${d.name}» no hay una gran historia. Salió dándole muchas vueltas, y se quedó porque sonaba bien.`
				: 'No hay una gran historia detrás. Salieron dándole muchas vueltas, y se quedaron los que sonaban bien.',
			d
				? ['how does it work?||¿cómo funciona?', 'why did he build it?||¿por qué lo hizo?']
				: ['which project is best?||¿cuál es el mejor proyecto?', O],
			d ? { topic: d, go: [d] } : {},
		);
	}
	if (state.lastK === 'own-off' && k < 6 && t(/ (?:music|musica|games?|juegos?|videojuegos) /))
		return say(
			'off',
			t(/ (?:music|musica) /)
				? 'He hasn’t told me which. He did build Solfa, so that he could play YouTube Music from his desktop bar. That’s a level of commitment.'
				: 'He plays, but he hasn’t told me what. A clue: Rigset, one of his tools, drops the mouse to 800 DPI when a game opens.',
			t(/ (?:music|musica) /)
				? 'No me ha dicho cuál. Eso sí: se hizo Solfa para poner YouTube Music desde la barra del escritorio. Eso ya es ir en serio.'
				: 'Jugar, juega, pero no me ha dicho a qué. Una pista: Rigset, una de sus herramientas, baja el ratón a 800 DPI cuando se abre un juego.',
			t(/ (?:music|musica) /) ? ['show me Solfa||enséñame Solfa'] : ['show me Rigset||enséñame Rigset'],
		);
	if (t(/^ (?:y |and |so |pero |but )*(?:is he|would he be|esta|estaria) interes(?:ted|ado) $/))
		return say(
			'avail',
			'That’s for him to say: write and tell him what it is. If it has to do with his open-source projects, surely.',
			'Eso lo dice él: escríbele y cuéntale qué es. Si tiene que ver con sus proyectos open source, seguro.',
			[M, F],
		);
	if (t(/ (?:luna|dog|perra) /) && t(/ (?:available|disponible|busy|ocupada) /))
		return say(
			'luna',
			'For petting, always. She’s in the photo further down: run a finger over her head.',
			'Para caricias, siempre. Está en la foto de más abajo: pásale el dedo por la cabeza.',
			['who is Luna?||¿quién es Luna?'],
			{ go: [by.about].filter(Boolean) },
		);
	/* hardest problem: his own project. Told from the open-source side */
	const slowQ =
		t(
			/ (?:performance|rendimiento|optimi[sz]\w*|slow (?:app|quer\w*|page|database)|lent[oa]s?|n ?1 quer\w*|bottleneck|cuello de botella|too many queries|muchas consultas) /,
		) &&
		t(
			/ (?:ever|has he|have you|example|ejemplo|experience|experiencia|alguna vez|ha |did he|improved?|fix\w*|solved?|story|resuelto|arregl\w*|mejor\w*|optimi[sz]\w*|tell|how would he|como) /,
		);
	if (
		!named &&
		!job &&
		k < 18 &&
		!t(/ (?:programming|computer science|interview questions?|to learn|en la informatica) /) &&
		(slowQ ||
			(t(
				/ (?:n ?\+ ?1|n plus 1|dealt with|hardest|toughest|trickiest|worst|proudest|most (?:difficult|challenging|complex)|mas (?:dificil|duro|complicado|complejo)|peor|biggest|best|mejor|interesting|interesante|tricky|dificil|proud\w*|orgullos\w*) /,
			) &&
				t(
					/ (?:queries|query|problem|problems|problema|bug|bugs|fallo|error|issue|challenge|reto|desafio|incident\w*|fix|technical (?:challenge|thing)|ha resuelto|solved|war story|moment|momento) /,
				)) ||
			(t(
				/ (?:war stor\w*|a (?:hard|difficult|tough|tricky) (?:technical )?(?:problem|bug|challenge)|(?:un|algun) (?:problema|bug|reto) (?:tecnico |dificil |complicado |complejo |duro )*)/,
			) &&
				t(/ (?:solved?|fix\w*|he|tell|resuelto|resolvio|arregl\w*|haya|cuenta\w*|tuvo|had) /)))
	)
		return slowQ
			? say(
					'perf',
					'Performance is part of his job at Smith.ai, next to reliability and security. My notes don’t go into detail. In his own projects you can look for yourself: agentglass is public.',
					'El rendimiento es parte de su trabajo en Smith.ai, junto a la fiabilidad y la seguridad. Mis notas no entran en detalles. En sus proyectos lo puedes mirar tú: agentglass es público.',
					['which databases?||¿qué bases de datos?', 'which projects are open source?||¿qué proyectos son open source?'],
				)
			: say(
					'story',
					[
						'Real time, in Alavera. He started it knowing little about WebSockets, and a live card game is a hard way to learn them: messages, events, and two players who have to see the same thing at once.',
						'He learned as he went, and he leaned on AI for part of it too.',
					],
					[
						'El tiempo real, en Alavera. Empezó sabiendo poco de WebSockets, y un juego de cartas en directo es una forma dura de aprenderlos: mensajes, eventos y dos jugadores que tienen que ver lo mismo a la vez.',
						'Lo fue aprendiendo sobre la marcha, y también se apoyó en la IA.',
					],
					['how does Alavera work?||¿cómo funciona Alavera?', 'what is a WebSocket?||¿qué es un WebSocket?'],
					{ topic: by.alavera, go: [by.alavera] },
				);
	if (
		ownLast === 'story' &&
		/^own-story$/.test(state.lastK || '') &&
		k < 10 &&
		t(/ (?:how|como) /) &&
		!t(/ (?:long|many|much|work|works|funciona|tiempo) /)
	)
		return say(
			'story',
			'By building it. The rules live apart, in plain Python, matches run over WebSockets, and 226 test suites run on every change. For the long version, ask him: he tells it better.',
			'Construyéndolo. Las reglas viven aparte, en Python puro, las partidas van por WebSockets, y 226 baterías de pruebas corren con cada cambio. La versión larga, que te la cuente él, que lo hace mejor.',
			[H, 'how does Alavera work?||¿cómo funciona Alavera?'],
		);
	/* what next, what he wants to learn */
	if (
		!named &&
		!job &&
		k < 16 &&
		((t(
			/ (?:want|wants|would|like|going|plans?|planning|next|future|quiere|gustaria|proximo|futuro|planes|aprendiendo|learning|currently|ahora|pendiente) /,
		) &&
			t(/ (?:learn|learning|study|studying|aprender|aprendiendo|estudiar|estudiando|get better at|improve|mejorar) /) &&
			t(/ (?:he|him|his|le|el|david|quiere|gustaria|esta) /)) ||
			t(
				/ (?:what does he want (?:to do )?next|whats next for him|where does he see himself|in (?:five|5|ten|10) years|en (?:cinco|5|diez|10) anos|donde se ve|his (?:goals?|plans|ambitions?|future)|sus (?:planes|metas|objetivos)|que (?:le gustaria|quiere) hacer (?:despues|mas adelante|en el futuro|ahora)|what does he want to do|hacia donde (?:quiere|va)|career goals?) /,
			)) &&
		!t(/ (?:how can i|quiero aprender|i want|should i) /)
	)
		return say(
			'next',
			'To keep growing where he is, in AI above all. And the thing he really wants to learn is cybersecurity.',
			'Seguir creciendo donde está, sobre todo en IA. Y lo que de verdad quiere aprender es ciberseguridad.',
			['how does he use AI?||¿cómo usa la IA?', 'what does he like most about it?||¿qué es lo que más le gusta?'],
		);
	if (
		!named &&
		!job &&
		k < 14 &&
		t(/ (?:cyber ?security|ciberseguridad|infosec|hacking|pentest\w*|security) /) &&
		t(/ (?:he|his|experience|experiencia|sabe|know\w*|has|tiene|interested|le interesa|le gusta|likes?|good at) /) &&
		!t(/ (?:site|page|web|pagina|smith) /)
	)
		return say(
			'sec',
			'It’s one of the parts he enjoys most, and what he wants to learn next. At Smith.ai, the security of the platform is part of the work. He isn’t a security specialist, and he doesn’t say he is.',
			'Es de lo que más le gusta, y lo siguiente que quiere aprender. En Smith.ai, la seguridad de la plataforma es parte del trabajo. Especialista en seguridad no es, ni lo dice.',
			['what does he do at Smith.ai?||¿qué hace en Smith.ai?', 'what does he like most about it?||¿qué es lo que más le gusta?'],
		);
	/* off the clock */
	if (
		!named &&
		!job &&
		k < 14 &&
		((t(
			/ (?:hobb(?:y|ies)|aficiones|aficion|free time|spare time|tiempo libre|ratos libres|for fun|outside (?:of )?work|fuera del trabajo|weekends?|fines? de semana|after work|despues del trabajo|when he(?: i|)s not (?:coding|working|programming)|cuando no (?:programa|trabaja|esta programando)|to relax|para relajarse|desconectar) /,
		) &&
			t(/ (?:he|his|him|does|le|que|sus|tiene|what|hace) /)) ||
			t(
				/ (?:does he (?:play|like) (?:any )?(?:video ?games|games|music)|le gustan? (?:los |la )?(?:juegos|videojuegos|musica)|(?:is he|es) (?:a )?gamer|what (?:music|games) does he|que (?:musica|juegos) (?:le|escucha|juega)|juega a (?:algo|videojuegos)|does he game) /,
			)) &&
		!t(/ (?:when does he|time for|cuando saca|how much|cuanto|call|he like most) /)
	) {
		const mu = t(/ (?:music|musica) /) && t(/ (?:what|que|which|kind|tipo) /),
			ga = t(/ (?:games|juegos|videojuegos) /) && t(/ (?:what|que|which|kind|tipo|a que) /);
		if (mu || ga)
			return say(
				'off',
				mu
					? 'Music, yes, but he hasn’t told me which. He did build Solfa, so that he could play YouTube Music from his desktop bar. That’s a level of commitment.'
					: 'He does play, but he hasn’t told me what. A clue: Rigset, one of his tools, drops the mouse to 800 DPI when a game opens.',
				mu
					? 'Música, sí, pero no me ha dicho cuál. Eso sí: se hizo Solfa para poner YouTube Music desde la barra del escritorio. Eso ya es ir en serio.'
					: 'Jugar, juega, pero no me ha dicho a qué. Una pista: Rigset, una de sus herramientas, baja el ratón a 800 DPI cuando se abre un juego.',
				[mu ? 'show me Solfa||enséñame Solfa' : 'show me Rigset||enséñame Rigset', 'who is Luna?||¿quién es Luna?'],
				{ topic: by[mu ? 'solfa' : 'rigset'], go: [by[mu ? 'solfa' : 'rigset']] },
			);
		return say(
			'off',
			'Music, games, and more programming. His own projects this time, which he’ll tell you is completely different. Luna supervises.',
			'Música, juegos y más programar. Pero sus proyectos, que según él no tiene nada que ver. Luna supervisa.',
			['which project is best?||¿cuál es el mejor proyecto?', 'who is Luna?||¿quién es Luna?'],
		);
	}
	/* side work */
	if (
		!t(/ (?:did|was|were|hizo|fue|hacia|first|primer|clients? did|2023|when|cuando) /) &&
		((t(
			/ (?:freelanc\w*|contract work|(?:small|short|part ?time|side|quick) (?:contract|project|job)|contracting|contractor|side (?:work|gigs?|jobs?|projects? for)|gigs?|moonlight\w*|encargos?|bolos|autonomo|por su cuenta|por horas|proyectos? sueltos?|trabajos? sueltos?|small (?:project|job|website)|proyecto pequeno|trabajito) /,
		) &&
			t(
				/ (?:does|do|would|will|can|could|is|are|take|takes|open|available|accept\w*|acept\w*|coge\w*|hace|haces|haria\w*|puede|podria|disponible|abierto|interes\w*|hire|contratar\w*|i|for|quiero|need) /,
			)) ||
			(t(
				/ (?:build|make|hace\w*|haria|montar\w*|desarrollar\w*) (?:me|us|nos|a|an|my|our|una|un|la|el) (?:\w+ ){0,2}(?:web|website|site|app|shop|tienda|pagina) /,
			) &&
				t(/ (?:me|us|my|our|nos|mi|nuestra|nosotros) /) &&
				!t(/ (?:did|hizo|this|esta|tell|show|give) /)) ||
			(t(/ (?:sponsor\w*|patrocin\w*|contribut\w*|contribuir|colabora\w*) /) && named && k < 14) ||
			(P9 &&
				t(/ (?:paid|pay|pagar\w*|pagado|sponsor\w*|hire|contratar\w*|custom|a medida) /) &&
				t(/ (?:work|for|to|feature|trabajo|para|por|funcion) /)))
	) {
		return say(
			'free',
			[
				'Not right now. After work, his time goes to his own projects, and he likes it that way.',
				'One exception: if it has to do with one of his open-source projects, write to him.',
			],
			[
				'Ahora mismo no. Después del trabajo el tiempo es para sus proyectos, y está bien así.',
				'Con una excepción: si tiene que ver con alguno de sus proyectos open source, escríbele.',
			],
			[O, 'what did he do as a freelancer?||¿qué hizo como freelance?'],
			{ chips: ['agentglass', 'rigset', 'solfa', 'fulla'].map(i => by[i]) },
		);
	}
	/* where from */
	if (
		k > 7 &&
		t(/ (?:hiring|contratando|buscamos|we need|we are looking|were looking|role|position|puesto|vacante|oferta|offer) /) &&
		t(/ interes\w* /)
	)
		return say(
			'avail',
			[
				'He works at Smith.ai today. If you have something in mind, write to him and he’ll tell you himself.',
				'Paste the whole offer if you like and I’ll compare it with what he has done.',
			],
			[
				'Hoy trabaja en Smith.ai. Si tienes algo en mente, escríbele y te lo dice él.',
				'Si quieres, pega la oferta entera y la comparo con lo que ha hecho.',
			],
			[M, R],
		);
	if (k > 12 && t(/ (?:hiring|contratando|buscamos|we need|required|requisitos|must have|role|vacante|salary|salario) /)) return null;
	const place =
		t(
			/ (?:hybrid|hibrido|on ?site|presencial\w*|office|oficina|remote|remotely|remoto|teletrabaj\w*|relocat\w*|reubica\w*|mudar\w*|move to|move abroad|cambiar\w* de ciudad|irse a vivir|commute|in person) /,
		) ||
		t(/ (?:would|could|can) (?:he|you) (?:work from|come to|live in) /) ||
		t(/ (?:trabajaria|vendria|se iria|iria) (?:desde|a|en|al) /);
	if (
		place &&
		!job &&
		!t(
			/ (?:did|was|has he|have you|ha trabajado|trabajo en|how many|cuantos|experience|experiencia|visa|visado|interview|entrevista|used to|acostumbrad\w*|tech|stack|time zone|smith|now|ahora|where|donde) /,
		) &&
		t(
			/ (?:would|could|can|does|do|is|are|want\w*|prefer\w*|accept\w*|acept\w*|quiere|podria|puede|trabajaria|vendria|iria|mudaria\w*|willing|dispuesto|open|or|only|solo|u|o|twice|days|dias|se) /,
		)
	)
		return say(
			'remote',
			t(/ (?:relocat\w*|reubica\w*|mudar\w*|move|ciudad|vivir|live|barcelona|madrid|london|berlin|lisbon|dublin) /)
				? 'Moving isn’t the plan: he works fully remote, from Seville.'
				: 'Remote. That’s how he works now, from Seville. He has done offices too, at TRIGO and Nextpyme.',
			t(/ (?:relocat\w*|reubica\w*|mudar\w*|move|ciudad|vivir|barcelona|madrid|londres|berlin|lisboa|valencia) /)
				? 'Mudarse no entra en el plan: trabaja 100% en remoto, desde Sevilla.'
				: 'En remoto. Así trabaja ahora, desde Sevilla. También ha ido a oficina, en TRIGO y en Nextpyme.',
			['where does he live?||¿dónde vive?', A],
		);
	/* starting date and notice */
	if (
		t(
			/ (?:notice period|preaviso|when (?:can|could|would) (?:he|you) (?:start|join|begin)|how soon (?:can|could)|start date|earliest (?:start|date)|cuando (?:puede|podria|podrias|puedes) (?:empezar|incorporar\w*)|se incorporaria|fecha de incorporacion) /,
		)
	)
		return say(
			'avail',
			'There’s no date in my notes. He works at Smith.ai today, so ask him.',
			'No tengo fecha en mis notas. Hoy trabaja en Smith.ai, así que pregúntaselo a él.',
			[D, F],
		);
	/* is he happy, does he like it */
	if (
		!job &&
		!named &&
		t(/ (?:happy|happier|contento|feliz|a gusto|comodo|satisfied|satisfecho|enjoy\w*|likes?|like working|love\w*|le gusta) /) &&
		t(/ (?:smith|smithai|job|work there|working there|where he (?:is|works)|current|trabajo|curro|empresa|donde (?:esta|trabaja)|alli|puesto) /) &&
		k < 14 &&
		!t(/ (?:most|least|best|worst|mas|menos|dislike\w*|kind of|tipo de|what does he like|part|parte) /)
	)
		return say(
			'happy',
			'That’s one to ask him. What I can tell you is what he does there.',
			'Eso, mejor a él. Lo que sí te puedo contar es lo que hace allí.',
			[D, A],
			{ go: [by.smith] },
		);
	/* offers */
	const look =
		!t(/ (?:luna|dog|perra) /) &&
		t(
			/ (?:available|availability|disponible|disponibilidad|job hunting|on the market|en el mercado|poach\w*|head ?hunt\w*|ficharle|ficharte|open to (?:work|offers?|opportunities|new|a|other|something)|abierto a|new opportunit\w*|nuevas oportunidades|escucha\w* ofertas?|considera\w* (?:una )?ofertas?|(?:consider|hear|listen to|entertain) (?:an |a |any )?(?:offers?|new)|actively looking|looking for (?:a |an |any |new )*(?:job|work|role|position|something|opportunit\w*)|busca\w* (?:un |otro |nuevo |de )*(?:trabajo|empleo|curro|algo)|quiere cambiar|cambiar\w* de (?:trabajo|empresa|curro)|change (?:jobs?|companies)|chang(?:e|ing) his job|(?:leave|quit|dejaria|dejar) (?:his |su |el |smith|your )*(?:current )?(?:job|company|trabajo|empresa|curro|smith\w*|ai)|le interesaria (?:un|una|este|esta|el|la|cambiar)|(?:is he|would he be|are you|estaria|esta) interes(?:ted|ado)(?:ted|ado) ?$| (?:is he|would he be|are you|estaria|esta) interes(?:ted|ado)(?: in (?:a|an|this|the|our|my|new|joining|working|changing|moving) | en (?:un|una|este|nuestr\w*) )|is he looking|are you looking) /,
		);
	if (look && !job && !named && !t(/ (?:why did|por que dejo|agentglass) /))
		return say(
			'avail',
			[
				'He works at Smith.ai today. If you have something in mind, write to him and he’ll tell you himself.',
				you || t(/ (?:offer|oferta|role|puesto|position|opening) /)
					? 'If you want, I can still compare your offer with what he has done.'
					: 'What I do know is that he works fully remote.',
			],
			[
				'Hoy trabaja en Smith.ai. Si tienes algo en mente, escríbele y te lo dice él.',
				you || t(/ (?:oferta|puesto|vacante) /)
					? 'Si quieres, puedo comparar igualmente tu oferta con lo que ha hecho.'
					: 'Lo que sí sé es que trabaja completamente en remoto.',
			],
			[M, F, R],
		);
	if (
		t(/ (?:convince|convencer\w*|tempt|tentar\w*|make him (?:move|change|leave)|que tendria que ofrecer|what would it take) /) &&
		!named &&
		!t(/ (?:boss|cto|ceo|manager|jefe|jefa|equipo|team|me|convenceme) /)
	)
		return say(
			'avail',
			'That’s his to answer: write to him. What I do know is that he works fully remote.',
			'Eso lo contesta él: escríbele. Lo que sí sé es que trabaja completamente en remoto.',
			[D, R],
		);
	if (
		t(
			/ (?:what kind of (?:company|job|role)|que tipo de (?:empresa|trabajo|puesto)|que (?:empresa|puesto) busca|what (?:is|are) (?:he|you) looking for|que busca|ideal (?:job|company)|trabajo ideal|empresa ideal) /,
		) &&
		!t(/ (?:does he|he does|is he|he is) (?:work|in|at)\w* | (?:trabaja|esta) /) &&
		!named &&
		k < 14
	)
		return say(
			'avail',
			'Fully remote, that much is in my notes. The rest is better coming from him.',
			'Remoto total, eso sí está en mis notas. Lo demás, mejor que te lo diga él.',
			[D, F],
		);
	return null;
};
