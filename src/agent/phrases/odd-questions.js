import { by } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { BANK, N } from './basics.js';

/* ---- wider still: the odd questions real people type ---- */
{
	const K = s => BANK.findLast(x => ('|' + x[1] + '|').includes('|' + s + '|'));
	const Q = (en, es_, nx, s, o = {}) =>
		BANK.push([
			() => ({
				k: 'b6',
				keep: 1,
				topic: undefined,
				tell: L(en, es_),
				next: nx || N('which project is best?||¿cuál es el mejor proyecto?', 'match a job offer||analiza una oferta'),
				...(typeof o === 'function' ? o() : o),
			}),
			s,
		]);
	const PROJQ = N('which project is best?||¿cuál es el mejor proyecto?', 'how do I contact him?||¿cómo le contacto?'),
		ASK = N('how do I contact him?||¿cómo le contacto?', 'what does he care about?||¿qué le importa?'),
		OFFR = N('match a job offer||analiza una oferta', 'is he available?||¿está disponible?');
	Q(
		"My notes don't mention on-call shifts. That’s one to ask him.",
		'Mis notas no hablan de guardias. Eso, mejor a él.',
		OFFR,
		'would he be on call|he would need to be on call|does he do on call shifts|is he ok with being on call|can he work weekends|would he do night shifts|does he accept on call rotations|~haria guardias|~hace guardias|~trabajaria fines de semana|~estaria de guardia|~turnos de noche',
	);
	Q(
		"He doesn't rank them. From the outside, TRIGO is where the most landed on one person: backend, frontend and deployment, 1 year and 4 months, no other developer.",
		'Él no los ordena. Visto desde fuera, TRIGO es donde más le cayó a una sola persona: backend, frontend y despliegue, 1 año y 4 meses, sin otro desarrollador.',
		N('what did he do at TRIGO?||¿qué hizo en TRIGO?', 'and his job now?||¿y su trabajo actual?'),
		'which job taught him the most|which of his jobs did he learn the most from|where did he learn the most|which job was the hardest|most formative job|which job was most important for his career|~en que trabajo aprendio mas|~donde ha aprendido mas|~que trabajo le enseno mas|~cual fue el trabajo mas duro',
		() => ({ go: [by.trigo] }),
	);
	Q(
		"No Stripe and no checkout in my notes. The closest: Vecinal keeps a community's fees, and Fulla works out who owes whom.",
		'Ni Stripe ni pasarelas de pago en mis notas. Lo más cercano: Vecinal lleva las cuotas de una comunidad y Fulla calcula quién debe a quién.',
		N('what is Vecinal?||¿qué es Vecinal?', 'what is Fulla?||¿qué es Fulla?'),
		'has he built payments|anything with subscriptions|has he done payments or subscriptions|has he integrated stripe|billing experience|~algo hecho con pagos|~algo hecho con pagos o suscripciones|~ha hecho pasarelas de pago|~experiencia con pagos|~ha integrado stripe',
	);
	Q(
		'No head counts in my notes. At Smith.ai he works with product, QA and engineering. At TRIGO he was the only developer.',
		'Mis notas no traen cuántos eran. En Smith.ai trabaja con producto, QA e ingeniería. En TRIGO era el único desarrollador.',
		N('has he led a team?||¿ha liderado equipos?', 'does he work well in a team?||¿trabaja bien en equipo?'),
		'how big was his team|how many people has he worked with|how many people were in his team|how large are the teams he worked in|what team sizes is he used to|how many people has he worked with at once|~cuanta gente habia en su equipo|~con cuanta gente ha trabajado|~como de grande era su equipo|~cuantos eran en el equipo',
	);
	Q(
		"Nobody has timed him, me included. He says Vim motions ruined every other editor for him, and on this board the arrows never leave the home row. That's the case for it.",
		'Nadie le ha cronometrado, yo tampoco. Dice que los movimientos de Vim le estropearon los demás editores, y en este teclado las flechas no salen de la fila central. Ese es el argumento.',
		N('show the keyboard||enseña el teclado', 'show the nav layer||enseña la capa nav'),
		'does the keyboard make him faster|does the keyboard thing actually make him faster|is he faster with that keyboard|is the split keyboard worth it|does that keyboard really help|how fast does he type|~es mas rapido con ese teclado|~le compensa ese teclado|~escribe mas rapido asi|~cuantas pulsaciones por minuto',
	);
	Q(
		"From the dates: his job at Clarity AI, April 2022. The studying goes back to October 2021. Among the projects I couldn't say, they come without dates.",
		'Por fechas: su trabajo en Clarity AI, de abril de 2022. Los estudios vienen de octubre de 2021. De los proyectos no sabría decirte, vienen sin fecha.',
		N('what was he doing in 2022?||¿qué hacía en 2022?', 'list his jobs||lista sus trabajos'),
		'what is the oldest thing on this page|what is his oldest project|what was his first project|which project came first|~que es lo mas antiguo de aqui|~cual es su proyecto mas antiguo|~cual fue su primer proyecto|~que es lo mas viejo',
	);
	Q(
		'He calls Alavera his most ambitious one, and the numbers agree: roughly 140,000 lines and 226 test suites. The rules have to agree on the server and in the browser, live, with two people playing.',
		'Él llama a Alavera su proyecto más ambicioso, y los números lo respaldan: unas 140.000 líneas y 226 baterías de tests. Las reglas tienen que cuadrar en el servidor y en el navegador, en directo y con dos personas jugando.',
		N('how does Alavera work?||¿cómo funciona Alavera?', 'tell me about its tests||háblame de sus tests'),
		'which project was the hardest|which project gave him the most trouble|what was the most difficult thing he built|which project took the longest|biggest technical challenge|hardest problem he solved|~que proyecto le ha dado mas guerra|~de todos sus proyectos cual le ha dado mas guerra|~cual ha sido el mas dificil|~que proyecto le costo mas|~cual es el reto mas grande que ha tenido|~con cual sufrio mas',
		() => ({ go: [by.alavera], topic: by.alavera }),
	);
	Q(
		"Two eyes, because a blinking cursor that looks back at you is harder to ignore. I'm David's agent: rules and a search over his notes, no language model.",
		'Dos ojos, porque a un cursor que te devuelve la mirada cuesta más no hacerle caso. Soy el agente de David: reglas y un buscador sobre sus notas, sin modelo de lenguaje.',
		N('do a flip||haz una voltereta', 'what can you do?||¿qué puedes hacer?'),
		'why do you have eyes|who are you and why do you have eyes|why are you a square with eyes|why does the cursor have a face|what is that little white thing|~por que tienes ojos|~quien eres y por que tienes ojos|~por que tienes cara|~que es ese cuadradito',
		{ trick: 'wink' },
	);
	Q(
		"Look at what is finished: agentglass, Fulla and PawCook are released, and you can use all three today. Alavera and Vecinal aren't out yet.",
		'Mira lo que está terminado: agentglass, Fulla y PawCook ya han salido y puedes usar los tres hoy mismo. Alavera y Vecinal aún no están fuera.',
		N('open Fulla||abre Fulla', 'is agentglass finished?||¿está terminado agentglass?'),
		'does he finish what he starts|is he the kind of person who finishes things|does he leave things half done|does he abandon projects|are his projects finished|how many of his projects are finished|~termina lo que empieza|~deja las cosas a medias|~cuantos proyectos ha terminado|~acaba las cosas',
		() => ({ chips: [by.agentglass, by.fulla, by.pawcook] }),
	);
	Q(
		"agentglass, right under his job. It's the one he uses all day, and there's a live demo. If you'd rather have a sentence: ask me to sum him up.",
		'agentglass, justo debajo de su trabajo. Es la que él usa todo el día, y tiene demo en vivo. Si prefieres una frase, pídeme que te lo resuma.',
		N('open agentglass||abre agentglass', 'sum him up||resúmelo', 'give me the tour||hazme un tour'),
		'what should i look at first|i came from linkedin what should i see first|where do i start|where should i begin|what is worth seeing here|~que deberia mirar primero|~vengo de linkedin que miro primero|~he venido por linkedin que deberia mirar primero|~por donde empiezo|~que merece la pena ver',
		() => ({ go: [by.agentglass] }),
	);
	Q(
		"If there is, he hasn't written it down. I'd ask him: the noes are more useful than the yeses.",
		'Si lo hay, no lo ha dejado escrito. Yo se lo preguntaría: sirven más los noes que los síes.',
		ASK,
		'is there anything he refuses to do|what would he never do|what work does he turn down|does he have any red lines|what does he not want to do|is there anything he will not work on|~hay algo que se niegue a hacer|~que no haria nunca|~que trabajos rechaza|~que no quiere hacer',
	);
	Q(
		"His initials: DPR, David Pallarés Robaina. It's his own logo, made of particles that never stop moving.",
		'Sus iniciales: DPR, David Pallarés Robaina. Es su propio logo, hecho de partículas que no paran de moverse.',
		N('go to the top||sube arriba', 'write my name up there||escribe mi nombre ahí arriba'),
		'what are the big letters|what are those letters|what does dpr mean|what does dpr stand for|~que significa dpr|~que son esas letras|~que son las letras grandes',
		() => ({ close: true }),
	);
	Q(
		"He has worked for himself before, March to September 2023, on websites for clients. Whether he'd take a small one now, on top of Smith.ai, isn't in my notes. Tell him the size and the dates.",
		'Ya ha trabajado por su cuenta, de marzo a septiembre de 2023, haciendo webs para clientes. Si ahora cogería algo pequeño, además de Smith.ai, no está en mis notas. Dile el tamaño y las fechas.',
		N('how do I contact him?||¿cómo le contacto?', 'his client work?||¿sus webs para clientes?'),
		'can i hire him for a small project|does he take freelance work|would he do a side project for me|can he build my website|does he do small jobs|is he open to freelance|~puedo contratarle para un proyecto pequeno|~puedo contratarle solo para un proyecto pequeno|~hace trabajos de freelance|~me haria una web|~coge encargos|~trabaja por proyecto',
		{ gate: ['david.pr.developer@gmail.com', 'mailto:david.pr.developer@gmail.com?subject=A%20small%20project'] },
	);
	Q(
		'Two things that rarely come together: he has carried a whole product alone, and he runs several coding agents at once in a tool he built for it. And before all that he hired people for a living.',
		'Dos cosas que no suelen ir juntas: ha llevado un producto entero él solo, y trabaja con varios agentes a la vez en una herramienta que se ha hecho para eso. Y antes de todo eso se dedicaba a fichar gente.',
		N('what is agentglass?||¿qué es agentglass?', 'what did he do at TRIGO?||¿qué hizo en TRIGO?'),
		'what does he do better than other developers|what can he do that others can not|why him over another developer|what is unusual about him|~que hace mejor que otros desarrolladores|~que tiene el que no tengan otros|~en que se diferencia de otros',
	);
	Q(
		"Slow? I've been walking, not thinking. The answer is there before I've finished crossing the page.",
		'¿Lento? Es que voy andando. La respuesta la tengo antes de terminar de cruzar la página.',
		N('what can you do?||¿qué puedes hacer?', 'do a flip||haz una voltereta'),
		'you are slow|you are a bit slow|why are you so slow|that took ages|hurry up|come on faster|~eres lento|~eres un poco lento|~que lento|~date prisa|~vas muy despacio',
		{ trick: 'jump' },
	);
	Q(
		'He says he likes both: starting from scratch, and making something that already exists more reliable. At TRIGO he refactored an existing product. So, not easily scared.',
		'Dice que le gustan las dos cosas: empezar de cero y hacer más fiable algo que ya existe. En TRIGO refactorizó un producto que ya estaba en marcha. Así que no se asusta fácil.',
		N('what did he do at TRIGO?||¿qué hizo en TRIGO?', 'what does he care about?||¿qué le importa?'),
		'can he work with legacy code|is he scared of legacy code|if i give him horrible legacy code|would he maintain an old codebase|does he mind working on old code|~trabajaria con codigo heredado|~si le doy un codigo heredado horrible se asusta|~le asusta el codigo antiguo|~mantendria una base de codigo vieja',
	);
	Q(
		"He takes part in code reviews at Smith.ai, so part of it is there. Whether he enjoys it, he hasn't said.",
		'En Smith.ai participa en las revisiones de código, así que algo de eso ya hay. Si le gusta, no lo ha dicho.',
		N('has he led a team?||¿ha liderado equipos?', 'what is he like to work with?||¿cómo es trabajar con él?'),
		'does he like working with juniors|would he mentor a junior|is he patient with juniors|can he teach|is he a good teacher|~le gusta trabajar con juniors|~ensenaria a un junior|~tiene paciencia|~sabe ensenar',
	);
	Q(
		"No. There's nothing here to send it to: no server behind me, no account, no cookies of mine. What you type stays in this tab until you close it.",
		'No. No hay a dónde mandarlos: no tengo servidor detrás, ni cuentas, ni cookies mías. Lo que escribes se queda en esta pestaña hasta que la cierras.',
		N('how do you work?||¿cómo funcionas?', 'prove it works offline||demuestra que va sin red'),
		'are you going to steal my data|do you store what i type|where does my data go|is this chat private|are you tracking me|does david see what i write|can he read this chat|~me vas a robar los datos|~guardas lo que escribo|~david ve lo que escribo|~es privado este chat|~me estas rastreando|~quien lee esto',
	);
	Q(
		"CSS, sure: Tailwind on his client sites, and this page is his too. It isn't what he sells, though. His ground is the backend.",
		'CSS, sin problema: Tailwind en las webs de clientes, y esta página también es suya. Aunque no es lo que vende. Lo suyo es el backend.',
		N('is he more frontend or backend?||¿es más de front o de back?', 'his client work?||¿sus webs para clientes?'),
		'is he good at css|how is his css|does he know css|can he do styling|~que tal se le da el css|~se le da bien el css|~sabe css|~maquetar se le da bien',
	);
	Q(
		"Alavera is still being built, so there's no public link to play it. Ask David for a look.",
		'Alavera todavía se está construyendo, así que no hay enlace público para jugar. Pídele a David que te la enseñe.',
		N('how does Alavera work?||¿cómo funciona Alavera?', 'can I try something now?||¿puedo probar algo ya?'),
		'why can i not play it|why is alavera not public|when will alavera be released|when does alavera come out|~por que no puedo jugar|~por que no es publica alavera|~cuando sale alavera',
		() => ({
			go: [by.alavera],
			topic: by.alavera,
			gate: ['david.pr.developer@gmail.com', 'mailto:david.pr.developer@gmail.com?subject=A%20look%20at%20Alavera'],
		}),
	);
	/* people and habits: said plainly when it isn't written */
	const NOT = (en, es_, s, nx) => BANK.push([() => ({ k: 'b6n', keep: 1, topic: undefined, src: 'none', tell: L(en, es_), next: nx || ASK }), s]);
	NOT(
		'Not that my notes show. He has worked in recruitment and as a developer, and his client work was building websites.',
		'No que conste en mis notas. Ha trabajado en selección y como desarrollador, y con clientes, haciendo webs.',
		'does he have experience with sales|has he worked in sales|sales experience|marketing experience|has he worked in marketing|~tiene experiencia en ventas|~ha trabajado de comercial|~sabe de marketing',
		N('his client work?||¿sus webs para clientes?', 'why did he leave recruiting?||¿por qué dejó la selección?'),
	);
	NOT(
		"He doesn't say. The strictest thing in my notes: he checks what the agents write before it goes anywhere.",
		'No lo dice. Lo más estricto que hay en mis notas: revisa lo que escriben los agentes antes de que salga nada.',
		'is he a perfectionist|is he strict|is he obsessive|~es perfeccionista|~es muy estricto',
	);
	NOT(
		"He works in English, that much I know. The accent you'd have to hear for yourself.",
		'Trabaja en inglés, eso lo sé. El acento lo tendrás que escuchar tú.',
		'does he have an accent|is his accent strong|how does he sound|~tiene acento|~se le nota el acento',
		N('how is his English?||¿qué nivel de inglés tiene?', 'how do I contact him?||¿cómo le contacto?'),
	);
	NOT(
		"My notes don't say who drew it. It's David with Luna, that much I know.",
		'Mis notas no dicen quién lo dibujó. Son David y Luna, eso sí.',
		'who drew the portrait|who made the drawing of him|who drew him|who is the artist|is that drawing made with ai|who did the illustration|~quien ha hecho el dibujo|~quien le dibujo|~el dibujo es de una ia',
		N('who is Luna?||¿quién es Luna?', 'who made this site?||¿quién hizo esta web?'),
	);
	NOT(
		"What he's studying right now isn't in my notes. What he's working with is: Django, Vue and AWS at Smith.ai, and coding agents in his own tools.",
		'Qué está estudiando ahora no lo dicen mis notas. Con qué trabaja sí: Django, Vue y AWS en Smith.ai, y agentes de código en sus propias herramientas.',
		'what is he learning right now|what is he learning|what is he studying now|is he learning anything new|what does he want to learn|~que esta aprendiendo ahora|~que esta estudiando|~que le gustaria aprender',
		N('how does he use AI?||¿cómo usa la IA?', 'what did he study?||¿qué estudió?'),
	);
	NOT(
		'No awards in my notes, and no talks or blog either. What there is, you can open: nine projects with public code.',
		'En mis notas no hay premios, ni charlas, ni blog. Lo que hay se puede abrir: nueve proyectos con el código a la vista.',
		'has he won any awards|does he give talks|does he speak at conferences|does he have a blog|does he write articles|has he published anything|is he famous|does he have a youtube channel|~ha ganado premios|~da charlas|~tiene blog|~escribe articulos|~ha publicado algo|~tiene canal de youtube',
		N('which projects are open source?||¿qué proyectos son open source?', 'his github?||¿su github?'),
	);
	NOT(
		'No certificates listed. Two bootcamps, Reboot Academy and OXYGEN Academy, and the work since.',
		'No aparece ninguna certificación. Dos bootcamps, Reboot Academy y OXYGEN Academy, y el trabajo de después.',
		'does he have any certifications|is he aws certified|any certificates|~tiene certificaciones|~esta certificado|~algun certificado',
		N('what did he study?||¿qué estudió?', 'list his jobs||lista sus trabajos'),
	);
	NOT(
		'No references in my notes. Ask him: he can put you in touch with someone he has worked with, if he wants to.',
		'No tengo referencias en mis notas. Pídeselas a él: si quiere, te pondrá en contacto con alguien con quien haya trabajado.',
		'can i get references|does he have references|who can vouch for him|can i talk to a former colleague|what do his colleagues say about him|recommendations from past employers|~tiene referencias|~quien puede hablar bien de el|~que dicen de el sus companeros|~puedo hablar con un antiguo jefe',
	);
	NOT(
		"Work permits aren't in my notes. He lives and works in Seville, Spain, and that's all I'd put in writing.",
		'Los permisos de trabajo no están en mis notas. Vive y trabaja en Sevilla, y más no pondría por escrito.',
		'does he need a visa|does he need sponsorship|can he work in the eu|is he a eu citizen|work permit|can he work in the uk|does he have the right to work|~necesita visado|~tiene permiso de trabajo|~puede trabajar en la union europea|~es ciudadano europeo',
	);
	NOT(
		"Nothing in my notes about how early he gets up. The code doesn't show it.",
		'En mis notas no pone a qué hora se levanta. En el código no se nota.',
		'is he a morning person|does he work at night|what hours does he work|is he a night owl|what time does he start working|~es madrugador|~trabaja de noche|~que horario tiene|~a que hora empieza',
	);
	NOT(
		"He hasn't written about burning out, stress or bad days. Fair thing to ask a person, not his notes.",
		'No ha escrito sobre estrés, agotamiento ni días malos. Eso se le pregunta a una persona, no a sus notas.',
		'how does he handle stress|how does he handle pressure|does he work well under pressure|has he ever burned out|how does he deal with criticism|how does he take feedback|how does he handle conflict|~como lleva el estres|~trabaja bien bajo presion|~como lleva las criticas|~como gestiona los conflictos',
	);
	NOT(
		"Failures don't make it into notes you write about yourself. In an interview I'd ask for one: it's a good question.",
		'Los fracasos no suelen salir en las notas que uno escribe de sí mismo. En una entrevista yo se lo preguntaría: es buena pregunta.',
		'what is his biggest failure|tell me about a mistake he made|has he ever been fired|did he ever break production|what went wrong in his career|~cual es su mayor fracaso|~cuentame un error suyo|~le han despedido alguna vez|~ha roto produccion alguna vez',
		N('what should I ask him in an interview?||¿qué le pregunto en una entrevista?', 'what are his weak points?||¿cuáles son sus puntos débiles?'),
	);
	NOT(
		'No five-year plan in my notes. What there is points one way: agents working at the same time, at his job and at home.',
		'En mis notas no hay plan a cinco años. Lo que hay apunta en una dirección: agentes trabajando a la vez, en su empresa y en casa.',
		'where does he see himself in five years|what are his career goals|what does he want to do next|what is his dream job|what are his ambitions|~donde se ve en cinco anos|~cual es su trabajo ideal|~que objetivos tiene|~que quiere hacer en el futuro',
	);
	NOT(
		"Family, politics, religion: not in my notes, and I'd keep it that way.",
		'Familia, política, religión: no está en mis notas, y así se queda.',
		'is he religious|who does he vote for|what are his politics|does he have kids|does he have a girlfriend|is he single|does he have a partner|~tiene hijos|~tiene pareja|~tiene novia|~a quien vota|~es religioso|~esta soltero',
		N('what are his hobbies?||¿qué aficiones tiene?', 'who is Luna?||¿quién es Luna?'),
	);
	/* more doors into rooms that already exist */
	for (const l of `who is he=sum him up|sum him up in a sentence|describe him in three words|what do i need to know about him|i have a meeting with him tomorrow what should i know|i am interviewing him tomorrow|~resumemelo en una frase|~descríbelo en tres palabras|~manana tengo una reunion con el que deberia saber|~que tengo que saber de el
what are his salary expectations=~que sueldo pide|~cuanto pide|~que sueldo quiere|how much would he want
what is he best at=what is his strongest skill|what would he teach me|what do people come to him for|~que se le da mejor|~en que es experto|~cual es su punto mas fuerte
has he built mobile apps=mobile experience|can he build an app|does he do android|~hace apps de movil|~sabe hacer apps
does he write tests=what about testing|and what about testing|is his code tested|how does he test his work|does he do tdd|~y los tests|~prueba lo que hace|~hace tdd
what is he like to work with=is he easy to work with|is he a team player|is he nice|how is he as a colleague|would i get along with him|~es buena gente|~como es como companero|~es facil trabajar con el|~me llevaria bien con el
where does he live=could he come to our office in madrid|what country is he in|how far is he from madrid|~esta en espana|~en que pais esta|~queda lejos de madrid`.split(
		'\n',
	)) {
		const i = l.indexOf('='),
			b = K(l.slice(0, i));
		if (b) b[1] += '|' + l.slice(i + 1);
		else console.warn('bank6', l.slice(0, 30));
	}

	Q(
		"Not in my notes. What I do see: every project on this page is a different kind of thing, from a card game to a mouse panel. Someone who bores easily, or someone who doesn't bore at all.",
		'En mis notas no está. Lo que sí veo: cada proyecto de esta página es de su padre y de su madre, de un juego de cartas a un panel para el ratón. O se aburre rápido, o no se aburre nunca.',
		PROJQ,
		'does he get bored easily|does he get distracted|can he focus on one thing|~se aburre rapido|~se distrae mucho|~se cansa de los proyectos',
	);
	Q(
		'From what I can see, by what gets in his way. agentglass came from juggling terminals, Fulla from splitting expenses, PawCook from cooking for pets.',
		'Por lo que veo, según lo que le estorba. agentglass salió de hacer malabares con terminales, Fulla de repartir gastos y PawCook de cocinar para mascotas.',
		N('why did he build agentglass?||¿por qué hizo agentglass?', 'why did he build PawCook?||¿por qué hizo PawCook?'),
		'how does he choose what to build|where do his ideas come from|how does he come up with projects|what inspires him|why did he build all these things|~de donde saca las ideas|~como elige lo que construye|~por que ha hecho tantas cosas|~que le inspira',
	);
	Q(
		"Because it's the desktop he sits in front of. When something was missing from the bar, he made it: a panel for his devices, a music player, an account switcher.",
		'Porque es el escritorio que tiene delante. Cuando a la barra le faltaba algo, lo hizo: un panel para sus dispositivos, un reproductor de música y un cambiador de cuentas.',
		N('what is Omarchy?||¿qué es Omarchy?', 'what is Rigset?||¿qué es Rigset?'),
		'why so many omarchy plugins|why does he make plugins|why does he build linux stuff|~por que tantos plugins|~por que hace plugins de omarchy',
		() => ({ chips: [by.rigset, by.solfa, by.swapkin] }),
	);
	Q(
		'Linux, by choice. He runs Omarchy and builds plugins for it.',
		'Linux, y porque quiere. Usa Omarchy y le hace plugins.',
		N('what is Omarchy?||¿qué es Omarchy?', 'show the keyboard||enseña el teclado'),
		'mac or linux|windows or linux|does he use a mac|is he a linux guy|~mac o linux|~windows o linux|~usa mac|~es de linux',
	);
	Q(
		'Yes. He decides what gets built, the agents type, and nothing goes out before he has checked it. At Smith.ai he takes part in code reviews too.',
		'Sí. Él decide qué se construye, los agentes escriben y nada sale sin que lo revise. En Smith.ai también participa en revisiones de código.',
		N('how does he use AI?||¿cómo usa la IA?', 'does he write tests?||¿escribe tests?'),
		'does he read the code the agents write|does he understand the code the agents write|does he check what the ai writes|does he review ai code|can he code without ai|~lee el codigo que escriben los agentes|~entiende el codigo de los agentes|~revisa lo que hace la ia|~sabe programar sin ia',
	);
	Q(
		"Several at once is all my notes say, no number. It's the reason agentglass exists.",
		'Mis notas dicen que varios a la vez, sin número. Por eso existe agentglass.',
		N('why did he build agentglass?||¿por qué hizo agentglass?', 'how does he use AI?||¿cómo usa la IA?'),
		'how many agents does he run at once|how many agents does he use|how many terminals does he have open|~cuantos agentes usa a la vez|~cuantos agentes tiene abiertos',
		() => ({ go: [by.agentglass] }),
	);
	Q(
		"He hasn't named a favourite. agentglass works with Claude Code, Codex, Gemini CLI and OpenCode, and Swapkin exists to hop between accounts. That sounds like someone who doesn't marry one.",
		'No ha dicho cuál prefiere. agentglass funciona con Claude Code, Codex, Gemini CLI y OpenCode, y Swapkin existe para saltar de una cuenta a otra. Suena a que no se casa con ninguno.',
		N('what is Swapkin?||¿qué es Swapkin?', 'what is agentglass?||¿qué es agentglass?'),
		'claude or codex|which agent does he use most|which coding agent does he prefer|does he use claude code|does he use cursor|does he use copilot|what ai does he use|~claude o codex|~que agente usa mas|~que ia usa|~usa cursor|~usa copilot',
	);
	Q(
		'No figure in my notes, but he watches it closely enough to have built two tools for it: context-diet finds what fills your context, and ccusage-gnome puts the usage in the top bar.',
		'No tengo la cifra, pero lo vigila lo bastante como para haber hecho dos herramientas: context-diet encuentra qué te llena el contexto y ccusage-gnome pone el gasto en la barra.',
		N('what is context-diet?||¿qué es context-diet?', 'does he use AI?||¿usa IA?'),
		'how much does he spend on tokens|how many tokens does he use|what is his ai bill|~cuanto gasta en tokens|~cuanto se gasta en ia|~cuantos tokens usa',
		() => ({ chips: [by.diet, by.ccusage].filter(Boolean) }),
	);
	Q(
		"Safer when something asks first. That's what agentglass does: the risky command waits, you read it, and you allow it or you don't.",
		'Más seguro si algo pregunta antes. Eso hace agentglass: el comando delicado espera, tú lo lees y lo permites o no.',
		N('how does agentglass work?||¿cómo funciona agentglass?', 'open agentglass||abre agentglass'),
		'is it safe to let agents run commands|are ai agents dangerous|what if an agent deletes everything|can an agent break my computer|~es seguro dejar que los agentes ejecuten comandos|~y si un agente borra todo|~son peligrosos los agentes',
		() => ({ go: [by.agentglass] }),
	);
	Q(
		"It's open source under MIT, so fork it, open an issue or send a pull request.",
		'Es código abierto con licencia MIT: haz un fork, abre un issue o manda un pull request.',
		N('how does agentglass work?||¿cómo funciona agentglass?', 'which projects are open source?||¿qué proyectos son open source?'),
		'can i contribute to agentglass|can i help with agentglass|does he accept pull requests|how do i report a bug|~puedo colaborar en agentglass|~puedo contribuir|~acepta pull requests',
		() => ({ gate: [L('open ', 'abrir ') + 'github.com/SirAllap/agentglass', 'https://github.com/SirAllap/agentglass'] }),
	);
	Q(
		'Both from class. Hotel Miranda is a hotel with its public site and its staff dashboard; PeekBeats is live streaming for music producers, built by three of them. The full list is under the projects, folded away.',
		'Los dos son de clase. Hotel Miranda es un hotel con su web y su panel para el personal; PeekBeats es streaming en directo para productores musicales, hecho entre tres. La lista entera está debajo de los proyectos, plegada.',
		PROJQ,
		'what is the hotel one|show me his class projects|what did he build in class|what are his student projects|bootcamp projects|~ensename sus proyectos de clase|~que hizo en el bootcamp|~proyectos de estudiante',
		() => ({ chips: [by.miranda, by.peekbeats, by.frogger, by.photos, by.shop].filter(Boolean) }),
	);
	Q(
		"He made the switch and hasn't had an empty month since April 2022. He studied while he was still working in recruiting.",
		'Él dio el salto y desde abril de 2022 no ha tenido un mes en blanco. Estudió mientras seguía trabajando en selección.',
		N('how did he get into tech?||¿cómo empezó en esto?', 'any gaps?||¿hay parones?'),
		'is changing careers a risk|is a career changer a problem|he is a career changer|is it bad that he comes from another field|~es un riesgo que venga de otro sector|~cambiar de carrera es un riesgo|~viene de otro mundo',
	);
	Q(
		'In developer jobs since March 2023. What those hold: a product on his own for 1 year and 4 months, and now a cloud SaaS product with a team around him. If the number on paper is a hard limit for you, better to know today.',
		'Trabaja como desarrollador desde marzo de 2023. Lo que hay dentro: un producto él solo durante 1 año y 4 meses, y ahora un producto SaaS en la nube, con un equipo alrededor. Si la cifra es innegociable para ti, mejor saberlo hoy.',
		N('is he senior?||¿es senior?', 'match a job offer||analiza una oferta'),
		'he only has 3 years of experience|he does not have enough experience|three years is not much|i need someone with more experience|he is too junior|~solo tiene 3 anos de experiencia|~tiene poca experiencia|~necesito a alguien con mas experiencia|~es muy junior',
	);
	Q(
		"Seville is where he is, and he works remotely now. Visits aren't in my notes: that's worth asking him early.",
		'Está en Sevilla y ahora trabaja en remoto. De ir en persona no dicen nada mis notas: pregúntaselo pronto.',
		N('how do I contact him?||¿cómo le contacto?', 'what time is it there?||¿qué hora es allí?'),
		'can he come to the office twice a week|would he come to an interview in person|would he come to the office|can we meet in person|can he visit us|~vendria a una entrevista en persona|~vendria a la oficina|~podemos vernos en persona|~puede venir dos dias por semana',
	);
	Q(
		"Short, honest and with the salary in it. Say what you're building, what he'd do on it, and how remote it is. He used to be on your side of that email.",
		'Corto, sincero y con el sueldo puesto. Di qué estáis construyendo, qué haría él y cuánto hay de remoto. Él escribía esos correos.',
		N('write the email for me||escríbeme el correo', 'how do I contact him?||¿cómo le contacto?'),
		'what is the best way to pitch him a job|how do i convince him to join us|how should i write to him|what should i put in the email|~como le propongo un trabajo|~como le convenzo|~que le pongo en el correo|~como le escribo',
	);
	Q(
		"I don't do scores: I work for him, so any number I gave you would be worthless. Paste your offer and I'll count what fits instead.",
		'No pongo notas: trabajo para él, así que cualquier número mío no valdría nada. Pega tu oferta y cuento lo que encaja.',
		OFFR,
		'rate him out of 10|how good is he from 1 to 10|give him a score|what grade would you give him|~que nota le pones|~del 1 al 10|~puntualo',
	);
	Q(
		"Because he didn't want a page that sits there. The letters are 3D, the covers play themselves and I walk around. No template under it.",
		'Porque no quería una página que se quedara quieta. Las letras son 3D, las portadas se mueven solas y yo ando por ahí. Sin plantilla debajo.',
		N('how was this site made?||¿cómo está hecha esta web?', 'surprise me||sorpréndeme'),
		'why does this site not look like the others|why is this site so different|did he use a template|is this a template|is this wordpress|did he design this|~por que esta web es tan distinta|~es una plantilla|~uso una plantilla|~esto es wordpress|~la ha disenado el',
	);
	Q(
		"My notes don't have a figure. I'd ask him: he knows what this one cost.",
		'No tengo la cifra. Pregúntaselo: él sabe lo que ha costado esta.',
		N('how was this site made?||¿cómo está hecha esta web?', 'his client work?||¿sus webs para clientes?'),
		'how long would it take to make a site like this|how much would a site like this cost|~cuanto costaria una web asi|~cuanto se tarda en hacer una web asi',
		{ src: 'none' },
	);
	Q(
		"Fair. The letters are drawn live, and they rest when they're off screen. Turn on “reduce motion” on your phone and everything stands still.",
		'Normal. Las letras se dibujan en directo, y descansan cuando no se ven. Activa «reducir movimiento» en el móvil y se queda todo quieto.',
		N('/compact||/compact', 'how was this site made?||¿cómo está hecha esta web?'),
		'the 3d is making my phone hot|my phone is getting hot|this drains my battery|the page is lagging|it is slow on my phone|~se me calienta el movil|~me gasta la bateria|~va lento en mi movil|~va a tirones',
	);
	Q(
		"Where? Tell him: he'd rather hear it than have it stay there.",
		'¿Dónde? Díselo a él, que preferirá saberlo a que se quede ahí.',
		N('how do I contact him?||¿cómo le contacto?', 'back to David||volvamos a David'),
		'there is a typo on your page|i found a mistake|i found a bug|something is broken here|there is an error|~hay una errata|~he encontrado un error|~hay un fallo|~algo no funciona aqui',
		{ gate: ['david.pr.developer@gmail.com', 'mailto:david.pr.developer@gmail.com?subject=Something%20is%20off%20on%20your%20site'] },
	);
	Q(
		"Arr. The captain be David, he sails for Smith.ai, and his finest ship be called agentglass. That's all the pirate I have.",
		'¡Arr! El capitán es David, navega para Smith.ai y su mejor barco se llama agentglass. Hasta ahí llega mi pirata.',
		N('tell me a joke||cuéntame un chiste', 'what is agentglass?||¿qué es agentglass?'),
		'speak like a pirate|talk like a pirate|talk like yoda|~habla como un pirata|~hablame como un pirata',
		{ trick: 'spin' },
	);
	Q(
		'Not me. Luna is on the page, though, and she bites cursors.',
		'Yo no. Pero Luna anda por la página, y muerde cursores.',
		N('go to Luna||llévame a Luna', 'what is PawCook?||¿qué es PawCook?'),
		'who let the dogs out|woof|here doggy|~quien solto a los perros|~guau',
	);
	Q(
		"I like you too. I'm a cursor, so don't read too much into it.",
		'Y yo a ti. Soy un cursor, así que tampoco te hagas ilusiones.',
		N('who is he?||¿quién es?', 'do a flip||haz una voltereta'),
		'i love you|you are cute|~te quiero|~eres muy mono|~me encantas|~me caes bien',
		{ trick: 'jump' },
	);
	Q(
		"Me? The keyboard: it's the only one that lets me press things. His own order is agentglass first and Alavera second.",
		'¿El mío? El teclado: es el único que me deja pulsar cosas. Él pone primero agentglass y segundo Alavera.',
		N('show the keyboard||enseña el teclado', 'what is agentglass?||¿qué es agentglass?'),
		'what is your favourite project|which one do you like|what do you like most here|~cual es tu proyecto favorito|~cual te gusta mas a ti|~a ti cual te gusta',
	);
	Q(
		'With the lights off, mostly eyes. Try me.',
		'Con la luz apagada, sobre todo ojos. Prueba.',
		N('lights off||apaga la luz', 'do a flip||haz una voltereta'),
		'do you dream|do you sleep|what do you do at night|~suenas|~duermes|~que haces por la noche',
	);
	Q(
		"He'd have to pick that himself. If it were me: something small that evolves every few months, going by his timeline.",
		'Eso tendría que elegirlo él. Si me toca a mí: algo pequeño que evoluciona cada pocos meses, viendo su cronología.',
		N('list his jobs||lista sus trabajos', 'surprise me||sorpréndeme'),
		'if he were a pokemon|what pokemon would he be|if he were an animal|what superhero would he be|~si david fuera un pokemon cual seria|~si fuera un animal|~que superheroe seria',
	);
	Q(
		"He took a company's product on his own for 1 year and 4 months, and it kept moving. I'd have put that on a T-shirt.",
		'Llevó el producto de una empresa él solo durante 1 año y 4 meses, y siguió adelante. Yo me lo habría puesto en una camiseta.',
		N('what did he do at TRIGO?||¿qué hizo en TRIGO?', 'roast him||métete con él'),
		'say something nice about him|compliment him|tell me something good about him|~di algo bonito de el|~di algo bueno de el|~echale un piropo',
	);
	Q(
		"There's a drawing of him further down: beard, sunglasses, flower. I'm not the one to judge, I'm a rectangle.",
		'Más abajo hay un dibujo suyo: barba, gafas de sol y flor. Yo no soy quién para juzgar, soy un rectángulo.',
		N('who drew the portrait?||¿quién hizo el retrato?', 'who is Luna?||¿quién es Luna?'),
		'is he handsome|is he good looking|is he hot|~es guapo|~esta bueno|~es atractivo',
		() => ({ go: [by.about] }),
	);
	Q(
		"I can't keep it: I forget everything when you close the tab, on purpose. Put the number in an email and he'll have it.",
		'No puedo guardarlo: al cerrar la pestaña se me olvida todo, y es a propósito. Ponlo en un correo y lo tendrá él.',
		N('write the email for me||escríbeme el correo', 'what time is it there?||¿qué hora es allí?'),
		'save my number|note down my number|here is my phone number|my number is|take my email|~guarda mi numero|~apunta mi telefono|~mi numero es|~te dejo mi telefono',
		{ gate: ['david.pr.developer@gmail.com', 'mailto:david.pr.developer@gmail.com?subject=Here%20is%20my%20number'] },
	);
	Q(
		"I don't have one, and his isn't something I give out. Email is the way in.",
		'Yo no tengo, y el suyo no lo doy. Se entra por el correo.',
		N('write the email for me||escríbeme el correo', 'his linkedin?||¿su linkedin?'),
		'give me your number|what is his phone number|give me his phone|can i have his whatsapp|~dame tu numero|~dame su telefono|~cual es su telefono|~tiene whatsapp|~pasame su movil',
		{ gate: ['david.pr.developer@gmail.com', 'mailto:david.pr.developer@gmail.com'] },
	);
	Q(
		'Then you know more than my notes do. I have dates and duties, you have the stories. Tell him you came by.',
		'Entonces sabes más que mis notas. Yo tengo fechas y tareas; tú, las anécdotas. Dile que has pasado por aquí.',
		N('how do I contact him?||¿cómo le contacto?', 'list his jobs||lista sus trabajos'),
		'i am his ex boss|i used to work with him|i was his colleague|i know him personally|i am his friend|~soy su ex jefe|~fui su jefe|~trabaje con el hace anos|~soy amigo suyo|~le conozco|~fui companero suyo',
	);
	Q(
		"He'd have the real advice. What his path shows: he studied part-time while working, took small client sites first, and then built the things he was missing. The code is open if you want to see how.",
		'El consejo bueno lo tiene él. Lo que enseña su camino: estudió a media jornada mientras trabajaba, empezó con webs pequeñas para clientes y luego fue haciendo lo que le faltaba. El código está abierto, por si quieres mirar cómo.',
		N('how did he get into tech?||¿cómo empezó en esto?', 'which projects are open source?||¿qué proyectos son open source?'),
		'i am a student any advice|any advice for a beginner|how do i become a developer like him|what should i learn first|i want to learn to code|~soy estudiante algun consejo|~algun consejo para empezar|~como llego a ser como el|~quiero aprender a programar',
	);
	Q(
		'He lives in Seville, which is Betis against Sevilla, and my notes stay well out of it.',
		'Vive en Sevilla, o sea, Betis contra Sevilla, y mis notas no se meten ahí.',
		N('where does he live?||¿dónde vive?', 'what are his hobbies?||¿qué aficiones tiene?'),
		'which football team does he support|does he like football|betis or sevilla|real madrid or barcelona|~real madrid o sevilla|~betis o sevilla|~de que equipo es|~le gusta el futbol|~es del betis',
	);
	Q(
		"He doesn't say “proud” anywhere. He does call Alavera his most ambitious project, and agentglass replaced the terminal he used every day. Those two would be my guess.",
		'La palabra «orgulloso» no la usa. Sí llama a Alavera su proyecto más ambicioso, y agentglass ha sustituido a su terminal de cada día. Yo apostaría por esos dos.',
		N('what is Alavera?||¿qué es Alavera?', 'why did he build agentglass?||¿por qué hizo agentglass?'),
		'what is he proud of|what is he most proud of|what is his biggest achievement|his proudest moment|~de que esta orgulloso|~de que se siente mas orgulloso|~cual es su mayor logro',
		() => ({ chips: [by.alavera, by.agentglass] }),
	);
	Q(
		'Four of them he calls home turf: Django, React, PostgreSQL and Docker. No favourite among the four.',
		'A cuatro los llama su terreno: Django, React, PostgreSQL y Docker. Entre ellos no elige favorito.',
		N('what is he best at?||¿qué se le da mejor?', 'how long with Django?||¿cuánto tiempo con Django?'),
		'is react his favourite|does he prefer react or django|what is his favourite technology|which technology does he enjoy most|~es react su favorito|~cual es su tecnologia favorita|~prefiere react o django',
	);

	Q(
		"To show what David does and make it easy to check. Read it, play with it, or ask me and I'll take you to the right spot.",
		'Para enseñar lo que hace David y que se pueda comprobar. Léela, juega con ella, o pregúntame y te llevo al sitio.',
		N('give me the tour||hazme un tour', 'who is he?||¿quién es?', 'what can you do?||¿qué puedes hacer?'),
		'what is this website for|what is this page|what is this|what am i looking at|is this a portfolio or a game|~esto es un portfolio o un juego|~que es esto|~que es esta pagina|~para que sirve esta web|~de que va esta web',
	);
	Q(
		'Scroll, or type here in plain words. I read his notes, move the page and point. Three to start with:',
		'Baja por la página, o escríbeme aquí con tus palabras. Yo leo sus notas, muevo la página y señalo. Tres para empezar:',
		N('give me the tour||hazme un tour', 'has he used Django?||¿ha usado Django?', 'lights off||apaga la luz'),
		'how do i use this thing|how does this work|how do i use this page|what do i do here|where do i click|~como se usa esto|~como funciona esto|~que hago aqui|~donde pulso',
	);
	Q(
		"No incident stories in my notes. What I can say: TRIGO's product was in his hands alone, deployment included, for 1 year and 4 months.",
		'No tengo batallitas de producción en mis notas. Lo que sí sé: el producto de TRIGO estuvo solo en sus manos, despliegue incluido, durante 1 año y 4 meses.',
		N('what should I ask him in an interview?||¿qué le pregunto en una entrevista?', 'devops experience?||¿sabe de devops?'),
		'has he handled a production incident|has he dealt with outages|what does he do when production breaks|~ha tenido caidas en produccion|~que hace si se cae produccion',
		() => ({ go: [by.trigo] }),
	);
	NOT(
		"How he plans isn't written down. What is: two-week sprints with daily stand-ups at TRIGO, and Agile at OXYGEN.",
		'Cómo se organiza no está escrito. Lo que sí: sprints de dos semanas con reuniones diarias en TRIGO, y Agile en OXYGEN.',
		'how does he plan his work|how does he organise himself|is he organised|~como se organiza|~como planifica su trabajo|~es organizado',
		N('what is he like to work with?||¿cómo es trabajar con él?', 'how does he use AI?||¿cómo usa la IA?'),
	);
	NOT(
		"That's between him and his desk. My notes don't cover how he gets unstuck, or who he asks.",
		'Eso queda entre él y su mesa. Mis notas no cuentan cómo se desatasca ni a quién pregunta.',
		'does he ask for help|what does he do when he is stuck|what does he do when he does not know something|is he humble|does he admit mistakes|~pide ayuda|~que hace cuando se atasca|~que hace cuando no sabe algo|~reconoce sus errores',
		N('what is he like to work with?||¿cómo es trabajar con él?', 'how do I contact him?||¿cómo le contacto?'),
	);
	Q(
		'The first trace I have is October 2021, at Reboot Academy. Before that, my notes are blank.',
		'El primer rastro que tengo es de octubre de 2021, en Reboot Academy. Antes de eso mis notas están en blanco.',
		N('how did he get into tech?||¿cómo empezó en esto?', 'what was he doing in 2022?||¿qué hacía en 2022?'),
		'when did he write his first line of code|what did he do before 2021|what did he do before the bootcamp|did he code as a kid|when did he start coding|~cuando escribio su primera linea de codigo|~que hacia antes de 2021|~que hacia antes del bootcamp|~programaba de pequeno',
		() => ({ go: [by.reboot] }),
	);
	Q(
		"They cover different ground. Reboot Academy, 8 months: Vue, Node.js, Express and MongoDB, in teams. OXYGEN Academy, April to June 2023: React and the rest of MERN. Why he wanted the second, he hasn't written.",
		'Cubren cosas distintas. Reboot Academy, 8 meses: Vue, Node.js, Express y MongoDB, en equipo. OXYGEN Academy, de abril a junio de 2023: React y el resto de MERN. Por qué quiso el segundo, no lo ha escrito.',
		N('does he have a degree?||¿tiene carrera?', 'how did he get into tech?||¿cómo empezó en esto?'),
		'why two bootcamps|why did he do a second bootcamp|what is the difference between the two bootcamps|~por que dos bootcamps|~por que hizo otro bootcamp',
	);
	Q(
		'It was enough to start. What came after counts more: developer jobs since March 2023, one of them carrying a product alone, and nine projects with public code.',
		'Fue suficiente para empezar. Lo de después pesa más: trabajos de desarrollador desde marzo de 2023, uno de ellos llevando un producto solo, y nueve proyectos con el código a la vista.',
		N('is he senior?||¿es senior?', 'which projects are open source?||¿qué proyectos son open source?'),
		'is a bootcamp enough|he only did a bootcamp|bootcamp developers are not real developers|so no real degree|~con un bootcamp basta|~solo hizo un bootcamp|~un bootcamp no es suficiente',
	);
	Q(
		'Yes: October 2021 to May 2022, by his own dates.',
		'Sí: de octubre de 2021 a mayo de 2022, según sus fechas.',
		N('what did he study?||¿qué estudió?', 'does he have a degree?||¿tiene carrera?'),
		'did he finish the bootcamp|did he complete the bootcamp|did he graduate|~termino el bootcamp|~acabo el bootcamp',
		() => ({ go: [by.reboot] }),
	);
	Q(
		'A busy stretch: freelance websites from March 2023, the MERN course in spring, OXYGEN Coworking from July to January 2024, and Nextpyme from February. No empty month.',
		'Una temporada movida: webs por su cuenta desde marzo de 2023, el curso de MERN en primavera, OXYGEN Coworking de julio a enero de 2024 y Nextpyme desde febrero. Ni un mes vacío.',
		N('any gaps?||¿hay parones?', 'list his jobs||lista sus trabajos'),
		'what happened between 2023 and 2024|what was he doing between 2023 and 2024|~que paso entre 2023 y 2024|~que hizo entre 2023 y 2024',
		() => ({ go: [by.oxygen] }),
	);
	Q(
		'Going by what it does: context-diet, which has one job, or any of the little tools under the projects. The other end of the scale is Alavera, with roughly 140,000 lines.',
		'Por lo que hace: context-diet, que tiene una sola tarea, o cualquiera de las herramientas de debajo. En la otra punta está Alavera, con unas 140.000 líneas.',
		N('what is context-diet?||¿qué es context-diet?', 'how big is Alavera?||¿cómo de grande es Alavera?'),
		'which project is the smallest|what is his simplest project|which one was quickest to build|~cual es el proyecto mas pequeno|~cual es el mas sencillo',
	);
	Q(
		"PawCook, straight in the browser. Fulla too, if your phone is an Android. And agentglass has a live demo, though it's made for a big screen.",
		'PawCook, directo en el navegador. Fulla también, si tu móvil es Android. Y agentglass tiene demo en vivo, aunque está pensada para pantalla grande.',
		N('open PawCook||abre PawCook', 'open Fulla||abre Fulla'),
		'which one can i try on my phone|can i try something on my phone|which project works on mobile|~cual puedo probar desde el movil|~puedo probar algo en el movil|~cual funciona en el movil',
		() => ({ chips: [by.pawcook, by.fulla, by.agentglass] }),
	);
	Q(
		"PawCook or the Alavera card game: those two live or die by how they look. For a designer's eye I'd start there.",
		'PawCook o el juego de cartas Alavera: esos dos viven de cómo se ven. A un diseñador le enseñaría esos primero.',
		N('does he do design too?||¿también diseña?', 'what is Alavera?||¿qué es Alavera?'),
		'which one would you show a designer|which project looks best|which is the prettiest project|~cual le ensenarias a un disenador|~cual es el mas bonito',
		() => ({ chips: [by.pawcook, by.alavera] }),
	);
	Q(
		'Alavera and Rumio. Alavera for the live part: WebSockets, Redis and a rules engine kept apart. Rumio for the data: distance and “near me” are database questions, thanks to PostGIS.',
		'Alavera y Rumio. Alavera por la parte en directo: WebSockets, Redis y un motor de reglas aparte. Rumio por los datos: la distancia y el «cerca de mí» los resuelve la base de datos, con PostGIS.',
		N('how does Alavera work?||¿cómo funciona Alavera?', 'how does Rumio work?||¿cómo funciona Rumio?'),
		'which one would you show a backend dev|which project shows his backend skills|which project should a cto look at|~cual le ensenarias a alguien de backend|~que proyecto miraria un cto',
		() => ({ chips: [by.alavera, by.rumio] }),
	);
	Q(
		"The text would still be there, since it's plain HTML. The letters, the covers and I wouldn't.",
		'El texto seguiría ahí, porque es HTML normal. Las letras, las portadas y yo, no.',
		N('how was this site made?||¿cómo está hecha esta web?', 'is this site accessible?||¿es accesible esta web?'),
		'does it work without javascript|does this site work with javascript off|what if i disable javascript|~funciona sin javascript|~y si desactivo javascript',
	);
	Q(
		"Stroke Luna and she gives you hearts. Drop me on her and she bites me. I don't recommend the second one.",
		'Si acaricias a Luna, te regala corazones. Si me sueltas encima de ella, me muerde. La segunda no la recomiendo.',
		N('go to Luna||llévame a Luna', 'who is Luna?||¿quién es Luna?'),
		'what happens if i click the dog|can i pet the dog|what happens if i touch the dog|~puedo acariciar a la perra|~la puedo acariciar|~que pasa si toco al perro',
		() => ({ go: [by.about] }),
	);
	Q(
		'Drag a finger through them, tap for a splash, or press and hold to pull them in.',
		'Pasa el dedo y se apartan, toca y salpican, o mantén pulsado y se te vienen encima.',
		N('go to the top||sube arriba', 'write my name up there||escribe mi nombre ahí arriba'),
		'how do i make the letters flash|how do i light the letters|how do i play with the letters|what do the letters do|~como enciendo las letras|~como juego con las letras|~que hacen las letras',
		{ close: true },
	);
	Q(
		"I'm a cursor: hiding is blinking for longer. Drag me somewhere quiet, or turn the lights off.",
		'Soy un cursor: esconderme es parpadear más rato. Arrástrame a un sitio tranquilo, o apaga la luz.',
		N('lights off||apaga la luz', 'do a flip||haz una voltereta'),
		'hide yourself|go away|hide|can you hide|leave me alone|~escondete|~vete|~dejame en paz|~quitate',
		{ trick: 'wink' },
	);
	Q(
		"Here. Drag me and I'll go wherever you drop me.",
		'Aquí. Arrástrame y me quedo donde me sueltes.',
		N('do a flip||haz una voltereta', 'what do you see?||¿qué ves?'),
		'come here|come to me|come back|here boy|~ven aqui|~ven|~vuelve|~acercate',
		{ trick: 'jump' },
	);
	Q(
		"Wherever you're reading. I sit at the end of titles, that's a cursor's natural habitat.",
		'A donde estés leyendo. Me siento al final de los títulos, que es el hábitat natural de un cursor.',
		N('what do you see?||¿qué ves?', 'do a flip||haz una voltereta'),
		'where are you going|where are you|why do you move so much|why do you follow me|what are you doing|~a donde vas|~donde estas|~por que te mueves tanto|~por que me sigues|~que haces',
		{ trick: 'jump' },
	);
	Q(
		'As old as this page. In blinks, already quite senior.',
		'Los mismos que esta página. En parpadeos, ya soy bastante sénior.',
		N('who made you?||¿quién te ha hecho?', 'what can you do?||¿qué puedes hacer?'),
		'how old are you|when were you born|what is your age|~cuantos anos tienes tu|~cuantos anos tienes|~que edad tienes tu|~cuando naciste',
		{ trick: 'wink' },
	);
	Q(
		'Loud and clear. Give me a real one.',
		'Te recibo. Ahora una de verdad.',
		N('who is he?||¿quién es?', 'match a job offer||analiza una oferta', 'surprise me||sorpréndeme'),
		'test|testing|testing testing|test test|~probando|~prueba|~esto funciona|~hola probando',
		{ trick: 'jump' },
	);
	Q(
		"Here's my view: I could talk less, and the page could be shorter. David decides, so tell him yours.",
		'Mi opinión: yo podría hablar menos y la página podría ser más corta. Pero decide David, así que dile la tuya.',
		N('/compact||/compact', 'how do I contact him?||¿cómo le contacto?'),
		'what would you improve on this site|what is wrong with this site|what do you not like about this page|~que mejorarias de esta web|~que le falta a esta web|~que no te gusta de esta pagina',
	);
	Q(
		'On the page itself, David. My notes name no one else.',
		'En la página, David. Mis notas no nombran a nadie más.',
		N('how was this site made?||¿cómo está hecha esta web?', 'who drew the portrait?||¿quién hizo el retrato?'),
		'who else worked on this|did he make this site alone|did anyone help him with this site|~quien mas ha trabajado en esto|~la ha hecho el solo esta web|~le han ayudado con la web',
	);
	Q(
		'Yes, the human is one email away, and he answers for everything I say.',
		'Sí, el humano está a un correo, y responde por todo lo que digo yo.',
		N('what time is it there?||¿qué hora es allí?', 'his linkedin?||¿su linkedin?'),
		'can i talk to a human|can i speak to a person|i want to talk to a real person|~puedo hablar con un humano|~quiero hablar con una persona|~pasame con una persona|~hay alguien de verdad',
		{ gate: ['david.pr.developer@gmail.com', 'mailto:david.pr.developer@gmail.com'] },
	);
	Q(
		"I've never seen your code, so I'd be flattering one of you. Paste an offer and I'll compare him with that instead.",
		'No he visto tu código, así que estaría haciéndole la pelota a uno de los dos. Pega una oferta y le comparo con eso.',
		N('match a job offer||analiza una oferta', 'what is he best at?||¿qué se le da mejor?'),
		'is he better than me|who is better him or me|am i better than him|~es mejor que yo|~quien es mejor el o yo',
	);
	Q(
		'He uses both, so his answer would be “which end do you like?” On this page: Django carries Rumio and Alavera, and React sits on top of most things.',
		'Él usa los dos, así que te preguntaría qué lado te gusta. En esta página: Django lleva Rumio y Alavera, y React va encima de casi todo.',
		N('how long with Django?||¿cuánto tiempo con Django?', 'how long with React?||¿cuánto tiempo con React?'),
		'should i learn django or react|what should i learn django or react|which framework should i learn|~aprendo django o react|~que framework deberia aprender',
	);
	Q(
		"I'd make a poor negotiator: I tell the truth and I work for free. The number is his to talk about.",
		'Como negociador soy malísimo: digo la verdad y trabajo gratis. El número lo habla él.',
		N('is he available?||¿está disponible?', 'match a job offer||analiza una oferta'),
		'let us negotiate|lets negotiate|can we negotiate|i have an offer for him|make me an offer|~negociemos|~vamos a negociar|~tengo una oferta para el',
		{ gate: ['david.pr.developer@gmail.com', 'mailto:david.pr.developer@gmail.com?subject=An%20offer'] },
	);
	Q(
		"I can't quote for him. Tell him what the app should do, by when, and whether anything exists already, and he'll know what to say.",
		'No puedo dar presupuestos por él. Cuéntale qué tiene que hacer la app, para cuándo y si ya hay algo hecho, y sabrá qué decirte.',
		N('his client work?||¿sus webs para clientes?', 'mobile apps?||¿apps de móvil?'),
		'i want a quote for an app|how much for an app|can he give me a quote|i need an app built|~quiero un presupuesto para una app|~cuanto cuesta una app|~me haces un presupuesto|~necesito una app',
		{ gate: ['david.pr.developer@gmail.com', 'mailto:david.pr.developer@gmail.com?subject=An%20app'] },
	);
	Q(
		"Full-stack engineer at Smith.ai, maker of agentglass and Alavera, once the only developer of a whole company's product. In Seville, remote.",
		'Ingeniero full-stack en Smith.ai, creador de agentglass y Alavera, y antes único desarrollador del producto de una empresa. En Sevilla, en remoto.',
		N('why should I hire him?||¿por qué contratarle?', '/compact||/compact'),
		'give me the short version|short version please|in one line|just the highlights|the elevator pitch|~la version corta|~en una linea|~resumelo mucho|~solo lo importante',
	);
	Q(
		'Fair. Give me something harder than small talk: a technology, a company, or a job offer.',
		'Lógico. Dame algo con más chicha: una tecnología, una empresa o una oferta.',
		N('surprise me||sorpréndeme', 'match a job offer||analiza una oferta'),
		'meh|boring|so what|whatever|~bah|~que aburrido|~vaya cosa|~ni fu ni fa',
	);
	Q(
		"Built with coding agents, yes. That's how he works every day: he decides what gets made and checks what comes back. What runs here is three.js and plain rules, with no language model.",
		'Hecha con agentes de programación, sí. Así trabaja todos los días: él decide qué se hace y revisa lo que vuelve. Lo que funciona aquí es three.js y reglas a secas, sin modelo de lenguaje.',
		N('how do you work?||¿cómo funcionas?', 'does he use AI to write his code?||¿usa IA para programar?'),
		'is this whole site ai generated|is this site ai generated|was this website made with ai|did ai make this page|is this page vibe coded|did claude build this|is this all ai|~esta web esta hecha con ia|~esto lo ha hecho una ia|~la pagina esta generada con ia',
	);
	Q(
		"ChatGPT on trivia, David on shipping. Only one of them ran a company's whole product alone for 1 year and 4 months.",
		'ChatGPT en trivial, David en entregar. Solo uno de los dos ha llevado el producto entero de una empresa durante 1 año y 4 meses.',
		N('does he use AI to write his code?||¿usa IA para programar?', 'how do you work?||¿cómo funcionas?'),
		'who would win david or chatgpt|david vs chatgpt|david or chatgpt|who is smarter david or an ai|~quien ganaria david o chatgpt|~david contra chatgpt|~quien es mas listo david o chatgpt',
	);
	Q(
		"Open agentglass: it's the one with a live demo you can press right now. If you have 30 more, watch Alavera's cover play a card.",
		'Abre agentglass: es el que tiene una demo que puedes tocar ahora mismo. Si te sobran otros 30, mira cómo juega una carta la portada de Alavera.',
		N('open agentglass||abre agentglass', 'what is Alavera?||¿qué es Alavera?'),
		'which project would you show me if i only have 30 seconds|i only have 30 seconds which project|one project in a hurry|if i can only open one project which one|~que proyecto me ensenarias si solo tengo 30 segundos|~tengo 30 segundos que proyecto miro|~si solo puedo abrir un proyecto cual|~que proyecto miro primero si tengo prisa',
		() => ({ go: [by.agentglass] }),
	);
	Q(
		"My notes don't mention a price. Fulla downloads from GitHub, where the code is public too.",
		'Mis notas no hablan de precio. Fulla se descarga de GitHub, donde también está el código.',
		N('what is Fulla?||¿qué es Fulla?', 'does Fulla collect data?||¿Fulla recoge datos?'),
		'does his android app cost money|is fulla free|how much does fulla cost|is the android app free|~fulla es gratis|~cuanto cuesta fulla|~la app de android es gratis|~su app cuesta dinero',
		() => ({ go: [by.fulla] }),
	);
	Q(
		"My notes don't show him managing people. What he has led is a product: at TRIGO he was the only developer for 1 year and 4 months. At Smith.ai he takes part in code reviews and works with product, QA and engineering.",
		'En mis notas no consta que haya gestionado personas. Lo que sí ha llevado es un producto: en TRIGO fue el único desarrollador durante 1 año y 4 meses. En Smith.ai participa en las revisiones de código y trabaja con producto, QA e ingeniería.',
		N('does he work well in a team?||¿trabaja bien en equipo?', 'is he senior?||¿es senior?'),
		'and leading|is he a good boss|and in charge|~y mandando|~que tal manda|~seria buen jefe|~y de jefe',
	);
}
