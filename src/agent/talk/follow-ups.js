import { evidence } from '../knowledge/evidence.js';
import { by } from '../knowledge/projects.js';
import { L, list } from '../language/language.js';
import { PROJ, follow } from '../memory.js';
import { close } from '../pane/answer.js';
import { aspect } from '../plans/aspects.js';
import { PLAIN, plainOf } from './conversation.js';
import { late } from '../late.js';
import { BOT } from '../../mascot/mascot.js';
import { state } from '../state.js';

/* ---- families of questions that depend on what was just said ---- */
let areaNow = '';
const DBS = ['PostgreSQL', 'PostGIS', 'MySQL', 'MongoDB', 'SQLite', 'Redis', 'Supabase'];
const AREA = {
	front: / (?:front ?end|front|ui|interfaces?|maquetacion|client side) /,
	back: / (?:back ?end|back|server side|servidor|apis?) /,
	db: / (?:data ?bases?|sql|dbs?|bases? de datos|bbdd|data model\w*|schemas?|esquemas?) /,
};
const areaPlan = a => {
	areaNow = a;
	const rows = ks =>
		ks
			.map(k => [
				1,
				k,
				list(
					evidence(k)
						.slice(0, 3)
						.map(d => d.name),
				),
			])
			.filter(r => r[2]);
	if (a === 'db')
		return {
			k: 'area',
			go: [by.alavera],
			topic: null,
			src: 'cv',
			step: [L('search', 'buscar'), L('databases', 'bases de datos'), '' + DBS.length],
			tell: L(
				'Yes, mostly PostgreSQL. The largest thing he has modelled is Alavera, with 86 data models. All of them:',
				'Sí, sobre todo PostgreSQL. Lo más grande que ha modelado es Alavera, con 86 modelos de datos. Todas:',
			),
			rows: rows(DBS),
			next: () => [
				L('has he designed one from scratch?', '¿ha diseñado alguna desde cero?'),
				L('how long with PostgreSQL?', '¿cuánto tiempo con PostgreSQL?'),
			],
		};
	const f = a === 'front';
	return {
		k: 'area',
		go: [f ? by.rumio : by.trigo],
		topic: null,
		src: 'cv',
		step: [L('search', 'buscar'), f ? 'frontend' : 'backend', ''],
		tell: f
			? L(
					'He does it for real, though he puts backend first. At TRIGO the whole interface was his, and Rumio has a web app and a mobile one:',
					'Lo hace de verdad, aunque él pone el backend por delante. En TRIGO la interfaz entera era suya, y Rumio tiene web y app móvil:',
				)
			: L(
					"That's his main ground. It is his job at Smith.ai today, and at TRIGO he ran it alone:",
					'Es su terreno. Es su trabajo en Smith.ai ahora mismo, y en TRIGO lo llevaba él solo:',
				),
		rows: rows(f ? ['React', 'Next.js', 'Vue', 'React Native', 'TypeScript'] : ['Python', 'Django', 'Node.js', 'PostgreSQL', 'Redis']),
		next: () => [
			f ? L('and the backend?', '¿y el backend?') : L('and the frontend?', '¿y el frontend?'),
			L('which one is he better at?', '¿cuál se le da mejor?'),
		],
	};
};
export const FLOW = c => {
	const n = c.n,
		w = c.w,
		k = w.length,
		none = !c.named.length && !c.tech.length,
		P0 = state.topic && PROJ(state.topic) ? state.topic : null,
		q = ' ' + n.trim() + ' ';
	/* "quick one:", "hey, one thing," before the real question */
	{
		const m =
			/^\s*(?:(?:hey|hi|hello|hola|buenas|ok|vale|so)\b[\s,.!]*)?(?:(?:just )?(?:a )?(?:quick|small|silly|dumb|random|last|another|one more|one) (?:one|question|thing|q)|(?:una )?(?:pregunta|duda|cosa|cosita)(?: rapida| rápida| tonta| mas| más)?|por curiosidad|out of curiosity|i was wondering|me preguntaba)\s*(?:[:,.;-]|if |si )\s*(.{6,})$/is.exec(
				c.text,
			);
		if (m) return { again: m[1], keep: 1 };
	}
	/* follow a tag down the page */
	{
		const t = c.tech.find(x => YARN.has(x));
		if (t && k < 14 && / (?:follow|trace|track|thread|sigue|seguir|siguelo|hilo|rastro|tira|trail|highlight|resalta|marca) /.test(n))
			return {
				k: 'thread',
				keep: 1,
				topic: null,
				step: [L('follow', 'seguir'), t, ''],
				tell: L(
					`Every ${t} tag on this page is tied to one thread. The arrows take you along it.`,
					`Todas las etiquetas de ${t} están atadas al mismo hilo. Las flechas te llevan.`,
				),
				act: () =>
					setTimeout(() => {
						close();
						setTimeout(() => YARN.pull(t), 420);
					}, 1100),
				next: () => [L(`how long with ${t}?`, `¿cuánto tiempo con ${t}?`)],
			};
	}
	if (
		AIR.off &&
		k < 8 &&
		none &&
		/ (?:network|offline|wifi|internet|airplane|plane mode|avion|sin red|conexion|connection|still there|sigues ahi|working) /.test(n)
	)
		return late.SAME('prove it');
	/* sell him to me */
	if (
		k < 20 &&
		!late.OFF.last &&
		/ (?:sell (?:him|me|david)|pitch(?: him| me)?|elevator pitch|convince me|convenceme|vendemelo|vendeme|impress me|impresioname|(?:two|2|one|1|5|five|30|thirty) (?:minutes?|mins?|seconds?|secs?|minutos?|segundos?)) /.test(
			n,
		) &&
		!/ (?:how long|cuanto|read|tour|does it take|call|llamada|interview|entrevista|ago|away|walk) /.test(n) &&
		none
	)
		return {
			k: 'pitch',
			keep: 1,
			go: [by.smith],
			topic: null,
			src: 'cv',
			tell: [
				L(
					'Full-stack engineer at Smith.ai, on a cloud SaaS product: Python, Django, TypeScript and Vue.',
					'Ingeniero full-stack en Smith.ai, en un producto SaaS en la nube: Python, Django, TypeScript y Vue.',
				),
				L(
					"Before that, one company's whole product on his own, for 1 year and 4 months.",
					'Antes, el producto entero de una empresa él solo, durante 1 año y 4 meses.',
				),
				L(
					"And when a tool he needs doesn't exist, he builds it. Open one, that beats my word.",
					'Y cuando le falta una herramienta, se la hace. Abre una: vale más que mi palabra.',
				),
			],
			chips: [by.agentglass, by.alavera],
			next: () => [L("what's the catch?", '¿dónde está la pega?'), L('match a job offer', 'analiza una oferta')],
		};
	/* the weak point of an offer */
	if (
		late.OFF.last &&
		state.offerAge < 6 &&
		k < 9 &&
		/ (?:weak\w*|red flags?|concerns?|risks?|gaps?|flojo\w*|debil\w*|flaquea|riesgos?|pegas?|catch) /.test(n) &&
		none
	)
		return { again: L("what's the dealbreaker?", '¿qué es lo que más pega en contra, lo peor?'), keep: 1 };
	/* areas: is he good at front / back / databases */
	if (
		!c.named.length &&
		k < 13 &&
		!/ (?:prefer\w*|prefiere|or|o|vs|versus|full|and back\w*|y back\w*|back to|come back|go back|put\w*|bring|call\w*|get|gets|give|mejor|better|open|this|these|your|tu|esta|your|how do i|public|company|smith|trigo) /.test(
			q,
		)
	) {
		const a =
			AREA.db.test(q) && c.tech.every(t => /sql|database/i.test(t))
				? 'db'
				: AREA.front.test(q)
					? 'front'
					: AREA.back.test(q) && !/ apis? /.test(q)
						? 'back'
						: '';
		if (
			a &&
			(/ (?:good|great|strong|solid|any good|decent|how is|how s|hows|que tal|como|q tal|bueno|buen|bien|defiende|se le da|maneja|controla|sabe|sabes|knows?|skills?|experience|experiencia|level|nivel|he|him|his|have|has|does|do) /.test(
				q,
			) ||
				(k < 6 && /^ (?:and|y|what about|how about|que tal|pero|but) /.test(q)) ||
				(AREA.db.test(q) && / (?:data ?bases?|bases? de datos) /.test(q))) &&
			!/ (?:which|cual|cuales|designed?|disen\w*|from scratch|desde cero|years?|anos|long|tiempo) /.test(q)
		)
			return areaPlan(a);
	}
	if (
		!c.named.length &&
		k < 13 &&
		(AREA.db.test(q) || (state.lastK === 'area' && areaNow === 'db')) &&
		/ (?:design\w*|disen\w*|from scratch|desde cero|modell?\w*|modela\w*|schemas?|esquemas?|own|himself|el solo|el mismo) /.test(q) &&
		!c.tech.length
	)
		return {
			k: 'dbown',
			go: [by.alavera],
			topic: by.alavera,
			src: 'cv',
			tell: L(
				"Yes. His own projects start from an empty database: 86 models in Alavera, and Vecinal, where each community only ever sees its own data. At TRIGO he was the only developer, but my notes don't say whether the schema was there before him.",
				'Sí. Sus proyectos parten de una base de datos vacía: 86 modelos en Alavera, y Vecinal, donde cada comunidad solo ve sus datos. En TRIGO era el único desarrollador, pero mis notas no dicen si el esquema ya existía.',
			),
			next: () => [L('what databases?', '¿qué bases de datos?'), L('how does Alavera work?', '¿cómo funciona Alavera?')],
		};
	if (state.lastK === 'area' && k < 6 && none && / (?:which|what|cuales|cual|que) /.test(q) && !/ (?:better|best|mejor) /.test(q)) {
		const p = areaPlan(areaNow);
		return {
			...p,
			tell: L('These, and where he used them:', 'Estas, y dónde las usó:'),
			next: () => [L('what is his strongest skill?', '¿cuál es su punto fuerte?'), L('match a job offer', 'analiza una oferta')],
		};
	}
	if (
		k < 13 &&
		none &&
		(state.lastK === 'area' || (AREA.front.test(q) && AREA.back.test(q))) &&
		/ (?:better|best|stronger|prefers?|mejor|prefiere|mas fuerte|de los dos|of the two) /.test(q)
	)
		return { again: L('backend or frontend?', '¿backend o frontend?'), keep: 1 };
	/* "is that a lot?" after a length of time */
	if (
		(k < 9 &&
			none &&
			/ (?:a lot|enough|much|many|little|long|short|mucho|poco|suficiente|bastante|es mucho) /.test(q) &&
			/ (?:that|it|this|eso|is|es|son|ese) /.test(q) &&
			!/ (?:how|cuanto|cost|cuesta|pay|earn|cobra|money) /.test(q) &&
			/^(?:years|time|howlong|exp|tenure|techtime|since|longest)/.test(state.lastK || '')) ||
		(k < 9 &&
			none &&
			/^ (?:and |y |but )?(?:is|es|eso es) (?:that |this |it |eso )?(?:a lot|enough|much|mucho|poco|suficiente|bastante|not much|any good|good|bad|bueno|malo)(?: time| tiempo)? $/.test(
				q,
			) &&
			state.lastTech)
	)
		return {
			k: 'enough',
			keep: 1,
			topic: undefined,
			tell: state.lastTech
				? L(
						`For a role that wants five years, no. For most others, look at what came out of it: ${list(
							evidence(state.lastTech)
								.slice(0, 3)
								.map(d => d.name),
						)}. Years are easy to count, but they don't tell you much.`,
						`Para un puesto que pida cinco años, no. Para casi todos los demás, mira lo que ha salido de ahí: ${list(
							evidence(state.lastTech)
								.slice(0, 3)
								.map(d => d.name),
						)}. Los años se cuentan fácil, pero dicen poco.`,
					)
				: L(
						'For a role that wants five years or more, no. For most others, look at what came out of them.',
						'Para un puesto que pida cinco años o más, no. Para casi todos los demás, mira lo que ha salido de ahí.',
					),
			next: () => [L('match a job offer', 'analiza una oferta'), L('which project is best?', '¿cuál es el mejor proyecto?')],
		};
	/* why that one, after the proudest or the hardest */
	if (
		k < 7 &&
		none &&
		/ (?:why|por que|porque) /.test(q) &&
		/ (?:that|this|ese|esa|eso|one|esta|este) /.test(q) &&
		P0?.id === 'alavera' &&
		!/^(?:strength|cat|field|skills|best)/.test(state.lastK || '')
	)
		return {
			k: 'whyala',
			go: [by.alavera],
			topic: by.alavera,
			src: 'cv',
			tell: L(
				'He is the one who calls it his most ambitious project. The size backs him up: about 140,000 lines, and a live match where both players have to see the same table.',
				'Es él quien lo llama su proyecto más ambicioso. El tamaño le da la razón: unas 140.000 líneas, y una partida en directo en la que los dos jugadores tienen que ver la misma mesa.',
			),
			next: () => [L('how does it work?', '¿cómo funciona?'), L('and the second one?', '¿y el segundo?')],
		};
	/* for my grandma, whoever it is about */
	if (
		k < 16 &&
		/ (?:grandma|granny|grandmother|grandpa|nan|mum|mom|mother|dad|father|kid|child|abuela|abuelo|madre|padre|nino|nina|hijo|hija|sobrino|cunado|five year old|5 year old|dummies|tontos) /.test(
			q,
		) &&
		/ (?:explain|explica\w*|tell|describe|cuenta\w*|understand|entienda\w*|entender\w*|for|para|to) /.test(q)
	) {
		const d = c.named.find(x => PLAIN[x.id]) || (state.topic && PLAIN[state.topic.id] ? state.topic : null);
		if (d) return plainOf(d);
		if (/ (?:what (?:he|david) does|his job|que hace|su trabajo|a que se dedica) /.test(q)) return plainOf(by.smith);
	}
	/* shops */
	if (
		k < 13 &&
		/ (?:app store|play store|google play|store|tienda de apps|apk|ios|iphone|android) /.test(q) &&
		/ (?:is|es|esta|on|in|en|download|descarg\w*|get|install|instal\w*|available|hay|for|para|can i|puedo) /.test(q) &&
		(c.named.some(PROJ) || P0) &&
		!/ (?:code|codigo|built|hecho) /.test(q)
	) {
		const d = c.named.find(PROJ) || P0;
		if (d.id === 'fulla' || d.id === 'agentglass') return aspect(d, 'plat');
		const mob = { rumio: ['a mobile app, in React Native', 'una app móvil, en React Native'] }[d.id];
		return {
			k: 'store',
			go: [d],
			topic: d,
			src: 'cv',
			tell: mob
				? L(
						`${d.name} has ${mob[0]}, but no store link in my notes, so I won't promise you one.`,
						`${d.name} tiene ${mob[1]}, pero en mis notas no hay ningún enlace a una tienda, así que no te lo prometo.`,
					)
				: L(
						`No store: ${d.name} isn't a phone app, as far as my notes go.`,
						`En ninguna tienda: por lo que dicen mis notas, ${d.name} no es una app de móvil.`,
					),
			next: () => follow(d),
		};
	}
	/* Luna */
	{
		const LS = [
			[
				"She's his dog, and she has been there for all of it: the coding, and him getting his head hammered by agents. She supervises from his lap.",
				"If the lap is taken, she sleeps right next to him. He says she dreams about Claude projects. I'd bet she approves things without reading them.",
				'Es su perra, y ha estado en todo: con él programando y con los agentes taladrándole la cabeza. Ella supervisa desde sus piernas.',
				'Si las piernas están ocupadas, duerme justo al lado. David dice que sueña con proyectos de Claude. Yo apuesto a que aprueba cosas sin leerlas.',
			],
			[
				"A typical day: he opens the terminal, she opens the lap. He argues with several agents at once, she has the only opinion that counts, and it's a snore.",
				"She doesn't write code. She does have a perfect record: nothing has ever broken because of her nap.",
				'Un día normal: él abre la terminal y ella ocupa las piernas. Él discute con varios agentes a la vez y ella tiene la única opinión que importa, que es un ronquido.',
				'Código no escribe. Eso sí, historial impecable: ninguna siesta suya ha roto nada.',
			],
			[
				"Honestly? I run on his notes, and she runs him. When the agents get to be too much, there's a dog on his lap who doesn't need a prompt.",
				'',
				'¿La verdad? Yo funciono con sus notas, y él funciona con ella. Cuando los agentes le saturan, tiene en las piernas a alguien que no necesita prompt.',
				'',
			],
		];
		const tale = () => {
			const i = (window.TALE = (window.TALE ?? -1) + 1) % LS.length,
				s = LS[i];
			return {
				k: 'lunaq',
				go: [by.about],
				topic: null,
				src: 'none',
				tell: [L(s[0], s[2]), L(s[1], s[3])].filter(Boolean),
				next: () => [
					i < 2 ? L('tell me more about Luna', 'cuéntame más de Luna') : L('who is he?', '¿quién es?'),
					L('can I pet her?', '¿la puedo acariciar?'),
				],
			};
		};

		if (
			k < 14 &&
			!c.named.some(PROJ) &&
			!c.tech.length &&
			!/ (?:llena|moon|noche|nueva|creciente|project|proyecto|call\w*|name|nombre|llama|old|age|edad|bites?|muerde|pet|acarici\w*|breed|raza|go to|llevame|ensename|show me|code|codes|codear|program\w*) /.test(
				q,
			) &&
			((/ luna /.test(q) &&
				(k < 4 ||
					/ (?:who|quien|story|historia|about|cuenta\w*|tell|know|conoces|sabes|hace|does|do|day|dia|help\w*|ayuda\w*|sleep\w*|duerme|dream\w*|suena|where|donde|what|que|like|como|important\w*|role|rol|funny|gracios\w*|life|vida|more|mas) /.test(
						q,
					))) ||
				(state.lastK === 'lunaq' && k < 8 && / (?:day|dia|all|todo) /.test(q) && / (?:does|do|hace) /.test(q)) ||
				(/ (?:his|the|su|la|el|that|esa|ese) (?:dog|doggy|perra|perro|perrita|perrito) /.test(q) &&
					/ (?:story|historia|who|quien|about|cuenta\w*|tell|do|does|hace|sleep\w*|duerme|help\w*|ayuda|dream\w*|suena) /.test(q)) ||
				((state.lastK === 'dog' || state.lastK === 'lunaq') &&
					k < 7 &&
					/ (?:more|mas|else|otra|story|historia|sleep\w*|duerme|dream\w*|suena|help\w*|ayuda\w*|where|donde|she|ella) /.test(q) &&
					!/ (?:he|his|project|proyecto|job|trabajo|code) /.test(q)))
		)
			return tale();
	}
	{
		const dog = / (?:luna|dog|perr[oa]|perrit[oa]) /.test(q) || state.lastK === 'dog' || state.lastK === 'lunaq';
		if (dog && k < 10 && !c.named.some(PROJ) && !c.tech.length) {
			const R = (t, s, nx) => ({
				k: 'lunaq',
				go: [by.about],
				topic: null,
				tell: L(t, s),
				next: () => nx || [L('can I pet her?', '¿la puedo acariciar?'), L('who is he?', '¿quién es?')],
			});
			if (/ (?:bites?|biting|muerde|muere|mordido|morder|dangerous|peligros[oa]|aggressive|fierce|brav[oa]) /.test(q) && !BOT.bitten())
				return R(
					"Only cursors. Drop me on her in the portrait and you'll see.",
					'Solo a los cursores. Suéltame encima de ella en el retrato y verás.',
				);
			if (
				/ (?:name|nombre|llama|called|se llama) /.test(q) &&
				!/ (?:his|he|david|su|your|tu|sirallap) name /.test(q) &&
				!/ (?:sirallap|david|your|tu|te) /.test(q)
			)
				return R('Luna. Black and white, with an ear that never rests.', 'Luna. Blanca y negra, con una oreja que no para.');
			if (/ (?:old|age|edad|anos tiene|years) /.test(q))
				return R(
					"My notes don't give her age, and it's rude to ask a lady.",
					'Mis notas no dicen su edad, y esas cosas a una señora no se le preguntan.',
				);
			if (/ (?:code|codes|program\w*|programa|engineer|job|trabaja|does she do|que hace) /.test(q))
				return R('Quality control. She lies next to things until they work.', 'Control de calidad. Se tumba al lado hasta que las cosas funcionan.');
			if (/ (?:cute|adorable|bonita|mona|guapa|linda|good girl|good dog|buena chica|love|quiero|beautiful|preciosa) /.test(q))
				return R('She knows. The ear says so.', 'Lo sabe. Se le nota en la oreja.');
		}
	}
	/* bored, dares, small things people type to see what happens */
	if (
		k < 7 &&
		/ (?:bored|boring|aburr\w*|entretenme|entertain me|amuse me|do something|haz algo|something fun|algo divertido|make me laugh|hazme reir|que hago|now what|y ahora que) /.test(
			q,
		) &&
		!/ (?:contrat\w*|hire|ficha\w*) /.test(q) &&
		none &&
		!P0
	)
		return {
			k: 'bored',
			keep: 1,
			topic: null,
			tell: [L('Three cures, all on this page:', 'Tres remedios, todos en esta página:')],
			rows: [
				[
					1,
					L('Pull a key', 'Arranca una tecla'),
					L('hold any letter of the keyboard and watch the page lose it', 'mantén pulsada una letra del teclado y mira cómo la pierde la página'),
				],
				[1, L('Drop me on Luna', 'Suéltame sobre Luna'), L('she bites', 'muerde')],
				[1, L('Repaint it all', 'Repíntalo todo'), L('try "make this site pink"', 'prueba «ponlo todo rosa»')],
			],
			next: () => [L('take the E', 'quita la letra E'), L('make this site pink', 'ponlo todo rosa'), L('do a flip', 'haz una voltereta')],
		};
	if (state.lastK === 'bored' && k < 5 && / (?:another|other|else|more|otra|otro|mas) /.test(q))
		return { again: L('surprise me', 'sorpréndeme'), keep: 1 };
	/* how do you know, about him rather than about a thing */
	if (
		k < 8 &&
		none &&
		/^ (?:and |y |but |ok |pero )?(?:how do you know(?: that| this)?|says who|according to who\w*|quien lo dice|como lo sabes|como sabes eso|segun quien|source|fuente|is that true|es verdad(?: eso)?|for real|de verdad|en serio|really) $/.test(
			q,
		)
	)
		return {
			k: 'source',
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: L(
				'Jobs come from his CV and LinkedIn, projects from their own READMEs. He wrote both, so the independent check is the code itself.',
				'Los trabajos salen de su CV y su LinkedIn, y los proyectos de sus README. Las dos cosas las ha escrito él, así que la prueba independiente es el código.',
			),
			next: () => [L('his github?', '¿su github?'), L('open the cv', 'abre el cv')],
		};
	return null;
};

export { areaNow };
