import { norm } from '../knowledge/projects.js';
import { STOP } from '../knowledge/search.js';
import { L, say } from '../language/language.js';
import { follow, vary } from '../memory.js';
import { state } from '../state.js';

/* ---- pointed questions about one thing: the aspect, the answer, nothing around it ---- */
const ENT = {
	smith: [
		[
			/sells?|vende\w*|do as a company|company do|a que se dedica|what is smith|que es smith|business|negocio|clients?|clientes|answers?|calls?|llamadas/,
			'Smith.ai answers calls for businesses, day and night, with AI agents and live receptionists. David is a full-stack engineer on the platform.',
			'Smith.ai contesta las llamadas de otras empresas, a todas horas, con agentes de IA y recepcionistas de verdad. David hace el backend sobre el que trabajan esos agentes.',
			/ (?:do|does he|he do|hace alli|hace en) /,
		],
		[
			/how big|size|how many (?:people|employees)|cuanta gente|cuantos empleados|tamano|grande|startup|start up|funding|revenue|founded|where is smith|headquarters|american|sede/,
			"The company's size and story aren't in my notes, only what it does: answering calls for businesses with AI agents and live receptionists. Their own site will know better.",
			'El tamaño y la historia de la empresa no están en mis notas, solo lo que hace: contestar llamadas de otros negocios con agentes de IA y recepcionistas. Su web lo sabrá mejor.',
		],
		[
			/end up|get (?:the|that|this|his) job|find (?:the|this|that)|how did he (?:get|join|land)|como (?:llego|entro|consiguio|acabo)|hired|ficharon|contrataron/,
			"How it came about isn't written down. The dates: TRIGO ended in December 2025 and Smith.ai began the next month.",
			'Cómo surgió no está escrito. Las fechas: TRIGO terminó en diciembre de 2025 y Smith.ai empezó al mes siguiente.',
		],
	],
	trigo: [
		[
			/product|producto|company do|as a company|sector|industry|make|fabrica|que es trigo|what is trigo|dedica|vende|sells?/,
			"My notes name the company, TRIGO Aerospace, Defense & Rail, and what he did there, but not what the software was for. That's one for him.",
			'Mis notas dicen la empresa, TRIGO Aerospace, Defense & Rail, y lo que hacía él, pero no para qué servía el programa. Eso mejor que te lo cuente él.',
			/ (?:he|david) (?:do|make|did) /,
		],
	],
	nextpyme: [
		[
			/part time|full time|media jornada|jornada|tiempo parcial|horas/,
			'Part-time, yes, and on site in Seville.',
			'A tiempo parcial, sí, y presencial en Sevilla.',
		],
		[
			/what is nextpyme|que es nextpyme|dedica|company do|sells?|vende/,
			"My notes don't describe the company. What I know: he worked beside the CEO, turning what clients needed into web apps.",
			'Mis notas no describen la empresa. Lo que sé: trabajaba con el CEO, convirtiendo lo que pedían los clientes en aplicaciones web.',
		],
	],
	oxygen: [
		[
			/^ (?:what is|que es|what was|que era) /,
			'A coworking space he built web apps for, fully remote, from July 2023 to January 2024. Before that he had done its MERN course, OXYGEN Academy.',
			'Un coworking para el que hizo aplicaciones web, en remoto, de julio de 2023 a enero de 2024. Antes había hecho su curso de MERN, el de OXYGEN Academy.',
		],
	],
	clarity: [
		[
			/talent acquisition|associate do|sourc\w+|que hace un|recruit\w* past|help him|le ayuda|sirve/,
			"Finding people, screening them and holding the first interview. So he knows what a hiring process looks like from the inside. What else he took from it, he hasn't written.",
			'Buscar gente, filtrar candidaturas y hacer la primera entrevista. Así que conoce un proceso de selección por dentro. Qué más se llevó de ahí, no lo ha escrito.',
		],
	],
	fulla: [
		[
			/supabase/,
			'Only for syncing between phones. The app works offline on its own; if you want it on several phones, you connect a Supabase project that belongs to you.',
			'Solo para sincronizar entre móviles. La app funciona sola y sin conexión; si la quieres en varios móviles, conectas un proyecto de Supabase que es tuyo.',
		],
		[
			/ads?|anuncios|publicidad|track\w*|telemetry|spy|datos|data|privacy|privacidad/,
			'No ads, no analytics, no telemetry. Your data lives on your phone, or in a database you own.',
			'Sin anuncios, sin analíticas y sin telemetría. Tus datos viven en tu móvil, o en una base de datos tuya.',
		],
		[
			/bank|banco|import\w*|csv/,
			'It imports from your bank by file: CSV, OFX or QIF. It never asks for your bank login.'.replace(' It never asks for your bank login.', ''),
			'Importa del banco por fichero: CSV, OFX o QIF.',
		],
		[/iphone|ios|apple/, "No iPhone version: it's Android only.", 'No hay versión para iPhone: solo Android.'],
	],
	rumio: [
		[
			/strava|komoot|wikiloc|alltrails|garmin/,
			"Same family: outdoor routes on a map. I can't score them against each other, but here is what Rumio does: upload or draw a route, get distance, climb and difficulty, and the best hour to set off.",
			'De la misma familia: rutas al aire libre sobre un mapa. No puedo puntuarlas, pero esto hace Rumio: subes o dibujas una ruta y te da distancia, desnivel, dificultad y la mejor hora para salir.',
		],
		[
			/special|unique|different|especial|diferente|interesting/,
			'It tells you when to go: the forecast for the day you plan, and the best hour to set off. And one API feeds both the website and the mobile app.',
			'Te dice cuándo salir: la previsión del día que eliges y la mejor hora. Y una sola API alimenta la web y la app móvil.',
		],
		[
			/called|name|mean\w*|nombre|llama|significa/,
			"My notes don't explain the name. Its logo is a route between two points, if that helps.",
			'Mis notas no explican el nombre. El logo es una ruta entre dos puntos, por si ayuda.',
		],
	],
	solfa: [
		[
			/legal|terms|against|permitido|copyright/,
			"I'm no lawyer. What it does: it runs the real YouTube Music page in a hidden browser, with your own account, and gives you the controls in the bar.".replace(
				', with your own account',
				'',
			),
			'No soy abogado. Lo que hace: abre la página real de YouTube Music en un navegador oculto y te pone los controles en la barra.',
		],
		[/spotify/, 'No Spotify: it is built around YouTube Music.', 'Sin Spotify: está hecho alrededor de YouTube Music.'],
		[
			/who is|para quien|for whom/,
			'For people on Omarchy who listen to YouTube Music and would rather not touch the mouse.',
			'Para quien usa Omarchy, escucha YouTube Music y prefiere no tocar el ratón.',
		],
	],
	swapkin: [
		[
			/mean\w*|called|name|nombre|significa|llama/,
			"My notes don't explain it. It swaps accounts, so half of the name explains itself.",
			'Mis notas no lo explican. Cambia de cuenta, «swap», así que medio nombre se explica solo.',
		],
	],
	pawcook: [
		[
			/vets?|veterinari\w+|replace|safe|seguro|sustitu\w+|nutritionist/,
			"It's no substitute for a vet, and it says so itself. The portions are checked against published standards: AAFCO, NRC and FEDIAF.",
			'No sustituye al veterinario, y lo dice ella misma. Las raciones se comprueban con estándares publicados: AAFCO, NRC y FEDIAF.',
		],
		[/dogs?|cats?|perros?|gatos?|animals?/, 'Dogs and cats, both.', 'Perros y gatos, los dos.', / (?:what|que|why|how|como) /],
	],
	reboot: [
		[
			/enough|basta|suficiente|suficientes/,
			'It was enough to start. What came after counts more: developer jobs since March 2023, one of them carrying a product alone, and nine projects with public code.',
			'Fue suficiente para empezar. Lo de después pesa más: trabajos de desarrollador desde marzo de 2023, uno de ellos llevando un producto solo, y nueve proyectos con el código a la vista.',
		],
		[
			/finish|complete|graduate|graduated|termino|acabo|completo/,
			'Yes: October 2021 to May 2022, by his own dates.',
			'Sí: de octubre de 2021 a mayo de 2022, según sus fechas.',
		],
	],
	alavera: [
		[/mean\w*|called|significa|nombre|llama/, "My notes don't say where the name comes from.", 'Mis notas no dicen de dónde sale el nombre.'],
		[
			/win|gana\w*|rules|reglas|juega|play\b.*\bhow|how .*play/,
			'You place a card on a 5×5 board. Each edge has a number, and the higher edge captures the card beside it. Then comes a two-phase battle: attack, and defence.',
			'Colocas una carta en un tablero de 5×5. Cada borde tiene un número, y el más alto captura la carta de al lado. Luego viene una batalla en dos fases: ataque y defensa.',
			/ (?:right now|can i|puedo|where|donde|ai|ia|test\w*) /,
		],
		[
			/(?:the|la) (?:ai|ia|bot)|computer play|contra la (?:ia|maquina)/,
			"You can play against one, that much I have. How it thinks isn't in my notes.",
			'Se puede jugar contra una, eso lo tengo. Cómo piensa no está en mis notas.',
		],
		[
			/release|launch|come out|sale|lanza\w*|finished|when can/,
			"No date in my notes. It's still private, with no public link.",
			'No hay fecha en mis notas. Sigue siendo privada, sin enlace público.',
		],
	],
	vecinal: [
		[
			/real|used by|usan?|users|usuarios|clients?|comunidades de verdad/,
			"My notes don't say who uses it, and it isn't public yet.",
			'Mis notas no dicen quién la usa, y todavía no es pública.',
		],
	],
	'context-diet': [
		[
			/how much|save\w*|cuanto|ahorra\w*|worth/,
			'No savings figure, but there is a measurement: with the plugin, the agent handed off the reading in 8 of 12 runs, against 3 of 12 without it.',
			'Cifra de ahorro no hay, pero sí una medida: con el plugin, el agente delegó la lectura en 8 de 12 pruebas, contra 3 de 12 sin él.',
		],
	],
	agentglass: [
		[
			/tmux|terminals?|terminales|alt tab|varias ventanas/,
			'It sits on top of tmux: your sessions stay as they are. What it adds is everything around them in one window: diffs, pull requests, a browser, and every approval an agent is waiting on.',
			'Va encima de tmux: tus sesiones siguen igual. Lo que añade es todo lo de alrededor en una ventana: diffs, pull requests, un navegador y cada aprobación que espera un agente.',
			/ (?:mac|windows|linux) /,
		],
		[
			/send|manda|envia|cloud|nube|privacy|privacidad|telemetry|leave my|sale de/,
			'No. Everything stays on your machine, in a SQLite file. Two things can leave and both start switched off: a webhook you set up, and a button that asks a model to explain a diff.',
			'No. Todo se queda en tu máquina, en un fichero SQLite. Solo dos cosas pueden salir, y vienen apagadas: un webhook tuyo y un botón que pide a un modelo que explique un diff.',
		],
		[
			/need claude|only claude|without claude|need codex|que agentes|which agents|solo con claude|necesito claude/,
			'No, Claude Code is one of four: it also works with Codex, Gemini CLI and OpenCode.',
			'No, Claude Code es uno de cuatro: también funciona con Codex, Gemini CLI y OpenCode.',
		],
		[
			/install|instal\w+|download|descarg\w+|set up/,
			"The steps are in the README on GitHub. If you only want a look, there's a live demo that needs no install.",
			'Los pasos están en el README, en GitHub. Si solo quieres echar un vistazo, hay una demo en vivo que no pide instalar nada.',
		],
	],
};
export const POINTED = c => {
	const P =
		c.named.find(d => ENT[d.id]) ||
		(!c.named.length &&
		state.topic &&
		ENT[state.topic.id] &&
		(c.refers || /^ (?:y |and |is |does |can |es |tiene |hay |que significa |why is )/.test(c.n))
			? state.topic
			: null);
	if (!P || c.w.length > 14 || c.named.length > 1) return null;
	for (const [r, en, es_, no] of ENT[P.id])
		if (new RegExp(' (?:' + r.source + ') ').test(c.n) || (r.source[0] === '^' && r.test(c.n))) {
			if (no && no.test(c.n)) continue;
			return {
				k: P.id + '.ent',
				go: [P],
				topic: P,
				tell: L(en, es_),
				...(P.code && /install/.test(r.source) ? { gate: [L('open ', 'abrir ') + P.code.replace('https://', ''), P.code] } : {}),
				next: () => follow(P),
			};
		}
	return null;
};
/* the plain summary is not an answer to a pointed question: say so first */
export const GENQ = new Set(
	'what ensena ensename enseñame muestra whats is are was the a an of about tell me more explain show describe project tool app job work company do does did his her he him david and so ok in one sentence please summary briefly short quick que es son era el la los las de del sobre cuentame hablame dime explica explicame ensename proyecto trabajo empresa su sus y un una en frase resumen favor hace hacia alli there again otra vez open see look at it this that this one eso esto ese esta to with for hi hello hola buenas interested interesa know saber want quiero can you puedes hizo hacia hacian hicieron haciendo done worked working trabajaba trabajado trabajar estuvo estaba role puesto cargo tareas responsibilities responsabilidades tasks duties like experience experiencia time tiempo past before then entonces after details detalles exactly exactamente contribute contribution aporto part parte were when where interesting interesante cool nice favorite'.split(
		' ',
	),
);
export const HONEST = (c, p) => {
	const d = c.named.length === 1 && c.named[0];
	if (!d || !p || p.k === 'oneline' || p.k === 'site' || p.again || c.w.length > 14 || !p.tell) return p;
	const t = [p.tell].flat();
	const bare = t[0] === say(d) || (d.type === 'job' && p.points && /^(?:He was |He has been |Fue |Es |He studied |Estudi)/.test(t[0]));
	if (!bare) return p;
	const blob = norm([...t, ...(p.points || []), d.en, d.es, d.words, d.name, ...d.stack].join(' ')),
		left = c.w.filter(w => w.length > 3 && !GENQ.has(w) && !STOP.has(w) && !blob.includes(w.slice(0, Math.max(4, w.length - 2))));
	if (!left.length || c.tech.length) return p;
	return {
		...p,
		src: 'none',
		tell: [
			vary(
				'honest',
				L(`That part isn't in my notes on ${d.name}. What is:`, `Esa parte no está en mis notas de ${d.name}. Lo que sí está:`),
				L(
					`My notes on ${d.name} don't go there. The short version of what they do say:`,
					`Mis notas de ${d.name} no llegan ahí. En corto, lo que sí dicen:`,
				),
			),
			...t,
		],
	};
};
