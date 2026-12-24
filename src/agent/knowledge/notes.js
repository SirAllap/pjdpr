import { D, KB, TECH, by, has, techOf } from './projects.js';
import { G } from '../../page/dom.js';

/* ---- what he has written about each thing: one line per kind of question ---- */
KB.push(
	D(
		'dietista',
		'tool',
		'Tu Dietista Online',
		'#arch',
		['React', 'Tailwind'],
		'client site cliente dietitian nutrition web booking calendly tudietista dietitian',
		'A client site with online booking, designed and built on his own: React Router, Tailwind, Calendly for appointments and EmailJS for the contact form.',
		'La web de una clienta con reserva online, diseñada y hecha por él solo: React Router, Tailwind, Calendly para las citas y EmailJS para el contacto.',
		{ demo: 'https://tudietistaonline-am.com/' },
	),
	D(
		'gmf',
		'tool',
		'GMF Mediación',
		'#arch',
		['JavaScript'],
		'client site cliente mediation office first web',
		'His first real client: the website of a mediation office, in HTML, CSS and JavaScript. He met the client twice a week to go over progress.',
		'Su primer cliente de verdad: la web de una oficina de mediación, en HTML, CSS y JavaScript. Se reunía con el cliente dos veces por semana.',
		{ demo: 'https://www.gmfmediacion.com/' },
	),
	D(
		'frogger',
		'tool',
		'Frogger',
		'#learn',
		['JavaScript'],
		'class project game reboot team frog',
		'A class project: the classic Frogger in plain JavaScript, built as a team with separate branches merged on GitHub.',
		'Un proyecto de clase: el Frogger clásico en JavaScript puro, hecho en equipo con ramas separadas en GitHub.',
		{ demo: 'https://sirallap.github.io/proyecto1-frogger/', code: G + 'proyecto1-frogger' },
	),
	D(
		'photos',
		'tool',
		'Oxygen Photos',
		'#learn',
		['React', 'Redux'],
		'class project unsplash photo photos browser gallery fotos',
		'A class project: a photo browser on the Unsplash API, to learn React and Redux Toolkit.',
		'Un proyecto de clase: un buscador de fotos con la API de Unsplash, para aprender React y Redux Toolkit.',
		{ code: G + 'app-photos' },
	),
	D(
		'shop',
		'tool',
		'Oxygen Shop',
		'#learn',
		['JavaScript'],
		'class project figma shop ecommerce store tienda',
		'A class project: a Figma design turned into a shop page with HTML, CSS and JavaScript.',
		'Un proyecto de clase: un diseño de Figma convertido en tienda con HTML, CSS y JavaScript.',
		{ code: G + 'OxygenShop' },
	),
	D(
		'ccusage',
		'tool',
		'ccusage-gnome',
		'#t-ccusage-gnome',
		['JavaScript', 'Linux'],
		'gnome extension usage tokens claude bar',
		'A GNOME extension that shows Claude Code usage in the top bar.',
		'Una extensión de GNOME que enseña el uso de Claude Code en la barra superior.',
		{ code: G + 'ccusage-gnome' },
	),
	D(
		'jev',
		'tool',
		'jev-inbox',
		'#t-agentglass-jev-inbox-plugin',
		['AI agents'],
		'plugin inbox notification notifications score priority',
		'An agentglass plugin that scores new notifications and puts the ones that need you first. It never hides one.',
		'Un plugin de agentglass que puntúa las notificaciones y pone primero las que te necesitan. Nunca esconde ninguna.',
		{ code: G + 'agentglass-jev-inbox-plugin' },
	),
	D(
		'accounts',
		'tool',
		'agentglass-accounts',
		'#t-agentglass-accounts',
		['AI agents', 'Bun'],
		'plugin login logins account',
		'An agentglass plugin that keeps several Claude logins side by side and switches between them.',
		'Un plugin de agentglass que guarda varias cuentas de Claude y cambia entre ellas.',
		{ code: G + 'agentglass-accounts' },
	),
);
KB.forEach(d => (by[d.id] = d));
has.add('Tailwind');
TECH.Tailwind = 'tailwindcss';
techOf.set('tailwind', 'Tailwind');
techOf.set('tailwindcss', 'Tailwind');

const MIT = ['Yes. It is free and open source, under the MIT licence.', 'Sí. Es gratis y de código abierto, con licencia MIT.'];
export const F = {
	agentglass: {
		why: [
			'Because running several agents means living in several apps: a terminal per agent, a browser tab per pull request, an editor for the diff, and the phone for the one that got stuck. agentglass puts all of that in one window. It has since replaced the terminal as his daily driver.',
			'Porque llevar varios agentes te obliga a vivir en varias apps: una terminal por agente, una pestaña por pull request, un editor para el diff y el móvil para el que se quedó atascado. agentglass lo junta en una ventana. Hoy es su herramienta diaria, en lugar de la terminal.',
		],
		how: [
			'It attaches to the tmux sessions already open on your machine, so the agents are the same CLIs you already run. Underneath: a Bun and SQLite server, a React interface, an Electron shell and a React Native phone app. Close it and every agent in tmux keeps running.',
			'Se engancha a las sesiones de tmux que ya tienes abiertas, así que los agentes son los mismos de siempre. Por debajo: un servidor en Bun con SQLite, una interfaz en React, Electron para el escritorio y una app móvil en React Native. Si lo cierras, los agentes de tmux siguen.',
		],
		feat: [
			[
				'Real tmux panes, with your tmux windows as tabs.',
				'Every approval an agent waits on, answered from one place.',
				'Diffs with word-level changes, and pull requests reviewed to a verdict.',
				'A browser your agents can drive.',
				'An Android companion, paired by scanning a code.',
				'Plugins, each with a scoped token you can revoke.',
			],
			[
				'Paneles de tmux reales, con tus ventanas como pestañas.',
				'Todas las aprobaciones pendientes, respondidas desde un sitio.',
				'Diffs con cambios palabra a palabra y revisión de pull requests.',
				'Un navegador que manejan tus agentes.',
				'Una app de Android que se empareja escaneando un código.',
				'Plugins, cada uno con un permiso limitado que puedes revocar.',
			],
		],
		plat: [
			'Linux and macOS work today, and so does the Android companion. Windows builds and passes CI, but nobody has confirmed it on a real machine yet.',
			'Funciona en Linux y macOS, y también la app de Android. La versión de Windows compila y pasa las pruebas, pero falta confirmarla en un equipo real.',
		],
		free: MIT,
		data: [
			'Everything stays on your machine, in a SQLite file: no account, no cloud, no telemetry. Two things can leave and both are off by default: a webhook you set up, and a button that asks a model to explain a diff.',
			'Todo se queda en tu máquina, en un fichero SQLite: sin cuenta, sin nube, sin telemetría. Solo dos cosas pueden salir, y vienen apagadas: un webhook tuyo y el botón que pide a un modelo que explique un diff.',
		],
		who: [
			'For anyone running more than one coding agent at once. It works with Claude Code, Codex, Gemini CLI and OpenCode.',
			'Para quien lleva más de un agente a la vez. Funciona con Claude Code, Codex, Gemini CLI y OpenCode.',
		],
	},
	alavera: {
		why: [
			"My notes don't give the reason. He does call it his most ambitious project, which says something.",
			'Mis notas no cuentan el motivo. Eso sí, él lo llama su proyecto más ambicioso.',
		],
		how: [
			'The rules live in a pure Python engine that knows nothing about the web. Django Channels carries each match over WebSockets, Redis does the matchmaking, and the client is React with TypeScript. On the 5×5 board, the higher edge captures the card beside it.',
			'Las reglas viven en un motor de Python puro que no sabe nada de la web. Django Channels lleva cada partida por WebSockets, Redis busca rival y el cliente es React con TypeScript. En el tablero de 5×5, el borde más alto captura la carta de al lado.',
		],
		feat: [
			[
				'Live matches against people, or against an AI.',
				'Matchmaking and presence on Redis.',
				'A two-phase battle: attack, then defence.',
				'Two-factor login.',
				'Dashboards and logs with Prometheus, Grafana and Loki.',
			],
			[
				'Partidas en directo contra personas o contra una IA.',
				'Búsqueda de rival y presencia con Redis.',
				'Batalla en dos fases: ataque y defensa.',
				'Inicio de sesión en dos pasos.',
				'Métricas y registros con Prometheus, Grafana y Loki.',
			],
		],
		scale: [
			'Roughly 140,000 lines of code, 13 modules and 86 data models, with 226 test suites running in CI.',
			'Unas 140.000 líneas de código, 13 módulos y 86 modelos de datos, con 226 baterías de pruebas en CI.',
		],
		hard: [
			'The live part, going by how much is built around it: matches run over WebSockets behind three load-balanced workers, with Redis tracking who is there. And the rules engine is kept apart from the framework.',
			'La parte en directo, por todo lo que lleva alrededor: las partidas van por WebSockets con tres procesos balanceados y Redis controla quién está. Y el motor de reglas está separado del framework.',
		],
		free: [
			'No, that one is private for now. You can read about it here, but there is no public link.',
			'No, ese es privado por ahora. Aquí puedes leer sobre él, pero no hay enlace público.',
		],
		plat: [
			"It runs in the browser: the client is a React app. It isn't public yet.",
			'Funciona en el navegador: el cliente es una app de React. Todavía no es público.',
		],
	},
	vecinal: {
		why: [
			"My notes don't say. It covers what running a residents' community takes: fees, repairs, bookings and meetings.",
			'Mis notas no lo dicen. Cubre lo que supone llevar una comunidad: cuotas, averías, reservas y juntas.',
		],
		feat: [
			[
				"Fees: who has paid and who hasn't.",
				'Repairs, from reported to fixed.',
				'Bookings for shared spaces.',
				'Meetings.',
				'Several communities on one platform, each seeing only its own data.',
			],
			[
				'Cuotas: quién ha pagado y quién no.',
				'Averías, desde el aviso hasta el arreglo.',
				'Reservas de zonas comunes.',
				'Juntas.',
				'Varias comunidades en una plataforma, y cada una ve solo sus datos.',
			],
		],
		how: [
			"Django and PostgreSQL. Several communities share the platform, and each one only ever sees its own data. It's private, so that is as deep as I go.",
			'Django y PostgreSQL. Varias comunidades comparten la plataforma y cada una ve solo sus datos. Es privado, así que hasta ahí puedo contar.',
		],
		data: ['Each community only ever sees its own data.', 'Cada comunidad ve solo sus propios datos.'],
		free: ['No, Vecinal is private.', 'No, Vecinal es privado.'],
		who: ["For residents' communities and the people who manage them.", 'Para comunidades de vecinos y quien las administra.'],
	},
	rumio: {
		why: [
			"My notes don't give a reason, only the goal: a place to share and discover outdoor routes, for hiking, cycling and trail running.",
			'Mis notas no cuentan el motivo, solo el objetivo: un sitio para compartir y descubrir rutas de senderismo, bici y trail.',
		],
		how: [
			'One Django API with PostGIS does the geography, and a Next.js site and an Expo mobile app both sit on it. Upload a GPX and it works out distance, climb, duration and difficulty.',
			'Una API en Django con PostGIS lleva la geografía, y encima van una web en Next.js y una app móvil en Expo. Subes un GPX y calcula distancia, desnivel, duración y dificultad.',
		],
		feat: [
			[
				'Upload a GPX, or draw the route on the map.',
				'Distance, climb, duration and difficulty worked out for you.',
				'The forecast for a planned day, and the best hour to set off.',
				'Search on a map, with filters and a heatmap.',
				'Follow people, comment, save routes and join challenges.',
			],
			[
				'Sube un GPX o dibuja la ruta en el mapa.',
				'Calcula distancia, desnivel, duración y dificultad.',
				'El tiempo para el día que elijas y la mejor hora de salida.',
				'Búsqueda en el mapa, con filtros y mapa de calor.',
				'Sigue a gente, comenta, guarda rutas y apúntate a retos.',
			],
		],
		plat: ['Web and mobile, both on the same API.', 'Web y móvil, sobre la misma API.'],
		free: ['The code is public on GitHub.', 'El código es público, en GitHub.'],
	},
	rigset: {
		why: [
			'His own words: "Ten devices. Ten apps. I wanted one." Every desk device ships its own app, and Rigset puts them all in one panel.',
			'En sus palabras: «Diez dispositivos. Diez apps. Yo quería una.» Cada aparato trae su propia app, y Rigset los junta en un panel.',
		],
		how: [
			"It follows the window in front from Hyprland's events, with no background service for it, and changes the settings of the exact device. Every write is read back, and the original settings are saved first so you can restore them.",
			'Sigue la ventana activa con los eventos de Hyprland, sin un servicio de fondo para eso, y cambia los ajustes del dispositivo exacto. Relee todo lo que escribe y guarda antes los ajustes originales para poder volver.',
		],
		feat: [
			[
				'Open a game and the mouse takes your game settings. Leave, and they go back.',
				'DPI, scroll and more, per program.',
				'Get too loud and the microphone turns you down.',
				'Keyboard lighting that follows your theme.',
				'It spots new devices and helps you ask for support.',
			],
			[
				'Abres un juego y el ratón toma tus ajustes de juego. Sales y vuelven los de antes.',
				'DPI, rueda y más, por programa.',
				'Si hablas muy alto, el micro te baja.',
				'La luz del teclado sigue tu tema.',
				'Detecta dispositivos nuevos y te ayuda a pedir soporte.',
			],
		],
		plat: ['Linux, on Omarchy 4.6 or newer.', 'Linux, en Omarchy 4.6 o posterior.'],
		free: MIT,
		devices: [
			'Mice, keyboards, headphones, a microphone and a monitor: the Logitech PRO X Superlight and MX Master 3, the Keychron Q3, the BCORNE, the Blue Yeti Nano and the Sony WH-1000XM4, among others. Exact models only.',
			'Ratones, teclados, auriculares, un micro y un monitor: Logitech PRO X Superlight y MX Master 3, Keychron Q3, BCORNE, Blue Yeti Nano y Sony WH-1000XM4, entre otros. Solo modelos exactos.',
		],
		data: [
			"It never writes firmware and never factory-resets anything. It saves each device's settings before the first change, and you can restore them.",
			'Nunca escribe firmware ni restablece nada de fábrica. Guarda los ajustes de cada dispositivo antes del primer cambio y puedes recuperarlos.',
		],
	},
	fulla: {
		why: [
			"To keep a household's money straight: what came in, what went out, what is left, and who owes whom.",
			'Para tener claro el dinero de casa: lo que entra, lo que sale, lo que queda y quién debe a quién.',
		],
		name: [
			'Fulla is the Norse goddess of plenty. Her name means "full" and she wore a golden band, so the app draws your month as a vessel that fills.',
			'Fulla es la diosa nórdica de la abundancia. Su nombre significa «lleno» y llevaba una banda dorada, por eso la app dibuja el mes como una vasija que se llena.',
		],
		how: [
			'The logic is plain Kotlin and the app is Android. It works offline and syncs between phones through a Supabase project you own. Fulla has no server of its own.',
			'La lógica es Kotlin puro y la app es de Android. Funciona sin conexión y sincroniza los móviles con un proyecto de Supabase tuyo. Fulla no tiene servidor propio.',
		],
		feat: [
			[
				'Expenses, income, refunds and transfers.',
				'Split a cost equally, by shares or by exact amounts.',
				'The fewest payments that settle who owes whom.',
				'Budgets per category.',
				'Import from your bank: CSV, OFX or QIF.',
				'Six languages and any currency.',
			],
			[
				'Gastos, ingresos, devoluciones y traspasos.',
				'Reparte un gasto a partes iguales, por cuotas o con importes exactos.',
				'El mínimo de pagos para saldar quién debe a quién.',
				'Presupuestos por categoría.',
				'Importa del banco: CSV, OFX o QIF.',
				'Seis idiomas y cualquier moneda.',
			],
		],
		data: [
			'It collects nothing: no analytics, no telemetry, no ads. Your data lives on your phone, or in a database you own.',
			'No recoge nada: ni analítica, ni telemetría, ni anuncios. Tus datos viven en tu móvil o en una base de datos tuya.',
		],
		plat: [
			'Android only. You download it from GitHub, not from Google Play, and it finds its own updates.',
			'Solo Android. Se descarga de GitHub, no de Google Play, y encuentra sus propias actualizaciones.',
		],
		free: ['Yes, free and open source, under the GPL 3.', 'Sí, gratis y de código abierto, con licencia GPL 3.'],
		status: [
			'It is in its first public release, and in daily use on real phones.',
			'Está en su primera versión pública, y en uso diario en móviles reales.',
		],
		who: ['For one person or a whole household, up to about ten people.', 'Para una persona o una casa entera, hasta unas diez personas.'],
	},
	solfa: {
		why: [
			'To use YouTube Music without leaving the keyboard. The web player stays hidden and never takes focus.',
			'Para usar YouTube Music sin soltar el teclado. La web queda oculta y nunca roba el foco.',
		],
		how: [
			'It runs the YouTube Music page in a hidden browser. A small Python bridge talks to it through a private pipe, with no network port open, and the bar widget draws the result.',
			'Abre YouTube Music en un navegador oculto. Un pequeño puente en Python habla con él por un canal privado, sin abrir puertos, y la barra dibuja el resultado.',
		],
		feat: [
			[
				'Search, queue, library, lyrics and history.',
				'/ to search, ↵ to play, space to pause, n and p to move, f to like.',
				'A bar widget with the cover and quick controls.',
				'A command line too.',
			],
			[
				'Búsqueda, cola, biblioteca, letras e historial.',
				'/ busca, ↵ reproduce, espacio pausa, n y p cambian y f da me gusta.',
				'Un widget en la barra con la portada y los controles.',
				'También línea de comandos.',
			],
		],
		plat: ['Linux, on Omarchy, with a Chromium-family browser.', 'Linux, en Omarchy, con un navegador tipo Chromium.'],
		free: MIT,
	},
	swapkin: {
		why: [
			'To move between several coding-agent accounts without logging in again and without losing your sessions.',
			'Para pasar de una cuenta de agente a otra sin volver a entrar y sin perder tus sesiones.',
		],
		how: [
			'Your settings and sessions stay where they are. A switch only swaps the login inside, so Claude Code picks up the new account on its next message.',
			'Tus ajustes y sesiones no se mueven. El cambio solo sustituye el inicio de sesión, y Claude Code usa la cuenta nueva en el siguiente mensaje.',
		],
		feat: [
			[
				'One key to switch account.',
				'Limits for every account, not only the active one.',
				'Your weekly pace, not just a percentage.',
				'A warning when an account is running out.',
			],
			[
				'Una tecla para cambiar de cuenta.',
				'Los límites de todas las cuentas, no solo la activa.',
				'Tu ritmo semanal, no solo un porcentaje.',
				'Un aviso cuando una cuenta se agota.',
			],
		],
		plat: [
			"Linux, on Omarchy. It covers Claude Code, Codex and Copilot, and shows Antigravity's limits.",
			'Linux, en Omarchy. Cubre Claude Code, Codex y Copilot, y muestra los límites de Antigravity.',
		],
		free: MIT,
	},
	pawcook: {
		why: [
			"To make home cooking for pets something people keep doing. His rule for it: the plan you'll actually cook beats the one that is perfect on paper.",
			'Para que cocinar para tu mascota sea algo que mantengas. Su regla: el plan que de verdad cocinas gana al que es perfecto sobre el papel.',
		],
		how: [
			'The nutrition engine is plain TypeScript, apart from the React app. It works out daily portions against the AAFCO, NRC and FEDIAF standards.',
			'El motor de nutrición es TypeScript puro, separado de la app en React. Calcula las raciones diarias con los estándares AAFCO, NRC y FEDIAF.',
		],
		feat: [
			[
				'Daily portions for dogs and cats.',
				'Warnings for toxic food, such as onion.',
				'Safe cooking temperatures.',
				'A weekly menu for a home with several pets.',
				'How to bag and freeze what you cook.',
			],
			[
				'Raciones diarias para perros y gatos.',
				'Avisos de alimentos tóxicos, como la cebolla.',
				'Temperaturas seguras de cocción.',
				'Un menú semanal para casas con varias mascotas.',
				'Cómo embolsar y congelar lo que cocinas.',
			],
		],
		free: MIT,
		data: ["It is not a substitute for a vet's advice, and it says so itself.", 'No sustituye el consejo de un veterinario, y así lo dice.'],
		plat: ['In the browser, on phone or desktop. It speaks eight languages.', 'En el navegador, en móvil u ordenador. Está en ocho idiomas.'],
		who: ['For people who cook for their dogs and cats at home.', 'Para quien cocina en casa para sus perros y gatos.'],
	},
	'context-diet': {
		why: [
			'Because almost nothing an agent charges for is what it writes. It is the conversation, read again on every turn: 98% of a month of real tokens on one machine.',
			'Porque casi nada de lo que cobra un agente es lo que escribe. Es la conversación, releída en cada turno: el 98% de un mes de tokens reales en una máquina.',
		],
		how: [
			'It moves the reading to a separate worker. A file read there is read once and thrown away, and only the answer comes back.',
			'Lleva la lectura a un ayudante aparte. El fichero se lee una vez y se descarta, y solo vuelve la respuesta.',
		],
		feat: [
			[
				'A scale that shows where your tokens go.',
				'Three workers: one finds, one builds, one runs the checks.',
				'Measured: with the plugin it delegated the reading in 8 of 12 runs, against 3 of 12 without.',
			],
			[
				'Una báscula que enseña a dónde van tus tokens.',
				'Tres ayudantes: uno busca, uno construye y uno comprueba.',
				'Medido: con el plugin delegó la lectura en 8 de 12 pruebas; sin él, en 3 de 12.',
			],
		],
		free: MIT,
		data: ['Nothing leaves your machine.', 'No sale nada de tu máquina.'],
		plat: ['Its two halves run in Claude Code and in agentglass.', 'Sus dos mitades funcionan en Claude Code y en agentglass.'],
	},
	'local-review': {
		why: [
			'To review pull requests on your own machine, with the agent you choose, and with nothing posted to GitHub.',
			'Para revisar pull requests en tu máquina, con el agente que elijas y sin publicar nada en GitHub.',
		],
		how: [
			'Each agent runs in a sandbox with a read-only disk, and you see a price before it starts.',
			'Cada agente corre en un entorno aislado con el disco en solo lectura, y ves el precio antes de empezar.',
		],
	},
	miranda: {
		why: [
			'It was coursework at Oxygen. The site and the dashboard are two halves of the same hotel.',
			'Fue un trabajo de clase en Oxygen. La web y el panel son dos mitades del mismo hotel.',
		],
		name: [
			'Travl is the name of the dashboard; Hotel Miranda is the public website. Same hotel.',
			'Travl es el nombre del panel y Hotel Miranda, la web pública. El mismo hotel.',
		],
	},
	smith: {
		where: ['Remote, from Seville.', 'En remoto, desde Sevilla.'],
		alone: [
			'In a team: he works with product, QA and engineering, and takes part in the code reviews.',
			'En equipo: trabaja con producto, QA e ingeniería, y participa en las revisiones de código.',
		],
		why: [
			"I don't have his reasons. What I can see is the fit: Python and Django on the back, a real product in the cloud, and a team around him after a year and four months on his own.",
			'No tengo sus motivos. Lo que se ve es que encaja: Python y Django por detrás, un producto real en la nube y un equipo alrededor, después de un año y cuatro meses él solo.',
		],
	},
	trigo: {
		where: ['On site, in Seville.', 'Presencial, en Sevilla.'],
		alone: [
			'He was the sole developer, for both backend and frontend, with weekly updates to the IT department.',
			'Era el único desarrollador, de backend y frontend, con reuniones semanales con el departamento de IT.',
		],
	},
	nextpyme: {
		where: ['On site, in Seville, part-time.', 'Presencial, en Sevilla, a tiempo parcial.'],
		alone: [
			'He worked directly with the CEO to turn what clients needed into web solutions.',
			'Trabajaba directamente con el CEO para convertir lo que pedían los clientes en soluciones web.',
		],
	},
	oxygen: {
		where: ['Fully remote.', 'Totalmente en remoto.'],
		alone: ['In a team: Agile, code reviews and pair programming.', 'En equipo: Agile, revisión de código y programación en pareja.'],
	},
	self: {
		where: ['Remote.', 'En remoto.'],
		alone: ['On his own: he was self-employed.', 'Por su cuenta: era autónomo.'],
		duty: [
			'My notes only say web developer, with React and TypeScript. He also has two client sites on this page: Tu Dietista Online and GMF Mediación.',
			'Mis notas solo dicen desarrollador web, con React y TypeScript. En esta página hay también dos webs de clientes: Tu Dietista Online y GMF Mediación.',
		],
	},
	clarity: {
		where: ['Remote. His CV lists it under Las Palmas de Gran Canaria.', 'En remoto. En su CV figura en Las Palmas de Gran Canaria.'],
		why: [
			"My notes don't record his reasons, so I won't make one up. The dates tell part of it: he joined in April 2022 while finishing a coding bootcamp, and by March 2023 he was freelancing as a web developer.",
			'Mis notas no recogen sus motivos y no me los voy a inventar. Las fechas cuentan una parte: entró en abril de 2022, mientras terminaba un bootcamp de programación, y en marzo de 2023 ya trabajaba de desarrollador web por su cuenta.',
		],
		alone: [
			'In the talent team: he started as Junior Sourcer and became Talent Acquisition Associate in October 2022.',
			'En el equipo de talento: entró como Junior Sourcer y pasó a Talent Acquisition Associate en octubre de 2022.',
		],
		co: [
			'Clarity AI is a tech company, founded in 2017, that uses AI to measure the social and environmental impact of investments.',
			'Clarity AI es una empresa tecnológica, fundada en 2017, que usa IA para medir el impacto social y ambiental de las inversiones.',
		],
	},
	reboot: {
		where: ['Online, part-time.', 'Online, a tiempo parcial.'],
		alone: ['In teams: it was collaborative coursework, managed with Git.', 'En equipos: eran trabajos en grupo, con Git.'],
		why: [
			"My notes don't say why. It is where his coding starts: October 2021.",
			'Mis notas no dicen por qué. Es donde empieza a programar: octubre de 2021.',
		],
	},
	keyboard: {
		why: [
			'So the hands stay on the home row: the arrows, the mouse, the numbers and the symbols all come to the fingers, one layer each.',
			'Para no mover las manos de la fila central: las flechas, el ratón, los números y los símbolos vienen a los dedos, una capa para cada cosa.',
		],
		how: [
			'Hold a thumb key and the board changes layer. Space gives arrows on h j k l, tab the mouse, esc the media keys, enter the symbols and backspace the numbers. Tap a layer above the keyboard to see it.',
			'Mantienes una tecla del pulgar y cambia la capa. Espacio da flechas en h j k l; tab, el ratón; esc, multimedia; enter, símbolos; y retroceso, números. Toca una capa encima del teclado para verla.',
		],
		stack: [
			'My notes only mention Vial, which is what he sets the layout up with.',
			'Mis notas solo mencionan Vial, con el que configura la distribución.',
		],
	},
};
