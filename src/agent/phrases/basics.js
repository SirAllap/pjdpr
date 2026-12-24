import { by } from '../knowledge/projects.js';
import { L, say } from '../language/language.js';
import { follow } from '../memory.js';
import { aspect } from '../plans/aspects.js';
import { state } from '../state.js';

/* ---- questions he can be asked, each in several wordings. What someone types is compared with these by meaning ---- */
export const A =
		(en, es_, o = {}) =>
		() => ({ tell: L(en, es_), ...Object.fromEntries(Object.entries(o).map(([k, v]) => [k, k === 'next' || typeof v !== 'function' ? v : v()])) }),
	N =
		(...p) =>
		() =>
			p.map(s => L(...s.split('||'))),
	NK = (en, es_, o = {}) => A(en, es_, { src: 'none', ...o });
export const BANK = [
	[
		'who is he?||¿quién es?',
		'who is he|can you summarise him in one line for my boss|give me one line about him i can forward|who is this guy|tell me about david|introduce him|describe him in one sentence|give me a summary of him|what should i know about this person|who am i looking at|short bio|summarise his profile|explain who david is like i am five',
	],
	[
		'what does he do at smith?||¿qué hace en smith?',
		'what is his current job|what does he do now|where does he work today|what is he working on these days at work|who employs him|what is his role now|his day job',
	],
	[
		() => ({
			go: [by.about],
			topic: by.about,
			tell: L(
				'In his words: several coding agents working at once, while he decides what gets built and checks what comes back. At Smith.ai the day is Python, Django, PostgreSQL and Redis, with TypeScript and Vue on the front end.',
				'Según cuenta: varios agentes de código trabajando a la vez, mientras él decide qué se construye y revisa lo que vuelve. En Smith.ai el día es Python, Django, PostgreSQL y Redis, con TypeScript y Vue por delante.',
			),
			next: N('why did he build agentglass?||¿por qué hizo agentglass?', 'what editor does he use?||¿qué editor usa?'),
		}),
		'what does a normal day look like for him|describe his typical day|how does he spend his working day|his daily routine|how does he work day to day|what is his workflow',
	],
	[
		'why should I hire him?||¿por qué contratarle?',
		'why should i hire him|convince me|sell him to me|what makes him special|what makes him different from other developers|why him and not another candidate|what does he bring to a team|what value would he add|is he worth interviewing|would you hire him|what makes him stand out|reasons to hire him|should we talk to him',
	],
	[
		'what are his weak points?||¿cuáles son sus puntos débiles?',
		'what are his weaknesses|what would worry you about him|any red flags|what is he bad at|what are the downsides of hiring him|what is he missing|what does he lack|reasons not to hire him|where would he struggle|what are the drawbacks|what can he not do|be honest what is wrong with him|what are his flaws|what does he need to improve|what gaps in his skills',
	],
	[
		'what is his strongest skill?||¿cuál es su punto fuerte?',
		'what is he best at|what are his strengths|what is his strongest skill|his main strength|what is he really good at|what is his superpower|which technology is he strongest in|what is he an expert in',
	],
	[
		'backend or frontend?||¿backend o frontend?',
		'is he more frontend or backend|does he prefer backend or frontend|which side does he prefer|is he good at frontend|server side or client side|is he a full stack developer|which one does he prefer frontend or backend|what kind of developer is he',
	],
	[
		'how many years of experience?||¿cuántos años de experiencia?',
		'how many years of experience does he have in total|how long has he been a developer|years as a programmer|how much experience does he have|how experienced is he|how long has he been coding|but as a developer',
	],
	[
		'is he senior?||¿es senior?',
		'is he senior|what level is he|is he junior or mid level|what seniority would you say|is he ready for a senior role|could he be a tech lead',
	],
	[
		'has he led a team?||¿ha liderado un equipo?',
		'has he led a team|does he have leadership experience|has he managed people|can he lead a project|is he a leader|has he been a manager',
	],
	[
		'does he work well in a team?||¿trabaja bien en equipo?',
		'does he work well in a team|is he a team player|how does he collaborate with others|has he worked with other developers|how does he get along with colleagues|does he prefer working alone or in a team',
	],
	[
		'what is he like to work with?||¿cómo es trabajar con él?',
		'what is he like to work with|what is his personality|what is he like as a person|how would his colleagues describe him|is he nice|is he easy to work with|what kind of person is he|his soft skills',
	],
	[
		'what does he care about?||¿qué le importa?',
		'what does he care about|what are his values|what matters to him in code|what is his philosophy|what does good code mean to him|what motivates him at work|what drives him',
	],
	[
		'how did he get into tech?||¿cómo llegó a la programación?',
		'how did he get into tech|how did he learn to code|how did he start programming|what is his story|tell me his career story|is he self taught|how did he become a developer|walk me through his career',
	],
	[
		'what did he study?||¿qué estudió?',
		'what did he study|does he have a degree|did he go to university|what is his education|computer science degree|where did he study|any certifications',
	],
	['any gaps?||¿hay parones?', 'are there gaps in his cv|has he been unemployed|any career breaks|was he ever out of work'],
	['longest job?||¿el trabajo más largo?', 'what is his longest job|where did he stay the longest|which job lasted the most'],
	[
		'is he available?||¿está disponible?',
		'is he available|is he looking for a job|is he open to offers|would he leave his current job|when could he start|what is his notice period|is he happy where he is or looking|is he on the market|would he consider a new opportunity',
	],
	[
		'what is his salary?||¿cuánto cobra?',
		'what salary does he want|how much does he earn|how much would he cost me|salary expectations|what is his rate|is he expensive|how much money',
	],
	[
		'would he relocate?||¿se mudaría?',
		'would he relocate|would he move to another country|does he need a visa|can he work in the united states|does he have a work permit|would he move to london',
	],
	['where does he live?||¿dónde vive?', 'where does he live|where is he based|what city is he in|where is he from|which country'],
	[
		'what time zone is he in?||¿en qué huso horario está?',
		'what is his timezone|what time is it there|would his hours overlap with ours|what are his working hours',
	],
	[
		'has he worked remotely?||¿ha trabajado en remoto?',
		'does he work remotely|is he used to remote work|remote or office|would he work from an office|can he work hybrid|does he want remote only',
	],
	[
		'what languages does he speak?||¿qué idiomas habla?',
		'what languages does he speak|how good is his english|can he hold a meeting in english|does he speak german|is his english fluent|english level',
	],
	[
		'how do I contact him?||¿cómo le contacto?',
		'how do i contact him|how can i reach him|i want to talk to him|what is his email|let us schedule a call|i want to interview him|how do i get in touch|what is the next step|i want to hire him|can you put me in touch with him|book a meeting with him',
	],
	['open the cv||abre el cv', 'show me his cv|can i download his resume|open the resume|send me his cv|i need his cv as a pdf'],
	[
		'match a job offer||analiza una oferta',
		'check if he fits my job|compare him with a job description|does he match this position|i have a vacancy|can you check a job offer|evaluate him for a role',
	],
	[
		'give me the tour||hazme un tour',
		'give me a tour|show me around|show me everything|guide me through the page|where do i start|what is there to see here',
	],
	[
		'which project is best?||¿cuál es el mejor proyecto?',
		'which project is the best|what is his best work|which project is he most proud of|what is his favourite project|what should i look at first|if i only have one minute what should i see|his most impressive work|show me something good',
	],
	[
		'his most ambitious project?||¿su proyecto más ambicioso?',
		'what is his most ambitious project|what is the hardest thing he has built|the most complex system he has made|biggest project|most technically difficult project|what is the most challenging problem he solved',
	],
	[
		'does he write tests?||¿escribe tests?',
		'does he write tests|does he test his code|what about unit tests|how does he do testing|does he do tdd|test coverage',
	],
	[
		() => ({
			go: [by.smith],
			topic: by.smith,
			tell: L(
				"Yes, it is part of his job. At Smith.ai he takes part in the team's code reviews, and he did them at OXYGEN too. He even built a tool for it: local-review.",
				'Es parte de su trabajo. En Smith.ai participa en las revisiones de código del equipo, y en OXYGEN también las hacía. Hasta tiene una herramienta propia para eso: local-review.',
			),
			chips: [by['local-review']],
			next: N('has he led a team?||¿ha liderado un equipo?', 'does he write tests?||¿escribe tests?'),
		}),
		'does he review code|has he done code reviews|how does he handle pull requests|does he give feedback on code',
	],
	[
		'does he use AI?||¿usa IA?',
		'does he know about artificial intelligence|what does he do with ai|has he worked with ai agents|experience with llms|does he use ai|what is his experience with agents|does he know prompt engineering|has he built ai products',
	],
	[
		'what databases?||¿qué bases de datos?',
		'what databases does he know|experience with databases|has he designed database schemas|is he good with sql|does he know nosql',
	],
	[
		() => ({
			go: [by.smith],
			topic: by.smith,
			tell: L('Yes, as part of the job, never as a dedicated DevOps role:', 'Sí, como parte del trabajo, nunca como puesto de DevOps:'),
			rows: [
				[1, 'Smith.ai', L('AWS, Terraform, Docker, GitHub Actions', 'AWS, Terraform, Docker, GitHub Actions')],
				[1, 'TRIGO', 'Docker, Nginx'],
				[1, 'OXYGEN Coworking', 'AWS'],
				[
					1,
					'Alavera TCG',
					L('three load-balanced workers, Redis, 226 test suites in CI', 'tres procesos balanceados, Redis, 226 baterías de pruebas en CI'),
				],
				[0, 'Kubernetes', L('not in his work', 'no aparece en su trabajo')],
			],
			next: N('does he write tests?||¿escribe tests?', 'what databases?||¿qué bases de datos?'),
		}),
		'devops experience|does he know devops|has he worked with cloud|what cloud platforms|does he know infrastructure|can he set up servers|experience with pipelines and deployment',
	],
	[
		'what programming languages?||¿qué lenguajes de programación?',
		'what programming languages does he know|which technologies does he use|what is his stack|what tools does he know|what frameworks|his tech stack|main language',
	],
	['mobile apps?||¿apps de móvil?', 'has he built mobile apps|does he do android|any phone apps|has he made an app for iphone'],
	[
		'which plugins has he made?||¿qué plugins ha hecho?',
		'what plugins has he made|has he built extensions|linux tools|desktop tools|omarchy plugins',
	],
	[
		'what editor does he use?||¿qué editor usa?',
		'what editor does he use|does he use vim or vscode|what is his setup|what computer does he use|what operating system does he use|mac or linux',
	],
	[
		'tell me about his keyboard||háblame de su teclado',
		'what is that keyboard|tell me about his keyboard|why such a weird keyboard|does he use a split keyboard|what keyboard layout does he use',
	],
	[
		'his hobbies?||¿sus hobbies?',
		'what are his hobbies|what does he do in his free time|what does he do for fun|does he play sports|what does he like outside work|what music does he like',
	],
	['who is Luna?||¿quién es Luna?', 'who is the dog in the picture|what is the name of the dog|is that his dog|cute dog'],
	[
		'any references?||¿tiene referencias?',
		'does he have references|can i talk to someone who worked with him|any recommendations|who can vouch for him',
	],
	[
		'what should I ask him in an interview?||¿qué le pregunto en una entrevista?',
		'what should i ask him in an interview|good interview questions for him|what would you ask him|how do i test him in an interview',
	],
	[
		'how was this site made?||¿cómo está hecha esta web?',
		'how was this website made|who designed this page|what is this site built with|did he make this website himself|is this site open source|how long did this website take',
	],
	[
		'how do you work?||¿cómo funcionas?',
		'how do you work|are you an llm|how do you understand me|are you a real ai|is this chatgpt|what model are you|how are you built|do you run on a server|are you intelligent',
	],
	[
		'what can you do?||¿qué puedes hacer?',
		'what can you do|what can i ask you|help me|how does this chat work|give me examples of questions|what are you for',
	],
	['what do you not know?||¿qué no sabes?', 'what do you not know|what are your limits|what can you not answer'],
	['surprise me||sorpréndeme', 'surprise me|show me something random|i am bored|entertain me|show me something cool|tell me something fun'],
	[
		'tell me an interesting fact||dime una curiosidad',
		'tell me something his cv does not say|tell me something i would not expect|a secret about him|an interesting fact|something nobody knows about him|a curiosity|a fun anecdote',
	],
	['tell me a joke||cuéntame un chiste', 'tell me a joke|make me laugh|say something funny'],
	['his plugins?||¿sus plugins?', 'show me his small tools|other projects|what else has he built'],
	['which projects are open source?||¿tiene código abierto?', 'does he contribute to open source|is his work open source|public repositories'],
	/* answers of their own */
	[
		() => ({
			go: [by.agentglass],
			topic: by.agentglass,
			tell: L(
				"Don't take my word for it: read it. These are public, and any of them shows how he structures, names and tests things. At Smith.ai he also takes part in the team's code reviews.",
				'No te fíes de mí: léelo. Estos son públicos y enseñan cómo organiza, nombra y prueba las cosas. En Smith.ai, además, participa en las revisiones de código del equipo.',
			),
			chips: ['agentglass', 'fulla', 'rumio', 'rigset', 'pawcook'].map(i => by[i]),
			next: N('open the agentglass code||abre el código de agentglass', 'does he write tests?||¿escribe tests?'),
		}),
		'how do i know his code is any good|can i see his code|where can i read code he wrote|proof that he writes good code|is his code clean|can i trust his code quality|show me the code|i want to see real code|what is the quality of his work',
	],
	[
		() => ({
			go: [by.trigo],
			topic: by.trigo,
			tell: L(
				'He has done that kind of work: at TRIGO he was the only developer on a Django and React product, adding features and refactoring what was already there. And in his own words, he likes making an existing project more reliable as much as starting a new one.',
				'Ha hecho ese tipo de trabajo: en TRIGO era el único desarrollador de un producto en Django y React, con funcionalidades nuevas y refactorizando lo que ya había. Y según él, le gusta tanto hacer más fiable un proyecto existente como empezar uno nuevo.',
			),
			next: N('how long with Django?||¿cuánto tiempo con Django?', 'what did he do at TRIGO?||¿qué hizo en TRIGO?'),
		}),
		'can he take over a legacy codebase|modernise an old monolith|refactor existing code|maintain an old project|inherit a messy codebase|clean up technical debt|take over a legacy django monolith and slowly modernise it|has he worked with old code|migrate an old system',
	],
	[
		() => ({
			go: [by.agentglass],
			topic: by.agentglass,
			tell: L(
				'Yes. Every project of his own started at zero, and several are out in the open: agentglass, Fulla, PawCook. He says he likes starting from scratch as much as making an existing project more reliable.',
				'Sí. Todos sus proyectos propios empezaron de cero, y varios ya están publicados: agentglass, Fulla, PawCook. Dice que le gusta tanto empezar de cero como hacer más fiable un proyecto que ya existe.',
			),
			chips: ['agentglass', 'fulla', 'pawcook'].map(i => by[i]),
			next: N('which project is best?||¿cuál es el mejor proyecto?', 'has he worked in a startup?||¿encajaría en una startup?'),
		}),
		'can he build something from scratch|start a new project from zero|build an mvp|could he build a prototype quickly|has he launched his own product|greenfield project|take an idea to production',
	],
	[
		() => ({
			go: [by.trigo],
			topic: by.trigo,
			tell: L(
				'At TRIGO, yes: he was the only developer there, with Docker, Nginx and PostgreSQL. On his own, agentglass, Fulla and PawCook are released and anyone can use them today.',
				'En TRIGO, sí: era el único desarrollador, con Docker, Nginx y PostgreSQL. Por su cuenta, agentglass, Fulla y PawCook están publicados y cualquiera puede usarlos hoy.',
			),
			chips: ['agentglass', 'fulla', 'pawcook'].map(i => by[i]),
			next: N('devops experience?||¿experiencia en devops?', 'can I try something now?||¿puedo probar algo ahora?'),
		}),
		'has he deployed something to production by himself|has he shipped anything to production|does he have real products in production|has anything he built been released|has he put software in production',
	],
	[
		() => ({
			go: [by.smith],
			topic: by.smith,
			tell: L(
				"My notes don't mention formal mentoring. What they do have: he takes part in code reviews at Smith.ai, and he has done pair programming at OXYGEN.",
				'Mis notas no hablan de mentoría como tal. Lo que sí tienen: en Smith.ai participa en las revisiones de código, y en OXYGEN hizo programación en pareja.',
			),
			next: N('has he led a team?||¿ha liderado un equipo?', 'does he work well in a team?||¿trabaja bien en equipo?'),
		}),
		'would he be able to mentor juniors|can he teach other developers|onboard new people|help others grow|has he trained anyone|would he be a good mentor',
	],
	[
		() => ({
			go: [by.nextpyme],
			topic: by.nextpyme,
			tell: L('He has done it more than once:', 'Lo ha hecho más de una vez:'),
			points: [
				L(
					'At Nextpyme he worked with the CEO to turn what clients needed into software.',
					'En Nextpyme trabajaba con el CEO para convertir en software lo que pedían los clientes.',
				),
				L('For GMF Mediación, his first client, he met them twice a week.', 'Con GMF Mediación, su primer cliente, se reunía dos veces por semana.'),
				L(
					'Before coding he held first interviews at Clarity AI: talking to people was the job.',
					'Antes de programar hacía primeras entrevistas en Clarity AI: su trabajo era hablar con gente.',
				),
			],
			next: N('what is he like to work with?||¿cómo es trabajar con él?', 'what did he do at Nextpyme?||¿qué hizo en Nextpyme?'),
		}),
		'is he comfortable talking to customers|can he talk to clients|has he worked directly with clients|does he communicate well with non technical people|stakeholder management|communication skills|can he explain technical things simply|is he customer facing',
	],
	[
		() => ({
			go: [by.nextpyme],
			topic: by.nextpyme,
			tell: L(
				'Small and hands-on is most of what he has done. What I can show:',
				'Equipos pequeños y hacer de todo es casi toda su experiencia. Lo que puedo enseñarte:',
			),
			rows: [
				[
					1,
					L('One person, whole product', 'Una persona, todo el producto'),
					L('TRIGO, and every project of his own', 'TRIGO y todos sus proyectos propios'),
				],
				[1, L('Next to the CEO', 'Junto al CEO'), 'Nextpyme'],
				[1, L('In a product team', 'En un equipo de producto'), L('Smith.ai, now', 'Smith.ai, ahora')],
			],
			end: L('Whether you click is for the two of you to find out.', 'Si encajáis o no, eso lo veis entre los dos.'),
			next: N('is he good with clients?||¿trata bien con clientes?', 'how do I contact him?||¿cómo le contacto?'),
		}),
		'would he fit in a small startup|we are a small team and need a generalist|can he wear many hats|is he good for an early stage startup|we need someone who does everything|has he worked in a startup|small company',
	],
	[
		() => ({
			go: [by.trigo],
			topic: by.trigo,
			tell: L(
				'Yes. At TRIGO he worked in two-week sprints with daily stand-ups, and at OXYGEN with Agile, code reviews and pair programming.',
				'Sí. En TRIGO trabajaba en sprints de dos semanas con dailies, y en OXYGEN con Agile, revisión de código y programación en pareja.',
			),
			next: N('does he work well in a team?||¿trabaja bien en equipo?', 'what did he do at TRIGO?||¿qué hizo en TRIGO?'),
		}),
		'does he know agile|has he worked with scrum|sprints and daily standups|what methodology does he use|how does he organise his work|kanban or scrum',
	],
	[
		NK(
			"No. He builds with models, he doesn't train them: LLM integrations at Smith.ai, and his own tools for people who work with coding agents. My notes have nothing on training, data science or machine learning.",
			'No. Construye con modelos, no los entrena: integraciones con LLM en Smith.ai y herramientas propias para quien trabaja con agentes de código. Mis notas no tienen nada de entrenamiento, ciencia de datos ni machine learning.',
			{ topic: () => by.smith, next: N('what does he do with AI?||¿qué hace con la IA?', 'what does he do at Smith?||¿qué hace en Smith?') },
		),
		'does he train models|machine learning experience|has he done data science|does he know deep learning|can he fine tune a model|is he a data scientist',
	],
	[
		() => ({
			go: [by.about],
			topic: by.about,
			tell: L(
				'Both. His day is Python, Django, TypeScript and Vue, with several coding agents working at once: he decides what gets built and checks what comes back. That checking is why he cares so much about foundations, and code reviews are part of the job at Smith.ai too.',
				'Las dos cosas. Su día es Python, Django, TypeScript y Vue, con varios agentes trabajando a la vez: él decide qué se construye y revisa lo que vuelve. Por eso le importan tanto las bases, y en Smith.ai también participa en revisiones de código.',
			),
			next: N('why did he build agentglass?||¿por qué hizo agentglass?', 'does he review code?||¿revisa código?'),
		}),
		'does he write the code himself or does the ai|is he a vibe coder|does ai do his work|does he rely on ai to code|can he code without ai|did ai write his projects',
	],
	[
		() => ({
			go: [by.smith],
			topic: by.smith,
			tell: L(
				'The dates, so you can judge: Smith.ai since January 2026, TRIGO for 1 year and 4 months before that, and three shorter ones while he was starting out, about 7 months each. There is no gap between them.',
				'Las fechas, para que juzgues tú: Smith.ai desde enero de 2026, antes TRIGO durante 1 año y 4 meses, y tres más cortos cuando empezaba, de unos 7 meses. Entre ellos no hay huecos.',
			),
			next: N('any gaps?||¿hay parones?', 'longest job?||¿el trabajo más largo?'),
		}),
		'why has he changed jobs so often|is he a job hopper|why so many short jobs|does he stay long in companies|will he leave after a few months|why does he change job so much',
	],
	[
		NK(
			"My notes don't name anyone. What they do say: at TRIGO he gave weekly updates to the IT department, and at Nextpyme he worked directly with the CEO.",
			'Mis notas no dan nombres. Lo que sí dicen: en TRIGO informaba cada semana al departamento de IT, y en Nextpyme trabajaba directamente con el CEO.',
			{ next: N('has he led a team?||¿ha liderado un equipo?', 'any references?||¿tiene referencias?') },
		),
		'who was his boss|who did he report to|who is his manager|what was his boss like',
	],
	[
		() => ({
			go: [by.agentglass],
			topic: by.agentglass,
			tell: L('Three you can use right now, in the browser or on your phone:', 'Tres que puedes usar ahora mismo, en el navegador o en el móvil:'),
			chips: ['agentglass', 'pawcook', 'fulla'].map(i => by[i]),
			next: N('open the agentglass demo||abre la demo de agentglass', 'open PawCook||abre PawCook', 'open Fulla||abre Fulla'),
		}),
		'can i try something now|is there a live demo|what can i play with|something i can use right now|any demos|show me a working product|which projects can i try',
	],
	[
		NK(
			'In public, Rigset: December 2026. Fulla and Solfa came in September and agentglass in July. GitHub has the full history.',
			'En público, Rigset: diciembre de 2026. Fulla y Solfa llegaron en septiembre y agentglass en julio. En GitHub está el historial completo.',
			{
				gate: () => [L('open ', 'abrir ') + 'github.com/SirAllap', 'https://github.com/SirAllap'],
				next: N('which project is best?||¿cuál es el mejor proyecto?'),
			},
		),
		'what is his latest project|what is the newest thing he built|what has he built recently|when did he make these projects|what is he building now on the side',
	],
	[
		NK(
			"My notes don't say where he wants to go next. That is a good one for him: people answer it better than notes.",
			'Mis notas no dicen hacia dónde quiere ir. Es buena pregunta para él: eso lo contesta mejor una persona que unas notas.',
			{ next: N('what does he care about?||¿qué le importa?', 'how do I contact him?||¿cómo le contacto?') },
		),
		'where does he see himself in five years|what are his goals|what is he looking for in his next job|what kind of company does he want|his career plans|what are his ambitions|what is his dream job',
	],
	[
		NK(
			"Nothing in my notes about large traffic, so I won't claim it. The closest is Alavera: live matches over WebSockets, behind three load-balanced workers with Redis.",
			'Mis notas no hablan de mucho tráfico, así que no lo voy a afirmar. Lo más parecido es Alavera: partidas en directo por WebSockets, con tres procesos balanceados y Redis.',
			{
				topic: () => by.alavera,
				go: () => [by.alavera],
				next: N('how does Alavera work?||¿cómo funciona Alavera?', 'what are his weak points?||¿cuáles son sus puntos débiles?'),
			},
		),
		'has he worked with high traffic systems|experience with scalability|can he scale an application|performance optimisation|millions of users|distributed systems|system design',
	],
	[
		() => ({
			go: [by.fulla],
			topic: by.fulla,
			tell: L('It shows up as habits in his projects:', 'Se nota en las costumbres de sus proyectos:'),
			rows: [
				[1, 'Vecinal', L('each community only sees its own data', 'cada comunidad solo ve sus datos')],
				[1, 'Alavera', L('two-factor login', 'inicio de sesión en dos pasos')],
				[1, 'Fulla', L('no analytics, no telemetry, no server of its own', 'sin analítica, sin telemetría y sin servidor propio')],
				[1, 'agentglass', L('everything stays on your machine', 'todo se queda en tu máquina')],
			],
			end: L("My notes don't list security as a speciality, though.", 'Eso sí, mis notas no dan la seguridad como especialidad.'),
			next: N('does Fulla collect data?||¿Fulla recoge datos?', 'how does agentglass work?||¿cómo funciona agentglass?'),
		}),
		'does he know about security|does he care about privacy|secure coding|experience with authentication|gdpr',
	],
	[
		() => ({
			go: [by.dietista],
			topic: by.dietista,
			tell: L(
				'He designed and built Tu Dietista Online for a client, and at Nextpyme he made responsive interfaces. His bootcamp also had UX and UI with Miro and Figma. He calls himself backend-focused, so I would not sell him as a designer.',
				'Diseñó e hizo Tu Dietista Online para una clienta, y en Nextpyme hacía interfaces adaptables. En el bootcamp dio también UX y UI con Miro y Figma. Se define como más de backend, así que no te lo vendo como diseñador.',
			),
			next: N('backend or frontend?||¿backend o frontend?', 'how was this site made?||¿cómo está hecha esta web?'),
		}),
		'does he design|is he good at ui design|ux skills|can he design interfaces|does he have an eye for design|does he use figma',
	],
	[
		() => ({
			topic: null,
			tell: L(
				"I only know this one candidate, so I can't rank him against yours. What I can do is read your offer and tell you, line by line, what he has and what he doesn't.",
				'Solo conozco a este candidato, así que no puedo compararlo con los tuyos. Lo que sí puedo es leer tu oferta y decirte qué tiene y qué no.',
			),
			next: N('match a job offer||analiza una oferta', 'what are his weak points?||¿cuáles son sus puntos débiles?'),
		}),
		'is he better than other candidates|how does he compare with other developers|i have another candidate|why not hire someone else|rank him from one to ten|give him a score',
	],
	[
		NK(
			"My notes don't cover freelance or contract work today. He has been self-employed before, in 2023, and he is at Smith.ai now. Ask him.",
			'Mis notas no dicen si acepta encargos ahora. Fue autónomo en 2023 y ahora está en Smith.ai. Pregúntaselo.',
			{ next: N('how do I contact him?||¿cómo le contacto?', 'who was his first client?||¿quién fue su primer cliente?') },
		),
		'does he take freelance work|can i hire him for a small project|does he do contract work|part time|could he build a website for me|would he do a side gig',
	],
	[
		NK(
			"My notes don't have his reading list or how he keeps up. What they do say is that new tools have never scared him, and his projects agree: Python, Kotlin, QML, TypeScript.",
			'Mis notas no dicen qué lee ni cómo se pone al día. Lo que sí dicen es que nunca le han asustado las herramientas nuevas, y sus proyectos lo confirman: Python, Kotlin, QML, TypeScript.',
			{ next: N('what programming languages?||¿qué lenguajes de programación?', 'what does he care about?||¿qué le importa?') },
		),
		'does he learn fast|how does he keep up to date|can he learn a new language quickly|what books does he read|is he curious|how quickly would he adapt to a new stack|does he like learning new things',
	],
	[
		() => ({
			topic: null,
			tell: L(
				'Ten projects with a cover on this page, a handful of smaller tools, two client sites, and his class projects kept apart.',
				'Diez proyectos con portada en esta página, unas cuantas herramientas pequeñas, dos webs de clientes y, aparte, los de clase.',
			),
			go: [by.agentglass],
			chips: ['agentglass', 'alavera', 'vecinal', 'rumio', 'rigset', 'fulla', 'solfa', 'swapkin', 'pawcook', 'context-diet'].map(i => by[i]),
			next: N('which project is best?||¿cuál es el mejor proyecto?', 'what can I try now?||¿qué puedo probar ahora?'),
		}),
		'how many projects does he have|how many apps has he built|list all his projects|show me his projects|what has he built',
	],
	/* the agent as a person */
	[
		A('No harm done. Where were we?', 'No pasa nada. ¿Por dónde íbamos?', {
			next: () => (state.topic ? follow(state.topic) : [L('surprise me', 'sorpréndeme')]),
		}),
		'sorry|i am sorry|that was rude of me sorry|my apologies|forgive me|sorry about that|i did not mean that',
	],
	[
		A(
			"I'm a cursor. No stomach, no weekends, two eyes. I do like a well-placed semicolon.",
			'Soy un cursor. Sin estómago, sin fines de semana y con dos ojos. Eso sí, me gusta un punto y coma bien puesto.',
			{ trick: 'wink', next: N('who made you?||¿quién te hizo?', 'what can you do?||¿qué puedes hacer?') },
		),
		'do you like pizza|do you eat|are you hungry|do you sleep|do you have feelings|do you have a girlfriend|what is your favourite food|do you dream|are you tired|are you happy|are you bored|what do you do for fun|do you drink coffee|how old are you',
	],
	[
		A(
			"Tempting, but I'd only be guessing. I know one subject well: David's work.",
			'Me tienta, pero sería inventar. Solo me sé bien un tema: el trabajo de David.',
			{ next: N('surprise me||sorpréndeme', 'what can you do?||¿qué puedes hacer?') },
		),
		'who would win in a fight|who would win a shark or a gorilla|what is the best film|who is the best football player|what is the meaning of life|how tall is the eiffel tower|what do you think about politics|who won the match|recommend me a restaurant|what should i cook tonight',
	],
	[
		A('I like him. In fairness, he wrote me.', 'Me cae bien. Aunque claro, me escribió él.', {
			trick: 'jump',
			next: N('why should I hire him?||¿por qué contratarle?', 'what are his weak points?||¿cuáles son sus puntos débiles?'),
		}),
		'do you like david|do you like your boss|is he a good boss|what do you think of him|is he nice to you',
	],
	[
		A("Very flattering, but I'm a cursor. I blink, that's about it.", 'Muy halagador, pero soy un cursor. Parpadeo y poco más.', {
			trick: 'spin',
			next: N('do a flip||haz una voltereta', 'back to David||volvamos a David'),
		}),
		'will you marry me|do you love me|i love you|are you single|do you want to be my friend|can i take you home|give me a kiss',
	],
	[
		A(
			"Depends on who you ask. I'm here to talk about David's work, and the pay is one blink every few seconds.",
			'Depende de a quién preguntes. Yo estoy aquí para hablar del trabajo de David, y me pagan en parpadeos.',
			{ trick: 'wink', next: N('what can you do?||¿qué puedes hacer?', 'surprise me||sorpréndeme') },
		),
		'what is the meaning of life|are you happy|do you have feelings|do you get tired|are you conscious|do you dream|are you bored',
	],
	[
		A(
			'Careful, I only do one job. Ask me something hard about him instead.',
			'Cuidado, que solo tengo un trabajo. Pregúntame algo difícil sobre él.',
			{ trick: 'jump', next: N('what are his weak points?||¿cuáles son sus puntos débiles?', 'what do you not know?||¿qué no sabes?') },
		),
		'are you going to take my job|will ai replace programmers|are you smarter than me|i am testing you|i will break you|bet you cannot answer this',
	],
	[
		NK(
			"Outside my notes. I know one subject, David's work, and I know it well.",
			'Eso se sale de mis notas. Me sé un solo tema, el trabajo de David, y me lo sé bien.',
			{ next: N('surprise me||sorpréndeme', 'what can you do?||¿qué puedes hacer?') },
		),
		'what is the capital of france|what is the weather today|who is the president|solve this equation|write me a poem|what is two plus two|who won the match|what is the news|recommend a restaurant|translate this text|write code for me|what is the price of bitcoin|how do i cook rice',
	],
	[
		NK(
			"That's his private life, and it isn't in my notes. If it were, I'd still keep it to myself.",
			'Eso es su vida privada y no está en mis notas. Y si estuviera, me lo callaría.',
			{ next: N('what is he like to work with?||¿cómo es trabajar con él?', 'his hobbies?||¿sus hobbies?') },
		),
		'how old is he|is he married|does he have children|does he have a girlfriend|what is his religion|who does he vote for|what does he look like|is he rich|his home address|when is his birthday',
	],
	[
		A(
			'It is, and the facts are real: they come from David and from his repositories, read in December 2026. The CV is here too, as a PDF.',
			'Sí, y los datos son reales: salen de David y de sus repositorios, leídos en diciembre de 2026. El CV también está aquí, en PDF.',
			{ next: N('how was this site made?||¿cómo está hecha esta web?', 'give me the tour||hazme un tour') },
		),
		'is this page finished|is this the final version|is this information real|is this up to date|when was this updated',
	],
	/* more people, more wordings */
	[
		'is he senior?||¿es senior?',
		'how good is he really|is he a good developer|is he a real engineer|is he any good|rate his level|is he experienced enough|would he pass a senior interview',
	],
	[
		'longest job?||¿el trabajo más largo?',
		'which of those jobs did he stay longest in|which one lasted longest|where was he the longest time|which of those lasted the most',
	],
	[
		'what is he like to work with?||¿cómo es trabajar con él?',
		'is he the kind of person who asks for help when stuck|does he communicate well|how does he handle feedback|does he take criticism well|how does he deal with pressure|is he proactive|does he take initiative|is he independent',
	],
	[
		'why should I hire him?||¿por qué contratarle?',
		'give me three reasons to hire him|what is in it for us|how could he help my company|what could he do for us|why is he a good fit',
	],
	[
		'what are his weak points?||¿cuáles son sus puntos débiles?',
		'what is the catch|what are you not telling me|what should i be careful about|the worst thing about him|what would his critics say|where is he weakest',
	],
	['his linkedin?||¿su linkedin?', 'does he have linkedin|show me his linkedin profile|can i add him on linkedin'],
	['his github?||¿su github?', 'does he have a github|show me his github profile|where is his github|his repositories'],
	[
		'tell me an interesting fact||dime una curiosidad',
		'tell me something that is not on linkedin|something you will not find on his resume|tell me something weird|give me some trivia|a story about him|what is the most surprising thing about him',
	],
	['who is Luna?||¿quién es Luna?', 'whose dog is that|what breed is the dog|does he have a dog|does he have pets|i love the dog'],
	[
		'why did he work as a recruiter?||¿por qué trabajó de reclutador?',
		'why was he in recruiting|why did he switch from recruiting to code|from recruiter to developer why|why did he change career',
	],
	[
		'what did he do at Clarity AI?||¿qué hizo en Clarity AI?',
		'what did he do before programming|what was he before being a developer|his job before tech',
	],
	['how long with Python?||¿cuánto tiempo con Python?', 'how many years of python|how much python experience'],
	['his strengths||sus puntos fuertes', 'what are his top three skills|top skills|what is he known for'],
	[
		'what does Smith.ai do?||¿qué es Smith.ai?',
		'what is smith ai|what kind of company is smith|what does the company he works for do|what is the product he works on',
	],
	['has he worked with React?||¿ha trabajado con React?', 'react experience|is he good with react'],
	[
		() => ({
			topic: null,
			tell: L(
				"I'm his agent, so of course I'd say yes. Check it yourself instead: paste your offer and I'll show you what fits and what doesn't.",
				'Soy su agente, claro que diría que sí. Mejor compruébalo tú: pega tu oferta y te enseño qué encaja y qué no.',
			),
			next: N('match a job offer||analiza una oferta', 'what are his weak points?||¿cuáles son sus puntos débiles?'),
		}),
		'if you were me would you interview him|would you recommend him|do you recommend him|is he the right person|should we hire him|yes or no would you hire him|what is your honest opinion of him|what do you think about him',
	],
	[
		() => ({
			go: [by.clarity],
			topic: by.clarity,
			tell: L(
				"My notes don't claim it does. What they show: he screened candidates and held first interviews at Clarity AI, so he knows how to listen to what someone needs, and how a hiring process looks from the other side.",
				'Mis notas no lo afirman. Lo que enseñan: en Clarity AI filtraba candidatos y hacía primeras entrevistas, así que sabe escuchar lo que alguien necesita y cómo se ve un proceso desde el otro lado.',
			),
			next: N('how did he get into tech?||¿cómo llegó a la programación?', 'is he good with clients?||¿trata bien con clientes?'),
		}),
		'does recruiting help him as a developer|does that help him as a dev|is his recruiting background useful|what did he learn from recruiting|how does his previous career help',
	],
	[
		() => ({
			topic: null,
			src: 'none',
			tell: L(
				"My notes don't give team sizes. What they do say: he was the only developer at TRIGO, and at Smith.ai he works with product, QA and engineering.",
				'Mis notas no dicen cuántos eran. Lo que sí dicen: en TRIGO era el único desarrollador, y en Smith.ai trabaja con producto, QA e ingeniería.',
			),
			next: N('does he work well in a team?||¿trabaja bien en equipo?', 'what did he do at TRIGO?||¿qué hizo en TRIGO?'),
		}),
		'how many people were they|how many people was it|how many people were there in the team|how big was his team|how many people were there|team size|how many developers did he work with|how many people does he lead',
	],
	[
		() => ({
			topic: null,
			tell: L(
				'Both. Real jobs as a developer since 2023: freelance, OXYGEN, Nextpyme, TRIGO and now Smith.ai. The projects on this page come on top of that.',
				'Las dos cosas. Trabaja como desarrollador desde 2023: autónomo, OXYGEN, Nextpyme, TRIGO y ahora Smith.ai. Los proyectos de esta página van aparte.',
			),
			chips: ['smith', 'trigo', 'nextpyme', 'oxygen'].map(i => by[i]),
			next: N('longest job?||¿el trabajo más largo?', 'which project is best?||¿cuál es el mejor proyecto?'),
		}),
		'does he have real experience or only personal projects|real work experience|has he had a real job|is it all side projects|professional experience|has he worked for real companies',
	],
	[
		() => ({
			go: [by.smith],
			topic: by.smith,
			tell: L(
				'A real one. Four years in: developer jobs since 2023, the only developer at TRIGO for 1 year and 4 months, and Alavera, whose rules engine is plain Python with 226 test suites. At Smith.ai he works across the whole stack: Django services and APIs, Vue interfaces, tests and cloud infrastructure.',
				'De los de verdad. Trabaja como desarrollador desde 2023, fue el único desarrollador en TRIGO durante 1 año y 4 meses, y Alavera tiene un motor de reglas en Python puro con 226 baterías de pruebas. En Smith.ai toca todo el stack: servicios y APIs en Django, interfaces en Vue, tests e infraestructura en la nube.',
			),
			next: N('does he write the code or the AI?||¿el código lo escribe él o la IA?', 'what are his weak points?||¿cuáles son sus puntos débiles?'),
		}),
		'is he a real engineer or just an ai wrapper developer|does he only make ai wrappers|is he a real programmer|is he just riding the ai hype|does he understand the fundamentals|does he actually know how to code',
	],
	[
		NK(
			'My notes have favourites, not dislikes. He likes solid foundations, so guess the opposite.',
			'Mis notas tienen lo que le gusta, no lo que no. Le gustan las bases sólidas, así que imagínate lo contrario.',
			{ next: N('what does he care about?||¿qué le importa?', 'what editor does he use?||¿qué editor usa?') },
		),
		'what does he hate|least favourite|what does he dislike|what technology does he hate|what annoys him|least favourite language',
	],
	[
		A(
			'No. What you type stays in this tab and goes away when you close it. Nothing is sent anywhere.',
			'No. Lo que escribes se queda en esta pestaña y desaparece al cerrarla. No se envía a ningún sitio.',
			{ next: N('how do you work?||¿cómo funcionas?', 'what do you not know?||¿qué no sabes?') },
		),
		'are you spying on me|do you record this|will he read this conversation|can david see what i write|is this chat private|do you track me|do you store my questions|are you listening',
	],
	[
		NK(
			"Not in my notes. He is on Central European Time, so New York would be six hours behind him and California nine. Whether he'd shift his day is his call.",
			'No está en mis notas. Está en hora de Europa central, así que Nueva York va seis horas por detrás y California, nueve. Si movería su horario, eso lo dice él.',
			{ next: N('what time is it there?||¿qué hora es allí?', 'how do I contact him?||¿cómo le contacto?') },
		),
		'would he work us hours|can he work american hours|would he work on our timezone|can he overlap with new york|night shifts|would he work weekends',
	],
	[
		A(
			'Then ask me the hard ones. I know his work, his dates and where the gaps are.',
			'Pues pregúntame lo difícil. Me sé su trabajo, sus fechas y dónde están los huecos.',
			{ next: N('what are his weak points?||¿cuáles son sus puntos débiles?', 'why should I hire him?||¿por qué contratarle?') },
		),
		'i am just curious|just looking around|i am only browsing|a friend sent me here|i found this on linkedin|i have a question',
	],
	[
		A("Tell him: he'll like that more than I do. I just live here.", 'Díselo a él, que le gustará más que a mí. Yo solo vivo aquí.', {
			trick: 'jump',
			next: N('how was this site made?||¿cómo está hecha esta web?', 'how do I contact him?||¿cómo le contacto?'),
		}),
		'this website is amazing|i love this page|great portfolio|this is the best portfolio i have seen|very cool site|beautiful design|this is awesome|nice website',
	],
	[
		A('Noted, and fair. If something is broken, David would want to know.', 'Apuntado, y se agradece. Si algo falla, David querrá saberlo.', {
			next: N('how do I contact him?||¿cómo le contacto?', 'what do you not know?||¿qué no sabes?'),
		}),
		'this website is bad|i do not like this page|this is too much|the page is slow|something is broken|this is confusing|you are not helpful|that was a bad answer|you did not answer my question|that is not what i asked',
	],
];
/* about one project: which side of it is being asked */
export const PBANK = [
	['say', 'what is it|what is that|tell me about it|what is this project|describe it|give me the short version of it|i do not get what it does'],
	[
		'why',
		'why did he build it|why would i need that|why would anyone use it|what problem does it solve|what was the reason for making it|what is the point of it|what is it good for|where did the idea come from|why does it exist',
	],
	[
		'how',
		'how does it work|how is it built|explain the architecture|how does it work under the hood|technical details|how did he make it|what is it like inside',
	],
	['feat', 'what can it do|what are its features|what does it offer|list the functions|what is it capable of'],
	[
		'stack',
		'what is it built with|which technologies does it use|what language is it written in|what framework|its tech stack|what tools did he use to build it',
	],
	[
		'status',
		'is it out yet|is it finished|when is it released|is it ready|is it still maintained|is it in production|when does it launch|is it live|has it been launched',
	],
	['free', 'is it free|how much is it|how much does it cost|is it open source|what licence|can i use it commercially|do i have to pay|price'],
	[
		'plat',
		'where does it run|does it work on windows|which platforms|can i use it on my phone|does it run on mac|is there an app|what do i need to run it',
	],
	[
		'open',
		'can i try it|can i see it working|where can i see it|show me the demo|open it|where can i download it|how do i install it|give me the link|can i play it|where can i get it|let me see it working',
	],
	['who', 'who is it for|who would use it|what is the target audience|is it useful for me'],
	['hard', 'what was the hardest part|what was difficult about it|what was the biggest challenge|what went wrong|what was tricky'],
	['scale', 'how big is it|how many lines of code|how much work was it|how large is the project'],
	['data', 'what happens with my data|is it private|does it track me|is it secure|where is my data stored|does it collect data'],
	['alone', 'did he build it alone|who else worked on it|did he have help|was it a team project|who made it'],
	['name', 'why is it called that|what does the name mean|where does the name come from'],
	['when', 'when did he build it|how long did it take to build|how old is the project'],
	[
		d => ({
			go: [d],
			topic: d,
			src: 'none',
			tell: d.priv
				? L(`I don't have user numbers for ${d.name}. It isn't public yet.`, `No tengo cifras de uso de ${d.name}. Todavía no es público.`)
				: L(
						`I don't have user numbers for ${d.name}, and I'd rather not guess. GitHub shows its stars and downloads.`,
						`No tengo cifras de uso de ${d.name}, y prefiero no inventarlas. En GitHub se ven sus estrellas y descargas.`,
					),
			gate: d.code ? [L('open ', 'abrir ') + d.code.replace('https://', ''), d.code] : null,
			next: () => follow(d),
		}),
		'how many users does it have|how many people use it now|how many people use it|is it popular|how many downloads|does anyone use it|does it make money|how many stars',
	],
	[
		d => ({
			go: [d],
			topic: d,
			src: 'none',
			tell:
				L(`What comes next for ${d.name} isn't in my notes.`, `Lo que viene después en ${d.name} no está en mis notas.`) +
				(d.code ? L(' The repository will tell you more.', ' El repositorio te dirá más.') : ''),
			next: () => follow(d),
		}),
		'what is next for it|what are the plans for it|will he add more features|what is missing from it|what would he improve|what is the roadmap',
	],
	[
		d => ({
			go: [d],
			topic: d,
			src: 'none',
			tell:
				d.id === 'alavera'
					? L(
							"My notes don't credit the artist. David's part is the game itself: the rules engine, the live matches and the client.",
							'Mis notas no dicen quién las ilustra. La parte de David es el juego: el motor de reglas, las partidas en directo y el cliente.',
						)
					: L(`My notes don't say who did the artwork for ${d.name}.`, `Mis notas no dicen quién hizo los dibujos de ${d.name}.`),
			next: () => follow(d),
		}),
		'who draws the cards|who made the art|who is the artist|who did the illustrations|who designed the graphics',
	],
	[
		d => ({
			go: [d],
			topic: d,
			src: d.id === 'alavera' ? 'cv' : 'none',
			tell:
				d.id === 'alavera'
					? L(
							"The live part is built for it: Redis tracks who is there and three load-balanced workers carry the matches. What exactly happens to your match if you drop, my notes don't say.",
							'La parte en directo está pensada para eso: Redis controla quién está y tres procesos balanceados llevan las partidas. Qué pasa exactamente con tu partida si te caes, mis notas no lo dicen.',
						)
					: L(`My notes don't cover that for ${d.name}.`, `Mis notas no llegan a eso en ${d.name}.`),
			next: () => follow(d),
		}),
		'what happens if i lose the connection|what if the internet drops|what happens if i disconnect in the middle|does it reconnect|what if the server fails',
	],
	[
		d => ({
			go: [d],
			topic: d,
			src: d.id === 'alavera' ? 'cv' : 'none',
			tell:
				d.id === 'alavera'
					? L(
							"My notes don't mention cheating by name. What helps: the rules live in a Python engine on the server, apart from the client.",
							'Mis notas no hablan de trampas como tal. Lo que ayuda: las reglas viven en un motor de Python en el servidor, separado del cliente.',
						)
					: L(`My notes don't cover that for ${d.name}.`, `Mis notas no llegan a eso en ${d.name}.`),
			next: () => follow(d),
		}),
		'how does it handle cheating|can players cheat|is it fair|how does it stop cheaters|can it be hacked',
	],
	[
		d => ({
			go: [d],
			topic: d,
			src: 'none',
			tell:
				d.id === 'alavera'
					? [
							L(
								'I can tell you its own rules, not compare it: a 5×5 board where you place cards, and the higher edge captures the card beside it. Matches are live, against people or an AI.',
								'Te cuento sus reglas, sin comparar: un tablero de 5×5 donde pones cartas, y el lado más alto captura la carta de al lado. Las partidas son en directo, contra personas o contra una IA.',
							),
						]
					: [
							L(
								`I only know ${d.name}, so I can't compare it fairly. What it does:`,
								`Solo conozco ${d.name}, así que no puedo compararlo bien. Lo que hace:`,
							),
							say(d),
						],
			next: () => follow(d),
		}),
		'is it like magic the gathering|is it like hearthstone|is it a clone of another game|is it like that other game|how is it different from other apps|is it better than the alternatives|is there anything like it|why not use another one|what makes it different|how does it compare with the competition|compare it with another app|is it better than ynab',
	],
	[
		d =>
			d.id === 'alavera'
				? {
						go: [d],
						topic: d,
						tell: L(
							'You place a card on a 5×5 board. Each edge has a number, and the higher edge captures the card beside it. Then comes a two-phase battle: attack, and defence.',
							'Pones una carta en un tablero de 5×5. Cada lado tiene un número y el más alto captura la carta de al lado. Después viene una batalla en dos fases: ataque y defensa.',
						),
						next: () => follow(d),
					}
				: aspect(d, 'feat'),
		'how do you play|what are the rules|how do i win|how does the game go|explain the rules of the game|how do you use it',
	],
];
/* about one job */
export const JBANK = [
	['feat', 'what did he do there|what were his responsibilities|what was his job there|what did he work on|his tasks there|what did he build there'],
	['why', 'why did he join|why did he choose that company|why did he go there'],
	['left', 'why did he leave|why did he quit|was he fired|what happened there|why is he no longer there'],
	['stack', 'what technologies did he use there|what did he use there|what was the stack there'],
	['alone', 'was he on a team|did he work alone there|how big was the team|who did he work with|how many people worked there'],
	['where', 'was it remote|where was the office|did he go to the office'],
	['long', 'how long was he there|how much time did he spend there|how many months'],
	['when', 'when was that|when did he start there|when did he leave'],
	['learn', 'what did he learn there|what did he achieve there|what is he most proud of there|what results did he get'],
	['title', 'what was his title|what was his position|what was his role called'],
	['co', 'what is that company|what does the company do|what sector is it in'],
	['like', 'did he like it there|was he happy there|was it a good place to work'],
];
