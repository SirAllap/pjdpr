import { by } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { follow } from '../memory.js';
import { BANK, N, PBANK } from './basics.js';
import { aspect } from '../plans/aspects.js';
import { gateMail } from '../plans/basics.js';

/* ---- the long tail: what real visitors ask when nobody is watching ---- */
{
	const B = (t, s) => BANK.push([t, s]),
		W = N('what is he like to work with?||¿cómo es trabajar con él?', 'how do I contact him?||¿cómo le contacto?'),
		G =
			(ids, en, es_, nx, o = {}) =>
			() => ({
				go: [by[ids[0]]],
				topic: by[ids[0]],
				...(ids.length > 1 ? { chips: ids.map(i => by[i]) } : {}),
				tell: L(en, es_),
				next: nx || W,
				...o,
			});
	B(
		() => ({
			topic: null,
			go: [by.trigo],
			tell: L(
				'Judge by the evidence: one company trusted him to carry its product alone for 1 year and 4 months, and at Smith.ai he works across the whole stack of a SaaS product. The rest is in public repositories.',
				'Júzgalo por las pruebas: una empresa le confió su producto a él solo durante 1 año y 4 meses, y en Smith.ai trabaja en todo el stack de un producto SaaS. Lo demás está en repositorios públicos.',
			),
			next: N('which project is best?||¿cuál es el mejor proyecto?', 'and his weak points?||¿y sus puntos débiles?'),
		}),
		'is he any good|is he good|is he actually good|is he a good developer|is he the real deal|is he competent|can he actually code|is he talented|is he reliable|how good is he really',
	);
	B(
		G(
			['nextpyme', 'trigo'],
			'He has worked directly with a CEO at Nextpyme and as the only developer of a product at TRIGO. In his own projects he makes the process up himself: tests on every pull request, for one.',
			'Ha trabajado directamente con el CEO en Nextpyme y como único desarrollador de un producto en TRIGO. En sus proyectos el proceso se lo pone él: pruebas en cada pull request, por ejemplo.',
			N('and in a big company?||¿y en una empresa grande?', 'does he write tests?||¿escribe tests?'),
		),
		'would he survive in a startup|can he work without process|does he work well with chaos|is he a good fit for a startup|early stage startup|can he handle ambiguity|would he be ok in a small company|has he worked in a startup',
	);
	B(
		G(
			['trigo'],
			"The nearest thing in his work is TRIGO, an aerospace, defence and rail company: two-week sprints, daily stand-ups and weekly updates to the IT department. My notes don't show a huge engineering organisation.",
			'Lo más parecido en su trabajo es TRIGO, una empresa de aeronáutica, defensa y ferrocarril: sprints de dos semanas, reuniones diarias y una semanal con el departamento de IT. En mis notas no hay una organización técnica enorme.',
			N('what did he do at TRIGO?||¿qué hizo en TRIGO?', 'does he work well in a team?||¿trabaja bien en equipo?'),
		),
		'and in a big company|in a big corporate|would he fit in a large company|has he worked in a big company|corporate experience|enterprise experience|would he cope with bureaucracy',
	);
	B(
		() => ({
			topic: null,
			src: 'none',
			tell: L(
				"If he did, he left it out of my notes. Smart of him. It's a great interview question, though: ask what broke, and what he changed afterwards.",
				'Si le ha pasado, no lo apuntó en mis notas. Listo él. Eso sí, es una gran pregunta de entrevista: qué se rompió y qué cambió después.',
			),
			next: N('what should I ask him in an interview?||¿qué le pregunto en una entrevista?', 'does he write tests?||¿escribe tests?'),
		}),
		'has he ever broken production|what is his biggest mistake|did he ever make a big mistake|has he ever failed|tell me about a failure|worst bug he caused|what went wrong in his career|has he deleted a database|biggest regret',
	);
	B(
		() => ({
			go: [by.about],
			topic: null,
			tell: L(
				'His words: "code that still makes sense six months later". You can see what he means in Alavera, where the rules of the game live in their own Python engine and know nothing about the web, so each part can change without breaking the other.',
				'En sus palabras: código que se siga entendiendo seis meses después. Se ve en Alavera: las reglas del juego viven en su propio motor de Python y no saben nada de la web, así que cada parte cambia sin romper la otra.',
			),
			chips: [by.alavera],
			next: N('how does Alavera work?||¿cómo funciona Alavera?', 'does he write tests?||¿escribe tests?'),
		}),
		'what does solid foundations mean|what do you mean by solid foundations|what does he mean by solid|is clean code important to him|code quality|does he write clean code|what is good code for him|maintainable code',
	);
	B(
		G(
			['trigo', 'alavera', 'fulla'],
			'Three, quickly. At TRIGO he refactored existing components while adding new ones. In Alavera the rules engine is separate from the framework. In Fulla the logic is plain Kotlin, apart from the app.',
			'Tres, rápido. En TRIGO refactorizó componentes existentes mientras añadía otros nuevos. En Alavera el motor de reglas está separado del framework. En Fulla la lógica es Kotlin puro, aparte de la app.',
			N('compare Alavera and Fulla||compara Alavera y Fulla', 'which projects are open source?||¿tiene código abierto?'),
		),
		'give me an example|can you give me an example|for example|an example of that|show me a concrete example|be more specific|be specific|something concrete',
	);
	B(
		G(
			['smith', 'dietista'],
			'With product people, yes: at Nextpyme he turned what clients asked the CEO for into web solutions. With designers, my notes only have UX/UI practice in Miro and Figma, and a site he designed himself for a client.',
			'Con gente de producto, sí: en Nextpyme convertía en web lo que los clientes le pedían al CEO. Con diseñadores, mis notas solo tienen prácticas de UX/UI con Miro y Figma, y una web que diseñó él para una clienta.',
			N('client work?||¿trabajos para clientes?', 'does he work well in a team?||¿trabaja bien en equipo?'),
		),
		'can he work with designers|does he know how to work with designers|has he worked with product managers|what about product people|does he understand the business|can he talk to non technical people|does he talk to clients|is he good with stakeholders|can he explain things to the business side',
	);
	B(
		() => ({
			topic: null,
			tell: L(
				'For now he has a job at Smith.ai, and I have no price list. Write to him and tell him what you need.',
				'Ahora mismo tiene trabajo en Smith.ai, y yo no tengo lista de precios. Escríbele y cuéntale qué necesitas.',
			),
			gate: gateMail('A project', 'Un proyecto'),
			next: N('client work?||¿trabajos para clientes?', 'is he available?||¿está disponible?'),
		}),
		'could he build me a website|can he make me an app|i need a landing page|how much for a website|can he do a small project for me|does he take freelance projects|could he fix my website|i need a developer for a weekend|would he work for equity|would he work for free',
	);
	B(
		G(
			['fulla'],
			'Household money, yes: Fulla splits costs, keeps budgets and works out who owes whom. A job in finance, no. The nearest was Clarity AI, which measures the impact of investments, and there he worked in talent.',
			'Dinero de casa, sí: Fulla reparte gastos, lleva presupuestos y calcula quién debe a quién. Un empleo en finanzas, no. Lo más cercano fue Clarity AI, que mide el impacto de las inversiones, y allí estaba en selección.',
			N('how does Fulla work?||¿cómo funciona Fulla?', 'what did he do at Clarity AI?||¿qué hizo en Clarity AI?'),
		),
		'does he have finance experience|has he worked in fintech|anything about finance|experience in banking|has he worked with banks|financial software',
	);
	B(
		() => ({
			topic: null,
			src: 'none',
			tell: L(
				'My notes stick to what he has written down: jobs, dates, projects. What you can check without me: his GitHub has the code, his LinkedIn has the jobs, and the demos open in your browser.',
				'Mis notas solo tienen lo que él ha dejado escrito: trabajos, fechas y proyectos. Lo que puedes comprobar sin mí: el código está en su GitHub, los trabajos en su LinkedIn y las demos se abren en tu navegador.',
			),
			gate: [L('open ', 'abrir ') + 'github.com/SirAllap', 'https://github.com/SirAllap'],
			next: N('his linkedin?||¿su linkedin?', 'can I try something now?||¿puedo probar algo ya?'),
		}),
		'how do i know this is not made up|is all this true|where can i verify this|can i verify it|how can i check that|is this real|why should i trust you|are you making this up|proof of any of this|can i trust this page',
	);
	B(
		G(
			['smith'],
			'No. His role is Software Engineer: he builds, tests and takes part in code reviews. My notes show no hiring, budgets or people reporting to him.',
			'No. Su rol es Software Engineer: construye, prueba y participa en revisiones de código. En mis notas no hay contrataciones, presupuestos ni gente a su cargo.',
			N('does he work well in a team?||¿trabaja bien en equipo?', 'is he senior?||¿es senior?'),
		),
		'is he a manager|so is he a manager|does he manage people|how many people report to him|is he the boss|does he have direct reports|is he a team lead officially',
	);
	B(
		() => ({
			topic: null,
			src: 'none',
			tell: L(
				"I'd bet on it, but it's a bet: my notes only say when he used it, not how fast it comes back. He did go from recruiter to a company's only developer in a year and a half.",
				'Yo apostaría a que sí, pero es una apuesta: mis notas dicen cuándo lo usó, no cuánto tardaría en recuperarlo. Pasó de reclutador a único desarrollador de una empresa en año y medio.',
			),
			next: N('how did he get into tech?||¿cómo llegó a la programación?', 'what is his strongest skill?||¿cuál es su punto fuerte?'),
		}),
		'could he pick it up again|can he learn it quickly|is he a fast learner|would he learn it fast|how fast does he learn|can he learn new technologies|could he learn go|would he need training|how long would he need to get up to speed|can he get back into it',
	);
	B(
		() => ({
			topic: null,
			src: 'none',
			tell: L(
				"I only pass on what he has written, and that isn't in there. I'm a cursor; my opinions are mostly about blinking.",
				'Yo solo cuento lo que él ha escrito, y eso no está. Soy un cursor: mis opiniones son sobre todo de parpadear.',
			),
			next: N('what does he care about?||¿qué le importa?', 'how do I contact him?||¿cómo le contacto?'),
		}),
		'and what does he think of it|what does he think about that|his opinion on that|what is his opinion|does he like it|what does he say about it|what do you think about it|what is your opinion',
	);
	B(
		() => ({
			topic: null,
			go: [by.about],
			tell: L(
				'He calls these his home turf, so probably these four: Django and PostgreSQL behind, React in front, Docker around it. TRIGO and Alavera are both built that way.',
				'Él dice que este es su terreno, así que seguramente estos cuatro: Django y PostgreSQL detrás, React delante y Docker alrededor. TRIGO y Alavera están hechos así.',
			),
			chips: [by.trigo, by.alavera],
			next: N('how long with Django?||¿cuánto tiempo con Django?', 'what is his strongest skill?||¿cuál es su punto fuerte?'),
		}),
		'what stack would he use for a new product|his ideal stack|which stack would he choose from scratch|what would he use to build a new app|preferred stack for a new project|what would he pick to start a product|how would he start a new project',
	);
	B(
		() => ({
			topic: null,
			src: 'none',
			tell: L(
				"He hasn't written down why. What I can see is that it is what he has used most, at work and at home.",
				'El porqué no lo ha dejado escrito. Lo que veo es que es lo que más ha usado, en el trabajo y en casa.',
			),
			next: N('how long with Python?||¿cuánto tiempo con Python?', 'which project is best?||¿cuál es el mejor proyecto?'),
		}),
		'and why that one|why that stack|why those technologies|why did he choose that|why does he prefer that|what is the reason for that choice',
	);
	B(
		() => ({
			topic: null,
			go: [by.alavera],
			tell: L(
				'In numbers, all from his own projects: Alavera has roughly 140,000 lines, 13 modules, 86 data models and 226 test suites in CI. PawCook speaks eight languages and Fulla six. At work, my notes have no figures.',
				'En cifras, y todas de sus proyectos: Alavera tiene unas 140.000 líneas, 13 módulos, 86 modelos de datos y 226 baterías de pruebas en CI. PawCook está en ocho idiomas y Fulla en seis. De sus trabajos no tengo cifras.',
			),
			chips: [by.alavera, by.pawcook, by.fulla],
			next: N('how does Alavera work?||¿cómo funciona Alavera?', 'does he write tests?||¿escribe tests?'),
		}),
		'any numbers|does he have metrics|measurable results|what impact did he have|what are his achievements|quantify his work|results in numbers|kpis|what did he improve by how much|his biggest achievement at work',
	);
	B(
		() => ({
			go: [by.agentglass],
			topic: by.agentglass,
			tell: L(
				"agentglass sits on top of tmux; it doesn't replace it. It opens the sessions you already have and adds what tmux can't show: diffs, pull requests, a browser the agents can drive and every approval in one place.",
				'agentglass va encima de tmux, no lo sustituye. Abre las sesiones que ya tienes y añade lo que tmux no enseña: diffs, pull requests, un navegador que manejan los agentes y todas las aprobaciones juntas.',
			),
			next: N('how does agentglass work?||¿cómo funciona agentglass?', 'is it open source?||¿es de código abierto?'),
		}),
		'what is the difference between agentglass and tmux|why not just use tmux|agentglass versus tmux|why not use the terminal instead|why would i use agentglass instead of a terminal',
	);
	B(
		() => ({
			topic: null,
			src: 'none',
			tell: L(
				"That's more than my notes can prove. He lives in Seville, so give him the benefit of the doubt.",
				'Eso es más de lo que mis notas pueden demostrar. Vive en Sevilla, así que dale el beneficio de la duda.',
			),
			next: N('what does he do outside work?||¿qué hace fuera del trabajo?', 'tell me a joke||cuéntame un chiste'),
		}),
		'does he dance flamenco|is he a flamenco dancer|can he cook|does he play football|can he sing|does he play guitar|is he handsome|is he funny|does he drink beer|what is his favourite food|does he support betis or sevilla',
	);
	B(
		() => ({
			topic: null,
			src: 'none',
			tell: L(
				'No idea about the weather, I live in a chat bar. What I do know is that he works from Seville.',
				'Del tiempo ni idea, vivo en una barra de chat. Lo que sí sé es que trabaja desde Sevilla.',
			),
			next: N('what time is it there?||¿qué hora es allí?', 'would he relocate?||¿se mudaría?'),
		}),
		'what is the weather in seville|is it hot in seville|is it raining there|how is the weather there',
	);
	B(
		() => ({
			topic: by.fulla,
			src: 'cv',
			tell: L(
				"Nobody real. She's in the picture so the app has someone who owes someone 27 euros.",
				'Nadie real. Sale en el dibujo para que la app tenga a alguien que debe 27 euros.',
			),
			next: N('how does Fulla work?||¿cómo funciona Fulla?', 'who is Luna?||¿quién es Luna?'),
		}),
		'who is ana|who is ana in fulla|is ana real|why does ana owe him money',
	);
	B(
		() => ({
			topic: null,
			go: [by.smith],
			tell: L(
				"His English is at professional working level, and Smith.ai is a remote job. My notes don't say which countries his teammates are in.",
				'Su inglés es de nivel profesional y Smith.ai es un trabajo en remoto. Mis notas no dicen de qué países son sus compañeros.',
			),
			next: N('has he worked remotely?||¿ha trabajado en remoto?', 'where does he live?||¿dónde vive?'),
		}),
		'has he worked with international teams|international experience|has he worked with people from other countries|does he use english at work|can he work with americans',
	);
	B(
		() => ({
			topic: null,
			go: [by.smith],
			tell: L(
				'In order: Clarity AI in talent, then freelance web work, OXYGEN, Nextpyme, TRIGO and, since January 2026, Smith.ai. Each step took on more: from junior in a team, to a product alone, to a larger SaaS product with product, QA and engineering around him.',
				'Por orden: Clarity AI en selección, después webs por su cuenta, OXYGEN, Nextpyme, TRIGO y, desde enero de 2026, Smith.ai. En cada paso cargó con más: de junior en un equipo, a un producto él solo, a revisar el trabajo de otros.',
			),
			next: N('longest job?||¿el trabajo más largo?', 'any gaps?||¿hay parones?'),
		}),
		'walk me through his cv|run me through his experience|his career progression|has he grown|list his jobs in order|summarise his experience|where has he worked|which companies has he worked for|his work history|timeline of his jobs',
	);
	B(
		() => ({
			topic: null,
			go: [by.clarity],
			tell: L(
				'It should. He has sat on the other side of the table: a year at Clarity AI sourcing candidates and holding first interviews. So he knows what a wasted interview costs.',
				'Debería. Ha estado al otro lado de la mesa: un año en Clarity AI buscando candidatos y haciendo primeras entrevistas. Sabe lo que cuesta una entrevista perdida.',
			),
			next: N(
				'what did he do at Clarity AI?||¿qué hizo en Clarity AI?',
				'what should I ask him in an interview?||¿qué le pregunto en una entrevista?',
			),
		}),
		'is his recruiting background useful|does being a recruiter help him|why does a recruiter become a developer|what is good about his recruiter past|so he was a recruiter like me|i am a recruiter too|he worked in hr',
	);
	B(
		() => ({
			topic: null,
			src: 'none',
			tell: L(
				"He hasn't told me about a take-home or a live test. Two shortcuts: the code on his GitHub is his own work, and he can walk you through any of it.",
				'No me ha contado nada de pruebas técnicas. Dos atajos: el código de su GitHub es suyo, y puede explicarte cualquier parte.',
			),
			gate: [L('open ', 'abrir ') + 'github.com/SirAllap', 'https://github.com/SirAllap'],
			next: N('what should I ask him in an interview?||¿qué le pregunto en una entrevista?', 'how do I contact him?||¿cómo le contacto?'),
		}),
		'would he do a technical test|does he do coding challenges|take home assignment|would he do a live coding interview|can we give him a test|leetcode|algorithms and data structures',
	);
	B(
		() => ({
			topic: null,
			go: [by.alavera],
			tell: L(
				"On his own projects, yes, from end to end. Alavera separates the rules engine, the live layer and the client, and runs three load-balanced workers. Rumio puts one API under a website and a mobile app. In his jobs, my notes don't say who drew the architecture.",
				'En sus proyectos, sí, de punta a punta. Alavera separa el motor de reglas, la parte en directo y el cliente, con tres procesos balanceados. Rumio pone una sola API debajo de una web y una app móvil. En sus trabajos, mis notas no dicen quién decidió la arquitectura.',
			),
			chips: [by.alavera, by.rumio],
			next: N('how does Alavera work?||¿cómo funciona Alavera?', 'how does Rumio work?||¿cómo funciona Rumio?'),
		}),
		'can he design systems|system design|does he do architecture|is he a software architect|has he designed an architecture|can he design an api|database design',
	);
	B(
		() => ({
			topic: null,
			go: [by.rigset],
			tell: L(
				'Documentation is part of what he ships: each public project explains itself on GitHub, what it does and what it does not. Rigset even lists the exact devices it supports.',
				'La documentación va con lo que publica: cada proyecto público se explica en GitHub, qué hace y qué no. Rigset hasta lista los dispositivos exactos que admite.',
			),
			next: N('which projects are open source?||¿tiene código abierto?', 'what is he like to work with?||¿cómo es trabajar con él?'),
		}),
		'does he write documentation|does he document his code|are his projects documented|is he good at writing|written communication|does he write a blog|has he written articles',
	);
	B(
		() => ({
			topic: null,
			src: 'none',
			tell: L(
				'No blog, talks or awards in my notes. What he puts out there is software: agentglass, Fulla and PawCook are ready to use.',
				'Ni blog, ni charlas, ni premios en mis notas. Lo que él publica es software: agentglass, Fulla y PawCook están listos para usar.',
			),
			chips: ['agentglass', 'fulla', 'pawcook'].map(i => by[i]),
			next: N('which projects are open source?||¿tiene código abierto?'),
		}),
		'has he given talks|conference talks|has he won any awards|is he famous|does he have a youtube channel|does he have a blog|twitter account|is he active in the community|has he won a hackathon',
	);
	B(
		() => ({
			topic: null,
			src: 'none',
			tell: L(
				"Ask me one thing at a time and I'm sharp. Long stories, sarcasm and guessing what you meant: not my thing. Here is what I do well:",
				'De una en una voy fino. Historias largas, ironías y adivinar lo que querías decir: eso no es lo mío. Lo que hago bien:',
			),
			points: [
				L('Find where he used something, and add up the time.', 'Encontrar dónde usó algo y sumar el tiempo.'),
				L('Go through a job offer line by line.', 'Repasar una oferta punto por punto.'),
				L('Say no when the answer is no.', 'Decir que no cuando es que no.'),
			],
			next: N('match a job offer||analiza una oferta', 'what do you not know?||¿qué no sabes?'),
		}),
		'you did not answer my question|that is not what i asked|you are not understanding me|you are useless|wrong answer|that does not answer it|no that is not it|you misunderstood',
	);
	B(
		() => ({
			topic: null,
			src: 'none',
			tell: L(
				"Money, start date and contract are between you and him, and he hasn't told me anything about them. Write to him and he'll tell you.",
				'Dinero, fecha y contrato son cosa vuestra, y a mí no me ha contado nada. Escríbele y te lo dirá.',
			),
			gate: gateMail('An offer', 'Una oferta'),
			next: N('match a job offer||analiza una oferta', 'would he relocate?||¿se mudaría?'),
		}),
		'would he accept 40k|would he accept less money|is 60k enough|what benefits does he want|permanent or freelance contract|would he sign a permanent contract|how much notice does he need|can he start on monday',
	);
	B(
		() => ({
			topic: null,
			go: [by.agentglass],
			tell: L(
				"Yes. This year's job is agents working at the same time, and the tools he builds at home follow the same line: approvals, token costs, reviews. He uses what he makes.",
				'Sí. Su trabajo de este año son agentes trabajando a la vez, y lo que construye en casa va por ahí: aprobaciones, coste en tokens, revisiones. Y usa lo que hace.',
			),
			chips: ['agentglass', 'context-diet', 'local-review'].map(i => by[i]),
			next: N('why did he build agentglass?||¿por qué hizo agentglass?', 'does he use AI?||¿usa IA?'),
		}),
		'is he up to date|does he keep learning|is he current with technology|how does he stay up to date|is he modern|does he follow trends|is he curious',
	);
	B(
		() => ({
			topic: null,
			src: 'none',
			tell: L(
				"He'd be the first to tell you. My notes only cover the work, and in it I see him start things and finish them: three products are out and you can use them today.",
				'Eso te lo diría él. Mis notas solo cubren el trabajo, y ahí veo que empieza cosas y las acaba: tres productos están fuera y se pueden usar hoy.',
			),
			chips: ['agentglass', 'fulla', 'pawcook'].map(i => by[i]),
			next: N('what is he like to work with?||¿cómo es trabajar con él?'),
		}),
		'does he finish what he starts|is he disciplined|is he a perfectionist|is he organised|does he meet deadlines|how does he handle pressure|how does he handle stress|is he punctual|is he lazy|how does he manage his time',
	);
	B(
		() => ({
			topic: null,
			go: [by.smith],
			tell: L(
				"Differently each time. At Smith.ai he takes part in code reviews; at OXYGEN it was code review and pair programming. How he takes it when it's his own code, my notes don't say.",
				'Según el sitio. En Smith.ai participa en las revisiones de código; en OXYGEN había revisión de código y programación en pareja. Cómo lo lleva cuando el código es suyo, mis notas no lo dicen.',
			),
			next: N('what is he like to work with?||¿cómo es trabajar con él?', 'has he led a team?||¿ha liderado un equipo?'),
		}),
		'how does he take feedback|does he accept criticism|how does he handle disagreements|how does he handle conflict|does he argue|is he stubborn|does he have a big ego',
	);
	B(
		() => ({
			topic: null,
			tell: L(
				"Ask him to open one of his repositories and tell you why it is built that way. You'll learn more in ten minutes than from me in an hour.",
				'Pídele que abra uno de sus repositorios y te cuente por qué está hecho así. En diez minutos sacarás más que de mí en una hora.',
			),
			next: N('what should I ask him in an interview?||¿qué le pregunto en una entrevista?', 'which project is best?||¿cuál es el mejor proyecto?'),
		}),
		'how do i know he wrote the code himself|how can i test him|how can i tell if he is good|how do i evaluate him|what is the best way to assess him',
	);
}
{
	const P = (t, s) => PBANK.push([t, s]);
	P(
		d =>
			['fulla'].includes(d.id)
				? {
						go: [d],
						topic: d,
						tell: L(
							'Not on Google Play: you download it from GitHub, and it finds its own updates. Android only.',
							'En Google Play no: se descarga de GitHub y encuentra sus propias actualizaciones. Solo Android.',
						),
						gate: [L('open ', 'abrir ') + (d.demo || d.code).replace('https://', ''), d.demo || d.code],
						next: () => follow(d),
					}
				: aspect(d, d.priv ? 'free' : 'open'),
		'is it on the play store|is it on google play|is it on the app store|can i get it on iphone|is there an ios version|where do i download the app',
	);
	P(
		d =>
			d.id === 'fulla'
				? {
						go: [d],
						topic: d,
						tell: L(
							'No. It works offline. If you want two phones in step, it syncs them through a Supabase project of your own.',
							'No. Funciona sin conexión. Si quieres dos móviles al día, los sincroniza con un proyecto de Supabase tuyo.',
						),
						next: () => follow(d),
					}
				: {
						go: [d],
						topic: d,
						src: 'none',
						tell: L(`My notes on ${d.name} don't say whether it works offline.`, `Mis notas de ${d.name} no dicen si funciona sin conexión.`),
						next: () => follow(d),
					},
		'does it need internet|does it work without internet|does it work offline|does it need a connection|can i use it on a plane',
	);
	P(
		d =>
			d.id === 'agentglass'
				? {
						go: [d],
						topic: d,
						tell: L('Claude Code, Codex, Gemini CLI and OpenCode.', 'Claude Code, Codex, Gemini CLI y OpenCode.'),
						next: () => follow(d),
					}
				: d.id === 'swapkin'
					? {
							go: [d],
							topic: d,
							tell: L(
								"Claude Code, Codex and Copilot, and it shows Antigravity's limits too.",
								'Claude Code, Codex y Copilot, y también enseña los límites de Antigravity.',
							),
							next: () => follow(d),
						}
					: aspect(d, 'plat'),
		'does it work with codex|which agents does it support|does it only work with claude|does it work with gemini|does it support copilot|can i use it with cursor',
	);
	P(
		d => ({
			go: [d],
			topic: d,
			src: 'none',
			tell: d.priv
				? L(`${d.name} isn't public yet, so I can't tell you about users.`, `${d.name} todavía no es público, así que no puedo hablarte de usuarios.`)
				: L(
						`David does, for a start. Beyond him, my notes don't say who uses ${d.name}.`,
						`David, para empezar. Aparte de él, mis notas no dicen quién usa ${d.name}.`,
					),
			next: () => follow(d),
		}),
		'who else uses it|who uses it|does anyone use it|does he use it himself|are there real users|do companies use it',
	);
	P('hard', 'what was the hardest part|which part was hardest|what gave him trouble|what cost him the most');
	P(
		d =>
			d.id === 'alavera'
				? {
						go: [d],
						topic: d,
						tell: L(
							'226 test suites run in CI. The rules engine is plain Python, which makes it easy to test on its own.',
							'226 baterías de pruebas en CI. El motor de reglas es Python puro, así que es fácil probarlo por separado.',
						),
						next: () => follow(d),
					}
				: d.id === 'rumio'
					? {
							go: [d],
							topic: d,
							tell: L('Backend, web and mobile are checked on every pull request.', 'Backend, web y móvil se comprueban en cada pull request.'),
							next: () => follow(d),
						}
					: { again: L('does he write tests?', '¿escribe tests?'), keep: 1 },
		'how many tests does it have|does it have tests|is it tested|test coverage of it|is there ci',
	);
	P(
		d => ({
			go: [d],
			topic: d,
			src: 'none',
			tell:
				L(`My notes don't say how long ${d.name} took him.`, `Mis notas no dicen cuánto le llevó ${d.name}.`) +
				(d.code ? L(' The commit history on GitHub does.', ' El historial de GitHub sí.') : ''),
			gate: d.code ? [L('open ', 'abrir ') + d.code.replace('https://', ''), d.code] : null,
			next: () => follow(d),
		}),
		'how long did it take him|how long did it take to build|how many hours did he spend on it|when did he start it',
	);
}

BANK.push([
	() => ({
		go: [by.alavera],
		topic: by.alavera,
		src: 'cv',
		tell: L(
			'One you can check on this page: Alavera, where two people play a live match and both have to see the same game.',
			'Uno que puedes comprobar en esta página: Alavera, donde dos personas juegan en directo y las dos tienen que ver la misma partida.',
		),
		points: [
			L(
				'The rules live in one engine in pure Python, apart from the screens.',
				'Las reglas viven en un solo motor en Python puro, separado de las pantallas.',
			),
			L('Matches run over WebSockets.', 'Las partidas van por WebSockets.'),
			L(
				'226 test suites run in CI, so a new card does not quietly break an old one.',
				'226 suites de tests en CI, para que una carta nueva no rompa una vieja sin avisar.',
			),
		],
		next: () => [L('how does Alavera work?', '¿cómo funciona Alavera?'), L('what is his most ambitious project?', '¿su proyecto más ambicioso?')],
	}),
	'a hard problem he solved|tell me about a hard problem he solved|a technical challenge he faced|a difficult bug he fixed|tell me about a time he solved something difficult|cuentame un problema dificil que resolvio|un reto tecnico que haya superado',
]);
