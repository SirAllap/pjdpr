import { evidence } from '../knowledge/evidence.js';
import { KB, by } from '../knowledge/projects.js';
import { L, say, span } from '../language/language.js';
import { PROJ } from '../memory.js';
import { areaNow } from './follow-ups.js';
import { hop } from './repeats.js';
import { late } from '../late.js';
import { BOT } from '../../mascot/mascot.js';
import { state } from '../state.js';

/* what people type right after an answer, short and without a subject */
let lastShort = '',
	lastShortKind = null;
export const SHORT = (c, text) => {
	let p = SHORT_RULES(c, text);
	if (p?.again && hop(p.again) === hop(text)) p = null;
	lastShort = c.n;
	lastShortKind = (p && p.k) || null;
	return p;
};
const SHORT_RULES = (c, text) => {
	if (/\b(?:gracias|crack|servido|máquina)\b/i.test(text) && !/\b(?:thanks|thank|the|you|is)\b/i.test(text) && !state.es) {
		state.es = true;
		BOT.lang(true);
	}
	if (/\bno me (?:convence|fio|fío|lo creo)|\bparles\b/i.test(text) && !state.es) {
		state.es = true;
		BOT.lang(true);
	}
	if (
		/^\W*(?:muchas |mil )?gracias\b/i.test(text) &&
		text.split(/\s+/).length < 8 &&
		/\b(?:crack|máquina|maquina|servido|genio|figura|fiera)\b/i.test(text)
	)
		return {
			k: 'thx25',
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: 'Me alegro. Si le escribes, dile que vas de parte del cursor.',
			next: () => ['¿cómo le contacto?', 'sorpréndeme'],
		};
	const q =
			' ' +
			c.n
				.replace(/[^a-z0-9ñ ]/g, ' ')
				.replace(/ +/g, ' ')
				.trim() +
			' ',
		k = q.trim().split(' ').length,
		X = r => r.test(q),
		A = (id, e, s, nx, o = {}) => ({
			k: id,
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: L(e, s),
			next: () => nx.map(x => L(...x.split('||'))),
			...o,
		}),
		J = o => o.join(L(' and ', ' y '));
	if (k < 14 && X(/ trigo /) && X(/ (?:dia (?:normal|a dia|tipico)|typical day|normal day|day to day|daily|un dia|a day|rutina|jornada) /))
		return {
			k: 'trigoday25',
			keep: 1,
			src: 'cv',
			tell: L(
				'Nobody else on the code, so a day held everything: a stand-up, a requirement to pin down, the Django behind it, the React and Redux in front, and getting it running on Docker and Nginx. Two weeks of that made a sprint, on site in Seville.',
				'Nadie más en el código, así que en un día cabía todo: la reunión diaria, un requisito que concretar, el Django de detrás, el React y Redux de delante, y dejarlo corriendo con Docker y Nginx. Dos semanas así eran un sprint, en la oficina de Sevilla.',
			),
			next: () => [L('what did he use there?', '¿qué usaba allí?'), L('and now, at Smith?', '¿y ahora, en Smith?')],
		};
	if (
		k < 12 &&
		X(/ (?:does he|do you|he|escribe|hace|david) /) &&
		X(/ (?:docs|documentation|documenta\w*|readmes?) /) &&
		!X(/ (?:why|por que|django|mongo) /)
	)
		return A(
			'docs25',
			'His public projects each have a readme: what it does, how to install it, what it leaves alone. Whether he writes them at Smith.ai isn’t in my notes.',
			'Sus proyectos públicos llevan su readme: qué hace, cómo se instala y qué no toca. Si los escribe en Smith.ai, no está en mis notas.',
			['his github?||¿su github?', 'which projects are open source?||¿qué proyectos son open source?'],
		);
	if (
		k < 13 &&
		X(/ (?:for|para|en|on) (?:el |los |la )?(?:phones?|mobiles?|moviles?|movil|android|telefonos?) /) &&
		X(/ (?:built|build|made|something|algo|hecho|hizo|projects?|proyectos?|apps?|tiene|has) /) &&
		!c.named.length
	)
		return {
			k: 'phone25',
			keep: 1,
			go: [by.fulla],
			topic: by.fulla,
			src: 'readme',
			tell: L(
				(X(/ (?:can|know\w*|does|has) /) ? 'Yes, and there’s proof. ' : '') +
					'Fulla: shared household expenses on Android, written in Kotlin. Rumio has a React Native client too, and agentglass an Android companion, so you can approve an agent from the sofa.',
				(X(/ (?:sabe\w*|puede|ha|tiene) /) ? 'Sí, y hay pruebas. ' : '') +
					'Fulla: gastos de casa compartidos en Android, hecha en Kotlin. Rumio también tiene un cliente en React Native, y agentglass una app de Android para dar permiso a un agente desde el sofá.',
			),
			next: () => [L('how does Fulla work?', '¿cómo funciona Fulla?'), L('open Fulla', 'abre Fulla')],
		};
	if (k < 14 && X(/ (?:sin instalar\w*|without install\w*|no install|in the browser|en el navegador|right now online) /))
		return A(
			'noinst25',
			'PawCook: it’s a web app, you open it and give it a dog. agentglass has a demo that opens in the browser too. The rest needs installing, or an email to David.',
			'PawCook: es una web, la abres y le presentas a un perro. agentglass también tiene una demo que se abre en el navegador. El resto hay que instalarlo, o pedírselo a David.',
			['open PawCook||abre PawCook', 'open agentglass||abre agentglass'],
		);
	if (
		k < 9 &&
		(c.named.some(d => d.id === 'swapkin') || state.topic?.id === 'swapkin') &&
		X(/ (?:legal|ilegal|illegal|allowed|permitido|ban|banned|banean|tos|terms|trampa|cheating) /)
	)
		return {
			k: 'legal25',
			keep: 1,
			go: [by.swapkin],
			topic: by.swapkin,
			src: 'readme',
			tell: L(
				'It switches between accounts you already have, so you don’t log in again each time. What your provider allows is in their terms, and I’m a cursor, not a lawyer.',
				'Cambia entre cuentas que ya son tuyas, para no iniciar sesión cada vez. Lo que permite tu proveedor está en sus condiciones, y yo soy un cursor, no un abogado.',
			),
			next: () => [L('how does Swapkin work?', '¿cómo funciona Swapkin?'), L('open Swapkin', 'abre Swapkin')],
		};
	if (k < 9 && X(/ (?:dim|turn off|switch off|kill|lower|apaga|baja) (?:down )?(?:the |la |las )?(?:lights?|luz|luces) /))
		return { again: L('dark mode', 'modo oscuro'), keep: 1 };
	if (k < 9 && X(/ (?:turn on|switch on|enciende|sube) (?:the |la |las )?(?:lights?|luz|luces) /))
		return { again: L('light mode', 'modo claro'), keep: 1 };
	if (
		k < 7 &&
		X(
			/^ (?:y |pero |and |but )*(?:tu |usted )(?:donde vives|donde estas|de donde eres) |^ (?:y |and )*(?:donde vives|where do you live|where are you from) (?:tu )?$/,
		)
	)
		return A(
			'home25',
			'In this tab. It’s small, but the neighbours are good: ten projects and a dog. David is the one who lives in Seville.',
			'En esta pestaña. Es pequeña, pero con buenos vecinos: diez proyectos y una perra. El que vive en Sevilla es David.',
			['how do you work?||¿cómo funcionas?', 'who is Luna?||¿quién es Luna?'],
		);
	if (
		k < 16 &&
		X(/ (?:macbook|mac|macos|osx|windows) /) &&
		X(/ (?:which|what|cual\w*|que|any|algun\w*) /) &&
		X(/ (?:tools?|projects?|apps?|use|try|run|herramientas?|proyectos?|usar|probar) /) &&
		!c.named.length
	)
		return X(/ windows /)
			? A(
					'os25',
					'PawCook, from the browser: it’s a web app. Rigset, Solfa and Swapkin are for Linux. agentglass I can’t promise you on Windows, so look at its releases first.',
					'PawCook, desde el navegador: es una web. Rigset, Solfa y Swapkin son para Linux. agentglass no te lo puedo prometer en Windows: mira antes sus descargas.',
					['open PawCook||abre PawCook', 'open agentglass||abre agentglass'],
				)
			: A(
					'os25',
					'Two. agentglass has a .dmg for Mac; it isn’t signed, so the first launch needs a command from the readme. And PawCook runs in the browser. Rigset, Solfa and Swapkin are for Linux.',
					'Dos. agentglass tiene un .dmg para Mac; no está firmado, así que la primera vez pide un comando que viene en el readme. Y PawCook va en el navegador. Rigset, Solfa y Swapkin son para Linux.',
					['open agentglass||abre agentglass', 'open PawCook||abre PawCook'],
				);
	if (k < 13 && X(/ (?:last time|ultima vez|most recent\w*|lately) /) && X(/ (?:php|laravel|node|next|redux|mongo\w*|mysql|react) /)) {
		const t = q.match(/ (php|laravel|node|next|redux|mongo\w*|mysql|react) /)[1];
		if (/php|laravel|mysql/.test(t))
			return A(
				'last25',
				'On the job, at Nextpyme, until August 2024. After that my notes show no PHP: TRIGO and Smith.ai are Python and Django.',
				'Trabajando, en Nextpyme, hasta agosto de 2024. Desde entonces no me sale PHP: TRIGO y Smith.ai son Python y Django.',
				['what did he do at Nextpyme?||¿qué hizo en Nextpyme?', 'what does he use now?||¿qué usa ahora?'],
			);
	}
	if (
		k < 16 &&
		X(/ (?:contribut\w*|contribui\w*|colabora\w*) /) &&
		X(/ (?:why|por que|care|merece|worth|gana|get out) /) &&
		c.named.some(d => d.id === 'agentglass')
	)
		return {
			k: 'contrib25',
			keep: 1,
			go: [by.agentglass],
			topic: by.agentglass,
			src: 'readme',
			tell: L(
				'Because you can add something without touching the core: plugins run as separate processes. It’s MIT, the tests run on every pull request, and its author uses it every day, so what you break gets noticed.',
				'Porque puedes añadir algo sin tocar el núcleo: los plugins van en procesos aparte. Es MIT, los tests se pasan en cada pull request, y su autor la usa a diario, así que lo que rompas se nota.',
			),
			next: () => [L('how do plugins work?', '¿cómo van los plugins?'), L('open agentglass', 'abre agentglass')],
		};
	if (k < 8 && X(/ (?:flirt\w*|ligando|coqueteando|tirando los tejos|hitting on me) /))
		return A(
			'flirt25',
			'I blink at everyone. It’s a two-pixel problem, not a feeling.',
			'Le guiño el ojo a todo el mundo. Es cosa de dos píxeles, no de sentimientos.',
			['do a flip||haz una voltereta', 'who is he?||¿quién es él?'],
		);
	if (
		k < 12 &&
		(c.named.some(d => /context/.test(d.id)) || /context/.test(state.topic?.id || '')) &&
		X(/ (?:numbers?|numeros?|cifras|figures|stats|data|datos|how much|cuanto) /)
	) {
		const d = c.named.find(d => /context/.test(d.id)) || state.topic;
		return {
			k: 'diet25',
			keep: 1,
			go: [d],
			topic: d,
			src: 'readme',
			tell: L(
				'One number carries it: in a month of his own agent use, 98% of the tokens went on reading the same conversation again. So it splits the work in three, a scout, a builder and a verifier, and the long reading stays out of the expensive thread.',
				'Con un número basta: en un mes de uso suyo, el 98 % de los tokens se fue en volver a leer la misma conversación. Por eso reparte el trabajo en tres, explorador, constructor y verificador, y la lectura larga se queda fuera del hilo caro.',
			),
			next: () => [L('what is a token?', '¿qué es un token?'), L('open context-diet', 'abre context-diet')],
		};
	}
	if (k < 11 && X(/ (?:translate|traduce\w*|how do you say|como se dice) /) && X(/ (?:job title|puesto|cargo|software engineer|title|titulo) /))
		return {
			k: 'title25',
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: L(
				'“Ingeniero de software”. That’s how the Spanish version of this page puts it. Ask me and I’ll switch it.',
				'«Software Engineer» es ingeniero de software. Así lo pone la versión en español de esta página.',
			),
			next: () => [L('put the page in Spanish', 'pon la página en español'), L('what does he do at Smith?', '¿qué hace en Smith?')],
		};
	if (
		k < 18 &&
		X(/ (?:only knows?|just knows?|solo sabe\w*|can only|only uses?|solo usa\w*|without (?:ai|agents|claude)|sin (?:ia|agentes)) /) &&
		X(/ (?:ai|ia|agents?|agentes|chatgpt|claude|prompt\w*) /) &&
		!X(/ (?:does this|is this|this site|you) /)
	)
		return A(
			'onlyai25',
			'That typing was never the hard part. He was the only developer on a whole product at TRIGO, and today he decides what gets built and checks what comes back: for that you have to know what good looks like. If you doubt it, pick a file from his GitHub and ask him why it is like that.',
			'Que teclear nunca fue lo difícil. En TRIGO fue el único desarrollador de un producto entero, y hoy decide qué se construye y revisa lo que vuelve: para eso hay que saber qué está bien. Si lo dudas, elige un archivo de su GitHub y pregúntale por qué es así.',
			['his github?||¿su github?', 'what are his weak points?||¿cuáles son sus puntos débiles?'],
		);
	if (k < 12 && X(/ (?:catala|catalan|parles|euskera|gallego|galego|basque) /) && !X(/ (?:habla|sabe|speaks?|he|david) /))
		return A(
			'cat25',
			'I only follow English and Spanish. My notes don’t say whether he speaks it: Spanish is his first language, and his English is professional.',
			'Ho sento, solo sigo el español y el inglés. Si él lo habla no está en mis notas: el español es su lengua materna y su inglés es de nivel profesional.',
			['put the page in Spanish||pon la página en inglés', 'who is he?||¿quién es?'],
		);
	if (
		k < 14 &&
		X(/ (?:if|si) (?:david |he |el )?(?:left|leaves|quits?|se va|se fuera|deja\w*|se marcha\w*) /) &&
		X(/ (?:smith|break|breaks|rompe\w*|pasaria|happen|fall) /)
	)
		return A(
			'left25',
			'I can’t see inside Smith.ai, so I won’t guess. What I do know is that he isn’t alone there: tests, code reviews and a whole team are there so that no single person holds it up.',
			'No veo Smith.ai por dentro, así que no voy a adivinar. Lo que sí sé es que allí no está solo: los tests, las revisiones y el equipo están para que nada dependa de una persona.',
			['what does he do at Smith?||¿qué hace en Smith?', 'is he open to offers?||¿está abierto a ofertas?'],
		);
	if (
		k < 18 &&
		X(/ (?:decid\w*|convence\w*|convince|motivos|razones|reasons) /) &&
		X(/ (?:te llamo|le llamo|llamarle|llamarte|call him|call you|contactarle|contactarte|contratarle|contratarte|hire him) /) &&
		!X(/ (?:no|not|shouldn\w*|shouldnt|against|never|contra) /)
	)
		return { again: L('why should I hire him?', '¿por qué debería contratarle?'), keep: 1 };
	if (
		k < 9 &&
		X(/ (?:lenguajes?|languages?|lenguages?) /) &&
		X(/ (?:mejor|best|domina\w*|strongest|fuerte|mas controla|controla mas|good at) /) &&
		!X(/ (?:habla\w*|speak\w*|spoken|idiomas?) /)
	)
		return A(
			'lang25',
			'Python, and by a distance: it’s his daily work at Smith.ai, it was at TRIGO, and it runs Alavera’s rules. After that come TypeScript and JavaScript for the screens. Kotlin and QML are for his own things.',
			'Python, y con diferencia: es su día a día en Smith.ai, lo fue en TRIGO y con él está hecho el motor de Alavera. Después, TypeScript y JavaScript para las pantallas. Kotlin y QML los usa en cosas suyas.',
			['how long with Python?||¿cuánto tiempo con Python?', 'backend or frontend?||¿backend o frontend?'],
		);
	if (k < 12 && X(/ (?:async|asyncio|asincron\w*|concurren\w*) /) && X(/ (?:python|django|he|david|sabe|good|experience|experiencia) /))
		return {
			k: 'async25',
			keep: 1,
			go: [by.alavera],
			topic: by.alavera,
			src: 'readme',
			tell: L(
				'Alavera is where you can see it: each live match runs over WebSockets with Django Channels, which is asynchronous Python. For background work he has Celery, at Smith.ai. How deep he goes is a question for him.',
				'Donde se ve es en Alavera: cada partida en directo va por WebSockets con Django Channels, que es Python asíncrono. Para tareas en segundo plano tiene Celery, en Smith.ai. Hasta dónde llega, mejor preguntárselo a él.',
			),
			next: () => [L('how does a live match work?', '¿cómo funciona una partida en directo?'), L('how do I contact him?', '¿cómo le contacto?')],
		};
	if (
		k < 14 &&
		X(/ (?:pay|pays|paid|paying|pagan?|paga\w*|de pago|cobra\w* por) /) &&
		X(/ (?:shipped|ship|built|build|made|product\w*|something|algo|software|hecho|customers?|clientes?) /) &&
		!X(/ (?:salary|sueldo|stripe|payments?|pagos|cervezas|he paid|le pagan) /) &&
		!c.named.length
	)
		return A(
			'paid25',
			'Yes. Smith.ai is a commercial product that businesses pay for, and he builds it with the team. Before that he made websites for clients, Tu Dietista Online and GMF Mediación among them. His own public projects are free.',
			'Sí. Smith.ai es un producto comercial por el que pagan otras empresas, y él lo construye con el equipo. Antes hizo webs para clientes, entre ellas Tu Dietista Online y GMF Mediación. Sus proyectos públicos son gratis.',
			['what does he do at Smith?||¿qué hace en Smith?', 'his client sites||sus webs de clientes'],
		);
	if (
		k < 12 &&
		c.named.some(d => d.id === 'agentglass') &&
		X(/ (?:in one (?:breath|line|sentence|go)|one liner|en una (?:frase|linea)|de un tiron|en corto|elevator pitch) /)
	)
		return {
			k: 'breath25',
			keep: 1,
			go: [by.agentglass],
			topic: by.agentglass,
			src: 'readme',
			tell: L(
				'One desktop window where all your coding agents work, each on its own task, and none of them does anything risky until you say so.',
				'Una ventana de escritorio donde trabajan todos tus agentes de código, cada uno en su tarea, y ninguno hace nada delicado hasta que tú lo dices.',
			),
			next: () => [L('why did he build it?', '¿por qué lo hizo?'), L('open agentglass', 'abre agentglass')],
		};
	if (
		k < 16 &&
		(c.named.some(d => d.id === 'fulla') || state.topic?.id === 'fulla') &&
		X(/ (?:send\w*|leak\w*|share\w* my|upload\w*|envia\w*|manda\w*|sube\w*|filtra\w*|privacy|privacidad|safe|segur[oa]s?) /) &&
		X(/ (?:data|datos|bank|banco|anywhere|sitio|parte|server|servidor|safe|segur[oa]s?|privacy|privacidad) /)
	)
		return {
			k: 'fullapriv25',
			keep: 1,
			go: [by.fulla],
			topic: by.fulla,
			src: 'readme',
			tell: L(
				(X(/ (?:safe|seguras?) /) ? 'From what I know, yes. ' : 'No, not on its own. ') +
					'It works offline and the accounts stay on your phone. If you want them on several phones, they sync through a Supabase that you set up, so that one is yours too. It doesn’t connect to your bank either: you import a file.',
				(X(/ (?:safe|segur[oa]s?) /) ? 'Por lo que sé, sí. ' : 'Por su cuenta, no. ') +
					'Funciona sin conexión y las cuentas se quedan en tu móvil. Si las quieres en varios, se sincronizan por un Supabase que montas tú, así que también es tuyo. Y no se conecta al banco: le das tú un archivo.',
			),
			next: () => [L('who is it for?', '¿para quién es?'), L('open Fulla', 'abre Fulla')],
		};
	if (
		k < 9 &&
		X(/ (?:humble ?brag|falsa modestia|modest\w* falsa|sounds like an excuse|suena a excusa|that is not a weakness|eso no es un defecto) /)
	)
		return A(
			'brag25',
			'Fair. Then the plain one, no ribbon: if you need someone who has managed a team, that isn’t him today.',
			'Cierto. Pues la mala, sin lazo: si necesitas a alguien que ya haya dirigido un equipo, hoy no es él.',
			['is he senior?||¿es senior?', 'and his strengths?||¿y sus puntos fuertes?'],
		);
	if (
		k < 14 &&
		c.tech?.length !== 0 &&
		X(
			/ (?:solo lo pone|solo lo ha puesto|de verdad o|really (?:know|use)\w*|actually (?:know|use)\w*|just (?:listed?|lists?|puts?|on the cv)|de adorno|relleno|postureo) /,
		) &&
		X(/ (?:terraform|aws|redis|celery|docker|vue|typescript|postgres\w*|django|python|react|laravel|php|kotlin|qml|nginx|kubernetes) /)
	) {
		const t = q.match(
			/ (terraform|aws|redis|celery|docker|vue|typescript|postgres\w*|django|python|react|laravel|php|kotlin|qml|nginx|kubernetes) /,
		)[1];
		if (t === 'terraform')
			return A(
				'real25',
				'It’s in his job today: Smith.ai’s stack has it, and working with cloud infrastructure is part of what he does there. That’s the only place I find it, so how far he goes with it alone is a good question for him.',
				'Está en su trabajo de ahora: Smith.ai lo tiene en su stack y la infraestructura en la nube es parte de lo que hace. Es el único sitio donde lo encuentro, así que hasta dónde llega él solo es buena pregunta para él.',
				['and AWS?||¿y AWS?', 'how do I contact him?||¿cómo le contacto?'],
			);
		return { again: L('where does he use ' + t + '?', '¿dónde usa ' + t + '?'), keep: 1 };
	}
	if (k < 14 && X(/ (?:donde vive|where does he live|where is he based) /) && X(/ (?:ingles|english) /))
		return A(
			'two25',
			'Two answers: he lives in Seville and works from home, and his English is at a professional level. Spanish is his first language.',
			'Van las dos: vive en Sevilla y trabaja desde casa, y su inglés es de nivel profesional. El español es su lengua materna.',
			['what time zone is he in?||¿qué huso horario tiene?', 'how do I contact him?||¿cómo le contacto?'],
		);
	if (k < 16 && X(/ (?:friday|viernes|fridays) /) && X(/ (?:prod\w*|deploy\w*|despleg\w*|despliegue\w*|release\w*|ship\w*|trust|push\w*) /))
		return A(
			'friday25',
			'Yes, if Friday looks like Tuesday. Smith.ai has him on automated tests, code reviews and CI/CD, and continuous deployment is one of the things he enjoys most. The Friday beer afterwards is his own business.',
			'Sí, si el viernes se parece a un martes. En Smith.ai está con tests automáticos, revisiones de código y CI/CD, y el despliegue continuo es de lo que más le gusta. La cerveza de después ya es cosa suya.',
			['how does he test?||¿cómo prueba su código?', 'what does he like most?||¿qué es lo que más le gusta?'],
		);
	if (k < 9 && X(/ (?:para que sirven?|what are they for|para que las usa|para que los usa) /) && c.named.some(d => d.id === 'alavera'))
		return { again: L('why websockets in Alavera?', '¿por qué websockets en Alavera?'), keep: 1 };
	if (k < 8 && X(/ worktrees? /) && X(/ (?:what|que|explain|explica\w*|significa|meaning) /))
		return {
			k: 'tree25',
			keep: 1,
			go: [by.agentglass],
			topic: by.agentglass,
			src: 'readme',
			tell: L(
				'A second copy of the same git project, in its own folder and on its own branch. Two people, or two agents, can work at once without treading on each other. agentglass gives one to every task.',
				'Una segunda copia del mismo proyecto de git, en su carpeta y con su rama. Así dos personas, o dos agentes, trabajan a la vez sin pisarse. agentglass le da una a cada tarea.',
			),
			next: () => [L('how does agentglass work?', '¿cómo funciona agentglass?'), L('open agentglass', 'abre agentglass')],
		};
	if (k < 14 && X(/ (?:reclut\w*|recruit\w*) /) && X(/ (?:parec\w*|similar\w*|alike|in common|en comun|help\w* (?:him )?(?:cod|program)\w*) /))
		return A(
			'alike25',
			'This one is mine, he hasn’t signed it: in both, what they ask you for is rarely what they need, so you start by asking. The difference is that code answers the same day.',
			'Esto lo digo yo, no él: en las dos cosas, lo que te piden casi nunca es justo lo que necesitan, así que empiezas preguntando. La diferencia es que el código te contesta el mismo día.',
			['why did he switch?||¿por qué cambió?', 'what did he do in recruiting?||¿qué hacía de reclutador?'],
		);
	if (
		k < 16 &&
		X(/ (?:correo|email|mail|mensaje|message|invitation|invitacion) /) &&
		X(/ (?:charla|talk|podcast|meetup|conferencia|conference|ponencia|evento|event) /) &&
		X(/ (?:invit\w*|escrib\w*|write|draft|redact\w*) /)
	)
		return A(
			'talk25',
			'Here you go, fill in the brackets. “Hi David, I organise [event] in [place, date]. I saw your portfolio and I’d like you to give a talk about [agentglass, Alavera, your call]. It’s [length], [in person or remote]. Does that sound good? [name]”. I can’t tell you if he gives talks: ask him.',
			'Aquí va, rellena los corchetes. «Hola, David: organizo [evento] en [lugar, fecha]. He visto tu portfolio y me gustaría que dieras una charla sobre [agentglass, Alavera, lo que prefieras]. Son [duración], [en persona o en remoto]. ¿Te apetece? [nombre]». No sé si da charlas: eso se lo preguntas a él.',
			['how do I contact him?||¿cómo le contacto?'],
		);
	if (
		k < 9 &&
		X(/^ (?:muchas |mil |ok |vale |great |cool |many )*(?:gracias|thanks|thank you|thx|merci)(?: |$)/) &&
		!/\?/.test(text) &&
		!X(/ (?:pero|but|ahora|now|y |and|que|what|como|how) /) &&
		X(/ (?:crack|maquina|servido|ayudado|help\w*|useful|util|genio|fiera|tio|bro|mate|man|legend|friend|amigo|figura) /)
	)
		return A(
			'thx25',
			'Glad it helped. If you write to him, tell him the cursor sent you.',
			'Me alegro. Si le escribes, dile que vas de parte del cursor.',
			['how do I contact him?||¿cómo le contacto?', 'surprise me||sorpréndeme'],
		);
	if (
		k < 12 &&
		X(/ (?:connection|conexion|internet|wifi) /) &&
		X(/ (?:drops?|lost|lose|cae|corta|pierd\w*|goes|falla|se va) /) &&
		(c.named.some(d => d.id === 'alavera') || state.topic?.id === 'alavera')
	)
		return {
			k: 'drop25',
			keep: 1,
			go: [by.alavera],
			topic: by.alavera,
			src: 'readme',
			tell: L(
				'My notes don’t say what the match does with you when that happens. They do say how it travels: over WebSockets, one line kept open between you and the server. It’s one of the questions I’d ask him.',
				'Mis notas no dicen qué hace la partida contigo cuando pasa eso. Sí dicen por dónde va: por WebSockets, una línea abierta entre tú y el servidor. Es una de las preguntas que yo le haría.',
			),
			next: () => [L('how does Alavera work?', '¿cómo funciona Alavera?'), L('how do I contact him?', '¿cómo le contacto?')],
		};
	/* "so is it a no?" with an offer on the table */
	if (late.OFF.last && state.offerAge < 8 && k < 10) {
		const o = late.OFF.last,
			no =
				X(
					/ (?:(?:is|its|it s|that s|thats|so|then|entonces|vamos|pues|es|un|a|seria|sera|would be|be) )+(?:(?:un|una|a|that|it|esto|eso|que) )*no $/,
				) ||
				(X(/^ (?:o sea |entonces |pues |vamos |so |then )*(?:que )?no(?: entonces| then)? $/) && k < 4 && /\?/.test(text)) ||
				X(/ (?:out|descartad[oa]|ruled out|discard\w*|rejected?|pass on him|no encaja|not a fit|no go) /),
			yes = X(
				/ (?:yes or no|si o no|is (?:it|that|this) a yes|es un si|entonces si|so yes|in short|verdict|veredicto|final answer|bottom line|en resumen|conclusion) /,
			),
			wo = k < 7 && X(/ (?:worth (?:it|a call|my time|calling|the call|a chat)|merece la pena|vale la pena|compensa) /);
		if ((no || yes || wo) && !X(/ (?:luna|game|juego|alavera|agentglass|demo) /)) {
			const n = o.of || 0,
				y = o.yes.length,
				g = n ? y / n : 0,
				m = o.no.slice(0, 3),
				tech = n
					? L(
							`${y} of the ${n} technologies ${y === 1 ? 'is' : 'are'} in his work`,
							`${y} de las ${n} tecnologías ${y === 1 ? 'está' : 'están'} en su trabajo`,
						) + (m.length ? L(`, and ${J(m)} ${m.length > 1 ? 'aren’t' : 'isn’t'}`, `, y ${J(m)} no`) : '')
					: L('it named nothing I could check', 'no nombraba nada que yo pudiera comprobar');
			const p = wo
				? L(
						'For filling that job, only he can say: he works at Smith.ai today.',
						'Para cubrir ese puesto, solo él te lo puede decir: hoy trabaja en Smith.ai.',
					)
				: no
					? L(
							'I can’t answer for him: he works at Smith.ai today, and he reads his email.',
							'No puedo contestar por él: hoy trabaja en Smith.ai, y lee su correo.',
						)
					: L(
							'If you’re in a hurry, ask him straight away: he works at Smith.ai today.',
							'Si te corre prisa, pregúntaselo ya: hoy trabaja en Smith.ai.',
						);
			const r =
				g >= 0.6
					? L(`On skills it’s closer to a yes: ${tech}.`, `Por lo técnico se acerca más a un sí: ${tech}.`)
					: n
						? L(`On skills it’s thin too: ${tech}.`, `Por lo técnico también va justo: ${tech}.`)
						: L(`On skills I can’t say: ${tech}.`, `De lo técnico no puedo opinar: ${tech}.`);
			return {
				k: 'verdict25',
				keep: 1,
				topic: null,
				src: 'cv',
				tell: [p, r + (o.face ? L(` And ${o.face}.`, ` Y además, ${o.face}.`) : '')],
				next: () => [
					L('should I still write to him?', '¿le escribo igualmente?'),
					L('what is missing?', '¿qué le falta?'),
					L('what would he say yes to?', '¿a qué diría que sí?'),
				],
			};
		}
		if (
			k < 9 &&
			X(/ (?:should i|do i|le|worth) (?:still |just )?(?:write|email|message|contact|escribo|mando|contacto)\w* /) &&
			X(/ (?:still|anyway|igualmente|aun asi|him|le) /)
		)
			return A(
				'write25',
				'Yes. Say what it’s about in the first line, and name one thing of his you actually opened. That already beats most of the inbox.',
				'Sí. Di de qué va en la primera línea y nombra algo suyo que hayas abierto de verdad. Con eso ya ganas a casi toda la bandeja de entrada.',
				['how do I contact him?||¿cómo le contacto?', 'write the email||escribe el correo'],
			);
		if (k < 10 && X(/ (?:would he say yes|diria que si|would he accept|aceptaria|make him move|le haria cambiar) /))
			return A(
				'yes25',
				'What I have is that he works at Smith.ai, fully remote. The rest is his to tell you.',
				'Lo que tengo es que trabaja en Smith.ai, totalmente en remoto. Lo demás te lo cuenta él.',
				['how do I contact him?||¿cómo le contacto?', 'what does he like most?||¿qué es lo que más le gusta?'],
			);
	}
	/* what he does there, exactly */
	if (
		/ smith/.test(q) &&
		k < 12 &&
		X(
			/ (?:exactly|specifically|precisely|concretely|in detail|really|actually|day to day|daily|exactamente|en concreto|concretamente|en detalle|de verdad|dia a dia) /,
		) &&
		X(/ (?:do|did|does|doing|work|hace|hizo|hacia|haciendo|trabaja|dedica|role|papel) /) &&
		X(/ (?:at|en|in|for|para) smith/) &&
		!X(/ (?:you|tu|agentglass|why|por que|company|empresa) /)
	)
		return { again: L('what does he do at Smith?', '¿qué hace en Smith?'), keep: 1 };
	/* "and which project uses it?" after a list of tools: it means the first one */
	if (
		k < 10 &&
		!c.tech.length &&
		!c.named.length &&
		state.lastK === 'area' &&
		X(/ (?:project|projects|proyecto|proyectos|where|donde|job|trabajo|which one|cual) /) &&
		X(/ (?:lo|la|los|it|them|that|one|eso|esas?|uso|usa|usado|used?|using) /)
	) {
		const t = { db: 'PostgreSQL' }[areaNow] || (state.lastSay.match(/[A-Z][\w.+#]+(?: [A-Z][\w.]+)?/g) || []).find(x => evidence(x).length);
		if (t) return { again: L(`which projects use ${t}?`, `¿qué proyectos usan ${t}?`), keep: 1 };
	}
	const was = lastShortKind || state.lastK || '',
		P = state.topic && PROJ(state.topic) ? state.topic : null;
	if (
		k < 18 &&
		X(
			/ (?:chang\w*|hop\w*|jump\w*|cambi\w*|salta\w*|many|muchos|muchas|short|cortos|demasiados) (?:[a-z]+ ){0,4}(?:jobs?|company|companies|trabajos?|empresas?|curros?|puestos) /,
		) &&
		X(/ (?:problem|problema|worry|worried|preocup\w*|red flag|flag|raro|weird|malo|bad|normal|mucho|a lot|muchos|too many|demasiados|issue) /) &&
		!X(/ (?:want|quiere|looking|busca|would|why|por que) /)
	)
		return A(
			'hop25',
			'I’d worry less than the list suggests. A couple of short contracts, a few months as self-employed, and then 1 year and 4 months at TRIGO, alone with the product. He’s been at Smith.ai since January 2026.',
			'Yo me preocuparía menos de lo que parece por la lista. Un par de contratos cortos, unos meses por su cuenta, y luego 1 año y 4 meses en TRIGO, él solo con el producto. Está en Smith.ai desde enero de 2026.',
			['how long was he at each job?||¿cuánto tiempo estuvo en cada empresa?', 'why did he leave TRIGO?||¿por qué dejó TRIGO?'],
		);
	if (
		k < 14 &&
		X(/ (?:difference|different|diferencia|distinto|diferente) /) &&
		X(/ (?:other|others|rest|demas|otros|resto) /) &&
		(P?.id === 'vecinal' || c.named.some(d => d.id === 'vecinal'))
	)
		return {
			k: 'diff25',
			keep: 1,
			go: [by.vecinal],
			topic: by.vecinal,
			src: 'readme',
			tell: L(
				'The others are mostly for one person at a desk or on a sofa. Vecinal is for a whole building that has to agree: fees, repairs, bookings, meetings, and each community walled off from the next. It’s also private, like Alavera.',
				'Los demás son sobre todo para una persona, en su mesa o en el sofá. Vecinal es para un edificio entero que tiene que ponerse de acuerdo: cuotas, averías, reservas, juntas, y cada comunidad separada de las otras. Y es privado, como Alavera.',
			),
			next: () => [L('how does it work?', '¿cómo funciona?'), L('compare it with Alavera', 'compárala con Alavera')],
		};
	/* neither of my languages: say so, guess the question, and answer it anyway */
	if (
		k < 16 &&
		X(
			/ (?:qual|voce|melhor|projeto|dele|ele|trabalha|obrigad[oa]|quel|quelle|est ce|meilleur|projet|travaille|il fait|bonjour|merci|welches|projekt|arbeitet|macht er|ist er|danke|beste|qual e|migliore|progetto|lavora|grazie|ciao) /,
		) &&
		!X(/ (?:the|what|which|que|cual|mejor|el|is|does) /) &&
		(
			q.match(
				/ (?:qual|voce|melhor|projeto|dele|ele|quel|quelle|meilleur|projet|travaille|bonjour|merci|welches|projekt|arbeitet|macht|er|ist|sein|son|le|la|du|do|da|o|e|il|di|migliore|progetto|lavora|grazie|ciao|obrigado|obrigada|danke)(?= )/g,
			) || []
		).length >= 2
	) {
		const b = X(/ (?:melhor|meilleur|beste|bestes|migliore|projeto|projet|projekt|progetto) /);
		return {
			k: 'lang25',
			keep: 1,
			topic: b ? by.agentglass : undefined,
			go: b ? [by.agentglass] : undefined,
			src: 'none',
			tell: [
				L('I only really speak English and Spanish, but I can guess.', 'Solo hablo de verdad español e inglés, pero me hago una idea.'),
				b
					? L(
							'If you’re asking for his best project: agentglass, one window for every coding agent. It has a live demo.',
							'Si preguntas por su mejor proyecto: agentglass, una sola ventana para todos los agentes. Tiene demo en vivo.',
						)
					: L('Ask me again in either one and I’ll give you a proper answer.', 'Repítemelo en cualquiera de los dos y te contesto bien.'),
			],
			next: () =>
				b
					? [L('open agentglass', 'abre agentglass'), L('and the second one?', '¿y el segundo?')]
					: [L('who is he?', '¿quién es?'), L('which project is best?', '¿cuál es el mejor proyecto?')],
		};
	}
	/* "still no": the third way of saying it */
	if (
		k < 6 &&
		(X(/^ (?:still|sigo|aun|todavia|pues) .*(?:no|not|getting it|entiendo|pillo|entenderlo|idea) /) ||
			X(
				/^ (?:still (?:no|nope|lost|confused|nothing|dont get it|don t get it|not getting it)|sigo igual|ni idea|sigo sin (?:entenderlo|pillarlo)) $/,
			)) &&
		P &&
		state.lastQ
	) {
		const T = {
			agentglass: [
				'Think of a kitchen with five cooks and one window to the dining room. The cooks are the AI assistants writing code. agentglass is the window: every plate stops there, and nothing goes out until you nod.',
				'Piensa en una cocina con cinco cocineros y una sola ventanilla al comedor. Los cocineros son las IA que escriben código. agentglass es la ventanilla: todos los platos paran ahí y nada sale hasta que tú dices que sí.',
			],
			alavera: [
				'Two people, a board of five by five, and cards with a number on each side. You put yours next to mine; if your number is higher, you keep my card. All of it live, over the internet.',
				'Dos personas, un tablero de cinco por cinco y cartas con un número en cada lado. Pones la tuya junto a la mía y, si tu número es mayor, te quedas mi carta. Todo en directo, por internet.',
			],
			fulla: [
				'A shared notebook for the money at home, on your phone. Nobody else reads it, and it works with no signal.',
				'Una libreta compartida para el dinero de casa, en el móvil. No la lee nadie más y funciona sin cobertura.',
			],
			rigset: [
				'Your mouse, keyboard and headset each come with their own program. This is one for all of them, and it shows the real device.',
				'Tu ratón, tu teclado y tus cascos traen cada uno su programa. Este es uno para todos, y te enseña el aparato de verdad.',
			],
			solfa: [
				'A music player that lives on your Linux desktop and looks like a record player.',
				'Un reproductor de música que vive en tu escritorio Linux y parece un tocadiscos.',
			],
			rumio: [
				'Someone walks a good trail and saves it; you find it on a map and see how hard it is before you put your boots on.',
				'Alguien hace una buena ruta y la guarda; tú la encuentras en un mapa y ves lo dura que es antes de ponerte las botas.',
			],
			swapkin: [
				'Two keys for the same door, on one ring. It lets you change the account your coding assistant uses without signing out and in.',
				'Dos llaves de la misma puerta en un solo llavero. Cambias la cuenta que usa tu asistente de código sin cerrar sesión y volver a entrar.',
			],
			pawcook: [
				'You tell it about your dog or cat, and it gives you a home-cooked recipe with nothing they’re allergic to.',
				'Le cuentas cómo es tu perro o tu gato y te da una receta casera sin nada que le dé alergia.',
			],
			'context-diet': [
				'An assistant that rereads the whole book before every sentence. This makes it read the page it needs.',
				'Un asistente que relee el libro entero antes de cada frase. Esto hace que lea solo la página que necesita.',
			],
		}[P.id];
		if (T)
			return {
				k: 'still25',
				keep: 1,
				topic: P,
				src: 'none',
				tell: [L('My fault, not yours. Another way:', 'Culpa mía, no tuya. De otra manera:'), L(...T)],
				next: () => [L('better now', 'ahora sí'), L('who would use it?', '¿quién lo usaría?')],
			};
	}
	if (k < 6 && X(/ (?:better now|got it now|now i get it|ahora si|ya lo entiendo|ya lo pillo|makes sense now) /) && was === 'still25')
		return {
			k: 'okay25',
			keep: 1,
			topic: P || undefined,
			src: 'none',
			tell: L('Good. It only took me three goes.', 'Bien. Solo me ha costado tres intentos.'),
			next: () => [L('why did he build it?', '¿por qué lo hizo?'), L('and what is the next one?', '¿y el siguiente?')],
		};
	/* "take the page to Rigset": he moves it */
	if (
		k < 9 &&
		c.named.length === 1 &&
		(PROJ(c.named[0]) || c.named[0].type === 'job') &&
		X(/ (?:mueve\w*|baja|bajar?|sube|subir?|scroll|llevame|lleva|move|take|jump|go|ve|vete|desplaza\w*|salta|navega) /) &&
		X(/ (?:page|pagina|web|scroll|to|a|hasta|down|up|al|la) /) &&
		!X(/ (?:why|how|what|por que|como|que|cuanto|code|codigo|github|open|abre) /)
	) {
		const d = c.named[0];
		return {
			k: 'move25',
			keep: 1,
			go: [d],
			topic: d,
			src: 'none',
			tell: [L('There. ', 'Ahí lo tienes. ') + say(d).split(/(?<=\.) /)[0]],
			next: () => [L('how does it work?', '¿cómo funciona?'), L('and the next one?', '¿y el siguiente?')],
		};
	}
	if (
		k < 7 &&
		X(/ (?:bien|good|fine|great|genial|muy bien|not bad|well|tirando|aqui estamos) /) &&
		X(/ (?:y tu|and you|you|tu que tal|y a ti|u) /) &&
		!X(/ (?:he|project|does|sabe) /) &&
		/ (?:q|que|how|whats|what s|sup|hola|hi|hey|hello) /.test(' ' + lastShort + ' ')
	)
		return A(
			'well25',
			'Same as ever: awake, and waiting for a question I haven’t heard. So far today, nobody has asked about the keyboard.',
			'Como siempre: despierto y esperando una pregunta que no me hayan hecho. Hoy todavía nadie me ha preguntado por el teclado.',
			['show me the keyboard||enséñame el teclado', 'what does he do now?||¿qué hace ahora?'],
		);
	if (k < 5 && P?.priv && P.id !== 'alavera' && X(/ (?:when|cuando) /))
		return {
			k: 'when25',
			keep: 1,
			topic: P,
			src: 'none',
			tell: L(
				`No date. ${P.name} is private for now and he hasn’t given me a day, so I won’t invent one.`,
				`Sin fecha. ${P.name} es privado por ahora y no me ha dado ningún día, así que no me lo invento.`,
			),
			next: () => [L('how does it work?', '¿cómo funciona?'), L('what can I try today?', '¿qué puedo probar hoy?')],
		};
	if (
		k < 7 &&
		X(/ (?:least|menos|worst|peor) /) &&
		X(/ (?:el|la|and|y|which|cual|the|one|que) /) &&
		/^(?:proud|why|fav|best|own|rank|b9)/.test(was) &&
		/(?:agentglass|ambicios|ambitious|proyecto|project)/i.test(state.lastSay) &&
		!X(/ (?:mal|time|tiempo|likes?|gusta) /)
	)
		return A(
			'least25',
			'He has never told me, and I like living here. The class projects are folded away further down, which is as close to an answer as this page gets.',
			'Nunca me lo ha dicho, y a mí me gusta vivir aquí. Los proyectos de clase están plegados más abajo: es lo más parecido a una respuesta que hay en esta página.',
			['his class projects?||¿sus proyectos de clase?', 'which project is best?||¿cuál es el mejor proyecto?'],
		);
	if (
		k < 16 &&
		X(/ (?:boss|manager|team|jefe|jefa|cto|colega|wife|friend|equipo) /) &&
		X(/ (?:portfolios?|portafolios?|page|pagina|web) /) &&
		X(/ (?:useless|inutil\w*|waste|perdida|no sirven?|dont matter|don t matter|tonteria|hate\w*|thinks?|dice|cree|piensa) /)
	)
		return A(
			'boss25',
			'Tell them they’re half right: a portfolio is an advert. So skip the page and open the code. Eight of these projects are public, with dates, tests and mistakes included.',
			'Dile que tiene media razón: un portfolio es un anuncio. Así que sáltate la página y abre el código. Ocho de estos proyectos son públicos, con sus fechas, sus tests y sus errores.',
			['his github?||¿su github?', 'which projects are open source?||¿qué proyectos son de código abierto?'],
		);
	if (
		k < 10 &&
		(X(/ (?:websockets?|tiempo real|real time) /) || / websockets? /.test(' ' + lastShort + ' ')) &&
		X(/ (?:sirven?|for|para|use\w*|usa|need\w*|necesita) /) &&
		!X(/ (?:why|por que) /) &&
		(P?.id === 'alavera' || c.named.some(d => d.id === 'alavera')) &&
		!X(/ (?:he|learn\w*|hard|dificil|aprend\w*) /)
	)
		return {
			k: 'ws25',
			keep: 1,
			go: [by.alavera],
			topic: by.alavera,
			src: 'readme',
			tell: L(
				'For the other half of the table. You play a card and it has to land on your rival’s screen at once, without either of you asking for it. With normal requests you’d be refreshing between moves.',
				'Para la otra mitad de la mesa. Tú pones una carta y tiene que caer al momento en la pantalla del rival, sin que nadie la pida. Con peticiones normales, estarías recargando entre jugada y jugada.',
			),
			next: () => [L('how does Alavera work?', '¿cómo funciona Alavera?'), L('what was the hardest part?', '¿qué fue lo más difícil?')],
		};
	if (
		k < 12 &&
		X(/ (?:agents?|agentes) /) &&
		X(/ (?:disagree\w*|fight\w*|conflict\w*|argue\w*|discuten|pelean|contradicen|se pisan|chocan|clash\w*|collide) /)
	)
		return A(
			'clash25',
			'They mostly don’t get the chance: in agentglass each task has its own worktree and branch, so two agents never type in the same folder. If their work clashes, it shows up as a diff, and the one who decides is him.',
			'Casi nunca tienen ocasión: en agentglass cada tarea va en su worktree y su rama, así que dos agentes no escriben en la misma carpeta. Si su trabajo choca, se ve en el diff, y quien decide es él.',
			['how does agentglass work?||¿cómo funciona agentglass?', 'does he review their code?||¿revisa su código?'],
			{ go: [by.agentglass], topic: by.agentglass },
		);
	if (
		(c.named.some(d => d.id === 'pawcook') || P?.id === 'pawcook') &&
		k < 18 &&
		X(
			/ (?:kidney|renal|renales|rinon\w*|diabet\w*|sick|ill|enferm\w*|heart|liver|higado|corazon|cancer|pregnant|prenada|disease|condition|problems?|puppy|cachorro) /,
		) &&
		!X(/ (?:he|hardest|problema tuvo) /)
	)
		return {
			k: 'vet25',
			keep: 1,
			go: [by.pawcook],
			topic: by.pawcook,
			src: 'readme',
			tell: L(
				'With a health problem in the picture, the vet goes first and PawCook second. It knows allergies and toxic foods, and nothing in my notes says it plans for an illness. Give your dog a scratch from me.',
				'Con un problema de salud de por medio, primero el veterinario y después PawCook. Sabe de alergias y de alimentos tóxicos, y en mis notas nada dice que prepare dietas para una enfermedad. Y una caricia de mi parte.',
			),
			next: () => [L('which foods are toxic?', '¿qué alimentos son tóxicos?'), L('open PawCook', 'abre PawCook')],
		};
	if (
		k < 14 &&
		X(/ bootcamps? /) &&
		X(/ (?:bad|worse|useless|weak|change my mind|not real|malos?|peores|no saben|inutiles|humo|convenceme|dont trust|don t trust|no me fio) /)
	)
		return A(
			'camp25',
			'Some are, and some with a degree are too. His last bootcamp ended in June 2023. Since then he has carried a company’s product alone, and Alavera runs 226 test suites. Judge that part.',
			'Los hay malos, y con carrera también. Su último bootcamp acabó en junio de 2023. Desde entonces ha llevado él solo el producto de una empresa, y Alavera pasa 226 baterías de tests. Júzgale por eso.',
			['does he have a degree?||¿tiene carrera?', 'his github?||¿su github?'],
		);
	if (k < 9 && X(/ (?:your|tu|you) /) && X(/ (?:brain|cerebro|head|cabeza|mind|guts|inside|por dentro) /) && X(/ (?:how|como|what|que) /))
		return { again: L('how do you work?', '¿cómo funcionas?'), keep: 1 };
	if (
		k < 16 &&
		X(
			/ (?:data scientist|data science|data engineer|cientific[oa] de datos|machine learning engineer|ml engineer|analista de datos|data analyst|designer|disenador\w*|devops engineer|sysadmin|game developer|ios developer|product manager) /,
		) &&
		X(/ (?:need|needs|necesito|busco|looking|want|quiero|pero|but) /) &&
		!late.OFF.is(text)
	)
		return A(
			'role25',
			'Then he’s the wrong hire, and it’s better to hear it from me. He builds the product around that work: the backend, the APIs, the screens. If that seat is empty too, we can talk.',
			'Entonces no es tu persona, y mejor que te lo diga yo. Él construye lo que va alrededor: el backend, las APIs, las pantallas. Si esa silla también está libre, hablamos.',
			['what is he best at?||¿qué se le da mejor?', 'match a job offer||analiza una oferta'],
		);
	if (
		k < 12 &&
		X(/ (?:resum\w*|summar\w*|sum) /) &&
		X(/ (?:cto|boss|jefe|jefa|team|equipo|manager|compan\w*|colega|forward|pasarselo|reenviar\w*) /) &&
		!X(/ (?:no sabe|non technical|not technical|no tecnic[oa]|sin tecnicismos|doesn t|doesnt|nada de|simple|sencillo) /)
	)
		return { again: L('write a summary I can forward', 'escribe un resumen para reenviar'), keep: 1 };
	/* a number, after the money question */
	if (
		(k < 7 && /^(?:money|salary|pay|sal|rate|paycut|geld)/.test(was)) ||
		(k < 8 &&
			/ (?:cobra|salary|sueldo|salario|earn|charge|pide|pay|money|dinero|pasta|expectations|cobrar) /.test(' ' + (lastShort || '') + ' ') &&
			k < 8)
	) {
		if (
			X(
				/ (?:numero|number|figure|cifra|range|horquilla|rango|roughly|ballpark|mas o menos|aproximad\w*|minimo|minimum|venga|come on|estimate|guess) /,
			) &&
			!X(/ (?:phone|telefono|de telefono|joke|game|juego|adivina) /)
		)
			return A(
				'num25',
				'Seven. It’s a lovely number and it has nothing to do with his salary, which isn’t in my notes and isn’t mine to guess.',
				'Siete. Es un número precioso y no tiene nada que ver con su sueldo, que no está en mis notas ni me toca a mí adivinarlo.',
				['is he open to offers?||¿está abierto a ofertas?', 'what is he worth hiring for?||¿para qué contratarle?'],
			);
	}
	/* freelance, said in passing */
	if (
		k < 11 &&
		X(/ (?:freelance|freelancing|side job|side gig|weekends?|fines de semana|por horas|part time|media jornada|evenings) /) &&
		!X(/ (?:was|were|did|when|cuando|fue|hizo|hizo de|years|anos|as a|estuvo|de que|clients|clientes|what does he do|que hace|hobb\w*) /) &&
		X(/ (?:freelance|freelancing|side job|side gig|por horas|part time|media jornada) /)
	)
		return A(
			'free25',
			'No, he doesn’t take freelance work. The exception is anything around his own open-source projects: there, write to him.',
			'No, no coge trabajos por su cuenta. La excepción es lo que tenga que ver con sus proyectos de código abierto: para eso, escríbele.',
			['which projects are open source?||¿qué proyectos son de código abierto?', 'how do I contact him?||¿cómo le contacto?'],
		);
	if (
		k < 9 &&
		/^(?:free25|move|reloc|offers?|write25|yes25|remote)/.test(was) &&
		X(/ (?:what|que) /) &&
		X(/ (?:would|then|entonces|haria|aceptaria|querria) /) &&
		X(/ (?:he|do|then|entonces|el|haria|aceptaria|querria) /)
	)
		return A(
			'would25',
			'Stay where he is, happily. Outside that, my notes leave two doors open: anything about his open-source projects, or keeping your name for the day something changes, as long as it’s fully remote.',
			'Quedarse donde está, y tan contento. Aparte de eso, mis notas dejan dos puertas abiertas: lo que tenga que ver con sus proyectos de código abierto, o guardar tu nombre para el día que algo cambie, siempre que sea totalmente en remoto.',
			['how do I contact him?||¿cómo le contacto?', 'his github?||¿su github?'],
		);
	if (
		k < 10 &&
		X(/ (?:cada uno|cada una|each|each one|each of them|each job|cada trabajo|cada empresa|every job) /) &&
		X(/ (?:how long|cuanto|cuantos|time|tiempo|duro|months|years|meses) /) &&
		!X(/ (?:sprint|match|game|partida|project|proyecto) /)
	) {
		const js = KB.filter(d => d.type === 'job' && d.id !== 'reboot' && d.from);
		if (js.length)
			return {
				k: 'each25',
				keep: 1,
				topic: undefined,
				src: 'cv',
				tell: L('Job by job, newest first:', 'Uno por uno, del último al primero:'),
				rows: js.map(d => [1, d.name, span(d) + (d.to ? '' : L(' so far', ' hasta hoy'))]),
				next: () => [L('why did he leave TRIGO?', '¿por qué dejó TRIGO?'), L('is that a problem?', '¿es un problema?')],
			};
	}
	/* AI writes the code, so does he? */
	if (
		(k < 11 &&
			/^(?:aiuse|ai|uses?ai|cheat|agents?|b9|own)/.test(was) &&
			X(/ (?:know how to code|actually code|really code|code himself|even code|sabe programar|programa el|saber programar|programar de verdad) /)) ||
		(k < 11 &&
			X(/ (?:so|then|even|entonces|acaso|really|actually) /) &&
			X(/ (?:know how to code|can he (?:even |actually |really )?code|sabe programar|does he (?:even |actually |really )?code) /))
	)
		return A(
			'codes25',
			'He does, and there’s proof older than the agents: 1 year and 4 months as TRIGO’s only developer, backend and frontend. The agents type faster. Knowing what to ask for, and noticing when it comes back wrong, is still his job.',
			'Sí, y hay pruebas: 1 año y 4 meses como único desarrollador en TRIGO, backend y frontend. Los agentes escriben más deprisa. Saber qué pedir, y darse cuenta de cuándo vuelve mal, sigue siendo cosa suya.',
			['what did he do at TRIGO?||¿qué hizo en TRIGO?', 'what should I ask him in an interview?||¿qué le pregunto en una entrevista?'],
			{ go: [by.trigo] },
		);
	/* trust, and what if it dies */
	if ((c.named.some(d => d.id === 'agentglass') || P?.id === 'agentglass') && k < 18) {
		if (
			X(/ (?:trust|safe|secure|privacy|private|fiar\w*|fio|seguro|segura|privacidad|send\w*|leak\w*|envia\w*|manda\w*) /) &&
			X(/ (?:code|data|anywhere|codigo|datos|stuff|cloud|nube|trust|fiar\w*|sitio|parte) /)
		)
			return {
				k: 'trust25',
				keep: 1,
				go: [by.agentglass],
				topic: by.agentglass,
				src: 'readme',
				tell: [
					L(
						'With what I know, yes: everything stays on your machine, in a SQLite file.',
						'Con lo que sé, sí: todo se queda en tu ordenador, en un archivo SQLite.',
					),
					L(
						'Two things can leave, and both start switched off: a webhook you set up yourself, and a button that asks a model to explain a diff. The code is public, so you don’t have to take my word for it.',
						'Solo dos cosas pueden salir, y las dos vienen apagadas: un webhook que configuras tú y un botón que pide a un modelo que explique un diff. El código es público, así que no hace falta que me creas.',
					),
				],
				next: () => [L('and if the server dies?', '¿y si se cae el servidor?'), L('open agentglass', 'abre agentglass')],
			};
		if (
			X(/ (?:dies|die|crash\w*|is down|fails?|goes down|stops|cae|caido|peta|falla|muere|rompe|apaga|cierra) /) &&
			X(/ (?:server|app|it|servidor|window|ventana|agentglass|se|lo|aplicacion) /)
		)
			return {
				k: 'dies25',
				keep: 1,
				go: [by.agentglass],
				topic: by.agentglass,
				src: 'readme',
				tell: L(
					'Your agents carry on. They report to it, they don’t run through it, so if agentglass is down they work as if it weren’t there. What you lose meanwhile is the view, and the pause before a risky step.',
					'Tus agentes siguen. Le avisan, pero no pasan por él, así que si agentglass se cae trabajan como si no existiera. Lo que pierdes mientras tanto es la vista, y la pausa antes de un paso delicado.',
				),
				next: () => [L('how does it work?', '¿cómo funciona?'), L('open agentglass', 'abre agentglass')],
			};
	}
	/* the phone is gone */
	if (
		(c.named.some(d => d.id === 'fulla') || P?.id === 'fulla') &&
		k < 16 &&
		X(
			/ (?:lose|lost|loose|broke\w*|break|stolen|new phone|change phone|pierdo|pierde|perder|perdido|roban|rompe|cambio de movil|movil nuevo|backup|copia de seguridad|respaldo) /,
		)
	)
		return {
			k: 'lost25',
			keep: 1,
			go: [by.fulla],
			topic: by.fulla,
			src: 'readme',
			tell: L(
				'If you had sync on, your data is also in your own Supabase project, so the new phone can catch up. If you never turned it on, it lived on that phone and nowhere else. That’s the price of an app that collects nothing.',
				'Si tenías la sincronización puesta, tus datos están también en tu propio proyecto de Supabase y el móvil nuevo se pone al día. Si no la activaste, vivían en ese móvil y en ningún otro sitio. Es el precio de una app que no recoge nada.',
			),
			next: () => [L('how does the sync work?', '¿cómo sincroniza?'), L('open Fulla', 'abre Fulla')],
		};
	/* "which one?" after "yes, he put things in production" */
	if (
		k < 4 &&
		X(/^ (?:cual|cuales|which|which one|which ones|what|que) (?:es |son |was it |were they )?$/) &&
		/(?:TRIGO|agentglass, Fulla)/.test(state.lastSay) &&
		/(?:producci|production|published|publicados|deploy)/.test(state.lastSay)
	)
		return A(
			'prod25',
			'The biggest was TRIGO’s product: his from the database to the server. You can’t open that one. agentglass you can, right now.',
			'El más grande fue el producto de TRIGO: suyo desde la base de datos hasta el servidor. Ese no lo puedes abrir. agentglass sí, ahora mismo.',
			['open agentglass||abre agentglass', 'what did he do at TRIGO?||¿qué hizo en TRIGO?'],
			{ go: [by.trigo] },
		);
	if (
		k < 8 &&
		X(/ (?:quien|who) /) &&
		X(/ (?:revisaba|revisaban|reviewed|checked|supervisaba|review) /) &&
		/(?:TRIGO|prod25)/.test(state.lastSay + was)
	)
		return A(
			'rev25',
			'At TRIGO he was the only developer, so my notes name no reviewer. There were two-week sprints and a daily stand-up, so somebody was watching the work, if not the lines. At Smith.ai there are code reviews.',
			'En TRIGO era el único desarrollador, así que en mis notas no hay nadie revisando su código. Había sprints de dos semanas y reunión diaria: alguien miraba el trabajo, aunque no las líneas. En Smith.ai sí hay revisiones de código.',
			['does he write tests?||¿escribe tests?', 'what does he do at Smith?||¿qué hace en Smith?'],
			{ go: [by.trigo] },
		);
	/* on a team, written any way */
	if (
		k < 16 &&
		/(?:ekipo|equipo|team)/.test(q) &&
		X(/ (?:tal|good|como|how|bueno|bien|get on|se lleva) /) &&
		X(/ (?:tio|chaval|guy|dude|colega|este|pavo|crack|bro|man) /)
	)
		return { again: L('is he a team player?', '¿trabaja bien en equipo?'), keep: 1 };
	if (
		k < 10 &&
		X(/ (?:when|cuando|since when|desde cuando) /) &&
		X(/ (?:ai|agents?|agentes|ia) /) &&
		X(/ (?:start\w*|begin|began|empezo|empezar|desde|since|first) /)
	)
		return A(
			'aistart25',
			'My notes don’t give a first day. The trail does: agentglass went public in July 2026, and the smaller agent tools followed. A window for several at once is something you build when you already have several.',
			'Mis notas no dan un primer día. El rastro sí: agentglass salió en público en julio de 2026 y las herramientas pequeñas vinieron después. Una ventana para varios a la vez es algo que haces cuando ya tienes varios.',
			['why did he build agentglass?||¿por qué hizo agentglass?', 'what does he think about AI?||¿qué opina de la IA?'],
			{ go: [by.agentglass], topic: by.agentglass },
		);
	/* two tools and a question of taste */
	if (k < 14 && X(/ rails /) && X(/ django /) && !X(/ (?:he|his|david|usa|sabe|know) /))
		return A(
			'rails25',
			'They’re cousins: both bring the database, the users and the admin side with them. Rails trusts its conventions, Django likes things written down. The better one is the one your team already speaks. David speaks Django; there’s no Ruby in his work.',
			'Son primos: los dos traen de casa la base de datos, los usuarios y el orden. Rails se fía de sus convenciones; Django prefiere dejarlo escrito. El mejor es el que ya habla tu equipo. David habla Django; en su trabajo no hay Ruby.',
			['where has he used Django?||¿dónde ha usado Django?', 'Django or FastAPI?||¿Django o FastAPI?'],
			{ go: [by.trigo || by.smith] },
		);
	return null;
};
