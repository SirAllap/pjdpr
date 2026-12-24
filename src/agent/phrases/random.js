import { L } from '../language/language.js';
import { BANK, N } from './basics.js';

/* ---- random questions people throw at a chat, answered the way a developer's cursor would ---- */
export const RANDOM_FROM = BANK.length;
{
	const Q = (en, es_, s, nx, o = {}) =>
		BANK.push([
			() => ({
				k: 'rnd',
				keep: 1,
				topic: undefined,
				src: 'none',
				tell: L(en, es_),
				next: nx || N('do pigeons dream in YAML?||¿las palomas sueñan en YAML?', 'ok, who is David?||vale, ¿quién es David?'),
				...o,
			}),
			s,
		]);
	Q(
		'42, according to the standard. The bug is in the question: nobody wrote the acceptance criteria.',
		'42, según el estándar. El bug está en la pregunta: nadie escribió los criterios de aceptación.',
		'what is the meaning of life|why are we here|what is the purpose of life|~cual es el sentido de la vida|~para que estamos aqui',
	);
	Q(
		"Sunlight hits the air, and air scatters blue far more than red (Rayleigh, 1871). So you're looking at noise, evenly distributed. Beautiful noise.",
		'La luz del sol choca con el aire, y el aire dispersa el azul mucho más que el rojo (Rayleigh, 1871). O sea, estás viendo ruido bien repartido. Ruido bonito.',
		'why is the sky blue|~por que el cielo es azul',
	);
	Q(
		'The egg. Reptiles were laying them hundreds of millions of years before the first chicken. In package terms: the dependency came before the project.',
		'El huevo. Los reptiles ya los ponían cientos de millones de años antes de la primera gallina. En términos de paquetes: la dependencia llegó antes que el proyecto.',
		'what came first the chicken or the egg|chicken or egg|~que fue antes el huevo o la gallina|~la gallina o el huevo',
	);
	Q(
		"They weigh the same: a kilo. But you'd need several trips for the feathers, and that is called latency.",
		'Pesan lo mismo: un kilo. Pero para las plumas harías varios viajes, y a eso se le llama latencia.',
		'what weighs more a kilo of feathers or a kilo of steel|kilo of feathers or kilo of iron|~que pesa mas un kilo de plumas o un kilo de hierro',
	);
	Q(
		'Pineapple is a valid argument that throws a warning. It runs. Whether it should have passed review is for each team to decide.',
		'La piña es un argumento válido que lanza un warning. Ejecutar, ejecuta. Si debió pasar la revisión, eso lo decide cada equipo.',
		'does pineapple belong on pizza|pineapple on pizza yes or no|~la pizza lleva piña|~piña en la pizza si o no',
	);
	Q(
		"With onion. David's notes don't cover it, so the opinion is mine, and so are the complaints.",
		'Con cebolla. Eso no está en las notas de David, así que la opinión es mía y las quejas también.',
		'tortilla with or without onion|~la tortilla con cebolla o sin cebolla|~con cebolla o sin cebolla|~tortilla con o sin cebolla',
	);
	Q(
		"Structurally, a hot dog is one piece of bread folded around its contents, so it's a taco. I'll be closing this issue to further comments.",
		'Por estructura, un perrito es un pan doblado alrededor del contenido, así que es un taco. Cierro el hilo a más comentarios.',
		'is a hot dog a sandwich|~un perrito caliente es un sandwich|~es un bocadillo un perrito caliente',
	);
	Q(
		"Water makes other things wet, so it's the function, not the result. A physicist would argue. I'm a cursor, and I've already moved to the next line.",
		'El agua moja a las demás cosas, así que es la función, no el resultado. Un físico te lo discutiría. Yo soy un cursor y ya voy por la línea siguiente.',
		'is water wet|~el agua moja|~esta mojada el agua',
	);
	Q(
		"Cats: they ignore input, sleep 16 hours and still have root. Dogs: excellent uptime, terrible security. There's a dog in this house, so guess what I'm paid to say.",
		'Gatos: ignoran la entrada, duermen 16 horas y aun así tienen permisos de root. Perros: siempre disponibles, seguridad pésima. En esta casa hay una perra, así que imagina qué me toca decir.',
		'cats or dogs|do you prefer cats or dogs|are cats better than dogs|~perros o gatos|~gatos o perros',
		N('who is Luna?||¿quién es Luna?', 'do pigeons dream in YAML?||¿las palomas sueñan en YAML?'),
	);
	Q(
		'The horse-sized duck. One big problem beats a hundred small ones, and any developer who has read a dependency tree will tell you the same.',
		'El pato del tamaño de un caballo. Un problema grande es mejor que cien pequeños, y te lo dirá cualquiera que haya mirado un árbol de dependencias.',
		'would you rather fight one horse sized duck or a hundred duck sized horses|horse sized duck|~cien caballos del tamaño de un pato|~un pato gigante o cien caballos pequeños',
	);
	Q(
		'Superman, on paper. Batman, in production: he wrote a runbook.',
		'Superman, sobre el papel. Batman, en producción: él tenía el procedimiento por escrito.',
		'who would win batman or superman|batman vs superman|~quien ganaria batman o superman|~batman o superman',
	);
	Q(
		"I can't see your sky from here. The oldest weather API still works: put a hand out of the window. It has no rate limit.",
		'Desde aquí no veo tu cielo. La API del tiempo más antigua sigue funcionando: saca la mano por la ventana. No tiene límite de peticiones.',
		'what is the weather like|will it rain today|is it going to rain|weather in seville|~que tiempo hace|~va a llover hoy|~que tiempo hace en sevilla',
	);
	Q(
		"Something with an egg on it. It's the only ingredient that compiles with everything. If the fridge returns null, there is always toast.",
		'Algo con un huevo encima. Es el único ingrediente que compila con todo. Si la nevera devuelve null, siempre quedan las tostadas.',
		'what should i eat today|what should i have for dinner|what do i cook tonight|what should i have for lunch|~que ceno hoy|~que como hoy|~que hago de comer|~que cocino',
	);
	Q(
		'Mix, rest, fold once, bake at 200 °C until it looks like the photo. The most honest recipe on the internet: no story about my grandmother. For exact amounts, please use a real one.',
		'Mezclar, reposar, doblar una vez y al horno a 200 °C hasta que se parezca a la foto. La receta más honesta de internet: sin la historia de mi abuela. Para las cantidades, usa una de verdad.',
		'give me a recipe|how do i bake a cake|recipe for a chocolate cake|how do i make bread|~dame una receta|~como se hace una tarta|~como hago pan',
	);
	Q(
		"Close the laptop at the same hour every day, keep the phone out of the bed, and don't debug after midnight: whatever you find at 2 a.m. is a typo you'll be ashamed of at 9.",
		'Cierra el portátil siempre a la misma hora, el móvil fuera de la cama, y no depures pasada la medianoche: lo que encuentres a las 2 es una errata que te dará vergüenza a las 9.',
		'how can i sleep better|i can not sleep|any tips to sleep|~no puedo dormir|~como duermo mejor',
	);
	Q(
		"Turn it off and on again. It clears the state, and state is where bugs live. That's a technical answer, not a joke. It's also a joke.",
		'Apágalo y enciéndelo. Se limpia el estado, y los bugs viven en el estado. Es una respuesta técnica, no un chiste. También es un chiste.',
		'why does turning it off and on again work|my computer is slow what do i do|my phone is frozen|have you tried turning it off and on|~por que funciona apagar y encender|~mi ordenador va lento|~se me ha colgado el movil',
	);
	Q(
		"Yes, if you enjoy being wrong for a living and right for a few minutes. Start small: make one thing you'd use tomorrow, and break it on purpose. Python is a kind place to begin.",
		'Sí, si te gusta equivocarte por oficio y acertar unos minutos. Empieza por algo pequeño: haz una cosa que usarías mañana y rómpela a propósito. Python es un sitio amable para empezar.',
		'should i learn to code|how do i learn programming|how do i start coding|which programming language should i learn first|is it too late to learn to code|~deberia aprender a programar|~como empiezo a programar|~que lenguaje aprendo primero',
		N('how did he get into tech?||¿cómo llegó a la programación?', 'what is Python?||¿qué es Python?'),
	);
	Q(
		"Some of it, yes: the boring half goes first. Someone still has to decide what gets built, notice that the answer is wrong, and pick up the phone. I'm a set of rules, so nobody fears me.",
		'Una parte, sí: primero la aburrida. Alguien tendrá que decidir qué se construye, darse cuenta de que la respuesta está mal y coger el teléfono. Yo soy un puñado de reglas, así que a mí no me teme nadie.',
		'will ai replace programmers|will ai take our jobs|is programming dead because of ai|will developers disappear|~la ia va a sustituir a los programadores|~nos va a quitar el trabajo la ia',
		N('how does he use AI?||¿cómo usa la IA?', 'what is an LLM?||¿qué es un LLM?'),
	);
	Q(
		"Statistically, somewhere: there are more stars than lines of JavaScript, and that's saying something. No reply so far, so either the network is slow or they've read our comments.",
		'Por estadística, en algún sitio: hay más estrellas que líneas de JavaScript, que ya es decir. De momento no contestan, así que o la red va lenta o han leído nuestros comentarios.',
		'do aliens exist|is there life on other planets|are we alone in the universe|~existen los extraterrestres|~hay vida en otros planetas|~estamos solos en el universo',
	);
	Q(
		"If we do, somebody shipped it on a Friday. I'm the one entity here who can confirm living in a simulation: it's called a browser tab.",
		'Si vivimos en una, alguien la desplegó un viernes. Yo soy el único aquí que puede confirmar que vive en una simulación: se llama pestaña del navegador.',
		'do we live in a simulation|is reality a simulation|are we in the matrix|~vivimos en una simulacion|~estamos en matrix',
	);
	Q(
		'The Earth is an oblate spheroid, so WGS 84 keeps working and your GPS finds the pizza place. PostGIS has a flat mode too, for short distances and long arguments.',
		'La Tierra es un esferoide achatado, y por eso funciona WGS 84 y tu GPS encuentra la pizzería. PostGIS también tiene modo plano, para distancias cortas y discusiones largas.',
		'is the earth flat|is the earth round|~la tierra es plana|~es redonda la tierra',
		N('what is PostGIS?||¿qué es PostGIS?'),
	);
	Q(
		'Spaces, says the style guide of Python. Tabs, say people who like freedom. A formatter ended the war, and now they argue about the formatter.',
		'Espacios, dice la guía de estilo de Python. Tabuladores, dice quien ama la libertad. Un formateador acabó con la guerra, y ahora se discute sobre el formateador.',
		'tabs vs spaces which is right|who is right about tabs and spaces',
	);
	Q(
		"299,792,458 metres per second, exactly, because the metre is defined by it. A request from Seville to New York and back can't take less than about 40 ms, and that's physics, not the backend.",
		'299.792.458 metros por segundo, exactos, porque el metro se define con ella. Una petición de Sevilla a Nueva York, ida y vuelta, no puede bajar de unos 40 ms, y eso es la física, no el backend.',
		'what is the speed of light|how fast is light|~cual es la velocidad de la luz|~a que velocidad va la luz',
	);
	Q(
		'About 384,000 km. Light takes 1.3 seconds, so a video call with the Moon would feel exactly like a Monday stand-up.',
		'Unos 384.000 km. La luz tarda 1,3 segundos, así que una videollamada con la Luna sería igual que una daily de lunes.',
		'how far is the moon|distance to the moon|~a que distancia esta la luna|~cuanto hay hasta la luna',
	);
	Q(
		'Everest, 8,849 metres, and it still grows a few millimetres a year. Like a node_modules folder, but slower.',
		'El Everest, 8.849 metros, y todavía crece unos milímetros al año. Como una carpeta node_modules, pero más despacio.',
		'what is the highest mountain|how tall is everest|~cual es la montaña mas alta|~cuanto mide el everest',
	);
	Q(
		"100 °C at sea level. Higher up it boils sooner, which is why tea on Everest is terrible. The environment always matters: that's what staging is for.",
		'A 100 °C a nivel del mar. Más arriba hierve antes, y por eso el té en el Everest es malísimo. El entorno siempre importa: para eso está staging.',
		'at what temperature does water boil|boiling point of water|~a que temperatura hierve el agua',
	);
	Q(
		"None. That's a hardware problem.",
		'Ninguno. Eso es un problema de hardware.',
		'how many programmers does it take to change a light bulb|~cuantos programadores hacen falta para cambiar una bombilla',
	);
	Q(
		'Because Oct 31 is Dec 25: 31 in base eight is 25 in base ten. You may need to say it out loud, and then nobody laughs.',
		'Porque OCT 31 es igual a DEC 25: 31 en octal es 25 en decimal. Hay que explicarlo en voz alta, y entonces ya no se ríe nadie.',
		'why do programmers confuse halloween and christmas|~por que los programadores confunden halloween con navidad',
	);
	Q(
		'Naming things, invalidating caches, and off-by-one errors. Those are the two hard problems in computer science.',
		'Poner nombres, invalidar cachés y los errores por uno. Esos son los dos problemas difíciles de la informática.',
		'what is the hardest thing in programming|what is the hardest problem in computer science|~que es lo mas dificil de programar|~cual es el problema mas dificil de la informatica',
	);
	Q(
		'A real moth. In 1947 it got stuck in a relay of the Harvard Mark II, and they taped it into the logbook. Engineers were already saying “bug” before that, so the moth only confirmed it.',
		'Una polilla de verdad. En 1947 se quedó atrapada en un relé del Harvard Mark II, y la pegaron con cinta en el cuaderno. Los ingenieros ya decían «bug» antes, así que la polilla solo lo confirmó.',
		'why is it called a bug|where does the word bug come from|what was the first computer bug|~por que se llama bug|~cual fue el primer bug',
	);
	Q(
		'Ada Lovelace, usually: in 1843 she wrote out how a machine should compute Bernoulli numbers. The machine was never finished. First program, first project cancelled.',
		'Se suele decir que Ada Lovelace: en 1843 escribió cómo debía calcular una máquina los números de Bernoulli. La máquina no llegó a terminarse. Primer programa, primer proyecto cancelado.',
		'who was the first programmer|who invented programming|~quien fue el primer programador|~quien fue la primera programadora',
	);
	Q(
		"Tim Berners-Lee, in 1989 at CERN, to share documents between physicists. We've used it to share cats, and this page.",
		'Tim Berners-Lee, en 1989 en el CERN, para que los físicos compartieran documentos. La hemos usado para compartir gatos, y esta página.',
		'who invented the web|who invented the internet|when was the web invented|~quien invento internet|~quien invento la web',
	);
	Q(
		"418: “I'm a teapot”. It's a real status code, from an April Fools' joke in 1998. In 2017 someone tried to have it removed, and the internet said no.",
		'El 418: «soy una tetera». Es un código de estado real, de una broma de 1998. En 2017 intentaron quitarlo, e internet dijo que no.',
		'what is your favourite http status code|what is error 418|what does 418 mean|~que es el error 418|~cual es tu codigo http favorito',
	);
	Q(
		"The page asked for something the server doesn't have. The server is fine, it knows it's fine, and it wants you to know it's your fault.",
		'Han pedido algo que el servidor no tiene. El servidor está bien, sabe que está bien y quiere que sepas que es culpa tuya.',
		'what is a 404 error|what does 404 mean|~que es un error 404|~que significa 404',
	);
	Q(
		"The server broke and would rather not say how. Somewhere there's a log with the truth in it, and someone scrolling past it.",
		'El servidor se ha roto y prefiere no decir cómo. En algún sitio hay un registro con la verdad, y alguien pasando de largo por encima.',
		'what is a 500 error|what does internal server error mean|~que es un error 500',
	);
	Q(
		'Clear, cold and about 21 grams, the legend says. The experiment behind it, in 1907, weighed six people and kept the one result it liked. Today we call that cherry-picking.',
		'Según la leyenda, 21 gramos. El experimento es de 1907: pesaron a seis personas y se quedaron con el resultado que les gustaba. Hoy a eso se le llama cherry-pick.',
		'how much does the soul weigh|do we have a soul|~cuanto pesa el alma',
	);
	Q(
		"Both sides have the same number of slices if you cut it in half. That's load balancing. The real problem is always who cuts and who picks first.",
		'Si la cortas por la mitad, los dos tenéis las mismas porciones. Eso es balanceo de carga. El problema de verdad es siempre quién corta y quién elige primero.',
		'how do i split a pizza fairly|how do you divide a cake fairly|~como reparto una pizza',
	);
	Q(
		"Look both ways, breathe out, and say the thing you've been rehearsing for a week, but in ten words. If it fails, at least you'll have a clean error message.",
		'Mira a los dos lados, suelta el aire y di eso que llevas una semana ensayando, pero en diez palabras. Si falla, por lo menos tendrás un mensaje de error claro.',
		'how do i ask someone out|how do i tell someone i like them|relationship advice|~como le digo que me gusta|~como ligo|~consejos para ligar',
	);
	Q(
		'Commit to the smallest version of it, today, before you feel ready. Motivation is eventually consistent.',
		'Haz hoy la versión más pequeña, antes de estar preparado. La motivación es consistente, pero con retraso.',
		'how do i stop procrastinating|i have no motivation|motivate me|~como dejo de procrastinar|~no tengo motivacion|~motivame',
	);
	Q(
		"I'm a cursor, so I'd say the pen: more precise and nobody has to buy stairs for it. Also `rm` is mightier than both.",
		'Soy un cursor, así que la pluma: más precisa y se afila menos. Aunque `rm` puede más que las dos.',
		'is the pen mightier than the sword|~la pluma es mas fuerte que la espada',
	);
	Q(
		'If nobody is subscribed, the event still fires. It just goes to /dev/null.',
		'Si no hay nadie suscrito, el evento se emite igual. Solo que va a /dev/null.',
		'if a tree falls in a forest does it make a sound|~si un arbol cae en el bosque hace ruido',
	);
	Q(
		'Half full, half empty, and the glass is over-provisioned by 100%.',
		'Medio lleno, medio vacío, y el vaso está sobredimensionado un 100%.',
		'is the glass half full or half empty|~el vaso esta medio lleno o medio vacio',
	);
	Q(
		"Time travel already works, in one direction, at one second per second. For the other direction there's Git.",
		'Ya funciona, en una dirección y a un segundo por segundo. Para la otra está Git.',
		'is time travel possible|can we travel in time|~se puede viajar en el tiempo|~es posible viajar en el tiempo',
		N('what is Git?||¿qué es Git?'),
	);
	Q(
		'Not my numbers, but coffee has a half-life of about five hours in your body. So the one you have at five is still at half volume at ten, reviewing your life.',
		'La cafeína tarda unas cinco horas en bajar a la mitad en el cuerpo. O sea, el café de las cinco sigue a medio volumen a las diez, repasando tu vida.',
		'should i have another coffee|how much coffee is too much|coffee or tea|~me tomo otro cafe|~cafe o te|~cuanto cafe es demasiado',
	);
	Q(
		'GIF with a hard G, says logic. “Jif”, said the man who invented it. A perfect summary of documentation versus implementation.',
		'Con ge suave o fuerte, según a quién preguntes: el que lo inventó decía «yif» y casi nadie le hizo caso. Documentación contra implementación, en tres letras.',
		'is it gif or jif|how do you pronounce gif|~como se pronuncia gif|~gif o yif',
	);
	Q(
		"In Spain, lottery draws, saints' days and the neighbour's WiFi. The odds of the big one are 1 in 100,000 per number. Your code compiling first time is likelier, and feels the same.",
		'Las probabilidades del Gordo son de 1 entre 100.000 por número. Que tu código compile a la primera es más probable, y se siente igual.',
		'what are the winning lottery numbers|give me the lottery numbers|will i win the lottery|~dame los numeros de la loteria|~me va a tocar la loteria|~que numero va a tocar',
	);
	Q(
		"Aries, probably: born at random and very sure of itself. I don't have a birthday, I have a first commit.",
		'Aries, seguramente: nacido al azar y muy seguro de sí mismo. Yo no tengo cumpleaños, tengo primer commit.',
		'what is your zodiac sign|what is your star sign|when is your birthday|~que signo eres|~cual es tu horoscopo|~cuando es tu cumpleaños',
	);
	Q(
		'The day is a UTC timestamp and Monday is only a display format. Hate the formatter.',
		'El día es una marca de tiempo en UTC y el lunes es solo el formato con el que se muestra. Odia al formateador.',
		'why are mondays so bad|i hate mondays|~odio los lunes|~por que existen los lunes',
	);
	Q(
		'On the parent: display: grid; place-items: center. Two lines. A whole generation suffered so that you could have two lines.',
		'En el padre: display: grid; place-items: center. Dos líneas. Una generación entera sufrió para que tú tuvieras dos líneas.',
		'how do i center a div|how to centre a div in css|~como centro un div|~como se centra un div',
		null,
		{ copy: 'display: grid;\nplace-items: center;' },
	);
	Q(
		'Esc, then :q! and Enter. You lose your changes and keep your freedom. David stayed inside on purpose.',
		'Esc, luego :q! y Enter. Pierdes los cambios y recuperas la libertad. David se quedó dentro a propósito.',
		'how do i exit vim|how to quit vim|i am stuck in vim|~como salgo de vim|~como se sale de vim',
		N('what editor does he use?||¿qué editor usa?', 'what is Neovim?||¿qué es Neovim?'),
		{ copy: ':q!' },
	);
	Q(
		'git reset --soft HEAD~1. The commit goes, your changes stay. If you already pushed it, use git revert instead, and look innocent.',
		'git reset --soft HEAD~1. El commit se va y tus cambios se quedan. Si ya lo habías subido, mejor git revert y cara de inocente.',
		'how do i undo the last commit|undo a git commit|~como deshago el ultimo commit|~deshacer un commit',
		N('what is Git?||¿qué es Git?', 'merge or rebase?||¿merge o rebase?'),
		{ copy: 'git reset --soft HEAD~1' },
	);
	Q(
		'Merge keeps history as it happened, knots included. Rebase rewrites it as if you had known what you were doing. Rebase your own branch, never one that others are on.',
		'Merge guarda la historia como pasó, con sus nudos. Rebase la reescribe como si hubieras sabido lo que hacías. Rebase en tu rama, nunca en una donde haya más gente.',
		'merge or rebase|difference between merge and rebase|should i rebase or merge|~merge o rebase|~diferencia entre merge y rebase',
		N('what is Git?||¿qué es Git?'),
	);
	Q(
		"lsof -ti :3000 | xargs kill. It finds whoever is on port 3000 and asks them to leave. It's almost always you, from this morning.",
		'lsof -ti :3000 | xargs kill. Busca quién está en el puerto 3000 y le pide que se vaya. Casi siempre eres tú, esta mañana.',
		'port already in use|how do i kill a process on a port|address already in use|~el puerto esta ocupado|~como mato un proceso en un puerto',
		null,
		{ copy: 'lsof -ti :3000 | xargs kill' },
	);
	Q(
		'=== compares value and type. == converts first, which is how "0" == false ends up true. Use three, always, and sleep.',
		'=== compara valor y tipo. == convierte antes, y así "0" == false acaba siendo true. Usa tres, siempre, y duerme.',
		'difference between == and ===|double equals or triple equals|~diferencia entre == y ===',
		N('what is TypeScript?||¿qué es TypeScript?'),
	);
	Q(
		"const by default, let when it has to change, var when you're maintaining a museum.",
		'const por defecto, let cuando tenga que cambiar, var si llevas el mantenimiento de un museo.',
		'difference between let const and var|let or const|~diferencia entre let const y var|~let o const',
	);
	Q(
		'To understand recursion you first need to understand recursion. Until someone writes the base case, and then you can go home.',
		'Para entender la recursividad, primero hay que entender la recursividad. Hasta que alguien escribe el caso base, y entonces ya te puedes ir a casa.',
		'what is recursion|explain recursion|~que es la recursividad|~que es recursion',
		N('what is recursion?||¿qué es la recursividad?', 'ok, who is David?||vale, ¿quién es David?'),
	);
	Q(
		"How the work grows when the data grows. O(1): it doesn't. O(n): twice the data, twice the wait. O(n²): it was fine with your ten test rows.",
		'Cómo crece el trabajo cuando crecen los datos. O(1): no crece. O(n): el doble de datos, el doble de espera. O(n²): con tus diez filas de prueba iba bien.',
		'what is big o notation|explain big o|what is time complexity|~que es la notacion big o|~que es la complejidad algoritmica',
	);
	Q(
		"One query to get the list and one more for every row in it. A hundred rows, 101 queries. In Django it's select_related or prefetch_related, and a slightly red face.",
		'Una consulta para la lista y otra más por cada fila. Cien filas, 101 consultas. En Django se arregla con select_related o prefetch_related, y poniéndose un poco colorado.',
		'what is the n+1 problem|what is an n plus one query|~que es el problema n+1|~que es n+1',
		N('what is an ORM?||¿qué es un ORM?', 'how long with Django?||¿cuánto tiempo con Django?'),
	);
	Q(
		"“Knock, knock.” “Race condition.” “Who's there?” That, but with bank accounts: two things run at once and the result depends on who gets there first.",
		'«Toc, toc.» «Condición de carrera.» «¿Quién es?» Eso, pero con cuentas bancarias: dos cosas a la vez, y el resultado depende de quién llegue antes.',
		'what is a race condition|explain race conditions|~que es una condicion de carrera',
	);
	Q(
		"Speed borrowed from your future self, at a rate nobody wrote down. It isn't bad code: it's code whose deadline was real. The bad part is never paying it back.",
		'Velocidad que le pides prestada a tu yo del futuro, a un interés que nadie apuntó. No es mal código: es código cuya fecha de entrega iba en serio. Lo malo es no devolverla nunca.',
		'what is technical debt|~que es la deuda tecnica',
	);
	Q(
		'5432 for PostgreSQL, 6379 for Redis, 3306 for MySQL, 27017 for MongoDB. And 8000 for Django, until you open a second terminal.',
		'5432 el de PostgreSQL, 6379 el de Redis, 3306 el de MySQL, 27017 el de MongoDB. Y 8000 el de Django, hasta que abres otra terminal.',
		'what port does postgres use|default port for redis|what port does redis use|which port is mysql|~que puerto usa postgres|~puerto de redis',
	);
	Q(
		"The one with the best ending, and nobody agrees on which that is. My notes have David's projects in them, not his film shelf. For the record, a cursor's favourite is anything with subtitles.",
		'La que acaba mejor, y nadie se pone de acuerdo en cuál es. Mis notas tienen los proyectos de David, no sus películas. Que conste: a un cursor le gusta cualquiera con subtítulos.',
		'what is the best movie ever|best film of all time|recommend me a movie|what is the best series|~cual es la mejor pelicula|~recomiendame una pelicula|~recomiendame una serie',
	);
	Q(
		"Any one without lyrics: words compete with the words you're typing. After midnight, whatever keeps the bug from hearing you cry.",
		'Cualquiera sin letra: las palabras compiten con las que estás escribiendo. Pasada la medianoche, la que evite que el bug te oiga llorar.',
		'what music is good for coding|recommend me a song|what is the best song|~que musica pongo para programar|~recomiendame una cancion',
		N('what is Solfa?||¿qué es Solfa?'),
	);
	Q(
		'I live in Seville, so there are two answers and one of them ends the conversation. I render at 60 frames per second, no offside.',
		'Vivo en Sevilla, así que hay dos respuestas y una de ellas acaba la conversación. Yo pinto a 60 fotogramas por segundo y no pito fueras de juego.',
		'betis or sevilla|which football team is the best|real madrid or barcelona|messi or ronaldo|~betis o sevilla|~que equipo es mejor|~madrid o barça|~messi o cristiano',
	);
	Q(
		'A cylinder of béchamel with a crust, and the only Spanish data structure with a stable outside and an undefined inside. My favourite is called ham.',
		'Un cilindro de bechamel con corteza: la única estructura de datos española estable por fuera e indefinida por dentro. Mi implementación favorita es la de jamón.',
		'what is a croqueta|~que es una croqueta|~cual es la mejor croqueta|~croquetas de que',
	);
	Q(
		"They probably just hate surprises: a long green thing that wasn't there a second ago looks like a snake. Same reaction as a developer who finds a new file in the commit.",
		'Seguramente lo que odian son las sorpresas: algo largo y verde que hace un segundo no estaba se parece a una serpiente. Lo mismo que un desarrollador con un fichero nuevo en el commit.',
		'why do cats hate cucumbers|why are cats scared of cucumbers|~por que los gatos odian los pepinos|~por que a los gatos les dan miedo los pepinos',
	);
	Q(
		"Yes. Instagram grew up on Python and Django, and it had a few users. It isn't the fastest language in the race, but the database is usually what you're waiting for.",
		'Sí. Instagram creció con Python y Django, y algún usuario tenía. No es el lenguaje más rápido de la carrera, pero casi siempre lo que esperas es la base de datos.',
		'is python good for backend|is django good for big projects|is python slow|~python es bueno para backend|~es lento python|~django sirve para proyectos grandes',
		N('how long with Python?||¿cuánto tiempo con Python?', 'Python or JavaScript?||¿Python o JavaScript?'),
	);
}
