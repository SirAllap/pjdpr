import { by } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { BANK, N } from './basics.js';
import { gateMail } from '../plans/basics.js';
import { G } from '../../page/dom.js';

/* ---- many more ways to say the same things ---- */
{
	const K = s => BANK.findLast(x => ('|' + x[1] + '|').includes('|' + s + '|'));
	`who is he=give me a quick overview of his profile|introduce him|so who is this guy|tell me about david|who am i looking at|give me some background on him|what is his story|describe him in a few words|what is this person about|brief me on him|whose portfolio is this|what does this man do|~presentamelo|~hablame de el|~cuentame quien es|~a que se dedica|~de quien es esta web|~quien es este chico|~resumen de su perfil
what is his current job=where does he work now|what is he doing these days|what is his role at the moment|who does he work for|what is he up to at work|tell me about his present position|his latest position|what company is he at|is he employed right now|~en que curra|~donde trabaja ahora|~cual es su puesto actual|~en que empresa esta|~que hace en su trabajo de ahora
what does a normal day look like for him=a day in his life|how does his working day go|walk me through his day|what does he do all day|how does he spend his time at work|~como es un dia suyo|~como es su dia a dia|~que hace un dia normal
why should i hire him=what makes him a good candidate|give me one reason to hire him|what would he bring to my team|why him and not someone else|what is his value|sell him to me|what do we gain with him|what sets him apart|why would i pick him|is he worth an interview|what does he offer|~por que deberia contratarlo|~que nos aporta|~vendemelo|~por que el y no otro|~que gano contratandole|~merece la pena entrevistarle|~que lo hace especial
what are his weaknesses=where does he fall short|what does he need to improve|what is he not so good at|where would he struggle|what are the risks of hiring him|what should worry me|any concerns|what is he lacking|what is the catch with him|what are his blind spots|what would he have to learn|~en que flojea|~que le falta|~que tiene de malo|~donde cojea|~que pegas tiene|~que riesgo hay
what is he best at=what is his superpower|where does he shine|what is his speciality|what is he known for|what does he do better than others|his strong points|what are his main strengths|what is his forte|~en que destaca|~cual es su punto fuerte|~que se le da mejor|~en que es bueno|~su especialidad
is he more frontend or backend=does he prefer the server or the interface|which side of the stack is he on|is he a full stack developer|can he do both front and back|is he a real full stack|what kind of developer is he|~es mas de front o de back|~tira mas a backend|~hace de todo o solo una parte
how many years of experience does he have in total=how experienced is he|how long has he been working as a developer|when did he start his career|how long has he been in the industry|how much experience has he got|~cuanta experiencia tiene|~cuantos anos lleva programando|~cuanto lleva en esto|~desde cuando trabaja de esto
is he senior=what level is he|junior mid or senior|what seniority would you give him|is he mid level|could he take a senior role|would he qualify as a senior|~que nivel tiene|~es junior o senior|~da el nivel para senior
has he led a team=can he lead people|has he managed anyone|does he have leadership experience|has he been a tech lead|could he run a team|does he mentor juniors|~ha tenido gente a cargo|~sabe liderar|~ha llevado un equipo|~tiene dotes de lider
does he work well in a team=is he a team player|does he collaborate well|has he worked with other developers|how does he get on with colleagues|is he a lone wolf|can he work with others|~sabe trabajar en equipo|~se lleva bien con los companeros|~es un lobo solitario|~trabaja bien con otros
what is he like to work with=what is his personality|what kind of person is he|how is he as a colleague|is he nice|is he easy to work with|what is his working style|how does he communicate|what is his character like|~como es como persona|~como es trabajar con el|~es majo|~que tal es de companero|~como se comunica
what does he care about=what are his values|what matters to him at work|what does he believe in|his philosophy|what is important to him|what are his principles|~que le importa|~que valora|~cual es su filosofia|~en que cree
how did he get into tech=how did he become a developer|what did he do before coding|how did he end up in programming|why did he switch careers|what is his career change story|was he always a programmer|how did he go from recruiting to code|~como acabo programando|~que hacia antes|~como empezo en esto|~por que cambio de profesion|~siempre fue programador
what did he study=what is his education|where did he learn to code|what training does he have|what is his academic background|which bootcamps did he do|~que ha estudiado|~donde aprendio|~que formacion tiene|~es autodidacta|~que estudios tiene
are there gaps in his cv=was he ever unemployed|any breaks in his career|has he had time off between jobs|is there any hole in his timeline|~tiene huecos en el cv|~ha estado parado|~tiene lagunas en el curriculum
what is his longest job=where did he stay the longest|which job lasted the most|how long does he usually stay in a company|~donde duro mas|~cual es el trabajo que mas le duro|~cuanto suele durar en una empresa
is he available=is he interested in new opportunities|would he move for the right offer|is he actively looking|can i steal him|is he taken|how soon could he start|when can he join us|is he free next month|would he listen to an offer|could i tempt him|~esta buscando trabajo|~esta libre|~cuando podria incorporarse|~aceptaria una oferta|~se plantea cambiar|~podria empezar pronto|~le interesaria cambiar de empresa
what salary does he want=how much does he cost|what is his rate|what are his salary expectations|how much would i have to pay him|is he expensive|what is his price|how much does he ask for|what is his day rate|~cuanto cobra|~cuanto pide|~que sueldo quiere|~es caro|~cuanto me costaria|~que tarifa tiene|~cuales son sus expectativas salariales
would he relocate=would he move to another country|is he willing to move|can he come to the office in london|would he live abroad|is he tied to seville|~se mudaria|~se iria a otro pais|~cambiaria de ciudad|~vendria a la oficina
where does he live=where is he based|which city is he in|what country is he from|is he in spain|what is his location|~donde vive|~de donde es|~en que ciudad esta|~desde donde trabaja
what is his timezone=when is he online|would he overlap with new york|does he work european hours|what hours does he keep|~que horario hace|~que hora es alli|~en que franja horaria esta
does he work remotely=is he fully remote|can he work from anywhere|does he prefer remote or office|has he done remote work before|is he ok with hybrid|~trabaja en remoto|~teletrabaja|~prefiere remoto u oficina|~acepta hibrido
what languages does he speak=does he speak french|does he speak german|how many languages does he know to talk|does he speak catalan|what is his mother tongue|~que idiomas habla|~habla frances|~sabe idiomas|~habla catalan
how do i contact him=what is the best way to reach him|how can i write to him|give me his email|i would like to get in touch|how do i get hold of him|where can i message him|i want to speak with him|how do i book him|what is his email address|~como le escribo|~como hablo con el|~quiero hablar con el|~pasame su correo|~como contacto|~donde le escribo|~me das su email
show me his cv=can i download his resume|send me the pdf|where is his resume|i need his curriculum|do you have a pdf|~pasame el cv|~quiero ver su curriculum|~donde descargo el cv|~tienes su cv en pdf
check if he fits my job=here is my job description|is he a match for our role|would he fit this position|compare him with my vacancy|can i paste a job offer|does he meet our requirements|~encaja en mi oferta|~mira si cuadra con este puesto|~puedo pegarte una oferta|~cumple los requisitos
give me a tour=show me around|walk me through the page|guide me|where should i start|give me the short version of this site|take me through it|~ensename la web|~hazme una visita guiada|~por donde empiezo|~dame una vuelta
which project is the best=what should i look at first|which one is most impressive|what is his best work|show me the best thing he has made|which project are you most proud of|what is the highlight|which one would you show a cto|~cual es el mejor|~que proyecto miro primero|~ensename lo mejor|~cual mola mas|~de cual esta mas orgulloso
what is his most ambitious project=what is the biggest thing he has built|the hardest project|the most complicated thing he has shipped|the most complex system he worked on|what is the largest codebase he has written|~lo mas grande que ha hecho|~su proyecto mas complicado|~lo mas dificil que ha construido
does he write tests=does he test his code|is he into testing|what about unit tests|does he do tdd|how does he make sure nothing breaks|~hace tests|~prueba su codigo|~escribe pruebas|~como se asegura de que no se rompa nada
does he review code=does he do code reviews|is he a good reviewer|does he read other people's code|~revisa codigo|~hace code review|~revisa el trabajo de otros
does he know about artificial intelligence=does he have ai experience|has he worked with llms|can he build agents|does he know prompt engineering|has he built anything with ai|is he an ai engineer|~sabe de inteligencia artificial|~ha trabajado con ia|~sabe montar agentes|~tiene experiencia con llms
what databases does he know=is he good at sql|has he designed databases|which database does he prefer|can he model data|does he know postgres well|~que bases de datos maneja|~sabe sql|~ha disenado bases de datos
devops experience=can he deploy things|does he know servers|has he worked with the cloud|can he set up ci|does he handle infrastructure|has he deployed to production|~sabe de servidores|~sabe desplegar|~tiene experiencia en la nube|~sabe de devops
what programming languages does he know=what does he code in|which languages is he fluent in for code|what is his main language|what is his tech stack|what technologies does he use|what tools does he master|~en que programa|~que lenguajes usa|~cual es su stack|~que tecnologias domina
has he built mobile apps=can he make an app for iphone|does he do android|has he published an app|can he build a mobile app|~ha hecho apps moviles|~sabe hacer apps|~tiene alguna app en el movil
what are his hobbies=what does he do for fun|what does he do outside work|what is he into|does he play sports|what does he do on weekends|~que hace en su tiempo libre|~que le gusta hacer|~tiene hobbies|~que hace los fines de semana
who is the dog in the picture=is that his dog|why is there a dog|what is the name of the dog|tell me about the dog|is that a real dog|~como se llama el perro|~de quien es el perro|~por que hay un perro|~y ese perro
does he have references=can someone vouch for him|has anybody recommended him|what do people say about him|do you have testimonials|~tiene referencias|~quien habla bien de el|~tiene recomendaciones
what should i ask him in an interview=give me interview questions|what would you ask him|how do i test him|what is a good question for him|~que le pregunto en la entrevista|~dame preguntas para la entrevista|~como le pongo a prueba
how was this website made=what is this site built with|did he code this page|which framework is this site|how are the letters done|what is behind this page|how did he make the 3d|~como esta hecha la web|~con que esta hecha esta pagina|~como ha hecho las letras|~que tecnologia usa esta web
how do you work=are you a chatbot|are you chatgpt|is there a real ai behind you|how do you know the answers|what are you made of|how do you decide what to show me|are you an llm|are you scripted|~como funcionas|~eres una ia|~como sabes las respuestas|~eres un bot|~quien contesta aqui|~como decides que ensenarme
what can you do=what can i ask you|help|how can you help me|what are you for|give me some ideas of what to ask|what are your commands|~que puedes hacer|~que te puedo preguntar|~en que me ayudas|~para que sirves|~ayuda
what do you not know=what can you not answer|where do your notes end|what are your limits|what is missing in your notes|~que no sabes|~cuales son tus limites|~que no puedes contestar
surprise me=show me something cool|do something funny|entertain me|i am bored|impress me|show me a trick|~sorprendeme|~haz algo gracioso|~me aburro|~ensename algo chulo
tell me something his cv does not say=tell me a fun fact|something curious about him|tell me a secret|what would surprise me about him|~cuentame algo curioso|~un dato curioso|~cuentame un secreto|~algo que no sepa nadie
does he contribute to open source=does he share his code|is his code public|has he sent pull requests to other projects|does he have public repositories|~tiene codigo abierto|~comparte su codigo|~contribuye a otros proyectos
how is his english=can he hold a conversation in english|does he write good english|what level of english does he have|could he talk to american clients|~que nivel de ingles tiene|~se defiende en ingles|~habla bien ingles
does he use ai to write his code=is this vibe coded|does he let the ai write everything|does he know how to code or does he just prompt|would he survive without ai|is he just prompting|~usa ia para programar|~el codigo lo escribe la ia|~sabe programar sin ia|~lo hace todo con chatgpt
did he go to university=does he have a degree|is he a computer science graduate|does he have a bachelor|~tiene carrera|~fue a la universidad|~es ingeniero titulado|~tiene titulo
can i see his code=where is his github|show me some code|is there a repository i can read|let me see how he codes|~donde veo su codigo|~ensename codigo suyo|~tiene github|~pasame su github
convince me=i am not convinced|i am still not sure about him|why should i believe you|give me proof|~convenceme|~no me convence|~no lo veo claro|~demuestramelo
a hard problem he solved=tell me about a technical challenge|what difficult bug did he fix|an example of a problem he solved|what is something hard he figured out|~un reto tecnico que haya resuelto|~cuentame un problema dificil que resolvio
do you save what i type=is this chat private|who reads this|are you recording me|do you send my messages anywhere|do you use cookies|~guardas lo que escribo|~quien lee esto|~es privado este chat|~me estas grabando
what is your name=how should i call you|do you have a name|what do they call you|~como te llamas|~tienes nombre
prove it=can i check that|where is the evidence|says who|show me the proof|~demuestralo|~como lo compruebo|~quien lo dice`
		.split('\n')
		.forEach(l => {
			const [a, b] = l.split('=');
			const e = K(a);
			if (e) BANK.push([e[0], b]);
			else console.warn('bank5', a);
		});
	const Q = (en, es_, nx, s, o = {}) =>
		BANK.push([
			() => ({
				k: 'b5',
				keep: 1,
				topic: undefined,
				tell: L(en, es_),
				next: nx || N('which project is best?||¿cuál es el mejor proyecto?', 'match a job offer||analiza una oferta'),
				...(typeof o === 'function' ? o() : o),
			}),
			s,
		]);
	Q(
		'Backend or full-stack with Python and Django, or React on the front. Better still if there is some AI in the product: he integrates LLMs at work and builds tools for coding agents on his own.',
		'Backend o full-stack con Python y Django, o React por delante. Mejor todavía si el producto lleva algo de IA: en el trabajo integra LLM y por su cuenta hace herramientas para agentes de código.',
		N('and which ones would not?||¿y cuáles no?', 'match a job offer||analiza una oferta'),
		'what kind of roles would suit him|what job is right for him|which position would fit him best|what role is he looking for|what would be his ideal job|what kind of company suits him|where would he be happiest|~que puesto le va|~para que puesto sirve|~que trabajo le pega|~cual seria su trabajo ideal|~en que rol encaja',
		{ src: 'cv' },
	);
	Q(
		"A pure Kubernetes or data-science seat, a job that needs ten years on paper, or one with a team to manage from day one. I'd rather tell you now than in the third interview.",
		'Un puesto puro de Kubernetes o de ciencia de datos, uno que pida diez años en el papel, o uno con equipo a cargo desde el primer día. Mejor decírtelo ahora que en la tercera entrevista.',
		N('what are his weak points?||¿cuáles son sus puntos débiles?', 'match a job offer||analiza una oferta'),
		'which roles would not suit him|and which ones wouldn not|and which ones would not|what job would be wrong for him|what should i not hire him for|what would he be bad at|~que puesto no le va|~y cuales no|~para que no sirve|~para que no deberia contratarle',
		{ src: 'cv' },
	);
	Q(
		'Yes, and my notes have him saying he likes it: starting from scratch as much as making something existing more reliable. Most of the projects on this page are exactly that: things he started himself.',
		'Sí, y en mis notas dice que le gusta: tanto empezar de cero como hacer más fiable algo que ya existe. Casi todos los proyectos de esta página son eso: cosas que ha empezado él.',
		N('what is Alavera?||¿qué es Alavera?', 'can he work with legacy code?||¿puede con código heredado?'),
		'can he start a project from scratch|can he build something from zero|has he created products from nothing|does he like greenfield projects|can he build an mvp|could he build my idea|~sabe empezar un proyecto de cero|~puede montar algo desde cero|~podria hacer mi idea',
		() => ({ src: 'cv', chips: [by.alavera, by.rumio, by.fulla] }),
	);
	Q(
		"Fair worry. Ask him about it early, before you both spend three interviews. If it helps, paste the offer and I'll mark what fits and what doesn't.",
		'Normal. Pregúntaselo pronto, antes de gastar tres entrevistas. Si te sirve, pega la oferta y te marco qué encaja y qué no.',
		N('match a job offer||analiza una oferta', 'what should I ask him in an interview?||¿qué le pregunto en una entrevista?'),
		'that worries me|that concerns me|that is a red flag|not sure i like that|that is a problem for us|that is not good|~eso me preocupa|~eso no me gusta|~mala senal|~eso es un problema|~no me hace gracia',
		() => ({ gate: gateMail('A question', 'Una pregunta') }),
	);
	Q(
		'In his words, starting from scratch as much as making something existing more reliable. And code that still makes sense six months later.',
		'Según él, empezar de cero tanto como hacer más fiable algo que ya existe. Y el código que se sigue entendiendo a los seis meses.',
		N('what does he care about?||¿qué le importa?', 'which project is best?||¿cuál es el mejor proyecto?'),
		'what does he like most about programming|what does he enjoy about coding|what is his favourite part of the job|what part of the work does he like|~que es lo que mas le gusta de programar|~que le gusta de su trabajo|~que parte disfruta mas',
		{ src: 'cv' },
	);
	Q(
		"My notes don't put a date on it, but the repository does, commit by commit.",
		'Mis notas no le ponen fecha, pero el repositorio sí, commit a commit.',
		N('how was this site made?||¿cómo está hecha esta web?', 'his github?||¿su github?'),
		'how old is this website|when was this site made|how long did this site take|how long did this portfolio take|when did he launch this page|~cuando hizo esta web|~cuanto tardo en hacer la web|~de cuando es esta pagina',
		{ src: 'none', gate: ['github.com/SirAllap/pjdpr', G + 'pjdpr'] },
	);
	Q(
		"Nothing in my notes about any of them making money. The public ones are free, and Alavera and Vecinal aren't out yet.",
		'En mis notas ninguno gana dinero. Los públicos son gratis, y Alavera y Vecinal todavía no han salido.',
		N('which projects are open source?||¿qué proyectos son open source?', 'what is Vecinal?||¿qué es Vecinal?'),
		'does it make money|do his projects make money|how does it make money|is it profitable|does he earn anything from them|what is the business model|does he sell any of these|~gana dinero con esto|~ganan dinero sus proyectos|~es rentable|~como gana dinero|~cual es el modelo de negocio|~vende alguno',
		{ src: 'none' },
	);
	Q(
		"They're tens of thousands of particles. Drag a finger through them, tap for a splash, or press and hold to pull them in. They also vote: ask a yes-or-no question and see which ones light up.",
		'Son decenas de miles de partículas. Pasa el dedo y se apartan, toca y salpican, o mantén pulsado y se te vienen encima. Y votan: haz una pregunta de sí o no y mira cuáles se encienden.',
		N('write my name up there||escribe mi nombre ahí arriba', 'how was this site made?||¿cómo está hecha esta web?'),
		'what happens if i touch the letters|what do the letters do|why do the letters drip|why do they drip|why is the logo liquid|why is the logo melting|~por que gotean las letras|~por que el logo es liquido|~por que se derrite el logo|can i play with the letters|are the letters interactive|why do the letters light up|where does the light come from|~que pasa si toco las letras|~que hacen las letras|~se puede jugar con las letras|~por que se encienden las letras|~de donde sale la luz',
	);
	Q(
		'Tap a key rather than the case: letters light up, and holding a thumb key changes the layer. The six buttons above it do the same. If nothing moves, your device may be asking for less motion.',
		'Toca una tecla, no la carcasa: las letras se encienden, y las teclas del pulgar cambian de capa. Los seis botones de arriba hacen lo mismo. Si no se mueve nada, puede que tu dispositivo pida menos movimiento.',
		N('show the arrows layer||enseña la capa de flechas', 'show the symbols layer||enseña la capa de símbolos'),
		'i clicked on the keyboard and nothing happened|the keyboard does not work|how do i use the keyboard on the page|what do i do with the keyboard|the keys do nothing|~el teclado no hace nada|~como uso el teclado|~he tocado el teclado y no pasa nada|~no funciona el teclado',
		() => ({ go: [by.keyboard] }),
	);
	Q(
		'That switch is in your device: turn on “reduce motion” and this page stands still, me included.',
		'Ese interruptor está en tu dispositivo: activa «reducir movimiento» y esta página se queda quieta, y yo también.',
		N('is this site accessible?||¿es accesible esta web?', 'give me the tour||hazme un tour'),
		'can you turn off the animations|stop the animations|too much movement|this makes me dizzy|can you stop moving|the animations are distracting|~quita las animaciones|~se mueve mucho|~me mareo|~para las animaciones|~puedes estarte quieto',
	);
	Q(
		"English and Spanish, that's my whole range. Catalan I can only admire.",
		'Español e inglés, no doy para más. El catalán solo puedo admirarlo.',
		N('what languages does he speak?||¿qué idiomas habla?', 'who is he?||¿quién es?'),
		'do you speak catalan|do you speak french|do you speak german|what languages do you speak|can i write to you in italian|~hablas catalan|~hablas frances|~que idiomas hablas|~puedo hablarte en otro idioma',
	);
	Q(
		"Then let me save you the rest of it: he builds backends in Python, works full-stack at Smith.ai, and made a desktop app for coding agents. Email's at the bottom if that changes your mind.",
		'Pues te ahorro el resto: hace backends en Python, trabaja de full-stack en Smith.ai y se ha hecho una app de escritorio para agentes de código. El correo está abajo, por si cambias de idea.',
		N('which project should I open first if I have one minute?||¿qué proyecto abro primero si tengo un minuto?', 'do a flip||haz una voltereta'),
		'what a waste of time|this is boring|this is useless|i do not have time for this|this is stupid|this site is terrible|i hate this website|~que perdida de tiempo|~menuda tonteria|~que aburrido|~no tengo tiempo para esto|~esto no sirve|~vaya mierda de web',
		{ src: 'cv' },
	);
	Q(
		"Could be. My notes are short and I'm a cursor. Tell me which part, or check it on his LinkedIn. If I'm wrong, David will want to know.",
		'Puede ser. Mis notas son cortas y yo soy un cursor. Dime qué parte, o míralo en su LinkedIn. Si me equivoco, David querrá saberlo.',
		N('his linkedin?||¿su linkedin?', 'how do I contact him?||¿cómo le contacto?'),
		'you are wrong about that|you are wrong|that is not true|that is incorrect|you made a mistake|that is false|i do not think so|you are lying|~te equivocas|~eso no es verdad|~eso es mentira|~estas mintiendo|~eso no es asi|~eso esta mal',
	);
	Q(
		'Fulla draws your month as a vessel: money comes in and it fills, you spend and it drops. The name is a Norse goddess of plenty, and it means “full”.',
		'Fulla dibuja tu mes como una vasija: entra dinero y se llena, gastas y baja. El nombre es de una diosa nórdica de la abundancia y significa «lleno».',
		N('what else can Fulla do?||¿qué más hace Fulla?', 'surprise me||sorpréndeme'),
		'what is the vessel about|tell me about the jar|what is the golden circle|~cuentame lo de la vasija|~que es la vasija|~que es ese circulo dorado|~lo del jarron',
		() => ({ go: [by.fulla], topic: by.fulla }),
	);
	Q(
		"Rumio does that: it takes the forecast for the day you plan and picks the best hour to set off. My notes don't give the formula.",
		'Eso lo hace Rumio: mira la previsión del día que planeas y elige la mejor hora para salir. La fórmula no viene en mis notas.',
		N('how does Rumio work?||¿cómo funciona Rumio?', 'what else can Rumio do?||¿qué más hace Rumio?'),
		'how does the route thing calculate the best hour|how does it know the best time to go out|the hiking app|the route app|tell me about the map project|the one with the maps|the gps one|~la de las rutas|~la app de senderismo|~como sabe la mejor hora para salir|~el de los mapas',
		() => ({ go: [by.rumio], topic: by.rumio }),
	);
	Q(
		"Tests, mostly: 226 suites run in Alavera's CI, Rumio is checked on every pull request, and Alavera's rules are kept apart from the web code. The public repositories let you check without me.",
		'Sobre todo pruebas: en Alavera corren 226 baterías en CI, Rumio se comprueba en cada pull request y las reglas de Alavera van aparte del código web. En los repositorios públicos lo compruebas sin mí.',
		N('does he write tests?||¿escribe tests?', 'his github?||¿su github?'),
		'he says solid under the hood prove it|what does solid under the hood mean|how is his code solid|is his code any good|show me that his code is solid|~que significa solido por dentro|~es bueno su codigo|~su codigo es limpio|~como se que su codigo es solido',
		() => ({ src: 'cv', chips: [by.alavera, by.rumio] }),
	);
	Q(
		'Smith.ai answers calls for businesses around the clock, with AI agents and live receptionists. David is a full-stack engineer on its SaaS platform.',
		'Smith.ai atiende llamadas de empresas a todas horas, con agentes de IA y recepcionistas de verdad. David es ingeniero full-stack en su plataforma SaaS.',
		N('what does he do there?||¿qué hace allí?', 'and before that?||¿y antes de eso?'),
		'what does smith do exactly|what does the company do|what is smith ai about|what is their product|~que hace smith exactamente|~a que se dedica smith|~que es smith|~que hace esa empresa',
		() => ({ go: [by.smith], topic: by.smith, src: 'cv' }),
	);
	Q(
		"I can start the email, but not put words in his mouth. Tell me the company and he'll write his own.",
		'Puedo empezar el correo, pero no hablar por él. Dile qué empresa es y te escribirá la suya.',
		N('match a job offer||analiza una oferta', 'open the cv||abre el cv'),
		'can you write me a cover letter from him|write a cover letter|make me a motivation letter|~escribeme una carta de presentacion|~haz una carta de motivacion',
		() => ({ gate: gateMail('A cover letter', 'Una carta de presentación') }),
	);
	Q(
		"That's agentglass: the ball is you, and what turns around it is everything it keeps in one window: terminals, diffs, pull requests, approvals. “Nothing to alt-tab to” means you never leave it.",
		'Es agentglass: la bola eres tú y lo que gira alrededor es todo lo que junta en una ventana: terminales, diffs, pull requests, permisos. «Nothing to alt-tab to» quiere decir que no tienes que cambiar de ventana.',
		N('what can agentglass do?||¿qué puede hacer agentglass?', 'open agentglass||abre agentglass'),
		'what is the thing with the purple orb|what is the purple ball|what is that sphere|why does it say alt tab|what does nothing to alt tab to mean|what does alt tab mean|~que es la bola morada|~que es esa esfera|~que significa alt tab',
		() => ({ go: [by.agentglass], topic: by.agentglass }),
	);
	Q(
		'Solfa: YouTube Music in the bar of his Linux desktop, run from the keyboard. Before that, in class, he and two others built PeekBeats.',
		'Solfa: YouTube Music en la barra de su escritorio Linux, manejado desde el teclado. Antes, en clase, hizo PeekBeats con dos compañeros.',
		N('how does Solfa work?||¿cómo funciona Solfa?', 'what is PeekBeats?||¿qué es PeekBeats?'),
		'what is that music thing|the music player|the one with the record|the vinyl one|what is the record for|~lo de la musica|~el del disco|~el reproductor de musica',
		() => ({ go: [by.solfa], topic: by.solfa }),
	);
	Q(
		'The oddest? A plugin that puts the phase of the moon next to his fan controls. It lives in waybar-scripts-collection.',
		'¿Lo más raro? Un plugin que pone las fases de la luna al lado del control de los ventiladores. Está en waybar-scripts-collection.',
		N('show me his small tools||enséñame sus herramientas pequeñas', 'surprise me||sorpréndeme'),
		'what is the weirdest thing he built|the strangest project|something odd he made|his craziest project|~lo mas raro que ha hecho|~su proyecto mas loco|~algo raro que haya hecho',
		() => ({ go: [by.waybar], src: 'cv' }),
	);
	Q(
		"That's him in the drawing: beard, sunglasses, flower. For a photo, try his LinkedIn.",
		'Es el del dibujo: barba, gafas de sol, flor. Si buscas una foto, prueba en su LinkedIn.',
		N('who drew the portrait?||¿quién hizo el retrato?', 'who is Luna?||¿quién es Luna?'),
		'can i see his face|what does he look like|show me a photo of him|is there a picture of him|is that him in the drawing|~como es fisicamente|~quiero verle la cara|~hay una foto suya|~es el del dibujo|~ensename una foto de el',
		() => ({ go: [by.about] }),
	);
	Q(
		"At something else. ChatGPT talks about everything; he answers for what he ships. I'm the wrong one to ask, though: I'm a cursor with about thirty notes.",
		'En otra cosa. ChatGPT habla de todo; él responde de lo que entrega. Aunque no soy el más indicado: soy un cursor con unas treinta notas.',
		N('does he use AI to write his code?||¿usa IA para programar?', 'how do you work?||¿cómo funcionas?'),
		'is he better than chatgpt|why not use chatgpt instead of him|can ai replace him|will ai take his job|are you better than chatgpt|~es mejor que chatgpt|~por que no uso chatgpt y ya|~la ia le va a quitar el trabajo',
	);
	Q(
		'My notes show the setting, not the reaction: code reviews and pair programming at OXYGEN, and code reviews at Smith.ai now. Ask him about the last comment that changed his mind.',
		'Mis notas cuentan el contexto, no la reacción: revisiones de código y programación en pareja en OXYGEN, y ahora revisiones de código en Smith.ai. Pregúntale por el último comentario que le hizo cambiar de idea.',
		N('what is he like to work with?||¿cómo es trabajando?', 'what should I ask him in an interview?||¿qué le pregunto en una entrevista?'),
		'how does he react to criticism|does he take feedback well|can he handle criticism|is he stubborn|does he accept other opinions|~como reacciona a las criticas|~como lleva las criticas|~acepta criticas|~es cabezota|~encaja bien los comentarios',
		{ src: 'cv' },
	);
	Q(
		'What he says he cares about: code that still makes sense six months later, solid foundations, and the whole piece rather than one corner. Call it picky if you like. He also takes part in code reviews at Smith.ai.',
		'Lo que dice que le importa: código que se entienda a los seis meses, buenas bases y ver la pieza entera, no una esquina. Llámalo exigente. Además, en Smith.ai participa en las revisiones de código.',
		N('does he write tests?||¿escribe tests?', 'does he review code?||¿revisa código?'),
		'is he picky about code|is he a perfectionist|does he care about details|how demanding is he|is he strict|~es exigente|~es perfeccionista|~cuida los detalles|~es maniatico con el codigo',
		{ src: 'cv' },
	);
	Q(
		"My notes have dates, not speed. In dates: five developer jobs since 2023, one after another, and nine projects on this page. Whether that's fast, you decide.",
		'Mis notas tienen fechas, no velocidad. En fechas: desde 2023, trabajos de desarrollador uno tras otro, y nueve proyectos en esta página. Si eso es rápido, lo decides tú.',
		N('how long with Python?||¿cuánto tiempo con Python?', 'which project is best?||¿cuál es el mejor proyecto?'),
		'is he a fast worker|is he quick|does he deliver on time|is he productive|does he meet deadlines|how fast does he work|~trabaja rapido|~es rapido|~cumple los plazos|~es productivo|~entrega a tiempo',
		{ src: 'cv' },
	);
	Q(
		"GitHub knows that to the minute. I don't: my notes don't move by themselves.",
		'GitHub lo sabe al minuto. Yo no: mis notas no se mueven solas.',
		N('which projects are open source?||¿qué proyectos son open source?', 'what is he working on now?||¿en qué trabaja ahora?'),
		'when was his last commit|how active is he on github|does he commit every day|when did he last push code|is his github active|~cuando fue su ultimo commit|~es activo en github|~cuando subio codigo por ultima vez',
		{ src: 'none', gate: ['github.com/SirAllap', G.replace(/\/$/, '')] },
	);
	Q(
		'The notes I have point to yes: at Nextpyme he worked beside the CEO to turn what clients needed into software, he met his first client twice a week, and before coding he interviewed people for a living.',
		'Lo que tengo apunta a que sí: en Nextpyme trabajaba junto al CEO para convertir en software lo que pedían los clientes, con su primer cliente se reunía dos veces por semana y antes de programar entrevistaba a gente.',
		N('what is he like to work with?||¿cómo es trabajando?', 'how is his English?||¿qué tal su inglés?'),
		'is he good at communicating|is david good at communicating|does he have good communication skills|is he good with people|can he talk to clients|how are his people skills|is he shy|~se comunica bien|~tiene don de gentes|~sabe tratar con la gente|~es timido|~habla bien con clientes',
		{ src: 'cv' },
	);
	Q(
		'My notes are all his own words, so nobody else gets a vote in here. LinkedIn is where other people can.',
		'Mis notas son todas palabras suyas, así que aquí no opina nadie más. En LinkedIn sí pueden.',
		N('his linkedin?||¿su linkedin?', 'does he have references?||¿tiene referencias?'),
		'what do people think of him|what is his reputation|what do others say about him|~que opina la gente de el|~que piensan de el|~que dicen de el|~que fama tiene',
		{ src: 'none' },
	);
	Q(
		"Not a bad opening line. But a salary is his to discuss: put the figure in the first line of the email and he'll read the rest.",
		'No es mala forma de empezar. Pero de dinero habla él: pon la cifra en la primera línea del correo y se leerá el resto.',
		N('is he available?||¿está disponible?', 'match a job offer||analiza una oferta'),
		'and if i pay him well|what if i pay more|i pay well|we pay really well|money is not a problem|~y si le pago bien|~pago bien|~pagamos muy bien|~el dinero no es problema',
		() => ({ gate: gateMail('A role, with the number up front', 'Un puesto, con la cifra por delante') }),
	);
	Q(
		'Python and Django on the server, React and TypeScript in front, PostgreSQL and Redis for data, Docker to ship it. Around that: Node.js, Next.js, PHP, Kotlin, QML and more, each tied to where he used it.',
		'Python y Django en el servidor, React y TypeScript delante, PostgreSQL y Redis para los datos, Docker para desplegar. Alrededor: Node.js, Next.js, PHP, Kotlin, QML y más, cada uno con el sitio donde lo usó.',
		N('how long with Python?||¿cuánto tiempo con Python?', 'match a job offer||analiza una oferta'),
		'list the technologies he knows|list his skills|what are his technical skills|give me his stack|which technologies has he used|what tech does he know|his whole stack|~lista de tecnologias|~que tecnologias sabe|~dime sus tecnologias|~cual es su stack completo',
		() => ({ src: 'cv', chips: [by.trigo, by.alavera, by.agentglass] }),
	);
}
