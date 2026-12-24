import { by } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { BANK, N } from './basics.js';

/* ---- what recruiters, developers and people passing by ask next ---- */
export const RECRUIT_FROM = BANK.length;
{
	const Q = (en, es_, nx, s, o = {}) =>
		BANK.push([
			() => ({
				k: 'b9',
				keep: 1,
				topic: undefined,
				src: 'cv',
				tell: L(en, es_),
				next: nx || N('match a job offer||analiza una oferta', 'how do I contact him?||¿cómo le contacto?'),
				...(typeof o === 'function' ? o() : o),
			}),
			s,
			o.if,
		]);
	const HI = N('match a job offer||analiza una oferta', 'how do I contact him?||¿cómo le contacto?'),
		WH = N('what does he do at Smith?||¿qué hace en Smith?', 'which project is best?||¿cuál es el mejor proyecto?'),
		ASK = N('what should I ask him in an interview?||¿qué le pregunto en una entrevista?', 'how do I contact him?||¿cómo le contacto?');
	Q(
		"He lives in Seville and works remotely for Smith.ai. Before that he did work on site, at TRIGO and Nextpyme, but both were in Seville. Whether he'd take office days in another city isn't in my notes, so that is the first thing to ask him.",
		'Vive en Sevilla y trabaja en remoto para Smith.ai. Antes sí ha ido a oficina, en TRIGO y en Nextpyme, pero las dos estaban en Sevilla. Si haría días de oficina en otra ciudad no está en mis notas, así que es lo primero que le preguntaría.',
		N('would he relocate?||¿se mudaría?', 'how do I contact him?||¿cómo le contacto?'),
		'would he come to the office three days a week|three days a week in the office would he consider it|we are hybrid would he do that|the role is hybrid in madrid|would he consider hybrid|would he commute to madrid|does he do office days|is he ok with on site|would he work from our office|the job is on site would he take it|~vendria a la oficina tres dias por semana|~el puesto es hibrido le interesaria|~aceptaria un puesto presencial|~iria a la oficina en madrid|~trabajaria presencial|~es hibrido dos dias en oficina',
	);
	Q(
		'Three things, and he can answer you properly: what the job is, where it has to be done and the salary range. Put them in an email and you skip two rounds of messages.',
		'Tres cosas, y ya te puede contestar en serio: qué trabajo es, desde dónde hay que hacerlo y la horquilla de sueldo. Ponlas en un correo y te ahorras dos rondas de mensajes.',
		N('open an email||escríbele un correo', 'match a job offer||analiza una oferta'),
		'what do you need from me|what would you need from me to move this forward|what information should i send him|what should i put in the email|what are the next steps|how do we move forward|how do i start the process|what happens next|i want to move forward with him|what should i tell him about the job|~que necesitas de mi para avanzar|~cuales son los siguientes pasos|~que le pongo en el correo|~que informacion le mando|~como seguimos|~quiero avanzar con el que hago',
	);
	Q(
		"He's on Seville time, and he has a job, so a call out of the blue is a coin toss. Email first and agree a time.",
		'Está en horario de Sevilla y tiene trabajo, así que llamar sin avisar es tirar una moneda. Mejor un correo y quedáis a una hora.',
		N('open an email||escríbele un correo', 'what time is it there?||¿qué hora es allí?'),
		'is that a good time to call|is it a good time to call him|when should i call him|what is the best time to talk to him|can i call him now|is it too late to call|what hours can i reach him|~es buena hora para llamarle|~a que hora le puedo llamar|~cuando es buen momento para hablar con el|~le puedo llamar ahora|~es tarde para llamarle',
		{ if: / (?:time|when|late|now|hours|hora|cuando|momento|tarde|ahora) / },
	);
	Q(
		'Developer since March 2023: that is the count without courses. First freelance and OXYGEN, then TRIGO on his own, and Smith.ai since January 2026.',
		'Como desarrollador, desde marzo de 2023: esa es la cuenta sin cursos. Primero freelance y OXYGEN, luego TRIGO él solo, y Smith.ai desde enero de 2026.',
		N('is he senior?||¿es senior?', 'what did he do at TRIGO?||¿qué hizo en TRIGO?'),
		'how many years of real experience without counting courses|years of experience not counting bootcamps|how long has he been a professional developer for real|actual paid experience as a developer|how long has he been coding professionally|years coding excluding courses|~cuantos anos lleva programando de verdad sin contar cursos|~cuantos anos de experiencia real tiene|~anos de experiencia sin contar los bootcamps|~experiencia profesional de verdad como programador|~desde cuando programa profesionalmente',
	);
	Q(
		"Django and Vue are his daily work at Smith.ai. And inheriting code is something he has done: at TRIGO he analysed what was there, refactored it and added features, alone. What isn't in my notes is a migration from an old Django version, so ask him about that one.",
		'Django y Vue son su día a día en Smith.ai. Y heredar código ya lo ha hecho: en TRIGO analizó lo que había, lo refactorizó y añadió funciones, él solo. Lo que no sale en mis notas es una migración desde un Django antiguo, así que pregúntale por eso.',
		N('what would he do first?||¿qué haría primero?', 'what did he do at TRIGO?||¿qué hizo en TRIGO?'),
		'we have a legacy django monolith with no tests and a vue frontend is he the guy|we have an old django app can he take it over|can he inherit a messy codebase|our code is a mess can he fix it|we have no tests and lots of legacy|has he worked with legacy code|could he modernise our old system|is he good with legacy systems|~tenemos un monolito django antiguo sin tests seria el indicado|~puede heredar un codigo desastroso|~nuestro codigo es un desastre|~ha trabajado con codigo legacy|~sabe refactorizar codigo viejo',
		() => ({ go: [by.trigo], chips: [by.trigo, by.smith] }),
	);
	Q(
		'tmux splits a terminal and keeps it alive. agentglass sits on top of it and adds what surrounds the agents: diffs, pull requests, a browser, and every approval one of them is waiting on. Your tmux sessions stay as they are.',
		'tmux divide la terminal y la mantiene viva. agentglass va encima y añade lo que rodea a los agentes: diffs, pull requests, un navegador y cada aprobación que alguno espera. Tus sesiones de tmux siguen igual.',
		N('open the agentglass demo||abre la demo de agentglass', 'is agentglass free?||¿agentglass es gratis?'),
		'what does it do that tmux does not|why not just use tmux|difference between agentglass and tmux|is it better than tmux|how is agentglass different from tmux|i already use tmux why would i need this|~que hace que no haga tmux|~por que no usar tmux y ya|~diferencia entre agentglass y tmux|~ya uso tmux para que quiero esto',
		() => ({ go: [by.agentglass], topic: by.agentglass }),
	);
	Q(
		'Yes, and even signed out: you can search and play without an account, with adverts. Premium takes the adverts away. Solfa also presses Skip for you when YouTube allows it.',
		'Sí, y hasta sin iniciar sesión: puedes buscar y escuchar sin cuenta, con anuncios. Premium los quita. Además, Solfa pulsa «Saltar» por ti cuando YouTube lo permite.',
		N('open Solfa||abre Solfa', 'what keys does Solfa use?||¿qué teclas usa Solfa?'),
		'does solfa work without youtube premium|do i need premium for solfa|and without youtube premium|does it have ads|does it need a youtube account|do i need an account for solfa|does it skip ads|~funciona solfa sin youtube premium|~y sin youtube premium|~hace falta premium|~tiene anuncios|~necesito cuenta de youtube',
		() => ({ go: [by.solfa], topic: by.solfa }),
	);
	Q(
		'Space plays and pauses, n and p change song, f likes it, / searches and the numbers 1 to 5 change tab. Press ? inside and it lists every key.',
		'Espacio reproduce y pausa, n y p cambian de canción, f le da a me gusta, / busca y del 1 al 5 cambias de pestaña. Con ? te enseña todas.',
		N('does Solfa need Premium?||¿Solfa necesita Premium?', 'open Solfa||abre Solfa'),
		'what keys does solfa use|solfa shortcuts|how do i control solfa|keyboard shortcuts in solfa|how do i skip a song|~que teclas usa solfa|~atajos de solfa|~como se maneja solfa|~como cambio de cancion',
		() => ({ go: [by.solfa], topic: by.solfa }),
	);
	Q(
		"Only if it's one of the exact models he wired in. For mice that means a Logitech G PRO X Superlight or an MX Master 3. For anything else there is a guide to add your own device, and a form to ask for it.",
		'Solo si es uno de los modelos exactos que tiene. En ratones: el Logitech G PRO X Superlight y el MX Master 3. Para lo demás hay una guía para añadir tu dispositivo y un formulario para pedirlo.',
		N('which devices does Rigset support?||¿qué dispositivos soporta Rigset?', 'open Rigset||abre Rigset'),
		'does rigset work with my razer mouse|does rigset support my mouse|will rigset work with my keyboard|does it work with other mice|is my mouse supported|does it support corsair|~rigset funciona con mi raton|~sirve para mi raton razer|~funciona con otros ratones|~es compatible con mi teclado',
		() => ({ go: [by.rigset], topic: by.rigset }),
	);
	Q(
		"Ten: two Logitech mice and a keyboard of theirs, a Keychron Q3, his own split keyboard, a Blue Yeti Nano mic, Sony, Audio-Technica and Huawei headphones, and an MSI monitor. Plus the system's own audio.",
		'Diez: dos ratones y un teclado de Logitech, un Keychron Q3, su teclado partido, un micro Blue Yeti Nano, auriculares Sony, Audio-Technica y Huawei, y un monitor MSI. Y además el audio del sistema.',
		N('can I add my own device?||¿puedo añadir mi dispositivo?', 'open Rigset||abre Rigset'),
		'which devices does rigset support|what devices does it support|supported devices|what hardware does rigset work with|how many devices does rigset control|~que dispositivos soporta rigset|~con que aparatos funciona rigset|~que dispositivos soporta',
		() => ({ go: [by.rigset], topic: by.rigset }),
	);
	Q(
		"Yes. The repository has starter kits for nine kinds of device and a step-by-step guide. If you'd rather not, Rigset spots what you plug in and opens a request with its name filled in.",
		'Sí. El repositorio trae plantillas para nueve tipos de dispositivo y una guía paso a paso. Si no te apetece, Rigset detecta lo que enchufas y abre una petición con el nombre ya puesto.',
		N('open Rigset||abre Rigset', 'which devices does Rigset support?||¿qué dispositivos soporta Rigset?'),
		'can i add my own device|can i add my device to rigset|can i add it myself|how do i add support for my device|can i contribute a device|~puedo anadir mi dispositivo|~puedo anadirlo yo|~como anado mi raton a rigset',
		() => ({ go: [by.rigset], topic: by.rigset }),
	);
	Q(
		"Not on my salary, which is zero. But you're right to ask the question the other way round: what he wants to earn isn't in my notes. Put your range in the first email and you both save time.",
		'Con mi sueldo no, que es cero. Lo que él quiere ganar no está en mis notas. Pon tu horquilla en el primer correo y os ahorráis tiempo los dos.',
		HI,
		'is that what he wants to earn|would he accept 60k|is 45k enough for him|would 50k work|is that a good salary for him|~eso es lo que quiere cobrar|~aceptaria 40k|~le vale con 45 mil|~50k le parecera bien',
		{ if: / (?:\d+k?|mil|that|enough|eso) / },
	);
	Q(
		"I can't write code for you. I'm rules and an index, not a language model. What I can do is show you code he wrote: most of his projects are public.",
		'Yo no escribo código: soy reglas y un índice, no un modelo de lenguaje. Lo que sí puedo es enseñarte el suyo: casi todos sus proyectos son públicos.',
		N('which projects are open source?||¿qué proyectos son de código abierto?', 'how do you work?||¿cómo funcionas?'),
		'can you write me a python function|write a function that reverses a linked list|write me some code|can you code something for me|generate a react component|fix this code|solve this leetcode|can you debug my code|write a sql query for me|do my homework|write a poem|write me a cover letter|translate this text for me|~escribeme una funcion en python|~puedes programar algo por mi|~arregla este codigo|~hazme los deberes|~escribeme un poema|~traduceme este texto',
		{ if: / (?:write|code|generate|fix|solve|debug|do|translate|escribe\w*|programa\w*|arregla\w*|haz\w*|traduce\w*|genera\w*) / },
	);
	Q(
		"He hasn't written what he thinks of them, so I won't put words in his mouth. What he has worked with: daily stand-ups and two-week sprints at TRIGO, code reviews and work with product and QA at Smith.ai.",
		'No ha escrito qué opina, y no le voy a poner palabras en la boca. Con lo que ha trabajado: daily y sprints de dos semanas en TRIGO, revisiones de código y trabajo con producto y QA en Smith.ai.',
		N('does he work well in a team?||¿trabaja bien en equipo?', 'what should I ask him in an interview?||¿qué le pregunto en una entrevista?'),
		'what does he think of meetings|does he like meetings|does he hate meetings|how does he feel about stand ups|does he like agile|does he like pair programming|what does he think about scrum|~que piensa de las reuniones|~le gustan las reuniones|~odia las reuniones|~que opina de las dailies|~le gusta scrum|~que opina del pair programming',
	);
	Q(
		'Alavera, by a distance: a rules engine in plain Python, live matches over WebSockets, players against an AI, and a test suite that runs on every change.',
		'Alavera, y con diferencia: un motor de reglas en Python puro, partidas en vivo por WebSockets, rivales con IA y una batería de tests que corre en cada cambio.',
		N('how does Alavera work?||¿cómo funciona Alavera?', 'and the most polished one?||¿y el más pulido?'),
		'what is his biggest project|which project is the largest|most ambitious project|which one was the most work|the most complex side project|what is the heaviest project he has|~cual es el proyecto mas tocho|~cual es el proyecto mas grande|~el proyecto mas ambicioso|~cual le ha dado mas trabajo|~cual es el mas complejo|~el proyecto mas tocho que tiene y por que',
		() => ({ go: [by.alavera], topic: by.alavera }),
	);
	Q(
		"Don't trust me, check it: his code is public on GitHub, his jobs are on LinkedIn, and two of the projects have live pages you can open right now. What I can't prove, I say isn't in my notes.",
		'No te fíes de mí, compruébalo: su código está en GitHub, sus trabajos en LinkedIn, y hay proyectos con página en vivo que puedes abrir ahora. Lo que no puedo demostrar, te digo que no está en mis notas.',
		N('which projects are open source?||¿qué proyectos son de código abierto?', 'what do you not know?||¿qué no sabes?'),
		'how do i know any of this is true|how do i know this is true|can i verify this|is any of this real|how can i trust you|are you making this up|where is the proof|prove he can code|is this cv real|~como se que esto es verdad|~puedo comprobarlo|~te lo estas inventando|~me fio de ti|~donde estan las pruebas|~esto es real',
		{ if: / (?:true|real|verify|trust|proof|prove|making|up|verdad|comprobar\w*|inventa\w*|fio|pruebas|cierto|lying|fake) / },
	);
	Q(
		"I read that as a no with a footnote: nothing in my notes shows it. That isn't proof he can't, so it's a fair question for him.",
		'Léelo como un no con nota al pie: en mis notas no hay nada que lo demuestre. Eso no prueba que no pueda, así que pregúntaselo.',
		ASK,
		'so no|so that is a no|so he has not|so the answer is no|is that a no|~entonces no|~o sea que no|~eso es un no|~entonces la respuesta es no',
		{ if: / (?:no|not) / },
	);
	Q(
		"He's the reason there is a page: David Pallarés, a full-stack developer in Seville. Software Engineer at Smith.ai today, and the one who builds everything you see below.",
		'Él es la razón de que haya página: David Pallarés, desarrollador full-stack en Sevilla. Hoy es Software Engineer en Smith.ai, y quien ha construido todo lo que ves aquí abajo.',
		WH,
		'ok and him|and who is he then|and the human|and your boss|~vale y el|~y el quien es|~y el humano|~y tu jefe',
		{ if: / (?:him|he|boss|human|el|humano|jefe) / },
	);
	Q(
		'He did take part in hiring: at Clarity AI he found candidates, screened them and ran the first interview. So he knows what your day looks like from the inside.',
		'Ha estado en tu lado: en Clarity AI buscaba candidatos, los filtraba y hacía la primera entrevista. Sabe cómo es tu día por dentro.',
		N('why did he switch to code?||¿por qué se pasó al código?', 'how do I contact him?||¿cómo le contacto?'),
		'has he interviewed people|has he hired anyone|does he know about hiring|was he a recruiter|did he recruit developers|i am a recruiter too|~ha entrevistado a gente|~ha contratado a alguien|~fue reclutador|~sabe de seleccion|~yo tambien soy de recursos humanos',
		Object.assign(() => ({ go: [by.clarity], topic: by.clarity }), {
			if: / (?:interviewed|hired|recruit\w*|hiring anyone|about hiring|entrevistado|contratado|reclutador\w*|seleccion|recursos humanos) /,
		}),
	);
	Q(
		"That isn't in my notes. For anything about papers, permits or licences, ask him directly: it's a one-line answer from him and a guess from me.",
		'Eso no está en mis notas. Para papeles, permisos o carnets, pregúntale directamente: a él le cuesta una línea y yo tendría que adivinar.',
		ASK,
		'does he have a driving licence|does he have a car|does he need a visa|does he have a work permit|is he registered as self employed|can he work in the us|does he have eu citizenship|does he have a clean record|~tiene carnet de conducir|~tiene coche propio|~tiene carnet y coche|~necesita visado|~tiene permiso de trabajo|~es autonomo|~puede trabajar en estados unidos',
		{ src: 'none' },
	);
	Q(
		'He works at Smith.ai today, and start dates or notice aren’t in my notes. That one is his to answer: write to him.',
		'Hoy trabaja en Smith.ai, y ni fechas ni preavisos están en mis notas. Eso te lo contesta él: escríbele.',
		HI,
		'when can he start|could he start in january|can he start next month|how soon can he join|what is his notice period|is he available immediately|~cuando podria empezar|~podria empezar en enero|~cuando se puede incorporar|~incorporacion inmediata|~cuanto preaviso tiene',
		{ src: 'none' },
	);
	Q(
		'Smith.ai answers calls for other businesses: AI agents and live receptionists pick up the phone. He is a Software Engineer there, full-stack, since January 2026.',
		'Smith.ai contesta las llamadas de otras empresas: cogen el teléfono agentes de IA y recepcionistas de verdad. Él es Software Engineer allí, full-stack, desde enero de 2026.',
		N('what does he do at Smith?||¿qué hace en Smith?', 'and before that?||¿y antes de eso?'),
		'what does smith ai do|what is smith ai|what kind of company is smith|what does his company do|what does the company he works for do|~que hace smith ai|~a que se dedica smith|~que es smith ai|~a que se dedica la empresa donde trabaja|~como se llama la empresa donde trabaja y que hace',
		() => ({ go: [by.smith], topic: by.smith }),
	);
	Q(
		"That part he hasn't written down. What you can see: he left recruiting in March 2023, and there isn't a gap in the work since.",
		'Esa parte no la ha escrito. Lo que sí se ve: dejó la selección en marzo de 2023, y desde entonces no hay parones en su trabajo.',
		N('what did he do before coding?||¿qué hacía antes de programar?', 'what did he study?||¿qué estudió?'),
		'was it hard to change career|was the career change hard|does he regret leaving recruiting|is he happy he switched|does he miss recruiting|~le costo cambiar de carrera|~se arrepiente de dejar recursos humanos|~echa de menos ser reclutador|~fue dificil el cambio',
	);
	Q(
		'In what he uses daily, his jobs say it: Django and Vue in production. To find out how far it goes, give him a real problem. It will tell you more than I can.',
		'En lo que usa a diario, sus trabajos lo dicen: Django y Vue en producción. Para saber hasta dónde llega, dale un problema real. Te dirá más que yo.',
		ASK,
		'how deep is his knowledge|is he an expert in django|does he really know python in depth|how advanced is his typescript|is he an expert|~hasta que nivel sabe python|~es experto en django|~cuanto sabe de verdad de vue|~que nivel de typescript tiene',
	);
	Q(
		'Ask for the story behind one line of the CV: being the only developer at TRIGO. What he found there, what he changed first and what he would do differently now.',
		'Pídele la historia de una línea del CV: ser el único desarrollador en TRIGO. Qué se encontró, qué cambió primero y qué haría distinto ahora.',
		N('how do I contact him?||¿cómo le contacto?', 'match a job offer||analiza una oferta'),
		'what should i ask him in the interview|i am interviewing him tomorrow|give me interview questions for him|a good question for the interview|what would you ask him|~que le pregunto en la entrevista|~tengo una entrevista con el manana|~dame preguntas para la entrevista|~que le preguntarias tu',
		{ if: / (?:what|que|questions?|preguntas?|ask|pregunto|preguntarias|tomorrow|manana) / },
	);
	Q(
		"In 20 seconds: David Pallarés, full-stack, Seville, remote. Python and Django behind, TypeScript and Vue in front, at Smith.ai. Before that, sole developer of a company's product for 1 year and 4 months. He builds his own tools too. The rest is one email away.",
		'En 20 segundos: David Pallarés, full-stack, Sevilla, en remoto. Python y Django por detrás, TypeScript y Vue por delante, en Smith.ai. Antes, único desarrollador del producto de una empresa durante 1 año y 4 meses. También hace sus propias herramientas. Lo demás, en un correo.',
		N('open the cv||abre el cv', 'how do I contact him?||¿cómo le contacto?'),
		'i only have 20 seconds|i have 30 seconds tell me about him|quick summary i am in a rush|give me the elevator pitch|elevator pitch|i am in a hurry|too long give me the short version|tldr|~solo tengo 20 segundos|~tengo prisa|~resumen rapido que tengo prisa|~hazme el elevator pitch|~version corta|~en 30 segundos quien es',
		{ if: / (?:seconds?|segundos?|minutes?|hurry|rush|quick|short|pitch|tldr|prisa|rapido|corta) / },
	);
	Q(
		'Custom, and drawn from his own things: his keyboard, his liquid logo, his covers. No template under it. The code is written with coding agents, the way he works every day.',
		'A medida, y dibujada con sus cosas: su teclado, su logo líquido, sus portadas. No hay plantilla debajo. El código está escrito con agentes, que es como trabaja cada día.',
		N('how was this site made?||¿cómo está hecha esta web?', 'show the keyboard||enseña el teclado'),
		'did he design this page himself or is it a template|is this a wordpress theme|is this template|did he make this website himself|who designed this website|did he use a template|~esta pagina es una plantilla|~la ha hecho el o es una plantilla|~quien ha disenado esta web|~es wordpress',
	);
	Q(
		'Yes: the CV comes in light for printing and dark for a screen. Both buttons are in the viewer.',
		'Sí: el CV viene en claro para imprimir y en oscuro para pantalla. Tienes los dos botones en el visor.',
		N('open the cv||abre el cv', 'what does he do at Smith?||¿qué hace en Smith?'),
		'is the cv available in dark mode|does the cv have a dark version|is there a dark cv|can i print the cv|~el cv en modo oscuro tambien|~hay version oscura del cv|~puedo imprimir el cv',
		{ if: / (?:cv|resume|curriculum|print|imprimir) / },
	);
	Q(
		"My notes don't say. If he applied to yours, he'd tell you why better than a cursor would.",
		'Mis notas no lo dicen. Si le interesa la tuya, él te dirá por qué mejor que un cursor.',
		HI,
		'has he got other offers|is he interviewing elsewhere|is he in other processes|does he have other interviews|why would he leave smith|why does he want to leave his job|is he happy at smith|~tiene otras ofertas|~esta en otros procesos|~por que se iria de smith|~esta contento en smith|~por que quiere cambiar',
		{ src: 'none' },
	);
	Q(
		'Spanish is his first language and he works in English at a professional level. This page comes in both.',
		'El español es su lengua materna y trabaja en inglés a nivel profesional. Esta página está en los dos.',
		N('is he used to remote work?||¿está acostumbrado al remoto?', 'how do I contact him?||¿cómo le contacto?'),
		'how is his english|is his english good enough for client calls|can he write documentation in english|what level of english|does he speak english fluently|~que tal su ingles|~habla ingles con fluidez|~que nivel de ingles tiene|~puede hacer llamadas en ingles',
	);
	Q(
		'He has shipped them, which is the part most people skip: agentglass has a live demo, Fulla and PawCook are out, and the two Omarchy plugins install with one command.',
		'Los ha terminado, que es donde se queda la mayoría: agentglass tiene demo en vivo, Fulla y PawCook están fuera, y los plugins de Omarchy se instalan con un comando.',
		N('what can I try now?||¿qué puedo probar ahora?', 'which project is best?||¿cuál es el mejor proyecto?'),
		'does he finish his projects|are these projects finished|are they real products or demos|are these just toy projects|does anyone use them|~termina lo que empieza|~estan terminados los proyectos|~son proyectos de verdad o de juguete|~son demos o productos',
		() => ({ chips: [by.agentglass, by.fulla, by.pawcook, by.solfa] }),
	);
	Q(
		"He builds them outside work. How many hours that takes isn't in my notes, and I'd rather not guess at his sleep.",
		'Los hace fuera del trabajo. Cuántas horas le echa no está en mis notas, y no voy a adivinar cuánto duerme.',
		N('why does he build so many things?||¿por qué hace tantas cosas?', 'does he have hobbies?||¿tiene aficiones?'),
		'when does he find time for all this|how does he have time for so many projects|does he ever sleep|does he work on this at weekends|how many hours does he spend on side projects|~de donde saca el tiempo|~cuando duerme|~como tiene tiempo para tantos proyectos|~trabaja los fines de semana en esto',
		{ if: / (?:time|sleep|weekends?|hours|tiempo|duerme|horas|findes?|fines) / },
	);
	Q(
		'He builds with it, and he keeps the last word. At Smith.ai he integrates LLM features into a product, and his own tool, agentglass, exists so that an agent has to ask before doing anything dangerous.',
		'Construye con ella y se queda la última palabra. En Smith.ai integra funciones con LLM en un producto, y su herramienta, agentglass, existe para que un agente tenga que pedir permiso antes de hacer algo peligroso.',
		N('what is agentglass?||¿qué es agentglass?', 'does he use AI to code?||¿usa IA para programar?'),
		'what does he think about ai replacing developers|is he worried about ai|will ai take his job|is he for or against ai|does ai write all his code|is he just a vibe coder|does he understand the code the ai writes|~que opina de que la ia sustituya a los programadores|~le preocupa la ia|~es un vibe coder|~entiende el codigo que escribe la ia|~la ia le hace el trabajo',
		() => ({ go: [by.agentglass] }),
	);
	Q(
		'Both: sole developer at TRIGO, directly with the CEO at Nextpyme. Smith.ai is the opposite, a team with product and QA. So he has seen both.',
		'De los dos: único desarrollador en TRIGO y directo con el CEO en Nextpyme; en Smith.ai, un equipo con producto y QA. Conoce ambas.',
		N('does he work well in a team?||¿trabaja bien en equipo?', 'match a job offer||analiza una oferta'),
		'does he prefer startups or big companies|has he worked in a startup|would he fit in a startup|would he fit in a big company|is he a startup person|~prefiere startup o empresa grande|~encajaria en una startup|~ha trabajado en startups|~encajaria en una empresa grande',
	);
	Q(
		"Whether he's looking isn't in my notes: he has been at Smith.ai since January 2026. Reading a good offer costs him nothing, though. Tell me what it is and I'll check it against his work, or write to him directly.",
		'Si busca o no, no está en mis notas: está en Smith.ai desde enero de 2026. Pero leer una buena oferta no le cuesta nada. Cuéntame cuál es y la comparo con su trabajo, o escríbele directamente.',
		HI,
		'are you open to new opportunities|is he open to new opportunities|is he looking for a new job|would he consider a new role|i have an opportunity for you|i have a role that might interest you|is he actively looking|i came across your profile are you open to opportunities|~estas abierto a nuevas oportunidades|~esta buscando trabajo|~esta abierto a ofertas|~tengo una oportunidad para ti|~le interesaria cambiar de trabajo|~escucha ofertas',
		{ if: / (?:open|looking|opportunit\w+|role|consider|abierto|abierta|buscando|busca|oportunidad\w*|interesar\w*|escucha|cambiar) / },
	);
	Q(
		"On-call rotations aren't in my notes, so I can't promise a yes. That’s one to ask him.",
		'Las guardias no salen en mis notas, así que no te prometo un sí. Eso, mejor a él.',
		ASK,
		'can he do on call|does he do on call|is he ok with on call rotation|on call shifts|would he be on call|can he handle production incidents|pager duty|~hace guardias|~puede hacer guardias|~le importa hacer guardias|~turnos de guardia|~disponibilidad de noche',
		{ if: / (?:on call|oncall|pager|incidents?|shifts?|guardias?|turnos|noche) / },
	);
	Q(
		"Yes, I'd say so, and here's why: at TRIGO he was the whole backend and the whole frontend for 1 year and 4 months, with Docker and Nginx. That project already existed, so for a from-scratch one look at Alavera and Rumio, which are all his.",
		'Yo diría que sí, y te digo por qué: en TRIGO fue todo el backend y todo el frontend durante 1 año y 4 meses, con Docker y Nginx. Aquello ya existía, así que para algo desde cero mira Alavera y Rumio, que son suyos de principio a fin.',
		N('what did he do at TRIGO?||¿qué hizo en TRIGO?', 'how does Alavera work?||¿cómo funciona Alavera?'),
		'can he build a backend from scratch|could he own the whole backend|can he start a project from zero|can he be our first developer|could he be our first engineer|can he build an mvp alone|could he run the whole backend by himself|~se podria encargar de todo el backend|~buscamos a alguien que se encargue de todo el backend desde cero|~puede montar un backend desde cero|~podria ser nuestro primer desarrollador|~puede empezar un proyecto desde cero|~puede hacer un mvp el solo|~lo ves capaz de llevar todo el backend',
		Object.assign(() => ({ chips: [by.trigo, by.alavera, by.rumio] }), {
			if: /^(?!.* stack ).* (?:whole|entire|scratch|zero|first|alone|mvp|by himself|todo|cero|primer|solo) /,
		}),
	);
	Q(
		"He was at Clarity AI, in recruiting, until March 2023. Since January 2026 he is a Software Engineer at Smith.ai. If you saw something else somewhere, it's old.",
		'En Clarity AI estuvo, en selección, hasta marzo de 2023. Desde enero de 2026 es Software Engineer en Smith.ai. Si has visto otra cosa por ahí, es antigua.',
		N('what does he do at Smith?||¿qué hace en Smith?', 'his linkedin?||¿su linkedin?'),
		'you got his job wrong|he works at clarity|does he still work at clarity|is he still at trigo|i thought he worked at trigo|i thought he was a recruiter|his linkedin says something else|~te equivocas de trabajo|~pero no trabajaba en clarity|~sigue en trigo|~sigue en clarity|~pense que era reclutador|~trabaja todavia en trigo',
		{ if: / (?:wrong|clarity|trigo|recruiter|linkedin|equivocas|reclutador) / },
	);
	Q(
		'No bank is connected to it: you write down what comes in and what goes out. Two phones can stay in sync, through a Supabase project of your own.',
		'No se conecta con ningún banco: apuntas tú lo que entra y lo que sale. Lo que sí puede es tener dos móviles al día, con un proyecto de Supabase tuyo.',
		N('is Fulla free?||¿Fulla es gratis?', 'open Fulla||abre Fulla'),
		'does fulla connect to my bank|does it sync with the bank|does it import bank transactions|does it read my bank account|bank integration|~se sincroniza con el banco|~se conecta con mi banco|~importa los movimientos del banco|~fulla lee mi cuenta del banco',
		Object.assign(() => ({ go: [by.fulla], topic: by.fulla }), { if: / (?:bank\w*|banco\w*) / }),
	);
	Q(
		'A spreadsheet will do sums all day. Fulla remembers whose turn it is: it splits what you share, works out the fewest payments to be even, and it lives on your phone, offline.',
		'Una hoja de cálculo suma todo lo que quieras. Fulla además reparte lo que compartís, calcula los mínimos pagos para quedar en paz y va en el móvil, sin conexión.',
		N('is Fulla free?||¿Fulla es gratis?', 'open Fulla||abre Fulla'),
		'why not just use excel|difference between fulla and a spreadsheet|is it better than excel|what does fulla do that excel does not|fulla or splitwise|~que diferencia hay entre fulla y una hoja de excel|~por que no usar excel|~es mejor que un excel|~en que se diferencia de splitwise',
		Object.assign(() => ({ go: [by.fulla], topic: by.fulla }), { if: / (?:excel|spreadsheet|splitwise|hoja) / }),
	);
	Q(
		'By shape and by meaning. First I look for names: a job, a project, a technology. Then I compare your sentence with thousands I was given and pick the closest. No model writes my lines, which is why I can run with the wifi off.',
		'Por la forma y por el sentido. Primero busco nombres: un trabajo, un proyecto, una tecnología. Luego comparo tu frase con miles que ya me dieron y me quedo con la más cercana. Ningún modelo escribe lo que digo, y por eso funciono sin wifi.',
		N('what do you not know?||¿qué no sabes?', 'what can you do?||¿qué puedes hacer?'),
		'how do you understand me|so how do you understand me|how can you understand what i write|how do you know what i mean|how do you work without ai|what is behind this chat|how was this chat made|~y como me entiendes|~como entiendes lo que escribo|~como sabes lo que quiero decir|~como funcionas sin ia|~como esta hecho este chat',
	);
	Q(
		"Then he'd settle in fast. My notes have nothing on what he'd find too small, so put it to him the way it is: the work, the pay, where it could go. He can say no, but let him be the one to say it.",
		'Pues se haría pronto con el puesto. Mis notas no dicen qué le parecería poco, así que cuéntaselo tal cual: el trabajo, el sueldo y hacia dónde puede crecer. Que sea él quien diga que no.',
		HI,
		'he seems overqualified for us|is he overqualified|he is too good for us|would he be bored here|he is too expensive for us probably|~parece sobrecualificado|~esta sobrecualificado|~se aburriria con nosotros|~seguro que es muy caro para nosotros|~es demasiado para nosotros',
	);
	Q(
		"I don't have his rates, and it depends on what you need: write to him with the idea and a budget, and he can tell you yes or no.",
		'No tengo sus tarifas, y depende de lo que necesites. Escríbele con la idea y un presupuesto, y te dirá si sí o si no.',
		N('open an email||escríbele un correo', 'what did he do as a freelancer?||¿qué hizo como freelance?'),
		'how much would it be|how much does he charge for a website|what are his freelance rates|what would an online shop cost|price for an app|how much per hour|~cuanto costaria|~cuanto cobra por una web|~cuanto me saldria|~que tarifa tiene|~cuanto por hora|~presupuesto para una tienda online',
		{ src: 'none', if: / (?:how much|cost|charge|rates?|price|cuanto|cobra|tarifa\w*|presupuesto|saldria) / },
	);
	Q(
		"In every picture I have, which is one. The dog doesn't wear any, so she's the one watching.",
		'En todas las fotos que tengo, que es una. La perra no lleva, así que la que vigila es ella.',
		N('who is Luna?||¿quién es Luna?', 'can I pet her?||¿la puedo acariciar?'),
		'does he always wear sunglasses|why is he wearing sunglasses|take off his glasses|why the sunglasses|is it sunny in there|~siempre lleva gafas de sol|~por que lleva gafas de sol|~quitale las gafas|~a que vienen las gafas',
		{ if: / (?:sunglasses|glasses|sunny|gafas) / },
	);
	Q(
		'Outside work my notes are short, and Luna fills most of them: a dog who sleeps next to him while he codes. The rest you can guess from what he builds: a card game, outdoor routes, a music player and a lot of keyboard.',
		'De lo personal tengo poco, y casi todo es Luna: una perra que duerme a su lado mientras programa. Lo demás se adivina por lo que construye: un juego de cartas, rutas por el campo, un reproductor de música y mucho teclado.',
		N('who is Luna?||¿quién es Luna?', 'show the keyboard||enseña el teclado'),
		'and personally|what about his personal life|what is he like outside work|who is he outside of work|tell me something personal|what does he do for fun|what are his hobbies|~y en lo personal|~como es fuera del trabajo|~cuentame algo personal|~que hace en su tiempo libre|~que aficiones tiene',
	);
	Q(
		"The nearest thing in my notes is Vecinal, where every community is isolated from the rest and only ever sees its own data. Which login method he uses isn't there, so ask him.",
		'Lo más cercano en mis notas es Vecinal, donde cada comunidad está aislada y solo ve sus datos. Qué método de acceso usa no está ahí, así que pregúntaselo.',
		N('how does Vecinal work?||¿cómo funciona Vecinal?', 'what about security?||¿y de seguridad?'),
		'and auth|does he have experience with auth|has he done authentication|has he worked with oauth|login systems|does he know jwt|roles and permissions experience|~y autenticacion|~sabe de autenticacion|~ha hecho login y permisos|~sabe oauth|~ha trabajado con roles y permisos',
		() => ({ chips: [by.vecinal] }),
	);
	Q(
		"How he'd draw it on a whiteboard I can't tell you: that's an interview, and it should be his. What I can show is that he has used the usual pieces: Redis, Celery, WebSockets and three balanced workers in Alavera.",
		'Cómo lo dibujaría en una pizarra no te lo puedo decir: eso es la entrevista, y le toca a él. Lo que sí puedo enseñarte es que ha usado las piezas: Redis, Celery, WebSockets y tres procesos balanceados en Alavera.',
		N('how does Alavera work?||¿cómo funciona Alavera?', 'what should I ask him in an interview?||¿qué le pregunto en una entrevista?'),
		'how would he design a rate limiter|how would he design twitter|system design question|how would he scale this|how would he design a url shortener|how would he solve caching|design a chat system|~como disenaria un rate limiter|~como escalaria una aplicacion|~pregunta de system design|~como disenaria un twitter|~como resolveria la cache',
		() => ({ go: [by.alavera] }),
	);
	Q(
		"Swapkin only changes which of your own accounts is active. What each provider's terms allow is theirs to say and changes over time, so read them before you use it. I'm a cursor, not a lawyer.",
		'Swapkin solo cambia cuál de tus propias cuentas está activa. Lo que permite cada proveedor lo dicen sus condiciones, que además cambian, así que léelas antes. Soy un cursor, no un abogado.',
		N('how does Swapkin work?||¿cómo funciona Swapkin?', 'open Swapkin||abre Swapkin'),
		'is swapkin against the terms of service|is swapkin legal|will i get banned for using swapkin|is that allowed|does it break the rules|~swapkin incumple las condiciones|~es legal swapkin|~me pueden banear por usar swapkin|~esta permitido',
		Object.assign(() => ({ go: [by.swapkin], topic: by.swapkin }), { if: / (?:terms|legal|banned|allowed|rules|condiciones|banear|permitido) / }),
	);
	Q(
		"It keeps track of who has paid their fees. Taking the money itself, by card or bank, isn't in my notes.",
		'Lleva la cuenta de quién ha pagado su cuota. Cobrar el dinero, por tarjeta o por banco, no aparece en mis notas.',
		N('how does Vecinal work?||¿cómo funciona Vecinal?', 'can I see it?||¿se puede ver?'),
		'does vecinal handle payments|can neighbours pay with vecinal|does it take card payments|can you pay the fees in the app|~vecinal gestiona pagos|~se puede pagar la cuota con vecinal|~se paga con tarjeta',
		Object.assign(() => ({ go: [by.vecinal], topic: by.vecinal }), { if: / (?:pay\w*|card|pago\w*|pagar|paga|tarjeta) / }),
	);
	Q(
		"In a team: code reviews, product and QA at Smith.ai, stand-ups and two-week sprints at TRIGO. What he's like with people you'll learn faster from a chat with him.",
		'En equipo: revisiones de código, producto y QA en Smith.ai; daily y sprints de dos semanas en TRIGO. Cómo se lleva con la gente te lo dirá mejor una charla con él.',
		ASK,
		'is he a team player|is he easy to work with|how does he handle conflict|how does he take feedback|how does he communicate|is he good with people|soft skills|~trabaja bien en equipo|~es facil trabajar con el|~como lleva los conflictos|~como encaja las criticas|~habilidades blandas|~se comunica bien',
	);
	Q(
		'A bug, a client, a deadline: those stories are his, and I don’t have one. Ask him about Alavera’s real-time matches: he says that was the hardest thing he has built.',
		'Un bug, un cliente, una fecha: esas historias son suyas, y yo no tengo ninguna. Pregúntale por el tiempo real de Alavera: dice que es lo más difícil que ha hecho.',
		ASK,
		'tell me about a time he failed|what was his biggest mistake|worst bug he ever had|tell me about a difficult deadline|a time he disagreed with someone|~cuentame una vez que fallo|~cual fue su mayor error|~su peor bug|~una vez que tuvo un conflicto',
	);
	Q(
		"Not that I can see. The closest are Alavera's live matches over WebSockets and background jobs with Celery and Redis.",
		'Que yo vea, no. Lo más parecido son las partidas en vivo por WebSockets de Alavera y los trabajos en segundo plano con Celery y Redis.',
		N('how does Alavera work?||¿cómo funciona Alavera?', 'match a job offer||analiza una oferta'),
		'experience with microservices|has he worked with microservices|event driven architecture|has he used message queues|experience with kafka or rabbitmq|~experiencia con microservicios|~ha trabajado con microservicios|~arquitectura orientada a eventos|~ha usado colas de mensajes',
		() => ({ go: [by.alavera] }),
	);
	Q(
		"The agent gets a no, and that command doesn't run. That is the point of agentglass: a dangerous command waits for a person. On this page's cover you can press Allow and see what you'd have avoided.",
		'El agente recibe un no y ese comando no se ejecuta. Es la gracia de agentglass: lo peligroso espera a una persona. En la portada de esta página puedes pulsar Allow y ver lo que te habrías ahorrado.',
		N('what is agentglass?||¿qué es agentglass?', 'open the agentglass demo||abre la demo de agentglass'),
		'what happens if i press deny in agentglass|what happens if i deny|what happens when i allow a command|~que pasa si le doy a denegar en agentglass|~que pasa si digo que no en agentglass|~que pasa si le doy a allow',
		Object.assign(() => ({ go: [by.agentglass], topic: by.agentglass }), {
			if: / (?:deny|allow|approval|approve|denegar|digo que no|aprueba|aprobar|permitir) /,
		}),
	);
	Q(
		"Cloud bills aren't in my notes. What is: AWS and Terraform at Smith.ai, and AWS at OXYGEN. Whether he has kept a bill under control is a good thing to ask him.",
		'Las facturas de la nube no están en mis notas. Lo que sí: AWS y Terraform en Smith.ai, y AWS en OXYGEN. Si ha tenido que controlar una factura, pregúntaselo.',
		ASK,
		'does he have experience managing cloud costs|has he managed a budget|can he keep the aws bill down|cost optimisation experience|finops|~sabe controlar costes en la nube|~ha gestionado presupuestos|~optimizacion de costes en aws',
		() => ({ chips: [by.smith, by.oxygen] }),
	);
	Q(
		'Not that my notes say. Every job on the page is based in Seville or remote, and nobody wrote down who sat where. What helps: he works in English at a professional level, remotely.',
		'Mis notas no lo dicen. Sus trabajos aquí son en Sevilla o en remoto, y nadie apuntó desde dónde estaba el resto. Lo que ayuda: trabaja en remoto y se maneja en inglés a nivel profesional.',
		N('how is his English?||¿qué tal su inglés?', 'what time is it there?||¿qué hora es allí?'),
		'has he worked with people in other countries|has he worked with international teams|experience with distributed teams across countries|has he worked abroad|~ha trabajado con equipos en otros paises|~ha trabajado en equipos internacionales|~ha trabajado en el extranjero|~ha vivido fuera',
		{ if: / (?:countries|country|international|abroad|distributed|paises|pais|internacional\w*|extranjero|fuera) / },
	);
	Q(
		"For what he has carried, more than for his title. He was the only developer on a company's product for 1 year and 4 months, so every decision landed on him. If your senior role needs years on paper, he's short. If it needs someone who has owned something, talk to him.",
		'Por lo que ha llevado, más que por el título. Fue el único desarrollador del producto de una empresa durante 1 año y 4 meses, con todas las decisiones encima. Si tu puesto senior pide años en el papel, se queda corto. Si pide a alguien que haya respondido por algo, habla con él.',
		N('what did he do at TRIGO?||¿qué hizo en TRIGO?', 'match a job offer||analiza una oferta'),
		'why should i consider him for a senior role|so why should i consider him for a senior role|can he do a senior job|is he ready for a senior position|would he survive a senior interview|~por que deberia considerarlo para un puesto senior|~esta preparado para un puesto senior|~puede con un puesto senior|~por que cogerle para senior',
		Object.assign(() => ({ go: [by.trigo] }), { if: / senior / }),
	);
	Q(
		'Ten projects have a cover on this page, and eight of those have public code. Alavera and Vecinal are private. Then there are the small tools, two client sites and his class projects.',
		'Diez proyectos tienen portada en esta página, y ocho de ellos el código público. Alavera y Vecinal son privados. Aparte están las herramientas pequeñas, dos webs de clientes y los de clase.',
		N('which projects are open source?||¿qué proyectos son de código abierto?', 'which project is best?||¿cuál es el mejor proyecto?'),
		'how many projects does he have and how many are open source|how many of his projects are public|how many are open source|~cuantos proyectos tiene en total y cuantos son open source|~cuantos son de codigo abierto|~cuantos proyectos son publicos',
		{ if: / (?:how many|cuantos|cuantas) / },
	);
	Q(
		'Yes: Django comes with its own. At Smith.ai, at TRIGO and in Alavera, Rumio and Vecinal, that is what stands between his Python and PostgreSQL.',
		'Sí: Django trae el suyo. En Smith.ai, en TRIGO y en Alavera, Rumio y Vecinal, es lo que hay entre su Python y PostgreSQL.',
		N('how long with Django?||¿cuánto tiempo con Django?', 'what is an ORM?||¿qué es un ORM?'),
		'does he use an orm|which orm does he use|has he used an orm|does he use the django orm|does he write sql or use an orm|~usa un orm|~que orm usa|~ha usado algun orm',
		Object.assign(() => ({ chips: [by.smith, by.trigo, by.alavera] }), { if: / orm / }),
	);
	Q(
		"He hasn't told me what he dislikes at work, and that one I'd rather not guess. It's a good question for him: the pause before the answer says a lot.",
		'No me ha contado qué es lo que menos le gusta, y eso no lo voy a adivinar. Pregúntaselo a él: el silencio antes de contestar dice mucho.',
		ASK,
		'what does he hate doing|what does he like least|what does he dislike about his job|what part of the job does he not enjoy|what kind of work does he not want|~que es lo que menos le gusta hacer|~que odia hacer|~que no le gusta de su trabajo|~que tipo de trabajo no quiere',
		{ src: 'none', if: / (?:hate|least|dislike|not enjoy|not want|menos|odia|no le gusta|no quiere) / },
	);
	Q(
		"Because leaving her out would have been a lie. Luna is his dog, and while he codes she's on his lap or asleep right next to him. She's closer to the work than I am.",
		'Porque dejarla fuera habría sido mentir. Luna es su perra, y mientras él programa está en sus piernas o durmiendo justo al lado. Está más cerca del trabajo que yo.',
		N('what is Luna’s story?||¿cuál es la historia de Luna?', 'can I pet her?||¿la puedo acariciar?'),
		'why is there a dog on the website|why the dog|why did he put his dog on the page|what does the dog have to do with anything|~por que hay una perra en la web|~por que sale un perro|~que pinta la perra aqui|~a que viene la perra',
		Object.assign(() => ({ go: [by.about] }), { if: / (?:dog|perra|perro) / }),
	);
	Q(
		"Before April 2022 my notes have one thing: from October 2021 he was on a part-time full-stack bootcamp at Reboot Academy. What came before that, he hasn't written down.",
		'De antes de abril de 2022 mis notas solo tienen una cosa: desde octubre de 2021 hacía un bootcamp full-stack a tiempo parcial en Reboot Academy. Lo anterior no lo ha escrito.',
		N('how did he get into tech?||¿cómo llegó a la programación?', 'what did he study?||¿qué estudió?'),
		'what did he do before 2022|what was he doing before 2021|what did he do before clarity|what did he do before recruiting|~que hacia antes de 2022|~que hacia antes de clarity|~a que se dedicaba antes de recursos humanos|~que hizo antes de 2021',
		Object.assign(() => ({ go: [by.reboot] }), { if: / (?:before|antes) (?:de )?(?:2022|2021|2020|clarity|recruiting|rrhh|recursos) / }),
	);
	Q(
		"The name isn't explained in my notes. My reading: agents, and a pane of glass so you can see what they're up to. If that's wrong, blame me, not him.",
		'El nombre no lo explican mis notas. Yo lo leo así: agentes, y un cristal para ver qué andan haciendo. Si no es eso, la culpa es mía, no suya.',
		N('what is agentglass?||¿qué es agentglass?', 'why did he build agentglass?||¿por qué hizo agentglass?'),
		'why is it called agentglass|where does the name agentglass come from|what does agentglass mean|~por que se llama agentglass|~de donde viene el nombre de agentglass|~que significa agentglass',
		Object.assign(() => ({ go: [by.agentglass], topic: by.agentglass }), { if: / (?:called|name|mean|llama|nombre|significa) / }),
	);
	Q(
		'He has worked with the pieces alone. At TRIGO he was the only developer, with Docker and Nginx. And the pipelines in Alavera and Rumio are his: tests run on every change.',
		'Las piezas ya las ha llevado él solo: en TRIGO era el único desarrollador, con Docker y Nginx, y los pipelines de Alavera y Rumio son suyos, con tests en cada cambio.',
		N('does he write tests?||¿escribe tests?', 'what did he do at TRIGO?||¿qué hizo en TRIGO?'),
		'could he set it up on his own|can he set up ci cd by himself|could he do it alone|can he do devops alone|~lo podria hacer el solo|~podria montarlo el solo|~puede montar el ci cd solo|~sabria hacerlo sin ayuda',
		Object.assign(() => ({ chips: [by.trigo, by.alavera, by.rumio] }), { if: / (?:alone|on his own|by himself|solo|sin ayuda) / }),
	);
	const TRG = N('what did he do at TRIGO?||¿qué hizo en TRIGO?', 'match a job offer||analiza una oferta');
	Q(
		'Yes. At TRIGO, in Seville, he was the only developer for 1 year and 4 months: backend, frontend, requirements and all. The other proof is Alavera, whose backend he built.',
		'Sí. En TRIGO, en Sevilla, fue el único desarrollador durante 1 año y 4 meses: backend, frontend, requisitos y todo. La otra prueba es Alavera, cuyo backend ha hecho él.',
		TRG,
		'i need someone who can own a backend alone has he done that|can he own a backend on his own|has he owned a backend end to end|has he ever been the only developer|can he own a whole product alone|has he run a backend by himself|~necesito a alguien que lleve un backend solo lo ha hecho|~puede llevar un backend el solo|~ha sido alguna vez el unico desarrollador|~ha llevado un producto entero solo',
		() => ({ topic: by.trigo, go: [by.trigo] }),
	);
	Q(
		"No template: he built it for himself. The letters and the keyboard are 3D, the covers play on their own, and I'm the cursor who answers. Ask me anything about him.",
		'Sin plantilla: la hizo para él. Las letras y el teclado son 3D, las portadas se mueven solas y yo soy el cursor que contesta. Pregúntame lo que quieras de él.',
		N('how was this site made?||¿cómo está hecha esta web?', 'what can you do?||¿qué puedes hacer?'),
		'whats the deal with this site is it a template|is this a template|is this site a template|did he use a template for this|is this a wordpress theme|did he buy this template|~esto es una plantilla|~es una plantilla esta web|~ha usado una plantilla|~esto es wordpress',
		{ if: / (?:template|theme|wordpress|plantilla) / },
	);
	Q(
		'Fair thing to ask of anyone who builds with agents. The code is public, so check: Alavera aside, agentglass and Rumio have their tests and history in the open. Read a pull request, not my word.',
		'Es justo preguntárselo a quien programa con agentes. El código es público, así que se puede comprobar: agentglass y Rumio tienen sus tests y su historial a la vista. Fíate de una pull request, no de mí.',
		N('does he write tests?||¿escribe tests?', 'open agentglass||abre agentglass'),
		'is it any good or just ai slop|is this just ai slop|is his code ai generated garbage|is it vibe coded|did he just vibe code it|isnt this all ai generated|~es bueno o es basura hecha con ia|~esto es todo generado por ia|~lo ha hecho todo la ia|~es codigo basura de ia',
		{ if: / (?:slop|vibe|vibes|ai|ia|garbage|basura|generated|generado) / },
	);
	Q(
		"A normal web request is a letter: you ask, it answers, done. A WebSocket is a phone call: the line stays open and both sides talk whenever they like. In Alavera that is how each player sees the other's move the moment it happens. PeekBeats, a class project he built with two others, uses them too.",
		'Una petición web normal es una carta: preguntas, contesta y se acabó. Un WebSocket es una llamada: la línea queda abierta y los dos hablan cuando quieren. En Alavera, así ve cada jugador la jugada del otro al instante. PeekBeats, un proyecto de clase que hizo con dos compañeros, también los usa.',
		N('how does Alavera work?||¿cómo funciona Alavera?', 'how do you test real time?||¿ha trabajado con tiempo real?'),
		'explain what a websocket is and where he used it|what is a websocket|what are websockets and where does he use them|explain websockets|whats a websocket in plain words|~que es un websocket|~que es un websocket y donde lo ha usado|~explicame los websockets|~para que sirve un websocket',
		() => ({ topic: by.alavera, go: [by.alavera] }),
	);
	Q(
		"As far as my notes go, yes: they say she's always on his lap or asleep right next to him. I'll keep it in the present tense.",
		'Según mis notas, sí: dicen que siempre está en sus piernas o dormida justo al lado. En presente se queda.',
		N('tell me more about Luna||cuéntame más de Luna', 'can I pet her?||¿la puedo acariciar?'),
		'is luna still alive|is the dog alive|is she still alive|is his dog still around|~esta viva luna|~sigue viva la perra|~esta viva la perra|~luna sigue viva',
		{ if: / (?:alive|around|viva|vive) / },
	);
	Q(
		"Two semicolons and a warm pixel. Cursors don't eat, but we do blink on an empty stomach.",
		'Dos puntos y coma y un píxel templado. Los cursores no comemos, pero parpadear en ayunas sí que lo hacemos.',
		N('tell me a joke||cuéntame un chiste', 'what can you do?||¿qué puedes hacer?'),
		'what did you have for breakfast|what did you eat today|are you hungry|what do you eat|what is your favourite food|did you have lunch|~que has desayunado|~que has comido hoy|~tienes hambre|~que comes tu|~cual es tu comida favorita',
		{ if: / (?:breakfast|eat|hungry|food|lunch|dinner|desayunado|comido|hambre|comes|comida|cenado) / },
	);
	Q(
		"Not on Windows: Swapkin lives in the bar of Omarchy, a Linux desktop. On Windows the thing to try from him is agentglass's live demo, which runs in the browser.",
		'En Windows, no: Swapkin vive en la barra de Omarchy, un escritorio Linux. Desde Windows, lo que puedes probar suyo es la demo de agentglass, que va en el navegador.',
		N('open agentglass||abre agentglass', 'what can I try now?||¿qué puedo probar ya?'),
		'does swapkin work on windows|can i use swapkin on windows|swapkin for windows|swapkin on a mac|~swapkin funciona en windows|~swapkin sirve en windows|~puedo usar swapkin en windows',
		{ if: / (?:windows|mac|macos) / },
	);
	/*b22*/
	Q(
		'I’m rules and a search, and I say so to anyone who asks. The part that isn’t fake is what I tell you: his CV, his repositories and what he answered when I had gaps. Test me with something you can check.',
		'Soy reglas y un buscador, y se lo digo a quien pregunte. Lo que no es de mentira es lo que cuento: su CV, sus repositorios y lo que él contestó cuando me faltaba algo. Ponme a prueba con algo que puedas comprobar.',
		N('which projects are open source?||¿qué proyectos son open source?', 'what do you not know?||¿qué no sabes?'),
		'so it is fake|so you are fake|is this chat fake|so you are not real ai|is this just a script|so you are just if statements|so it is just canned answers|are these answers canned|~entonces es mentira|~o sea que eres falso|~son respuestas enlatadas|~entonces no eres una ia de verdad|~eres un monton de ifs',
		{ if: / (?:fake|real|script|if|ifs|canned|mentira|falso|enlatadas|verdad|scripted) / },
	);
	Q(
		'For the boss: he ran a company’s whole product alone for 1 year and 4 months. He now works full-stack at Smith.ai, with Python, Django, TypeScript and Vue. And he built agentglass, a tool he uses every day, and gave the code away.',
		'Para el jefe: llevó él solo el producto entero de una empresa durante 1 año y 4 meses. Ahora es full-stack en Smith.ai, con Python, Django, TypeScript y Vue. Y construyó agentglass, una herramienta que usa a diario, y regaló el código.',
		N('match a job offer||analiza una oferta', 'open the cv||abre el cv'),
		'give me 3 bullet points for my boss|three bullets i can send to my manager|what do i tell my boss about him|summary for my boss|bullet points i can forward|something i can paste to the hiring manager|give me something to send to my cto|~dame tres puntos para mi jefe|~que le digo a mi jefe|~un resumen para mi jefe|~algo que le pueda reenviar a mi cto',
		{ if: /^(?!.* (?:last|ex|former|ultimo|anterior|say|diria) ).* (?:boss|manager|cto|ceo|jefe|jefa|forward|reenvi\w*|bullets?|colleagues?) / },
	);
	Q(
		'I’d ask how he works with others: at TRIGO he was the sole developer, and at Smith.ai there is a team and code reviews are part of the job. And I’d ask about what isn’t in his work yet, like Kubernetes, Azure or Go.',
		'Yo preguntaría cómo trabaja con otros: en TRIGO era el único desarrollador, y en Smith.ai hay equipo y las revisiones de código son parte del trabajo. Y por lo que aún no sale en su trabajo, como Kubernetes, Azure o Go.',
		N('has he led a team?||¿ha dirigido un equipo?', 'what should I ask him in an interview?||¿qué le pregunto en una entrevista?'),
		'if you were a hiring manager what would worry you|what would worry you about hiring him|any red flags|what are the red flags in his cv|what is the risk of hiring him|what should i be worried about|why would someone reject him|what would make me say no|~que te preocuparia si tuvieras que contratarle|~alguna bandera roja|~que riesgos tiene contratarle|~por que le rechazarian|~que me deberia preocupar',
		{ if: / (?:worr\w+|flags?|risks?|reject|no|preocup\w*|bandera\w*|riesgos?|rechaz\w*|concerns?) / },
	);
	Q(
		'How he debugs isn’t in my notes, and I’d rather not guess. What I can show: 226 test suites on Alavera and tests on every change in agentglass, which is where a bug gets caught before anyone sees it.',
		'Cómo depura no está en mis notas, y prefiero no suponerlo. Lo que sí enseño: 226 baterías de pruebas en Alavera y tests con cada cambio en agentglass, que es donde se caza un fallo antes de que lo vea nadie.',
		N('does he write tests?||¿escribe tests?', 'what is his strongest skill?||¿cuál es su punto fuerte?'),
		'how good is he at debugging|is he good at finding bugs|can he debug hard problems|how does he debug|is he good with performance problems|can he fix slow apps|has he optimised anything|has he ever improved performance|~se le da bien depurar|~sabe encontrar errores|~como depura|~ha optimizado algo alguna vez|~sabe arreglar aplicaciones lentas',
		{ if: / (?:debug\w*|bugs?|performance|slow|optimi\w+|depura\w*|errores|lentas?|rendimiento) / },
	);
	Q(
		'This year, Smith.ai, full-stack. Before that, TRIGO on his own, from September 2024 to December 2025. And since May 2026 his own projects have been coming out in public: PawCook, Rumio, agentglass, Fulla, Solfa, Swapkin, context-diet and Rigset.',
		'Este año, Smith.ai, de full-stack. Antes, TRIGO él solo, de septiembre de 2024 a diciembre de 2025. Y desde mayo de 2026 han ido saliendo sus proyectos públicos: PawCook, Rumio, agentglass, Fulla, Solfa, Swapkin, context-diet y Rigset.',
		N('what does he do at Smith?||¿qué hace en Smith?', 'what did he do at TRIGO?||¿qué hizo en TRIGO?'),
		'what has he done in the last two years|what has he been doing lately|what has he been up to recently|what did he do in the last couple of years|his recent work|what is his most recent experience|~que ha hecho en los ultimos dos anos|~que ha estado haciendo ultimamente|~en que ha trabajado estos ultimos anos|~que ha hecho ultimamente|~su experiencia mas reciente',
		{ if: / (?:last|lately|recent\w*|couple|ultim\w+|estos) / },
	);
	Q(
		'That’s for him to say, and there’s no contract on the table: he’s staying at Smith.ai. What I can tell you is that he keeps private things private. Two of his projects have closed code, and I don’t get to see it either.',
		'Eso lo tiene que decir él, y no hay contrato sobre la mesa: se queda en Smith.ai. Lo que sí te digo es que lo privado lo mantiene privado. Dos de sus proyectos tienen el código cerrado, y yo tampoco lo veo.',
		ASK,
		'would he sign an nda|will he sign a non disclosure agreement|can he keep a secret|is he discreet|non compete|~firmaria un nda|~firmaria un acuerdo de confidencialidad|~es discreto|~sabe guardar un secreto',
		{ if: / (?:nda|disclosure|confidencial\w*|secret|secreto|discreet|discreto|compete) / },
	);
	Q(
		'I can’t book him, but he reads his email: tell him what it’s about and propose two times. He’s on Seville time.',
		'Yo no puedo darte cita, pero él lee su correo: cuéntale de qué va y propón un par de horas. Va con la hora de Sevilla.',
		N('open an email||escríbele un correo', 'what time is it there?||¿qué hora es allí?'),
		'can i interview him in the afternoon|can we schedule an interview|is he free for an interview this week|when can i interview him|can we book a call|can i get 15 minutes with him|~se le puede entrevistar por la tarde|~cuando le puedo entrevistar|~podemos agendar una entrevista|~tendria un hueco esta semana|~quince minutos con el',
		{ if: / (?:interview|call|minutes|free|book|schedule|entrevist\w*|hueco|agendar|minutos) / },
	);
	Q(
		'He was one, for a year: he looked for candidates and did first interviews at Clarity AI. So he knows how many tabs you have open. I like them too. They ask the best questions, right after the ones who ask about Luna.',
		'Él fue uno, durante un año: buscaba candidatos y hacía primeras entrevistas en Clarity AI. Así que sabe cuántas pestañas tienes abiertas. A mí también me caen bien. Hacen las mejores preguntas, justo después de los que preguntan por Luna.',
		N('why did he work as a recruiter?||¿por qué trabajó de reclutador?', 'match a job offer||analiza una oferta'),
		'what do you think of recruiters|do you like recruiters|does he like recruiters|does he hate recruiters|what does he think about recruiters|is he annoyed by recruiters|~que opinas de los recruiters|~que piensa de los reclutadores|~te caen bien los reclutadores|~odia a los reclutadores',
		{ if: / (?:recruiters?|reclutador\w*|headhunters?) / },
	);
	Q(
		'I speak two: Spanish and English. In French I can only blink. His are the same two: Spanish from home, English for work.',
		'Hablo dos: español e inglés. En francés solo sé parpadear. Los suyos son los mismos: español de casa e inglés para trabajar.',
		N('who is he?||¿quién es?', 'what can you do?||¿qué puedes hacer?'),
		'can you speak french|do you speak german|can we talk in italian|parlez vous francais|do you speak other languages|sprechen sie deutsch|can you answer in portuguese|~puedes hablar en frances|~hablas aleman|~hablas otros idiomas|~podemos hablar en italiano',
		{
			if: / (?:french|german|italian|francais|deutsch|portuguese|frances|aleman|italiano|portugues|languages|idiomas|chinese|chino|japanese|catalan|euskera|gallego) /,
		},
	);
	Q(
		'It’s a drawing of him, not a photo, with Luna in his arms. LinkedIn is the place for a face without ink.',
		'Es un dibujo suyo, no una foto, con Luna en brazos. Para verle la cara sin tinta está LinkedIn.',
		N('who is Luna?||¿quién es Luna?', 'his linkedin?||¿su linkedin?'),
		'is the photo real|is that really him in the picture|is that a real photo|is the picture ai generated|does he really look like that|~la foto es de verdad|~es el de verdad el del dibujo|~esa foto es real|~es asi de verdad|~la imagen es de ia',
		{ if: / (?:photo|picture|drawing|look|image|foto|dibujo|imagen|cara|asi|portrait|retrato) / },
	);
	Q(
		'Don’t make me choose, they can hear us. If something had to go, I’d fold away the class projects. They already are: everyone starts somewhere.',
		'No me hagas elegir, que nos oyen. Si algo tuviera que irse, plegaría los proyectos de clase. Ya lo están: todo el mundo empieza en algún sitio.',
		N('his class projects?||¿sus proyectos de clase?', 'which project is best?||¿cuál es el mejor proyecto?'),
		'which project would you delete|which is his worst project|what is the worst thing he built|which project is the weakest|which one should he remove|~que proyecto borrarias|~cual es su peor proyecto|~que es lo peor que ha hecho|~cual quitarias',
		{ if: /^(?=.* (?:project|proyecto|built|thing|one|hecho|cual) ).* (?:delete|worst|weakest|remove|borrar\w*|peor|quitar\w*|kill) / },
	);
	Q(
		'Numbers aren’t mine to discuss. Put it in an email and he’ll answer you himself.',
		'De cifras no hablo yo. Ponlo en un correo y te contesta él.',
		N('does he take freelance work?||¿acepta encargos?', 'how do I contact him?||¿cómo le contacto?'),
		'we pay 80k interested|we offer 70k would he come|we pay 100k|what if we pay him double|would he move for more money|could money convince him|~pagamos 60k le interesa|~ofrecemos 50 mil|~y si le pagamos el doble|~se cambiaria por mas dinero|~por cuanto se cambiaria',
		{ if: / (?:\d+ ?k|\d+ ?mil|double|doble|money|dinero|cuanto|salary|sueldo) / },
	);
	Q(
		'How he takes criticism isn’t in my notes. What is: his code is reviewed at Smith.ai, he reviews other people’s, and he did both at OXYGEN too.',
		'Cómo se toma las críticas no está en mis notas. Lo que sí: en Smith.ai revisan su código, él revisa el de otros, y en OXYGEN ya hacía las dos cosas.',
		ASK,
		'how does he take feedback|how does he handle criticism|is he ok with feedback|does he take criticism well|does he get defensive|~como se toma las criticas|~acepta bien el feedback|~se enfada si le corriges|~como lleva las criticas',
		{ if: / (?:feedback|critici\w+|defensive|critic\w+|corrig\w+) / },
	);
	Q(
		'Yes, and you can judge for yourself: agentglass has a docs folder with installation, configuration and plugins, and his other public projects each have a README written for the person who’ll use it.',
		'Sí, y lo puedes juzgar tú: agentglass tiene una carpeta de documentación con instalación, configuración y plugins, y los demás proyectos públicos llevan un README escrito para quien los va a usar.',
		N('open agentglass||abre agentglass', 'does he write tests?||¿escribe tests?'),
		'does he document his code|does he write documentation|is his code documented|are his projects documented|does he write good readmes|~documenta su codigo|~escribe documentacion|~estan documentados sus proyectos|~hace buenos readmes',
		{ if: / (?:docs?|document\w*|readmes?) / },
	);
	Q(
		'Married, religion, politics, how he votes: that’s his, and I don’t have it. I have his jobs, his code and his dog.',
		'Pareja, hijos, religión, a quién vota: eso es suyo y yo no lo tengo. Yo tengo sus trabajos, su código y a su perra.',
		N('who is Luna?||¿quién es Luna?', 'what are his hobbies?||¿qué aficiones tiene?'),
		'is he married|does he have kids|is he single|does he have a girlfriend|does he have a boyfriend|what are his politics|is he religious|who does he vote for|~esta casado|~tiene hijos|~tiene novia|~tiene novio|~esta soltero|~a quien vota|~es religioso',
		{
			if: / (?:married|kids|children|single|girlfriend|boyfriend|wife|husband|partner|politics|religious|vote|casad[oa]|hijos|novi[oa]|solter[oa]|vota|religios[oa]|pareja|mujer|marido) /,
		},
	);
	Q(
		'Email, LinkedIn and GitHub: those are the three I have. If he’s anywhere else, he hasn’t told me.',
		'Correo, LinkedIn y GitHub: esas tres tengo. Si anda por alguna más, no me lo ha contado.',
		N('his linkedin?||¿su linkedin?', 'his github?||¿su github?'),
		'is he on twitter|does he have instagram|what is his twitter|is he on x|is he on mastodon|does he have a youtube channel|what social media does he use|~tiene twitter|~tiene instagram|~que redes sociales usa|~tiene canal de youtube|~esta en x',
		{ if: / (?:twitter|instagram|mastodon|youtube|social|x|bluesky|tiktok|facebook|redes|canal|discord) / },
	);
	Q(
		'His own words when he answered: it isn’t like a job, it’s a passion. New projects while they’re still being discussed, and problems that have been stuck for a long time. That gets him out of bed. Luna helps.',
		'Con sus palabras: no es como un trabajo, es una pasión. Los proyectos nuevos cuando todavía se están hablando y los problemas que llevan mucho atascados. Eso le levanta de la cama. Luna ayuda.',
		N('what does he like least?||¿qué es lo que menos le gusta?', 'why did he build agentglass?||¿por qué hizo agentglass?'),
		'what motivates him|what drives him|what gets him excited|why does he code|why did he become a developer|does he love coding|is he passionate|~que le motiva|~que le mueve|~por que programa|~le apasiona programar|~que le ilusiona',
		{ if: / (?:motivat\w*|drives?|excite\w*|why|love\w*|passion\w*|motiva\w*|mueve|por que|apasiona\w*|ilusiona) / },
	);
	Q(
		'Not much of it is written down. What shows: he picks the tool the job needs, and he keeps the core apart from the web. In Alavera the rules are plain Python, with no framework inside, so they can be tested on their own.',
		'Poco hay escrito. Lo que se ve: elige la herramienta que pide el trabajo y separa el núcleo de la web. En Alavera las reglas son Python puro, sin framework dentro, así que se prueban solas.',
		N('how does Alavera work?||¿cómo funciona Alavera?', 'what does he care about?||¿qué le importa?'),
		'what is his approach to architecture|how does he structure a project|monolith or microservices|does he do clean architecture|how does he design software|what architecture does he prefer|~que arquitectura prefiere|~como estructura un proyecto|~monolito o microservicios|~como disena el software|~hace arquitectura limpia',
		{ if: / (?:architect\w*|structure|monolith\w*|microservices|design|arquitectura|estructura|monolito|microservicios|disena) / },
	);
	/*b23*/
	Q(
		'It isn’t sold and the code is private, so I can’t promise anything. If you run a building and want to see it, he’s the one to ask.',
		'No está a la venta y el código es privado, así que no te prometo nada. Si llevas una comunidad y quieres verlo, habla con él.',
		N('what can Vecinal do?||¿qué hace Vecinal?', 'how do I contact him?||¿cómo le contacto?'),
		'could i white label vecinal for my building|can i buy vecinal|can my community use vecinal|is vecinal for sale|how much is vecinal|can we use vecinal in our building|~puedo usar vecinal en mi comunidad|~se puede comprar vecinal|~cuanto cuesta vecinal|~quiero vecinal para mi edificio',
		{ if: /^(?=.* vecinal ).* (?:buy|sale|sell|sold|much|use|label|licen\w+|comprar?|cuesta|usar|quiero|venta|vende|contratar) / },
	);
	Q(
		'Yes, and it’s right here: the cover plays a match by itself. The cards and the board are the real ones.',
		'Sí, y está aquí mismo: la portada juega sola una partida. Las cartas y el tablero son los de verdad.',
		N('how does Alavera work?||¿cómo funciona Alavera?', 'is it public?||¿es pública?'),
		'is there a video of alavera|can i see alavera in action|is there a trailer for alavera|any gameplay footage|can i watch a match|~hay algun video de alavera|~se puede ver una partida|~hay trailer|~puedo ver alavera funcionando',
		Object.assign(() => ({ go: [by.alavera], topic: by.alavera }), { if: / (?:alavera|match|gameplay|partida|trailer|game|juego) / }),
	);
	Q(
		'What his job there lists: Python and Django, TypeScript and Vue, PostgreSQL, Redis, Celery, Docker, AWS, Terraform and GitHub Actions. What else the company runs, I don’t know.',
		'Lo que pone en su puesto: Python y Django, TypeScript y Vue, PostgreSQL, Redis, Celery, Docker, AWS, Terraform y GitHub Actions. Qué más usa la empresa, no lo sé.',
		N('what does he do at Smith?||¿qué hace en Smith?', 'how long with Django?||¿cuánto tiempo con Django?'),
		"what is smith.ai's tech stack|what does smith.ai run on|what technologies do they use at smith|what is inside smith's stack|which stack does his company use|~que stack usa smith|~que tecnologias usan en smith|~con que trabaja smith.ai",
		Object.assign(() => ({ go: [by.smith], topic: by.smith }), { if: / smith\w* |company|empresa/ }),
	);
	Q(
		'Nowhere. You type, I look it up here in your browser, and closing the tab forgets it. If I can’t answer, I write it on a slip at the end of the page, and it only leaves if you send it.',
		'En ningún sitio. Escribes, lo busco aquí en tu navegador y al cerrar la pestaña se olvida. Si no sé contestar, lo apunto en un papel al final de la página, y solo sale si lo envías tú.',
		N('how do you work?||¿cómo funcionas?', 'what do you not know?||¿qué no sabes?'),
		'where is my question stored|do you save my questions|do you store what i type|can he read this chat|will he see what i ask|where does my message go|who can read this|~donde se guarda lo que escribo|~guardas mis preguntas|~el puede leer esto|~va a ver lo que pregunto|~a donde va lo que escribo',
		{ if: / (?:store\w*|save\w*|read|see|go|guard\w*|leer|ver|va) / },
	);
	Q(
		'Music I know he likes; which music, he hasn’t told me. He did build his own player for YouTube Music, Solfa, so it’s never far.',
		'Que le gusta la música lo sé; cuál, no me lo ha dicho. Eso sí, se hizo su propio reproductor para YouTube Music, Solfa, así que lejos no la tiene.',
		N('what is Solfa?||¿qué es Solfa?', 'what are his hobbies?||¿qué aficiones tiene?'),
		'what is he listening to|what music does he listen to|what is his favourite band|what music does he like|what is his favourite song|does he listen to music while coding|~que musica escucha|~que esta escuchando|~cual es su grupo favorito|~que musica le gusta|~programa con musica',
		{ if: / (?:listen\w*|music|band|song|musica|grupo|cancion|escucha\w*) / },
	);
	Q(
		'It’s a split board of 56 keys with his own Miryoku layout, and the model you see is redrawn in 3D. Where he got his isn’t in my notes. The keycaps are KLP Lamé, an open design you can print, and the credit is under the keyboard.',
		'Es un teclado partido de 56 teclas con su propia versión de Miryoku, y el que ves está redibujado en 3D. Dónde consiguió el suyo no está en mis notas. Las teclas son KLP Lamé, un diseño abierto que puedes imprimir, y el crédito está bajo el teclado.',
		N('what is Miryoku?||¿qué es Miryoku?', 'show the keyboard||enséñame el teclado'),
		'what is his keyboard and where can i buy it|where can i buy that keyboard|where did he get his keyboard|how much is that keyboard|which keyboard is that|i want that keyboard|~donde se compra ese teclado|~que teclado es ese|~cuanto cuesta ese teclado|~donde compro uno igual|~quiero ese teclado',
		{ if: /^(?!.* (?:ver|see|show) ).* (?:buy|where|get|much|want|which keyboard|compr\w+|donde|cuesta|quiero|que teclado) / },
	);
	Q(
		'Download the .dmg from its GitHub releases, for Apple silicon or Intel, and drag it into Applications. It isn’t signed, so the first launch needs one command that the readme gives you.',
		'Descarga el .dmg de sus releases en GitHub, para Apple silicon o Intel, y arrástralo a Aplicaciones. No está firmado, así que la primera vez hace falta un comando que viene en el readme.',
		N('does it run on Windows?||¿funciona en Windows?', 'is agentglass safe?||¿agentglass es seguro?'),
		'how do i install agentglass on mac|how to install agentglass on macos|how do i get agentglass on my macbook|~como instalo agentglass en mac|~como se instala agentglass en un mac',
		Object.assign(
			() => ({
				go: [by.agentglass],
				topic: by.agentglass,
				gate: [L('open the agentglass releases', 'abrir las releases de agentglass'), 'https://github.com/SirAllap/agentglass/releases/latest'],
			}),
			{ if: / (?:mac|macos|macbook|apple) / },
		),
	);
	Q(
		'On Linux, take the AppImage or the .deb from its GitHub releases. On a Mac, the .dmg. The Windows installer exists, but nobody has confirmed it on a real machine. No terminal needed: the server is inside the app.',
		'En Linux, el AppImage o el .deb de sus releases en GitHub. En Mac, el .dmg. El instalador de Windows existe, pero nadie lo ha confirmado en una máquina real. No hace falta terminal: el servidor va dentro de la app.',
		N('what does agentglass need?||¿qué necesita agentglass?', 'is it free?||¿es gratis?'),
		'how do i install agentglass|how to install agentglass|where do i download agentglass|how do i get agentglass|~como instalo agentglass|~donde descargo agentglass|~como se instala agentglass',
		Object.assign(
			() => ({
				go: [by.agentglass],
				topic: by.agentglass,
				gate: [L('open the agentglass releases', 'abrir las releases de agentglass'), 'https://github.com/SirAllap/agentglass/releases/latest'],
			}),
			{ if: / agentglass / },
		),
	);
	Q(
		'None of its own. It’s a window for agents you already have: Claude Code, Codex, Gemini CLI or OpenCode. Each one brings its own model and its own bill.',
		'Ninguno propio. Es una ventana para los agentes que ya tienes: Claude Code, Codex, Gemini CLI u OpenCode. Cada uno trae su modelo y su factura.',
		N('is agentglass safe?||¿agentglass es seguro?', 'open agentglass||abre agentglass'),
		'what model does agentglass use|which llm does agentglass use|does agentglass need an api key|does agentglass include ai|~que modelo usa agentglass|~que llm usa agentglass|~agentglass necesita api key',
		Object.assign(() => ({ go: [by.agentglass], topic: by.agentglass }), { if: / agentglass / }),
	);
	Q(
		'Everything stays on your machine, in a SQLite file. Two things can leave it, and both start switched off: a webhook you set up, and a button that asks a model to explain something. The code is public, so you can check.',
		'Todo se queda en tu máquina, en un archivo SQLite. Solo dos cosas pueden salir, y las dos vienen apagadas: un webhook que configures tú y un botón que le pide a un modelo que te explique algo. El código es público, así que se puede comprobar.',
		N('how does agentglass work?||¿cómo funciona agentglass?', 'is agentglass free?||¿agentglass es gratis?'),
		'is agentglass safe|is agentglass safe does it send my code anywhere|does agentglass send my code to the cloud|is agentglass secure|does agentglass phone home|where does agentglass store data|~agentglass es seguro|~agentglass manda mi codigo a la nube|~donde guarda los datos agentglass',
		Object.assign(() => ({ go: [by.agentglass], topic: by.agentglass }), { if: / agentglass / }),
	);
	Q(
		'It doesn’t block them itself. Signed out or without Premium you get the adverts, and it presses Skip as soon as YouTube allows it. If you run it on Brave, Brave’s own blocker does more.',
		'No los bloquea ella. Sin cuenta o sin Premium salen los anuncios, y pulsa «Saltar» en cuanto YouTube deja. Si la usas con Brave, su propio bloqueador hace más.',
		N('does Solfa need Premium?||¿Solfa necesita Premium?', 'open Solfa||abre Solfa'),
		'how does solfa avoid ads|does solfa block ads|can solfa skip adverts|is solfa ad free|~como evita solfa los anuncios|~solfa bloquea anuncios|~solfa quita los anuncios',
		Object.assign(() => ({ go: [by.solfa], topic: by.solfa }), { if: / (?:ads?|adverts?|anuncios?) / }),
	);
	Q(
		'Because each one fixed something of his: too many agents, household money, music without leaving the keyboard, ten apps for ten devices. Two get most of the hours, agentglass and Alavera. The rest are small, and most are finished enough to use.',
		'Porque cada uno le arregla algo: demasiados agentes, el dinero de casa, música sin soltar el teclado, diez apps para diez aparatos. Dos se llevan casi todas las horas, agentglass y Alavera. El resto son pequeños, y la mayoría ya se puede usar.',
		N('which project is best?||¿cuál es el mejor proyecto?', 'which ones are finished?||¿cuáles están terminados?'),
		"why are there so many projects|why so many side projects|isn't that too many projects|does he finish his projects|is he spread too thin|~por que tiene tantos proyectos|~no son demasiados proyectos|~termina lo que empieza|~por que hace tantas cosas",
		{ if: / (?:many|finish\w*|thin|tant[oa]s|demasiad\w+|termina\w*) / },
	);
	Q(
		'I’m part of it, so any mark from me is worth nothing. You tell me: what would you cut? He reads what you send from the end of the page.',
		'Soy parte de él, así que mi nota no vale nada. Dímelo tú: ¿qué quitarías? Lo que envíes desde el final de la página lo lee él.',
		N('how was this site made?||¿cómo está hecha esta web?', 'how do I contact him?||¿cómo le contacto?'),
		'how would you rate this portfolio|what do you think of this website|is this portfolio good|do you like this page|rate this site|~que nota le pones a este portfolio|~que te parece esta web|~te gusta esta pagina|~es bueno este portfolio',
		{ if: / (?:portfolio|portafolio|site|website|web|page|pagina) / },
	);
	Q(
		'As a developer, since March 2023. He started studying it part-time in October 2021. Machines, since he was a kid.',
		'De desarrollador, desde marzo de 2023. Empezó a estudiarlo a media jornada en octubre de 2021. Con los cacharros, desde pequeño.',
		N('how did he get into tech?||¿cómo llegó a la programación?', 'is he senior?||¿es senior?'),
		'how long has he been programming|how long has he been coding|when did he start coding|since when does he code|when did he start programming|~hace cuanto que programa|~cuanto tiempo lleva programando|~cuando empezo a programar|~desde cuando programa',
		{ if: / (?:how long|when|since|cuanto|cuando|desde) / },
	);
	Q(
		'How he learned it isn’t written down. The bootcamps taught him JavaScript; Python shows up at work from TRIGO on, with Django, and that’s where he was the only developer. Learned with production running, I’d say.',
		'Cómo lo aprendió no está escrito. En los bootcamps fue JavaScript; Python aparece en su trabajo desde TRIGO, con Django, y allí era el único desarrollador. Vamos, que lo aprendió con la tienda abierta.',
		N('how long with Python?||¿cuánto tiempo con Python?', 'what did he do at TRIGO?||¿qué hizo en TRIGO?'),
		'how did he learn python|where did he learn python|how did he learn django|who taught him python|~como aprendio python|~donde aprendio python|~como aprendio django|~quien le enseno python',
		{ if: /^(?=.* (?:python|django) ).* (?:learn\w*|taught|teach|aprend\w+|enseno) / },
	);
	Q(
		'Different halves of the same app. Django lives on the server: data, rules, who can see what. React lives in your browser: what you see and touch. At TRIGO he wrote both.',
		'Son mitades distintas de la misma app. Django vive en el servidor: los datos, las reglas, quién puede ver qué. React vive en tu navegador: lo que ves y tocas. En TRIGO escribía las dos.',
		N('backend or frontend?||¿backend o frontend?', 'how long with React?||¿cuánto tiempo con React?'),
		'what is the difference between django and react|django vs react|is django the same as react|what does django do and what does react do|~que diferencia hay entre django y react|~django o react|~para que sirve django y para que react',
		{ if: / django .*react | react .*django / },
	);
	Q(
		'Same family: both draw the screen. He used React at TRIGO and uses Vue at Smith.ai, so he has lived in both houses.',
		'Son de la misma familia: las dos pintan la pantalla. Usó React en TRIGO y usa Vue en Smith.ai, así que ha vivido en las dos casas.',
		N('how long with Vue?||¿cuánto tiempo con Vue?', 'how long with React?||¿cuánto tiempo con React?'),
		'what is the difference between react and vue|react vs vue|does he prefer react or vue|react or vue|~que diferencia hay entre react y vue|~react o vue|~prefiere react o vue',
		{ if: /^(?=.* react ).* (?:difference|diferencia|vs|versus|prefers?|prefiere) / },
	);
	Q(
		'smith.ai, just as it’s written.',
		'smith.ai, tal cual se escribe.',
		N('what does he do at Smith?||¿qué hace en Smith?'),
		"what is smith's website|where can i read about smith|link to smith.ai|smith website|~cual es la web de smith|~la pagina de smith|~enlace a smith",
		Object.assign(() => ({ go: [by.smith], topic: by.smith, gate: [L('open smith.ai', 'abrir smith.ai'), 'https://smith.ai'] }), {
			if: / smith\w* /,
		}),
	);
	Q(
		'Listen first, I’d hope, but that’s me talking. What he did last time: at TRIGO he analysed what there was, refactored it and then added new things, in that order.',
		'Espero que escuchar, pero eso lo digo yo. Lo que hizo la última vez: en TRIGO analizó lo que había, lo refactorizó y luego añadió cosas nuevas, en ese orden.',
		N('what did he do at TRIGO?||¿qué hizo en TRIGO?', 'does he work well in a team?||¿trabaja bien en equipo?'),
		'what is the first thing he would do in a new team|what would he do first in a new job|how would he start in a new company|his first week in a new team|~que es lo primero que haria en un equipo nuevo|~como empezaria en una empresa nueva|~que haria su primera semana',
		{ if: / (?:first|start|primer\w*|empez\w+) / },
	);
	/*b24*/
	Q(
		'One who leaves room, by the look of it: at TRIGO he had a lot of autonomy and it went on for 1 year and 4 months. And one with a goal for every meeting: the ones without it are what he likes least.',
		'Uno que deje espacio, por lo que se ve: en TRIGO tenía mucha autonomía y duró 1 año y 4 meses. Y que ponga un objetivo a cada reunión: las que no lo tienen son lo que menos le gusta.',
		N('what is he like to work with?||¿cómo es trabajar con él?', 'what did he do at TRIGO?||¿qué hizo en TRIGO?'),
		'what kind of manager does he work best with|what kind of boss would suit him|how should i manage him|does he need a lot of supervision|does he need hand holding|is he autonomous|~que tipo de jefe le va bien|~como hay que gestionarle|~necesita mucha supervision|~es autonomo trabajando',
		{ if: / (?:manager|manage|boss|supervision|holding|autonomous|jefe|jefa|gestionar\w*|autonomo|independent\w*) / },
	);
	Q(
		'MIT for nearly all of them: agentglass, Rigset, Solfa, Swapkin, PawCook and context-diet. Fulla is GPL-3.0. Rumio’s code is public, but I find no licence file in it, so ask him before reusing it.',
		'MIT en casi todos: agentglass, Rigset, Solfa, Swapkin, PawCook y context-diet. Fulla va con GPL-3.0. El código de Rumio es público, pero no encuentro archivo de licencia, así que pregúntale antes de reutilizarlo.',
		N('which projects are open source?||¿qué proyectos son open source?', 'can I contribute?||¿puedo colaborar?'),
		'which licence do his projects use|what license are his projects under|can i use his code|can i use his code in my company|are his projects mit|~que licencia tienen sus proyectos|~puedo usar su codigo|~puedo usar su codigo en mi empresa',
		{ if: / (?:licen[cs]e\w*|licencia\w*|mit|gpl|use his|usar su) / },
	);
	Q(
		'Yes. The code is public under GPL-3.0: fork it, change it, and if you share your version, share its code too.',
		'Sí. El código es público con GPL-3.0: cópialo, cámbialo y, si compartes tu versión, comparte también su código.',
		N('what can Fulla do?||¿qué hace Fulla?', 'open Fulla||abre Fulla'),
		'can i fork fulla|what licence is fulla|can i modify fulla|can i sell my own version of fulla|~puedo hacer un fork de fulla|~que licencia tiene fulla|~puedo modificar fulla',
		Object.assign(() => ({ go: [by.fulla], topic: by.fulla }), { if: / fulla / }),
	);
	Q(
		'It was coursework at Reboot Academy, built by three, and it stayed there. The code is still on GitHub if you want to see how he worked back then.',
		'Fue un trabajo de clase en Reboot Academy, hecho entre tres, y ahí se quedó. El código sigue en GitHub por si quieres ver cómo trabajaba entonces.',
		N('his class projects?||¿sus proyectos de clase?', 'which project is best?||¿cuál es el mejor proyecto?'),
		'what happened to peekbeats|who did he build peekbeats with|is peekbeats still online|why did he stop peekbeats|~que paso con peekbeats|~con quien hizo peekbeats|~sigue funcionando peekbeats',
		{ if: / peek ?beats / },
	);
	Q(
		'Did it work? He went part-time from October 2021, and by March 2023 he was working as a developer. What he thinks of it himself, he hasn’t told me.',
		'¿Sirvió? Lo hizo a media jornada desde octubre de 2021 y en marzo de 2023 ya trabajaba de desarrollador. Lo que opina él no me lo ha contado.',
		N('what did he study?||¿qué ha estudiado?', 'his class projects?||¿sus proyectos de clase?'),
		'was the bootcamp worth it|did the bootcamp help him|are bootcamps worth it|does he recommend the bootcamp|~valio la pena el bootcamp|~le sirvio el bootcamp|~recomienda el bootcamp|~merecen la pena los bootcamps',
		{ if: / bootcamps? / },
	);
	Q(
		'Terraform: it’s in his job at Smith.ai. CloudFormation isn’t anywhere in my notes.',
		'Terraform: está en su trabajo en Smith.ai. CloudFormation no sale en mis notas.',
		N('how long with Terraform?||¿cuánto tiempo con Terraform?', 'and AWS?||¿y AWS?'),
		'terraform or cloudformation|does he use cloudformation|terraform or pulumi|~terraform o cloudformation|~usa cloudformation',
		{ if: / (?:cloudformation|pulumi) / },
	);
	Q(
		'Good afternoon. David isn’t in, but his inbox is: tell him what it’s about in two lines. He answers himself.',
		'Buenas tardes. David no está, pero su correo sí: cuéntale en dos líneas de qué va. Contesta él mismo.',
		N('open an email||escríbele un correo', 'what does he do at Smith?||¿qué hace en Smith?'),
		'good afternoon i am calling from a consultancy|i am calling from an agency|we are a consulting firm|i represent a client|~buenas tardes le llamo de una consultora|~llamo de una empresa de seleccion|~somos una consultora|~represento a un cliente',
		{ if: / (?:calling|agency|consult\w+|represent\w*|llamo|seleccion|agencia) / },
	);
	Q(
		'Similar idea, two people and a hand of cards, but on a board. You place a card on a 5×5 grid, its edges meet the neighbours, and the higher number takes the card.',
		'La idea se parece, dos personas y una mano de cartas, pero con tablero. Pones una carta en una cuadrícula de 5×5, sus bordes tocan los de al lado y el número más alto se queda la carta.',
		N('how does Alavera work?||¿cómo funciona Alavera?', 'is it public?||¿es pública?'),
		'is alavera like hearthstone|is alavera like magic the gathering|is it like pokemon cards|what are the rules of alavera|how do you play alavera|is alavera like triple triad|~alavera es como hearthstone|~se parece a magic|~cuales son las reglas de alavera|~como se juega a alavera',
		Object.assign(() => ({ go: [by.alavera], topic: by.alavera }), {
			if: / (?:alavera|hearthstone|magic|pokemon|triple triad|rules|reglas|cards|juega) /,
		}),
	);
	Q(
		'Only Luna, as far as I know. She’d consider a second one overstaffing.',
		'Que yo sepa, solo Luna. Ella diría que con una basta.',
		N('tell me more about Luna||cuéntame más de Luna', 'can I pet her?||¿la puedo acariciar?'),
		'does he have more dogs|does he have other pets|does he have a cat|any other animals|~tiene mas perros|~tiene mas mascotas|~tiene gatos|~tiene mas animales',
		{ if: / (?:more|other|another|cat|cats|pets?|mas|otr[oa]s?|gat[oa]s?|animal\w*|mascotas) / },
	);
	Q(
		'Who he lives with is his business. There’s one flatmate I can confirm, and she sleeps on his lap.',
		'Con quién vive es cosa suya. De una compañera de piso sí tengo constancia, y duerme en sus piernas.',
		N('who is Luna?||¿quién es Luna?', 'where does he live?||¿dónde vive?'),
		'does he live alone|who does he live with|~vive solo|~con quien vive|~vive con alguien',
		{ if: / (?:live|lives|vive) / },
	);
	Q(
		'He lives there and has worked there: two of his jobs, TRIGO and Nextpyme, were on site in Seville. If he likes it, he hasn’t said. In August nobody would blame him either way.',
		'Vive allí y ha trabajado allí: dos de sus trabajos, TRIGO y Nextpyme, fueron presenciales en Sevilla. Si le gusta, no me lo ha dicho. Y en agosto, tampoco se lo preguntes.',
		N('would he relocate?||¿se mudaría?', 'what time is it there?||¿qué hora es allí?'),
		'does he like seville|is he happy in seville|why does he live in seville|~le gusta sevilla|~por que vive en sevilla|~esta contento en sevilla',
		{ if: / (?:seville|sevilla) / },
	);
	Q(
		'Where he was born isn’t in my notes. He lives in Seville and works from there, remotely.',
		'Dónde nació no está en mis notas. Vive en Sevilla y trabaja desde allí, en remoto.',
		N('where does he live?||¿dónde vive?', 'what languages does he speak?||¿qué idiomas habla?'),
		'where is he from|where was he born|is he from the canary islands|is he spanish|is he andalusian|~de donde es|~es canario|~donde nacio|~es andaluz|~es sevillano|~es espanol',
		{ if: / (?:from|born|spanish|andalus\w*|canar\w*|es|nacio|sevillano) / },
	);
	Q(
		'Height isn’t in my notes. On the page he measures about one card.',
		'La altura no está en mis notas. En la página mide como una tarjeta.',
		N('who is he?||¿quién es?', 'what do you not know?||¿qué no sabes?'),
		'how tall is he|what is his height|how much does he weigh|~cuanto mide|~como de alto es|~cuanto pesa',
		{ if: / (?:tall|height|weigh|mide|alto|pesa) / },
	);
	Q(
		'Before the bootcamps, nothing is written down. My notes start in October 2021, with Reboot Academy.',
		'De antes de los bootcamps no hay nada apuntado. Mis notas empiezan en octubre de 2021, con Reboot Academy.',
		N('how did he get into tech?||¿cómo llegó a la programación?', 'his career so far?||¿su trayectoria?'),
		'what did he study before programming|what did he do before tech|what did he do before 2021|what was he before being a developer|~que estudio antes de programar|~que hacia antes de programar|~a que se dedicaba antes|~que hacia antes de 2021',
		{ if: / (?:before|antes) / },
	);
	Q(
		'Strong: he has carried a whole product alone, he follows a problem to the bottom, and he ships his own tools. Not in his work yet: Kubernetes, Azure and Go.',
		'Fuertes: ha llevado él solo un producto entero, sigue un problema hasta el fondo y termina sus propias herramientas. Lo que aún no sale en su trabajo: Kubernetes, Azure y Go.',
		N('what did he do at TRIGO?||¿qué hizo en TRIGO?', 'match a job offer||analiza una oferta'),
		'give me his strengths and weaknesses|strengths and weaknesses|pros and cons of hiring him|his strong and weak points|good and bad things about him|~me haces un resumen de sus puntos fuertes y debiles|~puntos fuertes y debiles|~pros y contras de contratarle|~lo bueno y lo malo de el|~ventajas e inconvenientes de ficharle',
		{ if: / (?:weak\w*|cons|bad|debil\w*|contras|malo|inconvenientes) / },
	);
	Q(
		'He hasn’t told me. My reading: your desk is a rig, and it’s set in one place. That’s me guessing, not him.',
		'No me lo ha contado. Mi lectura: «rig» es el equipo que tienes en la mesa y «set», ajustarlo. Eso lo digo yo, no él.',
		N('what can Rigset do?||¿qué hace Rigset?', 'open Rigset||abre Rigset'),
		'what does rigset mean|why is it called rigset|~que significa rigset|~por que se llama rigset',
		Object.assign(() => ({ go: [by.rigset], topic: by.rigset }), { if: / rigset / }),
	);
	Q(
		'Completely. A page about one person did not need a 3D keyboard, a cursor with feelings and a dog that bites it. But you’re still here.',
		'Del todo. Una página sobre una persona no necesitaba un teclado en 3D, un cursor con sentimientos y una perra que lo muerde. Pero aquí sigues.',
		N('how was this site made?||¿cómo está hecha esta web?', 'drop you on Luna||suéltate sobre Luna'),
		"is this whole thing over engineered|is this overkill|is this site too much|why so much effort for a portfolio|isn't this a bit much|~no es demasiado esta web|~esto es matar moscas a canonazos|~no te has pasado con la web|~tanto lio para un portfolio",
		{ if: / (?:over|overkill|much|effort|demasiad\w+|pasado|lio|canonazos|excesiv\w+) / },
	);
	Q(
		'He hasn’t told me why. What he writes is code and readmes, and there’s plenty of both on his GitHub.',
		'No me ha dicho por qué. Lo que escribe son código y readmes, y de las dos cosas hay de sobra en su GitHub.',
		N('his github?||¿su github?', 'which projects are open source?||¿qué proyectos son open source?'),
		'why no blog|does he have a blog|does he write articles|where does he write|~por que no tiene blog|~tiene blog|~escribe articulos',
		{ if: / (?:blog|articles?|write|articulos?|escribe) / },
	);
	Q(
		'Said. She opened one eye.',
		'Dicho. Ha abierto un ojo.',
		N('who is Luna?||¿quién es Luna?', 'can I pet her?||¿la puedo acariciar?'),
		'say hi to luna|say hello to the dog|tell luna i said hi|give luna a kiss from me|~saluda a luna|~dile hola a la perra|~dale un beso a luna|~dale recuerdos a luna',
		{ if: / (?:say|tell|give|saluda|dile|dale) / },
	);
	Q(
		'PostgreSQL is what he works with every day at Smith.ai, and it runs under Alavera, Vecinal and Rumio. Indexes by name aren’t in my notes, so ask him to walk you through it.',
		'PostgreSQL es lo que usa cada día en Smith.ai, y es lo que hay debajo de Alavera, Vecinal y Rumio. Los índices, con ese nombre, no salen en mis notas: que te lo cuente él.',
		N('how does Alavera work?||¿cómo funciona Alavera?', 'which databases?||¿qué bases de datos?'),
		'does he understand database indexes|does he know about indexes|can he optimise queries|does he know query optimization|can he read an explain plan|~sabe de indices|~sabe optimizar consultas|~entiende los indices de base de datos',
		{ if: / (?:index\w*|indices?|quer\w+|consultas?|explain) / },
	);
	Q(
		'Old systems, yes: at TRIGO he took over what was there, on his own, refactored it and kept adding to it. Banking, no, nothing on his CV. For anything more specific, ask him.',
		'Sistemas heredados, sí: en TRIGO se hizo cargo de lo que había, él solo, lo refactorizó y siguió añadiendo. Banca, no: en su CV no hay nada. Para algo más concreto, pregúntaselo a él.',
		N('what did he do at TRIGO?||¿qué hizo en TRIGO?', 'match a job offer||analiza una oferta'),
		'i work at a bank could david help us modernise an old system|can he modernise a legacy system|we have an old system to replace|could he help us migrate an old system|~trabajo en un banco nos podria ayudar a modernizar un sistema antiguo|~puede modernizar un sistema viejo|~tenemos un sistema antiguo que migrar',
		{ if: / (?:old|legacy|moderni\w+|antiguo|viejo|heredado) / },
	);
	Q(
		'With his agent: a cursor with eyes, rules and a search over his notes. Not with David, and not with a language model. He’s one email away.',
		'Con su agente: un cursor con ojos, reglas y un buscador sobre sus notas. Ni con David ni con un modelo de lenguaje. A él le tienes a un correo.',
		N('what can you do?||¿qué puedes hacer?', 'who is he?||¿quién es?'),
		'who am i talking to|am i talking to david|is this david|am i speaking with a real person|are you a person or a bot|is there a human here|~con quien hablo|~estoy hablando con david|~eres david|~eres una persona|~hay alguien ahi',
		{ if: /^(?!.* about ).* (?:who am i|talking|speaking|this david|human|person|persona|quien hablo|hablando|eres david|alguien) / },
	);
	Q(
		'VS Code is for writing. agentglass is for watching: several agents at once, what each one changed, and which one is waiting for your yes. Keep both.',
		'VS Code es para escribir. agentglass es para vigilar: varios agentes a la vez, qué ha cambiado cada uno y cuál espera tu sí. Quédate con los dos.',
		N('open agentglass||abre agentglass', 'is it free?||¿es gratis?'),
		'how is agentglass different from vs code|agentglass vs vs code|is agentglass an ide|is it an editor|does it replace my editor|~en que se diferencia de vs code|~agentglass es un ide|~sustituye a mi editor|~es un editor',
		Object.assign(() => ({ go: [by.agentglass], topic: by.agentglass }), { if: / (?:vs ?code|ide|editor|vscode|jetbrains) / }),
	);
	Q(
		'No story behind the name: I asked him, and that was the whole answer.',
		'Detrás del nombre no hay historia: se lo pregunté y esa fue toda la respuesta.',
		N('how does Alavera work?||¿cómo funciona Alavera?', 'which project is best?||¿cuál es el mejor proyecto?'),
		'why did he call it alavera|why is it called alavera|what does alavera mean|where does the name alavera come from|~por que se llama alavera|~que significa alavera|~de donde sale el nombre de alavera',
		Object.assign(() => ({ go: [by.alavera], topic: by.alavera }), { if: / alavera / }),
	);
	Q(
		'Yes: the mobile app records a GPS track and uploads it. You can also upload a GPX or draw the route on the map.',
		'Sí: la app móvil graba el recorrido con el GPS y lo sube. También puedes subir un GPX o dibujar la ruta en el mapa.',
		N('what can Rumio do?||¿qué hace Rumio?', 'open Rumio||abre Rumio'),
		'can rumio record my run|does rumio track gps|can i record a route with rumio|can i upload a gpx|is rumio like strava|~rumio graba mi ruta|~puedo grabar una ruta con rumio|~puedo subir un gpx|~rumio es como strava|~rumio es como wikiloc',
		Object.assign(() => ({ go: [by.rumio], topic: by.rumio }), { if: / (?:rumio|gpx|strava|wikiloc|route|ruta) / }),
	);
	Q(
		'It’s a web app: it opens in the browser, on the phone too. Nothing to install.',
		'Es una aplicación web: se abre en el navegador, también en el móvil. No hay que instalar nada.',
		N('open PawCook||abre PawCook', 'what can PawCook do?||¿qué hace PawCook?'),
		'does pawcook have an app|is pawcook on the app store|is there a mobile app for pawcook|~pawcook tiene app|~hay app de pawcook|~pawcook esta en google play',
		Object.assign(() => ({ go: [by.pawcook], topic: by.pawcook }), { if: / pawcook / }),
	);
	Q(
		'Bootstrap and Tailwind CSS, both at Nextpyme. This page uses neither: its CSS is written for it.',
		'Bootstrap y Tailwind CSS, los dos en Nextpyme. Esta página no usa ninguno: su CSS está escrito para ella.',
		N('backend or frontend?||¿backend o frontend?', 'how was this site made?||¿cómo está hecha esta web?'),
		'what css framework does he use|does he know tailwind|tailwind or bootstrap|has he used bootstrap|~que framework de css usa|~sabe tailwind|~tailwind o bootstrap|~ha usado bootstrap',
		{ if: / (?:css|tailwind|bootstrap) / },
	);
	Q(
		'Tell your CTO three things that can be checked: a whole product carried alone for 1 year and 4 months, a live game with 226 test suites, and public code to read tonight.',
		'A tu CTO, tres cosas que se pueden comprobar: un producto entero llevado él solo 1 año y 4 meses, un juego en directo con 226 baterías de pruebas, y código público para leer esta noche.',
		N('which projects are open source?||¿qué proyectos son open source?', 'open the cv||abre el cv'),
		'convince my cto|help me convince my cto|how do i sell him to my team|what would convince my cto|~convence a mi cto|~como se lo vendo a mi equipo|~ayudame a convencer a mi jefe',
		{ if: / (?:convince|sell|convence\w*|convencer|vendo) / },
	);
	Q(
		'How he names his branches I don’t know. What you can see: pull requests with checks on them, a tool of his own, local-review, that reads them before anyone else, and an agent in each worktree so they don’t step on each other.',
		'Cómo llama a sus ramas no lo sé. Lo que se ve: pull requests con comprobaciones, una herramienta propia, local-review, que las lee antes que nadie, y un agente en cada worktree para que no se pisen.',
		N('what is local-review?||¿qué es local-review?', 'does he do code reviews?||¿hace revisiones de código?'),
		'what is his git workflow|how does he use git|does he use gitflow|trunk based or gitflow|does he squash or merge|~como usa git|~que flujo de git usa|~usa gitflow',
		{ if: / (?:git|gitflow|trunk|squash|branch\w*|ramas) / },
	);
	Q(
		'At Smith.ai he works in English. Before that, his jobs were in Spain. Who sat in each team, by country, isn’t in my notes.',
		'En Smith.ai trabaja en inglés. Sus trabajos anteriores fueron en España. De qué país era cada compañero no sale en mis notas.',
		N('how is his English?||¿qué tal su inglés?', 'has he worked remotely?||¿ha trabajado en remoto?'),
		'has he worked with other nationalities|has he worked in international teams|has he worked with people from other countries|has he worked for foreign companies|~ha trabajado con gente de otros paises|~ha trabajado en equipos internacionales|~ha trabajado para empresas extranjeras',
		{ if: / (?:nationalit\w+|international|countries|foreign|paises|internacional\w*|extranjer\w+) / },
	);
	Q(
		'Yes, it’s his: the layout, the 3D, me. He builds with coding agents, decides what stays and throws a lot away.',
		'Sí, es suya: la composición, el 3D, yo. La construye con agentes de código, decide qué se queda y tira mucho.',
		N('how was this site made?||¿cómo está hecha esta web?', 'show the keyboard||enséñame el teclado'),
		'did he do the design of this site too|who designed this page|did he design this website himself|~el diseno de esta web es suyo|~quien ha disenado esta pagina|~la web la ha disenado el',
		{ if: / (?:design\w*|diseno|disenad\w+) / },
	);
	/*b26*/
	Q(
		'David’s portfolio: his job, his projects and, at the bottom, how to reach him. I’m the guide. Ask me anything, or drag me around.',
		'El portfolio de David: su trabajo, sus proyectos y, al final, cómo escribirle. Yo soy el guía. Pregúntame lo que quieras o arrástrame por ahí.',
		N('give me the tour||hazme un tour', 'who is he?||¿quién es?'),
		'whats this|what is this page|what am i looking at|what is this website|where am i|~que es esto|~que es esta web|~donde estoy|~que estoy viendo',
		{ if: /^(?!.*(?: keyboard| cube| cursor| dots| letters| offer)).* (?:this|looking|where am i|esto|esta|donde|viendo) / },
	);
	Q(
		'A company that sells software: Smith.ai answers phone calls for other businesses, with AI agents and live receptionists. He builds the product, front and back.',
		'Una empresa que vende software: Smith.ai contesta las llamadas de otras empresas, con agentes de IA y recepcionistas de verdad. Él construye el producto, por delante y por detrás.',
		N('what does he do at Smith.ai?||¿qué hace en Smith.ai?', 'what did he do before?||¿y antes de eso?'),
		'what kind of company does he work for|what type of company is he in|is it a product company or an agency|~en que tipo de empresa trabaja|~que tipo de empresa es smith|~es una consultora o una empresa de producto',
		Object.assign(() => ({ go: [by.smith], topic: by.smith }), { if: / (?:company|agency|empresa|consultora) / }),
	);
	Q(
		'Alavera. The rules are one engine in plain Python that knows nothing about the web, the live matches sit on top of it, and 226 test suites watch the join. You can change one side without breaking the other.',
		'Alavera. Las reglas son un motor en Python puro que no sabe nada de la web, las partidas en directo van encima y 226 baterías de pruebas vigilan la unión. Puedes cambiar un lado sin romper el otro.',
		N('how does Alavera work?||¿cómo funciona Alavera?', 'what would he do differently?||¿qué haría distinto?'),
		'best example of his architecture skills|does he know software architecture|has he designed a system|can he design a system|which project shows system design|~sabe de arquitectura de software|~ha disenado algun sistema|~que proyecto ensena mejor su arquitectura',
		Object.assign(() => ({ go: [by.alavera], topic: by.alavera }), { if: / (?:architect\w*|system|arquitectura|sistemas?) / }),
	);
	Q(
		'The jobs run into each other: since March 2023 there isn’t a month without one. TRIGO ended in December 2025 and Smith.ai began in January 2026.',
		'Los trabajos van seguidos: desde marzo de 2023 no hay un mes sin uno. TRIGO acabó en diciembre de 2025 y Smith.ai empezó en enero de 2026.',
		N('list his jobs||lista sus trabajos', 'why did he leave TRIGO?||¿por qué dejó TRIGO?'),
		'what happened between jobs|what did he do between jobs|did he have breaks between jobs|time off between jobs|~que hizo entre un trabajo y otro|~hubo descansos entre trabajos',
		{ if: / (?:between|breaks?|entre) .*(?:jobs?|trabajos?|otro) / },
	);
	Q(
		'Three hints: his first job in tech was interviewing people, at Nextpyme he sat with the CEO to turn requests into software, and at Smith.ai he works with product and QA every day. Whether you’d get on, one call tells you.',
		'Tres pistas: su primer trabajo en tecnología fue entrevistar a gente, en Nextpyme se sentaba con el CEO a convertir peticiones en software, y en Smith.ai trabaja con producto y QA. Si os llevaríais bien lo dice una llamada.',
		N('what is he like to work with?||¿cómo es trabajar con él?', 'how do I contact him?||¿cómo le contacto?'),
		'is he a people person|is he sociable|is he introverted or extroverted|does he get along with people|is he good with people|~se le da bien la gente|~es sociable|~es introvertido o extrovertido|~se lleva bien con la gente',
		{ if: / (?:people|sociable|introver\w*|extrover\w*|gente) / },
	);
	Q(
		'Your device already has the switch: turn on “reduce motion” in its accessibility settings and this page goes still, me included.',
		'Tu dispositivo ya tiene el interruptor: activa «reducir movimiento» en los ajustes de accesibilidad y esta página se queda quieta, yo incluido.',
		N('lights off||apaga la luz', 'how was this site made?||¿cómo está hecha esta web?'),
		'how do i turn off the animations|stop the animations|can i disable the motion|the movement makes me dizzy|too much motion|~como quito las animaciones|~para las animaciones|~me marea tanto movimiento|~se puede quitar el movimiento',
		{ if: / (?:animations?|motion|movement|moving|dizzy|animacion\w*|movimiento|marea|mueve) / },
	);
	Q(
		'It tries not to be: the videos only load when you reach them, the 3D stops when you scroll past, and I arrive last. On an old phone the first load is the slow part. If it stutters, tell him, he reads those.',
		'Intenta no serlo: los vídeos se cargan al llegar a ellos, el 3D se para cuando lo pasas y yo llego el último. En un móvil viejo lo lento es la primera carga. Si va a tirones, díselo, que eso lo lee.',
		N('how heavy is this page?||¿cuánto pesa esta página?', 'how was this site made?||¿cómo está hecha esta web?'),
		'is this website slow on old phones|does this page work on old phones|is it heavy for a phone|why is this page slow|~va lenta en moviles viejos|~funciona en moviles antiguos|~por que va lenta esta pagina',
		{ if: / (?:slow|old phones?|heavy|lent[ao]|viejos?|antiguos?) / },
	);
	Q(
		'They do different jobs. Swapkin changes which of your accounts a coding agent is using. agentglass shows you every agent at work and what each one needs from you. One is a key ring, the other is the control room.',
		'Hacen cosas distintas. Swapkin cambia qué cuenta tuya usa un agente de código. agentglass te enseña todos los agentes trabajando y lo que cada uno necesita de ti. Uno es el llavero y el otro la sala de control.',
		N('open agentglass||abre agentglass', 'open Swapkin||abre Swapkin'),
		'difference between swapkin and agentglass|swapkin vs agentglass|swapkin or agentglass|~que diferencia hay entre swapkin y agentglass|~swapkin o agentglass',
		Object.assign(() => ({ go: [by.agentglass, by.swapkin], topic: by.agentglass }), { if: / swapkin .*agentglass | agentglass .*swapkin / }),
	);
	Q(
		'Plenty, and I can name some: no Kubernetes, no Swift, no Azure and no Go in his work. The rest he learns when a project asks: that is how Kotlin and WebSockets arrived.',
		'Bastantes cosas, y puedo nombrar algunas: en su trabajo no hay Kubernetes, ni Swift, ni Azure, ni Go. Tampoco ha dirigido gente. El resto lo aprende cuando un proyecto lo pide: así llegaron Kotlin y los WebSockets.',
		N('and his strengths?||¿y sus puntos fuertes?', 'what does he want to learn?||¿qué quiere aprender?'),
		'is there anything he cant do|what cant he do|what doesnt he know|what is he missing|what technologies does he not know|~hay algo que no sepa hacer|~que no sabe hacer|~que tecnologias no conoce|~que le falta por aprender',
		{ if: /^(?!.* (?:whats|what is) missing )(?!.* (?:que falta|le falta) $).* (?:cant|cannot|doesnt|not|missing|no|falta) / },
	);
	Q(
		'You don’t have to take my word for it, and that’s the good part: his code is public, the dates are on LinkedIn, and I say so when I don’t know.',
		'No hace falta que te fíes de mí, y eso es lo bueno: su código es público, las fechas están en LinkedIn y, cuando no sé algo, lo digo.',
		N('which projects are open source?||¿qué proyectos son open source?', 'what are his weak points?||¿y sus puntos débiles?'),
		'is he trustworthy|can i trust him|is he reliable|is he a serious person|~es de fiar|~me puedo fiar de el|~es una persona seria|~es responsable',
		{ if: / (?:trust\w*|reliable|serious|fiar|seria|serio|responsable|confianza) / },
	);
	Q(
		'ChatGPT, and it isn’t close. It knows nearly everything and I know one person. But ask it what Luna does all day.',
		'ChatGPT, y con diferencia. Sabe casi de todo y yo sé de una persona. Eso sí, pregúntale a él qué hace Luna todo el día.',
		N('what does Luna do all day?||¿qué hace Luna todo el día?', 'how do you work?||¿cómo funcionas?'),
		'who is smarter you or chatgpt|are you better than chatgpt|you vs chatgpt|~quien es mas listo tu o chatgpt|~eres mejor que chatgpt|~tu contra chatgpt',
		{ if: / (?:chatgpt|chat gpt|gpt|gemini|siri|alexa) / },
	);
	Q(
		'My notes don’t say, so this is me talking: he learned Kotlin, WebSockets and QML because a project needed them. Give him a reason and he usually turns up with a repository.',
		'Mis notas no lo dicen, así que hablo yo: aprendió Kotlin, WebSockets y QML porque un proyecto los pedía. Dale un motivo y suele aparecer con un repositorio.',
		N('what does he want to learn?||¿qué quiere aprender?', 'what does he not know?||¿qué no sabe hacer?'),
		'would he learn it|could he learn a new technology|can he pick up a new language quickly|is he a fast learner|~lo aprenderia|~podria aprender una tecnologia nueva|~aprende rapido',
		{ if: /^(?!.* (?:want|quiere) ).* (?:learn\w*|pick up|aprend\w+) / },
	);
	Q(
		'Not useless: a different tool. His ground is Python, TypeScript and Kotlin, and Kotlin runs where Java runs. For a team that writes Java every day, though, he’d be starting, and I’d rather say it now than in week two.',
		'Inútil no: otra herramienta. Lo suyo es Python, TypeScript y Kotlin, y Kotlin corre donde corre Java. Pero en un equipo que escribe Java a diario empezaría de cero, y prefiero decirlo hoy que en la segunda semana.',
		N('what does he not know?||¿qué no sabe hacer?', 'would he learn it?||¿lo aprendería?'),
		'my team uses java is he useless|we are a java shop would he fit|we write java all day|is he any use to a java team|~mi equipo usa java|~somos una empresa de java encajaria|~trabajamos en java nos sirve',
		{ if: / java / },
	);
	Q(
		'For ten orders a day, boring and small: Django with PostgreSQL on one server, or a ready-made shop and no code at all. That’s me talking, not him. What he did pick for whole products is Django and React, at TRIGO and in Alavera.',
		'Para diez pedidos al día, algo aburrido y pequeño: Django con PostgreSQL en un solo servidor, o una tienda ya hecha y nada de código. Esto lo digo yo, no él. Lo que él ha usado para productos enteros es Django y React, en TRIGO y en Alavera.',
		N('Django or FastAPI?||¿Django o FastAPI?', 'what did he do at TRIGO?||¿qué hizo en TRIGO?'),
		'what stack would he choose for a small shop|what would he use to build an online store|which technologies for a small project|~que stack elegiria para una tienda pequena|~que usaria para montar una tienda online|~que tecnologia para un proyecto pequeno',
		{
			if: / (?:stack|choose|use|usaria|elegiria|pick|tecnologia\w*|montar\w*|montaria|build|technolog\w*) .*(?:shop|store|tienda|small|pequen\w*|startup|mvp|blog) /,
		},
	);
	Q(
		'I have no stories of him getting it wrong at a big company, because he hasn’t been at one of the huge ones. What my notes show is small teams and whole products, so the parts to ask about are the slow ones: long approvals, many layers, code nobody is allowed to touch.',
		'No tengo historias suyas metiendo la pata en una empresa grande, porque no ha estado en una de las enormes. Lo que veo en mis notas son equipos pequeños y productos enteros, así que pregúntale por lo lento: aprobaciones largas, muchas capas, código que nadie puede tocar.',
		N('what are his weak points?||¿cuáles son sus puntos débiles?', 'what should I ask him in an interview?||¿qué le pregunto en una entrevista?'),
		'what would he do badly at a big company|would he struggle in a large corporation|is he made for a big company|~que haria mal en una empresa grande|~se adaptaria a una multinacional|~le iria mal en una empresa grande',
		{ if: / (?:big|large|huge|corporat\w*|corporation|enterprise|grande|multinacional\w*|consultora) / },
	);
	Q(
		'He does, or Alavera’s 86 data models would be having a very slow day. PostgreSQL is in his jobs and in most of what he builds. Ask him when he would not add one: that’s the better question.',
		'Sí, o los 86 modelos de datos de Alavera tendrían un día muy lento. PostgreSQL está en sus trabajos y en casi todo lo que construye. Pregúntale cuándo no pondría uno: esa es la buena.',
		N('what databases does he know?||¿qué bases de datos sabe?', 'what should I ask him in an interview?||¿qué le pregunto en una entrevista?'),
		'does he know what an index is|does he understand database indexes|does he know about query plans|~sabe lo que es un indice|~entiende los indices de base de datos',
		{ if: / (?:index|indexes|indices|indice|query plan|explain analyze) / },
	);
	Q(
		'I’d worry less than the list suggests. Two contracts were short, his own stretch as self-employed was a few months, and then came 1 year and 4 months at TRIGO, alone with the product. He’s been at Smith.ai since January 2026.',
		'Yo me preocuparía menos de lo que parece por la lista. Hubo dos contratos cortos, unos meses por su cuenta, y luego 1 año y 4 meses en TRIGO, él solo con el producto. Está en Smith.ai desde enero de 2026.',
		N('how long was he in each job?||¿cuánto duró en cada trabajo?', 'why did he leave TRIGO?||¿por qué dejó TRIGO?'),
		'he has changed jobs a lot is that a problem|too many jobs in a short time|so many short jobs|is the job history a red flag|~ha cambiado mucho de trabajo es un problema|~demasiados trabajos en poco tiempo|~muchos trabajos cortos|~cambia mucho de empresa',
		{
			if: / (?:chang\w*|jump\w*|many|short|history|cambi\w*|muchos|cortos|salta\w*|demasiados) .*(?:jobs?|company|companies|trabajos?|empresas?|curro) /,
		},
	);
}
export const RECRUIT_TO = BANK.length;
