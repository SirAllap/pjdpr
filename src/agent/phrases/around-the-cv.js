import { by } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { BANK, N } from './basics.js';
import { late } from '../late.js';

/* ---- the conversation around the CV: praise, doubt, the page itself, the person ---- */
{
	const Q = (t, s) => BANK.push([t, s]),
		T =
			(en, es_, nx, o = {}) =>
			() => ({
				topic: null,
				tell: L(en, es_),
				next: nx || N('which project is best?||¿cuál es el mejor proyecto?', 'why should I hire him?||¿por qué contratarle?'),
				...o,
			}),
		X1 = (en, es_, nx, o = {}) => T(en, es_, nx, { src: 'none', ...o }),
		W = N('what is he like to work with?||¿cómo es trabajar con él?', 'how do I contact him?||¿cómo le contacto?'),
		ME = N('what can you do?||¿qué puedes hacer?', 'what do you not know?||¿qué no sabes?');
	Q(
		() => late.SAME('how do you work'),
		'is this powered by claude|is this chatgpt|are you an llm|are you using gpt|is there an ai behind this|which model are you|are you a real ai|what ai is this|is this thing using openai|~esto es chatgpt|~eres una ia|~usas chatgpt|~que modelo usas|~esto funciona con claude|~hay una ia detras|~eres una inteligencia artificial',
	);
	Q(
		() => ({
			k: 'proof',
			topic: null,
			keep: 1,
			act: () => AIR.ready(),
			tell: AIR.off
				? L("You already did. There's no network, and here I am.", 'Ya lo has hecho. No hay red, y aquí sigo.')
				: L(
						'Turn on airplane mode and ask me something else. Everything I know is already on this page, so I keep answering. ChatGPT would go quiet.',
						'Pon el modo avión y pregúntame otra cosa. Todo lo que sé ya está en esta página, así que sigo contestando. ChatGPT se quedaría mudo.',
					),
			next: ME,
		}),
		'prove it|can you prove that|how can i check that|i do not believe you|are you lying to me|how do i know that is true|show me proof you are not an ai|~demuestralo|~pruebalo|~no te creo|~como se que es verdad|~me estas mintiendo',
	);
	Q(
		T(
			"Thank you. I'll tell the other three letters.",
			'Gracias. Se lo diré a las otras letras.',
			N('another surprise||otra sorpresa', 'who made this site?||¿quién ha hecho esta web?'),
			{ k: 'praise', move: 'jump' },
		),
		'so cool|this is awesome|wow amazing|i love this|this is really good|nice work|that is brilliant|very impressive|well done|this is fun|love it|sick|~joder que guay|~que guay|~que chulo|~me encanta|~que pasada|~mola mucho|~brutal|~esta genial|~impresionante|~muy bueno|~que bueno|~menuda pasada|~flipante',
	);
	Q(
		() => ({ ...late.SAME('what are his weaknesses'), k: 'gaps' }),
		'tell me something bad about him|something negative about him|now the bad stuff|what is wrong with him|what will i regret|give me a reason not to hire him|say something bad|~dime algo malo de el|~algo negativo|~y lo malo|~que tiene de malo|~cuentame lo malo|~una pega',
	);
	Q(
		T(
			'What I can tell you is what isn’t in his work yet: Kubernetes, Azure and Go. For anything more personal, I only have his side of the story, so ask him.',
			'Lo que puedo decirte es lo que aún no sale en su trabajo: Kubernetes, Azure y Go. Para algo más personal solo tengo su versión, así que pregúntaselo a él.',
			N('and his strengths?||¿y sus puntos fuertes?', 'what should I ask him in an interview?||¿qué le pregunto en una entrevista?'),
			{ k: 'worse' },
		),
		'something worse|come on something worse|is that all|be more critical|be brutal|be honest what is the worst thing|the worst thing about him|really that is it|roast him|~algo peor|~venga algo peor|~se mas critico|~lo peor de el|~solo eso|~metete con el',
	);
	Q(
		T(
			'His notes say what he cares about, not his checklist: code that still makes sense six months later, solid foundations, and seeing the whole piece rather than one part. That is what I would expect him to look for.',
			'Sus notas dicen qué le importa, no su lista: código que se entienda seis meses después, buenas bases y ver el conjunto en vez de una parte. Es lo que yo esperaría que buscase.',
			N('does he write tests?||¿escribe tests?', 'what does he care about?||¿qué le importa?'),
			{ go: [by.about] },
		),
		'what does he look for in a code review|what does he look for in one|how does he review code|what makes a good review for him|what does he check in a pull request|~que busca en una revision de codigo|~en que se fija al revisar|~como revisa codigo',
	);
	Q(
		() => ({
			topic: by.alavera,
			go: [by.alavera],
			src: 'cv',
			tell: L(
				'Look at the covers rather than at a description. These are the ones with the most drawing in them. For a site he designed for a client, there is Tu Dietista Online.',
				'Mejor mira las portadas que leer una descripción. Estas son las que más dibujo llevan. Y si quieres una web que diseñó para una clienta, está Tu Dietista Online.',
			),
			chips: ['alavera', 'fulla', 'rumio', 'dietista'].map(i => by[i]),
			next: N('did he design them?||¿los diseñó él?', 'how was this site made?||¿cómo está hecha esta web?'),
		}),
		'i want to see some design|show me design work|something visual|which one looks best|the prettiest project|show me something beautiful|ui work|~quiero ver algo de diseno|~algo visual|~el mas bonito|~ensename diseno|~algo bonito',
	);
	Q(
		X1(
			"My notes don't say who drew it. What I can tell you: that is David, and the dog is Luna.",
			'Mis notas no dicen quién lo dibujó. Lo que sí sé: ese es David, y la perra es Luna.',
			N('who is Luna?||¿quién es Luna?', 'who made this site?||¿quién ha hecho esta web?'),
			{ go: [by.about] },
		),
		'who drew the picture|who made the portrait|who drew the photo|is that a photo or a drawing|who did the illustration|is that him in the picture|is that what he looks like|~quien hizo el dibujo de la foto|~quien ha dibujado el retrato|~es el de la foto|~quien hizo la ilustracion|~quien dibujo la foto',
	);
	Q(
		T(
			'Pallarés, with the stress at the end. The double L sounds like the y in yes: pa-ya-RES. David, in Spanish, is da-VID.',
			'Pallarés, con la fuerza al final: pa-lla-RÉS. Y David, a la española.',
			N('where does the name SirAllap come from?||¿de dónde viene SirAllap?', 'where is he from?||¿de dónde es?'),
			{ go: [by.about] },
		),
		'how do i say his name|how do you pronounce his name|how is pallares pronounced|how do i pronounce his surname|~como se pronuncia su nombre|~como se dice su apellido|~como se pronuncia pallares',
	);
	Q(
		T(
			'Read it backwards. Pallarés gives you seraLLap, and SirAllap is the same joke with a title on it.',
			'Léelo al revés. Pallarés da seraLLap, y SirAllap es la misma broma con título nobiliario.',
			N('open his github||abre su github', 'how do I say his name?||¿cómo se pronuncia su nombre?'),
		),
		'where does the name serallap come from|what does sirallap mean|why is he called sirallap|why serallap|what is serallap|his username|his nickname|why sir|~de donde viene serallap|~que significa sirallap|~por que se llama sirallap|~su apodo|~que es serallap',
	);
	Q(
		X1(
			"I can't promise his first month. I can show you how he starts: at TRIGO he analysed the requirements, refactored what was already there and added new features, all on his own.",
			'No puedo prometerte su primer mes. Sí puedo enseñarte cómo empieza: en TRIGO analizaba los requisitos, refactorizaba lo que ya había y añadía lo nuevo, todo él solo.',
			N('what did he do at TRIGO?||¿qué hizo en TRIGO?', 'what should I ask him in an interview?||¿qué le pregunto en una entrevista?'),
			{ go: [by.trigo], src: 'cv' },
		),
		'what would he do in the first month|what could he build for us in the first month|how fast would he be productive|how long to get up to speed|first ninety days|how quickly would he ramp up|onboarding time|~que haria el primer mes|~cuanto tardaria en ser productivo|~sus primeros noventa dias|~cuanto tarda en arrancar',
	);
	Q(
		T(
			'No. At TRIGO he was the only developer for 1 year and 4 months, from the requirements to the last feature, with weekly updates to the IT department. And his own projects have no boss at all.',
			'No. En TRIGO fue el único desarrollador durante 1 año y 4 meses, de los requisitos a la última función, y una vez por semana informaba al departamento de IT. Y sus proyectos no tienen jefe.',
			N('what did he do at TRIGO?||¿qué hizo en TRIGO?', 'has he worked remotely?||¿ha trabajado en remoto?'),
			{ go: [by.trigo], src: 'cv' },
		),
		'does he need hand holding|can he work on his own|is he autonomous|is he independent|does he need supervision|can he work without supervision|is he self sufficient|does he need micromanaging|can he own a project|~necesita supervision|~sabe trabajar solo|~es autonomo trabajando|~hay que estar encima de el|~es independiente',
	);
	Q(
		() => late.SAME('can he talk to clients'),
		'how does he deal with non technical people|can he explain things to non technical people|does he communicate well|is he good with clients|can he talk to stakeholders|~que tal trabaja con gente no tecnica|~sabe explicar cosas a gente no tecnica|~se comunica bien|~trata bien con clientes|~como se lleva con gente que no es tecnica',
	);
	Q(
		X1(
			"He hasn't told me his views on that. His desk gives a hint: a dark Linux setup driven from the keyboard. This page was dark first; the light version came later.",
			'No me ha dicho qué prefiere. Su mesa da una pista: Linux en oscuro, manejado con el teclado. Esta página nació oscura; la versión clara vino después.',
			N('what editor does he use?||¿qué editor usa?', 'show the keyboard||enseña el teclado'),
		),
		'does he prefer light or dark mode|light or dark mode|dark mode or light mode|~modo claro u oscuro|~prefiere modo oscuro',
	);
	Q(
		X1(
			"He hasn't said, and I know better than to guess in that war.",
			'No lo ha dicho, y en esa guerra no me meto.',
			N('vim or emacs?||¿vim o emacs?', 'what does he care about?||¿qué le importa?'),
		),
		'does he prefer tabs or spaces|tabs or spaces|~tabuladores o espacios|~tabs o espacios',
	);
	Q(
		T(
			'Skip my speech and look at three things: the cover of Alavera, the code of agentglass and what he did alone at TRIGO. If none of them speaks to you, he is probably not your person.',
			'Sáltate mi discurso y mira tres cosas: la portada de Alavera, el código de agentglass y lo que hizo él solo en TRIGO. Si ninguna te dice nada, seguramente no es tu persona.',
			N('open the agentglass code||abre el código de agentglass', 'what did he do at TRIGO?||¿qué hizo en TRIGO?'),
			{ chips: ['alavera', 'agentglass', 'trigo'].map(i => by[i]).filter(Boolean) },
		),
		'i only have one minute|i am in a hurry|what should i look at first|just show me the best bits|three things i should see|too much text|too long|~tengo un minuto|~tengo prisa|~que miro primero|~demasiado texto|~muy largo|~lo mas importante',
	);
	Q(
		() => late.SAME('and why that one2'),
		'why those two|why are those the best|why does he put those first|why is that the best one|~por que esos dos|~por que esos primero|~por que es el mejor',
	);
	Q(
		T(
			'Because one is the tool he opens every day and the other is, in his words, his most ambitious project. That order is his, not mine.',
			'Porque uno es la herramienta que abre cada día y el otro es, según él, su proyecto más ambicioso. El orden es suyo, no mío.',
			N('open agentglass||abre agentglass', 'how does Alavera work?||¿cómo funciona Alavera?'),
			{ chips: [by.agentglass, by.alavera] },
		),
		'and why that one2',
	);
	Q(
		T(
			'Not that I know of. Smith.ai is his job and the rest are his own projects, made outside work.',
			'Que yo sepa, no. Smith.ai es su trabajo y lo demás son proyectos suyos, hechos fuera.',
			N('what does he do now?||¿qué hace ahora?', 'which projects are open source?||¿tiene código abierto?'),
			{ src: 'none' },
		),
		'does he have his own company|does he have a startup|is he a founder|does he run a business|does he sell his projects|does he make money with his projects|~tiene empresa propia|~es emprendedor|~gana dinero con sus proyectos|~vive de sus proyectos',
	);
	Q(
		X1(
			"I don't know, and it is fair to ask him. What the notes show: he had a job for every one of those months, and the public projects are the ones he uses himself.",
			'No lo sé, y es justo preguntárselo. Lo que enseñan las notas: tuvo trabajo todos esos meses, y los proyectos públicos son los que él mismo usa.',
			N('which project is he proudest of?||¿de qué proyecto está más orgulloso?', 'how do I contact him?||¿cómo le contacto?'),
		),
		'when does he have time for all this|how does he find the time|does he sleep|how many hours does he work|does he work weekends|will side projects distract him|will he focus on the job with so many projects|~de donde saca el tiempo|~duerme|~cuantas horas trabaja|~trabaja los fines de semana|~no le distraen tantos proyectos',
	);
	Q(
		T(
			"Then you know more than I do about what you need. Tell me the three things you can't live without and I'll say which he has.",
			'Entonces sabes mejor que yo lo que necesitas. Dime las tres cosas imprescindibles y te digo cuáles tiene.',
			N('match a job offer||analiza una oferta', 'how many years of experience?||¿cuántos años de experiencia?'),
		),
		'we have other candidates|i have ten other candidates|he is competing with others|i am comparing candidates|how does he compare to others|~tenemos mas candidatos|~hay otros candidatos|~como se compara con otros',
	);
	Q(
		X1(
			"I'd only be flattering you. Tell me your stack or paste the offer and I can be useful.",
			'Te haría la pelota. Dime tu stack o pega la oferta y así te sirvo de algo.',
			N('match a job offer||analiza una oferta', 'what are you like?||¿cómo eres tú?'),
		),
		'would he like working for us|would he like my company|would he enjoy it here|is my company a good fit for him|~le gustaria trabajar con nosotros|~le gustaria mi empresa|~encajaria en mi empresa',
	);
	Q(
		T(
			'A software engineer. If you want one label more: full-stack, backend first.',
			'Ingeniero de software. Si quieres una etiqueta más: full-stack, primero backend.',
			N('backend or frontend?||¿backend o frontend?', 'is he senior?||¿es senior?'),
		),
		'what do i call him|what is his job title|what should i put as his title|his professional title|~cual es su titulo profesional|~que puesto pongo',
	);
	Q(
		X1(
			"He hasn't told me about failures, and I won't invent one to look humble. Ask him; it is a better answer from a person.",
			'No me ha contado ningún fracaso, y no me voy a inventar uno para quedar bien. Pregúntaselo: lo contesta mejor una persona.',
			N('what are his weak points?||¿cuáles son sus puntos débiles?', 'what should I ask him in an interview?||¿qué le pregunto en una entrevista?'),
		),
		'what was his biggest mistake|has he ever failed|tell me about a failure|what did he learn from a mistake|a time he messed up|his worst project|which project is the worst|~cual fue su mayor error|~ha fracasado alguna vez|~su peor proyecto|~una vez que la lio',
	);
	Q(
		X1(
			"He hasn't said. The pattern in the dates: every job so far has ended with the next one already starting.",
			'No lo ha dicho. Lo que se ve en las fechas: cada trabajo ha terminado con el siguiente ya empezando.',
			N('why did he leave TRIGO?||¿por qué dejó TRIGO?', 'how do I contact him?||¿cómo le contacto?'),
			{ go: [by.smith] },
		),
		'how long will he stay|will he leave in a year|is he a flight risk|does he change jobs a lot|will he stay long term|~se quedara mucho tiempo|~se ira en un ano|~cambia mucho de trabajo',
	);
	Q(
		X1(
			"My notes have nothing on that, and it isn't something a cursor should discuss. His work I can talk about all day.",
			'Mis notas no tienen nada de eso, y no es tema para un cursor. De su trabajo hablo todo el día.',
			W,
		),
		'what are his politics|who does he vote for|is he religious|does he believe in god|what does he think about the war|~a quien vota|~es religioso|~cree en dios|~que piensa de la politica',
	);
	Q(
		T(
			"The same thing you can: a page that moves. The letters are real 3D, the covers draw themselves, and I walk around with nobody driving. You can also drag me: I'll show you how I read it.",
			'Lo mismo que tú: una página que se mueve. Las letras son 3D de verdad, las portadas se dibujan solas y yo paseo sin que nadie me lleve. También puedes arrastrarme y te enseño cómo la leo.',
			N('how was this site made?||¿cómo está hecha esta web?', 'do a flip||haz una voltereta'),
		),
		'what do you see|what can you see|can you see the page|how do you see this page|can you see me|~que ves|~puedes ver la pagina|~me ves|~que estas viendo',
	);
	Q(
		T(
			'No camera, no tracking of who you are. What you type is read here, in your tab, and forgotten when you close it.',
			'Ni cámara ni nada que te identifique. Lo que escribes se lee aquí, en tu pestaña, y se olvida al cerrarla.',
			ME,
		),
		'do you save what i type|do you store my messages|does david read this chat|are you recording me|is this chat private|who can see what i write|will he know i was here|~guardas lo que escribo|~david lee este chat|~este chat es privado|~quien ve lo que escribo|~me estas grabando',
	);
	Q(
		T(
			'I sleep in the text field, eat crumbs from PawCook and get dizzy when you throw me. No salary. Good views.',
			'Duermo en el campo de texto, como migas de PawCook y me mareo si me lanzas. Sin sueldo. Buenas vistas.',
			N('what do you see?||¿qué ves?', 'do a flip||haz una voltereta'),
		),
		'what do you do all day|are you happy|do you like your job|are you bored|do you sleep|do you eat|what do you eat|are you tired|do you have friends|are you alive|~que haces todo el dia|~eres feliz|~te gusta tu trabajo|~te aburres|~duermes|~comes algo|~estas vivo|~tienes amigos',
	);
	Q(
		T(
			'Nobody named me. David calls me his agent. I answer to anything that ends in a blink.',
			'Nadie me ha puesto nombre. David me llama su agente. Yo respondo a todo lo que acabe en parpadeo.',
			ME,
		),
		'what is your name|do you have a name|what do i call you|who are you|~como te llamas|~tienes nombre|~cual es tu nombre|~quien eres tu',
	);
	Q(
		T(
			"I'd rather show you. Ask for a skill and I'll open the job where he used it, or paste an offer and I'll mark it like homework.",
			'Prefiero enseñártelo. Pregunta por una tecnología y te abro el trabajo donde la usó, o pega una oferta y te la corrijo como un examen.',
			N('has he used Django?||¿ha usado Django?', 'match a job offer||analiza una oferta'),
		),
		'what makes you useful|why should i talk to you|what are you for|give me an example of what you can do|what can i ask|i do not know what to ask|suggest a question|~para que sirves|~que te puedo preguntar|~no se que preguntar|~dame un ejemplo de lo que haces',
	);
	Q(
		T(
			"Ask where he'd draw the line in agentglass: what should an agent do alone, and what should always wait for a person? He has had to answer that in code.",
			'Pregúntale dónde pondría el límite en agentglass: qué puede hacer un agente solo y qué debe esperar siempre a una persona. Eso ha tenido que contestarlo con código.',
			N('what else should I ask him?||¿qué más le pregunto?', 'how does agentglass work?||¿cómo funciona agentglass?'),
			{ go: [by.agentglass] },
		),
		'what is a good question for him|one good interview question|a hard question to ask him|~una buena pregunta para el|~que le pregunto que sea dificil',
	);
	Q(
		X1(
			'There are no figures for that in my notes. It has its own GitHub page, where the stars and downloads are counted by someone more neutral than me.',
			'Mis notas no tienen cifras de eso. En GitHub están las estrellas y las descargas, contadas por alguien más neutral que yo.',
			N('open his github||abre su github', 'which projects are open source?||¿tiene código abierto?'),
		),
		'how many stars does it have|how many downloads|how popular is it|is it popular|does anyone use it|how many users does it have|~cuantas estrellas tiene|~cuantas descargas|~es popular|~lo usa alguien|~cuantos usuarios tiene',
	);
	Q(
		() => ({
			go: [by.rumio],
			topic: by.rumio,
			src: 'cv',
			tell: L(
				"The map data lives in PostGIS, behind a Django API. The site is Next.js and the app is Expo. My notes stop there: they don't name the library that paints the map.",
				'Los datos del mapa viven en PostGIS, detrás de una API en Django. La web es Next.js y la app, Expo. Ahí se quedan mis notas: no dicen qué librería pinta el mapa.',
			),
			next: N('how does Rumio work?||¿cómo funciona Rumio?', 'open Rumio||abre Rumio'),
		}),
		'how did he make the map|what map library does rumio use|does it use google maps|what is the map made with|mapbox or leaflet|~con que hizo el mapa|~que libreria de mapas usa|~usa google maps|~como esta hecho el mapa',
	);
	Q(
		X1(
			'Not in my notes. The ones you can install or open today are agentglass, Fulla and PawCook. Fulla comes from GitHub, not from a store.',
			'En mis notas no consta. Las que puedes instalar o abrir hoy son agentglass, Fulla y PawCook. Fulla se descarga de GitHub, no de una tienda.',
			N('open PawCook||abre PawCook', 'open Fulla||abre Fulla'),
			{ chips: ['agentglass', 'fulla', 'pawcook'].map(i => by[i]) },
		),
		'is it on the app store|is the app on google play|can i download the app from the store|is it in the play store|~esta en la play store|~la app esta en la play store|~esta en la app store|~se puede descargar de la tienda',
	);
	Q(
		T(
			'Both, and in that order: he decides, they type, he checks. He says it on this page.',
			'Las dos cosas, y en ese orden: él decide, ellos escriben, él comprueba. Lo cuenta en esta página.',
			N(
				'does he understand the code the agents write?||¿entiende el código que escriben los agentes?',
				'how does agentglass work?||¿cómo funciona agentglass?',
			),
			{ go: [by.about] },
		),
		'does he write the code himself or does ai do it|did ai write all this|is he just a prompt engineer|is he a vibe coder|does he vibe code|could i just use ai instead of hiring him|~programa el o la ia|~es un vibe coder|~lo ha hecho todo con ia|~para que le contrato si hay ia',
	);
	Q(
		X1(
			"He hasn't left an opinion on that in my notes. What he does say is how he uses them: several at once, and nothing goes out without him checking it.",
			'No ha dejado una opinión sobre eso en mis notas. Lo que sí cuenta es cómo los usa: varios a la vez, y nada sale sin que lo revise.',
			N('how does he use AI?||¿cómo usa la IA?', 'what does he care about?||¿qué le importa?'),
			{ go: [by.about] },
		),
		'will ai replace developers|what does he think about ai|is ai going to take his job|is he worried about ai|the future of programming|~la ia va a quitar el trabajo a los programadores|~que opina de la ia|~le preocupa la ia|~el futuro de la programacion',
	);
	Q(
		X1(
			"That one isn't about David, and he's all I know: 32 notes, no encyclopaedia.",
			'Eso no va de David, y él es todo lo que sé: 32 notas y ninguna enciclopedia.',
			N('who is he?||¿quién es?', 'what can you do?||¿qué puedes hacer?'),
		),
		'who is elon musk|who is the president|what is the capital of france|who won the match|tell me the news|what do you think about bitcoin|who is messi|~quien es messi|~quien gano el partido|~cual es la capital de francia|~que opinas del bitcoin|~cuentame las noticias',
	);
	Q(
		T(
			'He says Vim motions have ruined every other editor for him, but these days agentglass has replaced his terminal.',
			'Dice que los movimientos de Vim le han estropeado todos los demás editores, aunque hoy agentglass ha sustituido a su terminal.',
			N('show the keyboard||enseña el teclado', 'why did he build agentglass?||¿por qué hizo agentglass?'),
		),
		'why does he like vim so much|why vim|~por que le gusta tanto vim|~por que vim',
	);
	Q(
		() => late.SAME('what does he look for in a code review'),
		'what annoys him in code|what does he hate in code|pet peeves|what is bad code for him|~que odia ver en el codigo|~que le molesta del codigo',
	);
	Q(
		X1(
			'No certificates listed. What he does list are two full-stack bootcamps, and everything else is learned by building.',
			'No aparece ningún certificado. Lo que sí pone son dos bootcamps full-stack; lo demás lo aprendió construyendo.',
			N('what did he study?||¿qué estudió?', 'which project is best?||¿cuál es el mejor proyecto?'),
		),
		'does he have any certifications|is he aws certified|any certificates|~tiene certificaciones|~tiene algun certificado',
	);
	Q(
		T(
			'Yes, his English is at a professional working level. This page is written in English too.',
			'Sí, su inglés es de nivel profesional, y esta página está escrita en inglés.',
			N('has he worked remotely?||¿ha trabajado en remoto?', 'what time zone is he in?||¿en qué zona horaria está?'),
			{ go: [by.smith] },
		),
		'is his english good enough for client calls|can he do meetings in english|can he handle calls in english|~podria hacer reuniones en ingles|~su ingles da para llamadas con clientes',
	);
}
