import { by } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { BANK, N } from './basics.js';
import { go } from '../plans/intents.js';

/* ---- more of the same, by topic ---- */
{
	const Q = (en, es_, nx, s, o = {}) =>
		BANK.push([
			() => ({
				k: 'b8',
				keep: 1,
				topic: undefined,
				tell: L(en, es_),
				next: nx || N('which project is best?||¿cuál es el mejor proyecto?', 'match a job offer||analiza una oferta'),
				...(typeof o === 'function' ? o() : o),
			}),
			s,
		]);
	Q(
		"Alavera. It's a live trading card game: the rules engine is plain Python, matches run over WebSockets, and you can play people or an AI. Rigset is the other one: it changes the mouse when a game opens.",
		'Alavera. Es un juego de cartas en directo: el motor de reglas es Python puro, las partidas van por WebSockets y juegas contra personas o una IA. La otra es Rigset: cambia el ratón cuando se abre un juego.',
		N('how does Alavera work?||¿cómo funciona Alavera?', 'match a job offer||analiza una oferta'),
		'i am a recruiter from a gaming company anything relevant|we make video games is he relevant|has he worked on games|any game development experience|would he fit a game studio|~somos un estudio de videojuegos|~tiene experiencia en videojuegos|~ha hecho algun juego|~encajaria en una empresa de juegos',
		() => ({ go: [by.alavera], topic: by.alavera }),
	);
	Q(
		"Yes on both counts: he lives in Seville, and backend is his main ground. It's his job at Smith.ai today, and at TRIGO he ran it alone with Django and PostgreSQL. Paste the offer and I'll check the rest.",
		'Sí a las dos cosas: vive en Sevilla y el backend es su terreno. Es su trabajo hoy en Smith.ai, y en TRIGO lo llevó solo con Django y PostgreSQL. Pega la oferta y compruebo el resto.',
		N('match a job offer||analiza una oferta', 'is he available?||¿está disponible?'),
		'i am building a backend team in seville does he fit|we need a backend person in seville|would he fit a backend team|does he fit in a backend team|~estoy montando un equipo de backend en sevilla encaja|~encaja en un equipo de backend|~busco gente de backend en sevilla|~me sirve para backend',
		() => ({ go: [by.smith] }),
	);
	Q(
		"My notes don't tell an outage story. What they do show: at TRIGO he was the only developer, so what broke was his to fix, and Alavera runs 226 test suites in CI. Ask him for a real one.",
		'Mis notas no cuentan ninguna caída. Lo que sí enseñan: en TRIGO era el único desarrollador, así que lo que se rompía le tocaba a él, y Alavera pasa 226 baterías de pruebas en CI. Pídele una historia real.',
		N('what should I ask him?||¿qué le pregunto?', 'does he write tests?||¿escribe tests?'),
		'how would he handle a production outage|has he dealt with production incidents|what does he do when production breaks|is he calm under pressure|how does he handle incidents|~como llevaria una caida en produccion|~que hace si se cae produccion|~ha tenido incidencias graves|~como reacciona bajo presion',
		() => ({ go: [by.trigo] }),
	);
	Q(
		"I don't have user numbers for any of them, and I won't guess. What's public is on GitHub and speaks for itself.",
		'No tengo cifras de uso de ninguna, y no me las invento. Lo público está en GitHub y habla solo.',
		N('which projects are open source?||¿qué proyectos son open source?', 'which project is best?||¿cuál es el mejor proyecto?'),
		'how many people used his apps|how many users do his apps have|do people use his projects|does anyone use this|how popular are his apps|~cuanta gente usa sus apps|~cuantos usuarios tiene|~alguien usa sus proyectos|~tienen usuarios sus apps',
	);
	Q(
		"That's him in About, drawn, with Luna in his arms. The picture moves: watch her ear.",
		'Es él, en About, dibujado y con Luna en brazos. La imagen se mueve: fíjate en la oreja.',
		N('who is Luna?||¿quién es Luna?', 'who is he?||¿quién es?'),
		'is there a photo of him|why no photo of him|can i see his face|show me a picture of him|is that really him in the picture|~hay alguna foto suya|~por que no hay foto|~ensename una foto suya|~ese del dibujo es el',
		() => ({ go: [go('#about', 'portrait', 'retrato')] }),
	);
	Q(
		'The portrait is split into three layers: the street, him and Luna. Each one moves on its own, slowly, back and forth. Pet her and she reacts.',
		'El retrato está separado en tres capas: la calle, él y Luna. Cada una se mueve por su lado, despacio, ida y vuelta. Acaríciala y verás.',
		N('can i pet her?||¿la puedo acariciar?', 'how was this site made?||¿cómo está hecha esta web?'),
		'how does the dog animation work|how is the portrait animated|why does the picture move|how did you animate the dog|~como se mueve el retrato|~como esta animada la foto|~por que se mueve la foto|~como has animado a la perra',
		() => ({ go: [go('#about', 'portrait', 'retrato')] }),
	);
	Q(
		"Two eyes and a cursor: I'm as dark as it gets. For him, try “lights off”, or ask about his weak points.",
		'Dos ojos y un cursor: más oscuro que yo no hay nada. Para lo suyo, prueba «apaga la luz» o pregúntame por sus puntos débiles.',
		N('lights off||apaga la luz', 'what are his weak points?||¿cuáles son sus puntos débiles?'),
		'is there a dark side|what is his dark secret|tell me a secret|any skeletons in the closet|~tiene un lado oscuro|~cuentame un secreto|~algun trapo sucio',
	);
	Q(
		'Companies hire Smith.ai to answer their phone calls. Behind that there is software, and David is one of the engineers who build it: the part on the server, the screens people use, and the tests that catch things before customers do.',
		'Hay empresas que contratan a Smith.ai para que atienda su teléfono. Detrás de eso hay software, y David es uno de los ingenieros que lo hacen: la parte del servidor, las pantallas que se usan y las pruebas que cazan los fallos antes que los clientes.',
		N('what does he do at Smith.ai?||¿qué hace en Smith.ai?', 'what does he use there?||¿qué usa allí?'),
		'explain his job at smith to a non technical person|explain what he does simply|his job at smith in simple words|what does he do in plain english|~explicame su trabajo en smith para no tecnicos|~explicame facil lo que hace en smith|~que hace en smith pero facil',
		() => ({ go: [by.smith], topic: by.smith }),
	);
	Q(
		'Having several AI agents work on something at once, without stepping on each other. David does it every day with coding agents, inside agentglass, the tool he made for it.',
		'Tener varios agentes de IA trabajando en algo a la vez sin que se pisen. David lo hace a diario con agentes de código, dentro de agentglass, la herramienta que se hizo para eso.',
		N('what is agentglass?||¿qué es agentglass?', 'how does he use AI?||¿cómo usa la IA?'),
		'what does orchestrating agents mean|does he orchestrate agents|explain the agents thing simply|~que es orquestar agentes|~que significa orquestar agentes de ia|~orquesta agentes|~lo de los agentes pero facil',
		() => ({ go: [by.agentglass], topic: by.agentglass }),
	);
	Q(
		"It's his real one: a 56-key split board with six layers. He types on it every day, so it says more about him than a list of tools would. Hold a key and see what happens.",
		'Es el suyo de verdad: partido, de 56 teclas y con seis capas. Escribe en él a diario, así que dice más de él que una lista de herramientas. Mantén pulsada una tecla y verás.',
		N('show the mouse layer||enseña la capa del ratón', 'why that layout?||¿por qué esa distribución?'),
		'what is the point of the keyboard on the page|why is there a keyboard on the page|why the keyboard|what is the keyboard for|~para que esta el teclado en la pagina|~por que hay un teclado|~que pinta ahi el teclado|~para que sirve el teclado de la pagina',
		() => ({ go: [by.keyboard] }),
	);
	Q(
		"His portfolio's code is public, so read it and learn from it. For reusing it, check the licence in the repo or ask him first.",
		'El código de su portfolio es público: léelo y aprende de él. Para reutilizarlo, mira la licencia del repo o pregúntale antes.',
		N('how was this site made?||¿cómo está hecha esta web?', 'how do I contact him?||¿cómo le contacto?'),
		'can i copy this website|can i use this template|can i fork this portfolio|can i reuse the code of this site|~puedo copiar esta web|~puedo usar esta plantilla|~puedo reutilizar el codigo de esta web|~me puedo copiar el portfolio',
	);
	Q(
		'Not that my notes say. The most data in one place is Alavera: 86 models on PostgreSQL and Redis. No Spark, Hadoop or warehouses.',
		'En mis notas no consta. Donde más datos hay es en Alavera: 86 modelos sobre PostgreSQL y Redis. Ni Spark, ni Hadoop, ni almacenes de datos.',
		N('what databases?||¿qué bases de datos?', 'match a job offer||analiza una oferta'),
		'did he work with big data|has he done data engineering|any big data experience|does he know data pipelines|~ha trabajado con big data|~sabe de ingenieria de datos|~tiene experiencia en big data',
		() => ({ go: [by.alavera] }),
	);
	const MAIL = () => ({ gate: ['david.pr.developer@gmail.com', 'mailto:david.pr.developer@gmail.com'] });
	Q(
		"The closest evidence: at TRIGO he was the only developer, with a lot of autonomy, in two-week sprints. Whether he'd enjoy the chaos is something to ask him.",
		'La prueba más cercana: en TRIGO era el único desarrollador, con mucha autonomía y sprints de dos semanas. Si disfrutaría del caos, pregúntaselo.',
		N('what did he do at TRIGO?||¿qué hizo en TRIGO?', 'does he work well in a team?||¿trabaja bien en equipo?'),
		'would he be happy with chaos and no process|we are a small startup would he fit|would he fit in an early stage startup|can he work without process|does he like startups|is he good for a startup|~encajaria en una startup|~le gustan las startups|~sabe trabajar sin procesos|~somos una startup pequena encajaria|~aguantaria el caos',
		() => ({ go: [by.trigo] }),
	);
	Q(
		"My notes don't say whether he takes side work. He has a full-time job at Smith.ai. Tell him what you need and let him answer.",
		'Mis notas no dicen si acepta encargos aparte. Tiene trabajo en Smith.ai. Cuéntale qué necesitas y que te conteste él.',
		N('client work?||¿trabajos para clientes?', 'write the email for me||escríbeme el correo'),
		'can he help me with a small project at weekends|would he take a side gig|does he do side projects for others|can he help me with a small project|would he work evenings for me|~puede ayudarme con un proyecto pequeno los fines de semana|~me ayudaria con un proyecto|~acepta encargos|~haria un encargo pequeno|~trabajaria para mi por las tardes',
		MAIL,
	);
	Q(
		'Plenty. agentglass has a live demo that opens in your browser. Here on the page: drag a finger through the big letters, hold a key on the keyboard, or pet Luna.',
		'Un montón. agentglass tiene una demo que se abre en el navegador. Aquí en la página: pasa el dedo por las letras grandes, mantén pulsada una tecla del teclado o acaricia a Luna.',
		N('open agentglass||abre agentglass', 'lights off||apaga la luz'),
		'is there anything here i can actually play with|what can i play with here|anything i can try|can i try something now|something interactive|which demos can i open|~hay algo con lo que pueda jugar|~que puedo probar aqui|~algo interactivo|~que se puede tocar en la pagina|~que demos puedo abrir',
		() => ({ go: [by.agentglass] }),
	);
	Q(
		"I say so. If it's a question only David can answer, I write it on a slip and leave it for him at the end of the page.",
		'Lo digo. Si es algo que solo David puede contestar, lo apunto en una nota y se la dejo al final de la página.',
		N('how do you work?||¿cómo funcionas?', 'what can you do?||¿qué puedes hacer?'),
		'what do you do if you do not know something|what happens when you do not know|do you make things up|do you lie|do you hallucinate|~que haces si no sabes algo|~que pasa cuando no sabes la respuesta|~te inventas cosas|~mientes|~que haces cuando no sabes',
	);
	Q(
		"I don't have a size for every project. By scope, context-diet: it does one job, trimming what an agent carries in its context. At the other end, Alavera has about 140,000 lines.",
		'No tengo el tamaño de todos. Por alcance, context-diet: hace una sola cosa, recortar lo que un agente lleva en su contexto. En la otra punta, Alavera tiene unas 140.000 líneas.',
		N('what is context-diet?||¿qué es context-diet?', 'how big is Alavera?||¿cómo de grande es Alavera?'),
		'what is the smallest thing he has made|his smallest project|which project is the simplest|tiniest project|the simplest thing he built|~cual es su proyecto mas pequeno|~lo mas pequeno que ha hecho|~cual es el proyecto mas sencillo|~el proyecto mas simple',
	);
	Q(
		"My notes list the language, not the version. That's a good one for the interview.",
		'Mis notas dicen el lenguaje, no la versión. Buena pregunta para la entrevista.',
		N('how long has he used Python?||¿cuánto tiempo lleva con Python?', 'what should I ask him?||¿qué le pregunto?'),
		'which version of python does he use|which python version|which version of react|which django version|what version of node|which version does he work with|~que version de python usa|~que version de react usa|~que version de django|~con que version trabaja',
	);
	Q(
		'His CV says professional working level, and he has a remote job at Smith.ai. The surest test is a ten minute call.',
		'Su CV dice nivel profesional, y tiene un trabajo en remoto en Smith.ai. La prueba más segura es una llamada de diez minutos.',
		N('how do I contact him?||¿cómo le contacto?', 'has he worked remotely?||¿ha trabajado en remoto?'),
		'is his english good enough for client calls|can he hold a meeting in english|is his english good|can he present in english|how good is his english|would he manage in an english speaking team|~su ingles es suficiente para llamadas con clientes|~puede hacer reuniones en ingles|~que tal es su ingles|~se maneja en ingles|~habla ingles con fluidez',
		MAIL,
	);
	Q(
		"Then it doesn't run. The cover of agentglass on this page plays exactly that: an agent asks to delete a folder and gets a no.",
		'Entonces no se ejecuta. La portada de agentglass en esta página enseña justo eso: un agente pide borrar una carpeta y recibe un no.',
		N('open agentglass||abre agentglass', 'why did he build agentglass?||¿por qué hizo agentglass?'),
		'what happens if i deny an approval in agentglass|what if i say no to an agent|can i deny what the agent wants to run|~que pasa si deniego una aprobacion|~y si le digo que no al agente|~se puede denegar lo que pide un agente',
		() => ({ go: [by.agentglass], topic: by.agentglass }),
	);
}
