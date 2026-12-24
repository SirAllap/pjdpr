import { by } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { BANK, N } from './basics.js';

/* ---- more of what people really type ---- */
const BANTER_FROM = BANK.length,
	isWide = s =>
		/^what is the most complex thing he built/.test(s)
			? / (?:job|jobs|work|company|trabajo|trabajos|empresa|empresas|professional\w*) /
			: /^what do you think of him/.test(s)
				? / (?:you|your|opinas|tu|te|honest\w*|sincer\w*) /
				: /^are you sad when/.test(s)
					? / (?:you|te|haces|nadie|nobody) /
					: null;
{
	const Q = (en, es_, nx, s, o = {}) =>
		BANK.push([
			() => ({
				k: 'b9',
				keep: 1,
				topic: undefined,
				src: 'cv',
				tell: L(en, es_),
				next: nx || N('which project is best?||¿cuál es el mejor proyecto?', 'match a job offer||analiza una oferta'),
				...(typeof o === 'function' ? o() : o),
			}),
			s,
			o.if || isWide(s),
		]);
	const HI = N('match a job offer||analiza una oferta', 'how do I contact him?||¿cómo le contacto?'),
		ME = N('how do you work?||¿cómo funcionas?', 'who is he?||¿quién es?'),
		AL = N('how does Alavera work?||¿cómo funciona Alavera?', 'what can I try now?||¿qué puedo probar ahora?');
	Q(
		"At TRIGO: the company's web product, backend and frontend, as the sole developer for 1 year and 4 months. At Smith.ai the product is bigger, but there he is one of a team.",
		'En TRIGO: el producto web de una empresa, backend y frontend, sin nadie más programando en él durante 1 año y 4 meses. En Smith.ai el producto es más grande, pero allí es uno del equipo.',
		N('what did he do at TRIGO?||¿qué hizo en TRIGO?', 'what does he do at Smith?||¿qué hace en Smith?'),
		'what is the most complex thing he built at a job|what is the hardest thing he did at work not a side project|biggest thing he has done in a company|most difficult project in a real job|~lo mas dificil que ha hecho en una empresa|~lo mas complejo que ha hecho en un trabajo',
		() => ({ go: [by.trigo] }),
	);
	Q(
		"Real code, but his own: Rumio's mobile app is React Native with Expo, and it isn't a job. At work his mobile experience is responsive web. If the role is mobile first, ask him about it.",
		'Código de verdad, pero suyo: la app móvil de Rumio es React Native con Expo, y no es un trabajo. En sus empleos, lo móvil ha sido web adaptable. Si el puesto es sobre todo móvil, pregúntale.',
		N('how does Rumio work?||¿cómo funciona Rumio?', 'match a job offer||analiza una oferta'),
		'is his react native experience real|does he have professional react native experience|has he done react native at work|real mobile experience|did he build mobile apps professionally|~tiene experiencia profesional con react native|~ha hecho apps moviles en un trabajo',
		() => ({ go: [by.rumio] }),
	);
	Q(
		"Don't take my word for it: several companies hired him as a developer after Clarity AI. No gaps since 2023, and one of them left a whole product in his hands. And his own code is public, so you can judge that part yourself.",
		'No me creas a mí: después de Clarity AI le contrataron varias empresas como desarrollador, sin parones desde 2023, y una le dejó un producto entero en las manos. Y su propio código es público, así que esa parte la juzgas tú.',
		N('which projects are open source?||¿qué proyectos son de código abierto?', 'what did he do at TRIGO?||¿qué hizo en TRIGO?'),
		'why should I believe he is good at it|he was a recruiter so is he a real developer|he left recruiting for coding is he any good|how do I know he can really code|prove that he can code|is he a real engineer or a recruiter who learned to code|~un reclutador que programa es de fiar|~como se que sabe programar de verdad',
		() => ({ go: [by.trigo] }),
	);
	Q(
		'No sides taken in my notes. What they show is the habit: his job today includes writing automated tests, and Alavera runs 226 test suites in CI. Whether the test comes first, ask him.',
		'Mis notas no toman partido. Lo que sí enseñan es la costumbre: su trabajo de hoy incluye tests automáticos, y Alavera pasa 226 baterías en CI. Si el test va primero, pregúntaselo.',
		N('does he write tests?||¿escribe tests?', 'does he do code reviews?||¿revisa código?'),
		'tdd or not|does he do tdd|does he practice test driven development|does he write tests first|~hace tdd|~escribe los tests primero',
	);
	Q(
		"Odd. It opens in a new tab, so check that your browser didn't block it. If it still won't, the README on GitHub has the pictures.",
		'Qué raro. Se abre en otra pestaña, así que mira si el navegador la ha bloqueado. Si sigue sin ir, el README de GitHub tiene las imágenes.',
		N('what can agentglass do?||¿qué puede hacer agentglass?', 'what is agentglass?||¿qué es agentglass?'),
		'i cant open the demo|the demo does not work|the live demo is broken|the link is broken|the link does not open|~no puedo abrir la demo|~la demo no funciona|~el enlace no va',
		() => ({ go: [by.agentglass], topic: by.agentglass }),
	);
	Q(
		'No game engine: it runs in the browser. The screen is React with TypeScript, the rules are plain Python on the server, and Redis and WebSockets keep both players in step.',
		'Sin motor de videojuegos: funciona en el navegador. La pantalla es React con TypeScript, las reglas son Python puro en el servidor, y Redis y WebSockets mantienen a los dos jugadores a la par.',
		AL,
		'is alavera built with unity|is it made in unity or unreal|what game engine does alavera use|did he use a game engine|is it godot|~esta hecho con unity|~que motor de juego usa',
		() => ({ go: [by.alavera], topic: by.alavera }),
	);
	Q(
		"Miryoku is a layout for small keyboards: few keys, and the thumbs switch layers, so letters become arrows, numbers or symbols without your hands moving. David's is his own version, with six layers on a 56-key split board.",
		'Miryoku es una distribución para teclados pequeños: pocas teclas, y los pulgares cambian de capa, así que las letras pasan a ser flechas, números o símbolos sin mover las manos. La de David es su propia versión: seis capas en un teclado partido de 56 teclas.',
		N('show the arrows layer||enseña la capa de flechas', 'why that layout?||¿por qué esa distribución?'),
		'what is miryoku|what does miryoku mean|explain miryoku|~que es miryoku|~que significa miryoku',
		() => ({ go: [by.keyboard], topic: by.keyboard, src: 'none' }),
	);
	Q(
		"My notes don't have him choosing, so take this as arithmetic: PostgreSQL is what he uses most, and Redis with WebSockets is how he already moves live messages in Alavera. Those two would cover a chat.",
		'Mis notas no le tienen eligiendo, así que tómalo como una suma: PostgreSQL es lo que más usa, y con Redis y WebSockets ya mueve mensajes en directo en Alavera. Con eso sale un chat.',
		N('how does Alavera work?||¿cómo funciona Alavera?', 'what databases?||¿qué bases de datos?'),
		'what database would he pick for a chat app|which database would he choose|how would he build a chat app|how would he design a real time app|~que base de datos elegiria|~como haria un chat',
	);
	Q(
		"If it's a printer, no developer can. It isn't in my notes, but it's the first question everyone in this job gets at family dinners.",
		'Si es una impresora, no hay desarrollador que pueda. En mis notas no sale, aunque es lo primero que le preguntan a cualquiera de este oficio en una comida familiar.',
		N('what can he do?||¿qué sabe hacer?', 'who is he?||¿quién es?'),
		'can he fix my printer|can he fix my computer|can he repair my laptop|my wifi is broken can he help|~me arregla la impresora|~me puede arreglar el ordenador',
		{ src: 'none' },
	);
	Q(
		"I don't write code: I'm rules and a search over his notes. For the record, that one is s[::-1]. For anything longer, ask the person in the portrait.",
		'Yo no escribo código: soy reglas y un buscador sobre sus notas. Que conste que esa es s[::-1]. Para algo más largo, pregúntale al del retrato.',
		ME,
		'write a python function that reverses a string|how do i reverse a string|~escribe una funcion que de la vuelta a un texto',
		{ src: 'none' },
	);
	Q(
		"I don't write code: I'm rules and a search over his notes, with no language model behind. His code is public, though.",
		'Yo no escribo código: soy reglas y un buscador sobre sus notas, sin modelo de lenguaje detrás. El suyo sí es público.',
		N('which projects are open source?||¿qué proyectos son de código abierto?', 'how do you work?||¿cómo funcionas?'),
		'write a function that|write me some code|can you code|write a script for me|solve this leetcode problem|debug my code|write a sql query|fix this bug for me|~escribeme una funcion|~hazme un script|~puedes programar|~arreglame este codigo',
		{ src: 'none' },
	);
	Q(
		"I'm his agent, so weigh that. From the notes: he finishes things. A whole product on his own at TRIGO, and tools of his own that other people can install today. The code is public, so you can check it without me.",
		'Soy su agente, tenlo en cuenta. Por lo que dicen las notas: termina las cosas. Un producto entero él solo en TRIGO, y herramientas propias que hoy puede instalar cualquiera. El código es público, así que puedes comprobarlo sin mí.',
		N('and his weak points?||¿y sus puntos débiles?', 'why should I hire him?||¿por qué contratarle?'),
		'what do you think of him honestly|your honest opinion of him|do you like him|what is your opinion about david|is he any good honestly|~que opinas de el|~tu opinion sincera sobre david|~te cae bien',
		{ src: 'none' },
	);
	Q(
		"Never had any. I'm a cursor: I blink, I hop and I get carried.",
		'Nunca he tenido. Soy un cursor: parpadeo, salto y me llevan en brazos.',
		ME,
		'where are your legs|do you have legs|why dont you have arms|where is your mouth|do you have a body|~donde estan tus piernas|~no tienes brazos|~y tu boca',
		{ src: 'none', trick: 'jump' },
	);
	Q(
		'I land, eventually, and walk back to my line looking dignified. Pick me up and let go fast. Not over Luna: she bites.',
		'Que acabo aterrizando y vuelvo a mi línea muy digno. Agárrame y suéltame con fuerza. Encima de Luna no, que muerde.',
		N('who is Luna?||¿quién es Luna?', 'do a flip||haz una voltereta'),
		'what happens if i throw you|can i throw you|what if i drop you|can i drag you|what happens if i pick you up|~que pasa si te lanzo|~te puedo tirar|~te puedo arrastrar',
		{ src: 'none', trick: 'jump' },
	);
	Q(
		"I blink at an empty room for a while. Then someone else turns up and asks if he's senior. Write to David and we'll call it even.",
		'Me quedo un rato parpadeando en una habitación vacía. Luego llega otro y pregunta si es senior. Escríbele a David y quedamos en paz.',
		N('how do I contact him?||¿cómo le contacto?', 'surprise me||sorpréndeme'),
		'are you sad when i leave|will you miss me|do you get lonely|what do you do when nobody is here|are you bored|do you sleep|~me vas a echar de menos|~te aburres|~te pones triste cuando me voy|~que haces cuando no hay nadie',
		{ src: 'none' },
	);
	Q(
		"Then you know more than my notes do, and this got awkward for one of us. In here it only says good things about the job: Python, Django, TypeScript, Vue and a team that reviews each other's code.",
		'Entonces sabes más que mis notas, y esto se ha puesto raro para uno de los dos. Aquí solo cuento el trabajo: Python, Django, TypeScript, Vue y un equipo en el que se revisan el código.',
		N('what does he do at Smith?||¿qué hace en Smith?', 'is he available?||¿está disponible?'),
		'i am his boss|i am his manager|i work with him|i am his colleague|i am his coworker|~soy su jefe|~soy su jefa|~trabajo con el|~soy su compañero de trabajo',
		{ src: 'none' },
	);
	Q(
		"Backend Python, clearly: it's his job today, and it was his whole product at TRIGO. Vue comes second, he uses it at Smith.ai now. DevOps last: containers, CI/CD and AWS are part of his work, never the whole of it.",
		'El de backend con Python, sin duda: es su trabajo de hoy y fue su producto entero en TRIGO. Vue, segundo: lo usa ahora en Smith.ai. DevOps, el último: contenedores, CI/CD y AWS son parte de lo que hace, nunca todo.',
		HI,
		'which of these roles fits him best backend python frontend vue or devops|i have several openings which one fits him|we have three positions which is the best for him|backend frontend or devops which role suits him|~tengo tres puestos cual le encaja mas|~backend frontend o devops cual le va mejor',
		() => ({ go: [by.smith] }),
	);
	Q(
		"Fair to ask. The two short ones were the first two, 7 months each, and one was part-time. After that TRIGO lasted 1 year and 4 months, and he has been at Smith.ai since January 2026. No gaps between any of them. Why each one ended isn't in my notes.",
		'Es normal preguntarlo. Los dos cortos fueron los primeros, de 7 meses, y uno era a tiempo parcial. Después, TRIGO duró 1 año y 4 meses, y en Smith.ai lleva desde enero de 2026. Sin parones entre ellos. Por qué acabó cada uno no está en mis notas.',
		N('list his jobs||lista sus trabajos', 'any gaps?||¿hay parones?'),
		'he has changed jobs a lot is that a red flag|is he a job hopper|does he job hop|why does he change jobs so often|will he leave after six months|he does not stay long anywhere|~cambia mucho de trabajo|~es una mala señal que cambie tanto de empresa|~se ira a los seis meses',
	);
	Q(
		"Django's ORM most days: it's the framework he uses at work and in his biggest projects. How often he drops to raw SQL isn't in my notes, but 86 data models in Alavera don't happen without knowing what the query does.",
		'Casi siempre el ORM de Django: es el framework de su trabajo y de sus proyectos grandes. Cuánto baja a SQL puro no está en mis notas, pero 86 modelos de datos en Alavera no salen sin saber qué hace la consulta.',
		N('what databases?||¿qué bases de datos?', 'has he designed one from scratch?||¿ha diseñado alguna desde cero?'),
		'sql or orm|does he write raw sql or use an orm|is he good at sql|can he write complex queries|can he optimise queries|~sabe sql|~usa orm o sql a pelo|~sabe optimizar consultas',
	);
	Q(
		"Six seconds each. He's a full-stack engineer at Smith.ai: Python, Django, TypeScript, Vue. Before that he carried TRIGO's web product alone. He builds his own tools: agentglass, Alavera, Rumio. Lives in Seville, works remotely. Good luck in there.",
		'A seis segundos cada una. Es ingeniero full-stack en Smith.ai: Python, Django, TypeScript, Vue. Antes llevó él solo el producto web de TRIGO. Se hace sus herramientas: agentglass, Alavera, Rumio. Vive en Sevilla y trabaja en remoto. Suerte en la reunión.',
		N('open the cv||abre el cv', 'how do I contact him?||¿cómo le contacto?'),
		'sum it all up i have a meeting in one minute|i have an interview with him in five minutes|quick summary i am in a hurry|give me the short version of everything|i have a meeting now tell me the essentials|~tengo una reunion en un minuto resumemelo todo|~tengo prisa resumemelo|~lo esencial que entro en una reunion',
	);
	Q(
		"It's a chat window onto notes he wrote, so yes, it's biased. The parts that aren't: dates on LinkedIn, code on GitHub, demos you can open.",
		'Es una ventana a unas notas que escribió él, así que sí, barre para casa. Lo que no: las fechas en LinkedIn, el código en GitHub y las demos que puedes abrir.',
		N('which projects are open source?||¿qué proyectos son de código abierto?', 'and his weak points?||¿y sus puntos débiles?'),
		'you are biased|of course you say that you are his bot|are you paid to say this|you only say good things about him|~claro que vas a decir tu|~eres parcial|~solo dices cosas buenas',
		{ src: 'none' },
	);
	Q(
		'No fixed answer in my notes. At Smith.ai he is remote; at TRIGO and Nextpyme he went to an office in Seville. So both have worked. The city would be the thing to ask.',
		'En mis notas no hay una respuesta cerrada. En Smith.ai está en remoto; en TRIGO y Nextpyme iba a la oficina, en Sevilla. Las dos cosas le han funcionado. Lo que habría que preguntarle es la ciudad.',
		N('where does he live?||¿dónde vive?', 'how do I contact him?||¿cómo le contacto?'),
		'would he accept a hybrid role|would hybrid work for him|would he come to the office two days a week|is he open to hybrid|office two days a week|~le interesaria algo hibrido|~aceptaria hibrido|~vendria a la oficina dos dias',
	);
	Q(
		"Not in my notes, and visas are paperwork I won't guess about. He lives in Seville, Spain. That one goes straight to him.",
		'No está en mis notas, y de papeles no hago suposiciones. Vive en Sevilla, España. Esa, directa a él.',
		N('how do I contact him?||¿cómo le contacto?', 'where does he live?||¿dónde vive?'),
		'does he need a visa|does he have a work permit|is he eligible to work in the eu|does he need sponsorship|can he work in the uk|~necesita visado|~tiene permiso de trabajo',
		{ src: 'none' },
	);
	Q(
		"Not written down. He has been self-employed before, from March to September 2023, so invoices don't scare him. For anything now, ask him.",
		'No está escrito. Ya fue autónomo, de marzo a septiembre de 2023, así que las facturas no le asustan. Para algo de ahora, pregúntale.',
		N('how do I contact him?||¿cómo le contacto?', 'is he available?||¿está disponible?'),
		'would he do freelance work|can i hire him for a small project|does he take freelance clients|is he open to contracting|b2b contract|can he build my website|~hace trabajos de freelance|~me haria una web|~aceptaria un contrato mercantil',
	);
	Q(
		"Not in my notes. He won't be short of topics: a card game, a keyboard with six layers and a dog who, he says, dreams about Claude projects.",
		'No está en mis notas. Tema de conversación no le falta: un juego de cartas, un teclado con seis capas y una perra que, según él, sueña con proyectos de Claude.',
		N('what are his hobbies?||¿qué aficiones tiene?', 'who is Luna?||¿quién es Luna?'),
		'is he fun to work with|would i want to have a beer with him|is he a nice person|is he an introvert|does he have a sense of humour|~es majo|~es simpatico|~me iria de cañas con el',
		{ src: 'none' },
	);
	Q(
		"The page counts visits, but nobody shows me the numbers. You're the only visitor I can see, which makes you my favourite.",
		'La página cuenta las visitas, pero a mí no me enseñan los números. Solo te veo a ti, así que eres mi visita favorita.',
		ME,
		'how many visitors does this site have|how many people have talked to you|am i the first visitor|who else has been here|do you track me|are there cookies|~cuanta gente ha pasado por aqui|~me rastreas|~usas cookies',
		{ src: 'none' },
	);
}
{
	const Q = (en, es_, nx, s, src = 'cv') =>
		BANK.push([() => ({ k: 'kbhw', keep: 1, go: [by.keyboard], topic: by.keyboard, src, tell: L(en, es_), next: nx }), s]);
	const K1 = N(
			'what keycaps are those?||¿qué teclas son esas?',
			'why is it tilted?||¿por qué está inclinado?',
			'show the mouse layer||enseña la capa del ratón',
		),
		K2 = N('why is it split?||¿por qué está partido?', 'what is Miryoku?||¿qué es Miryoku?', 'what keycaps are those?||¿qué teclas son esas?');
	Q(
		'KLP Lamé, by braindefender: low, soft squares with a hollow for the finger. The model above is drawn from the original files. One white lie: his real ones are blank. The letters are there so you can read the layers.',
		'KLP Lamé, de braindefender: cuadrados bajos y suaves con un hueco para el dedo. El modelo de arriba sale de los archivos originales. Una mentira piadosa: las suyas de verdad no llevan letras. Aquí están para que puedas leer las capas.',
		K2,
		'what keycaps are those|what keycaps does he use|which keycaps|what are the keys made of|what are klp lame|what is klp lame|are the keycaps custom|are his keycaps blank|does his keyboard have letters|~que teclas son esas|~que keycaps usa|~que keycaps son|~que es klp lame|~son teclas sin letras|~las teclas tienen letras',
	);
	Q(
		'A tilting kit: every row of switches sits at its own height and angle, so the keys curve towards the fingers instead of lying flat.',
		'Un tilting kit: cada fila va a su altura y con su ángulo, así que las teclas se curvan hacia los dedos en vez de estar planas.',
		K1,
		'why is it tilted|why are the keys tilted|what is a tilting kit|why are the rows at different heights|why is the keyboard curved|is his keyboard ergonomic|~por que esta inclinado|~que es un tilting kit|~por que las filas tienen distinta altura|~por que esta curvado el teclado|~es ergonomico su teclado',
	);
	Q(
		'With a cable. Each half has a USB-C port on its inner side and one lead joins the two. No Bluetooth, no batteries to forget about.',
		'Con cable. Cada mitad tiene un USB-C en el lado de dentro y un cable las une. Ni Bluetooth ni pilas que olvidar.',
		K1,
		'is his keyboard wireless|is the keyboard bluetooth|how are the two halves connected|what is that cable|what is the cable between the halves|does his keyboard have usb c|is it wired or wireless|~es inalambrico su teclado|~el teclado es bluetooth|~como se conectan las dos mitades|~que es ese cable|~el teclado va por cable',
	);
	Q(
		'Each hand gets its own half, so they can sit as far apart as your shoulders. It has 56 keys, a knob on each side and a cable between the halves.',
		'Cada mano tiene su mitad, así que pueden ir tan separadas como los hombros. Son 56 teclas, un mando giratorio a cada lado y un cable entre las dos mitades.',
		K1,
		'why is it split|why is the keyboard in two halves|why two keyboards|why does he have two keyboards|what are the knobs for|what are those knobs|~por que esta partido|~por que dos teclados|~por que el teclado esta dividido|~que son esas ruedas',
	);
	Q(
		"White case, white keys, a different light for each row, and two halves joined by a cable. Which switches he put in it isn't in my notes. For that you'd have to ask David, and clear your afternoon.",
		'Carcasa blanca, teclas blancas, una luz distinta por fila y dos mitades unidas por un cable. Qué interruptores lleva no está en mis notas. Eso pregúntaselo a David, y hazte un hueco esa tarde.',
		K1,
		'what switches does he use|which switches|what switches are those|are they linear or clicky|is his keyboard loud|what colour is his keyboard|~que switches usa|~que interruptores lleva|~hace ruido su teclado|~de que color es su teclado',
	);
	Q(
		"Yes, that's me at the keys. I type with my whole body: one key at a time, no shortcuts. Tap one and I'll run to it.",
		'Sí, el de las teclas soy yo. Escribo con todo el cuerpo: tecla a tecla y sin atajos. Toca una y voy corriendo.',
		K1,
		'are you typing on the keyboard|are you using his keyboard|can you use the keyboard|can you type|why are you jumping on the keys|~estas usando el teclado|~sabes usar el teclado|~sabes escribir a maquina|~por que saltas en las teclas',
		'none',
	);
}
export const ANS = s => {
	const x = BANK.findLast(b => ('|' + b[1] + '|').includes('|' + s + '|'));
	return x ? x[0]() : null;
};

export { BANTER_FROM };
