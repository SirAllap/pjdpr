import { PATH } from '../knowledge/duties.js';
import { by } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { PROJ, vary } from '../memory.js';
import { gateMail } from '../plans/basics.js';
import { calm } from '../../page/dom.js';
import { state } from '../state.js';
import { flat } from './guided-visit.js';

/* Everyday requests about the page, the chat itself or the last answer. They are read before anything else, because
   word by word they look like small talk and used to be answered as such. */
const nx =
		(...a) =>
		() =>
			a.map(x => L(...x.split('||'))),
	GUIDE = 'guide me step by step||guíame paso a paso',
	PROJECTS = 'his projects||sus proyectos',
	JOB = 'what does he do at Smith?||¿qué hace en Smith?',
	CONTACT = 'how do I contact him?||¿cómo le contacto?',
	WHO = 'who is he?||¿quién es?',
	again = s => () => ({ again: L(...s.split('||')), keep: 1 }),
	say = (id, t, next, o = {}) => ({
		k: 'rq-' + id,
		keep: 1,
		topic: undefined,
		src: 'none',
		fresh: 1,
		tell: Array.isArray(t[0]) ? vary('rq' + id, ...t.map(x => L(...x))) : L(...t),
		next: nx(...next),
		...o,
	}),
	tells =
		(...a) =>
		() =>
			say(...a),
	still = () => (calm.matches ? 'instant' : 'smooth');

const ORDER = {
	primer: 0,
	primero: 0,
	primera: 0,
	first: 0,
	segundo: 1,
	segunda: 1,
	second: 1,
	tercero: 2,
	tercera: 2,
	third: 2,
	cuarto: 3,
	cuarta: 3,
	fourth: 3,
	quinto: 4,
	quinta: 4,
	fifth: 4,
	ultimo: -1,
	ultima: -1,
	last: -1,
};
const what = d =>
	(state.topic = d) && {
		again:
			d.id === 'smith'
				? L('what does he do at Smith?', '¿qué hace en Smith?')
				: d.type === 'job'
					? L(`what did he do at ${d.name}?`, `¿qué hacía en ${d.name}?`)
					: L(`what is ${d.name}?`, `¿qué es ${d.name}?`),
		keep: 1,
	};
/* "the first one", "and the next", after a list */
const fromList = q => {
	const l = state.list;
	if (!l || state.run - l.run > 4) return null;
	const n = q.match(
			/^ (?:(?:y|and|pues|ok|vale|a ver|ensename|muestrame|abre|abreme|ver|dime|cuentame|show me|open|tell me about|quiero ver|hablame) )*(?:de |del )?(?:el|la|los|the|al)?\s?(primero|primera|first|segundo|segunda|second|tercero|tercera|third|cuarto|cuarta|fourth|quinto|quinta|fifth|ultimo|ultima|last)(?: one| proyecto| project)?(?: por favor| please)? $/,
		),
		next =
			/^ (?:(?:y|and|ok|vale|ensename|muestrame|show me|a ver) )*(?:el |la |the )?(?:siguiente|proximo|next|next one)(?: por favor| please)? $/.test(
				q,
			);
	if (!n && !next) return null;
	const i = n ? ORDER[n[1]] : l.at + 1,
		d = l.of.at(i);
	if (!d || !d.type) return next ? say('end', ['That was the last one on the list.', 'Ese era el último de la lista.'], [PROJECTS, CONTACT]) : null;
	l.at = i < 0 ? l.of.length - 1 : i;
	l.run = state.run;
	return what(d);
};

const TABLE = [
	/* --- the page, as a whole --- */
	[
		/^ (?:y |and )?(?:que (?:puedo (?:ver|hacer|encontrar)|hay|se puede (?:ver|hacer)|tienes|tiene) (?:aqui|por aqui|en (?:esta|la|tu) (?:web|pagina))|quiero ver (?:cosas|algo|mas)|what can i (?:see|find) here|what is there (?:to see )?here|whats here) $/,
		again('what is on this site?||¿qué hay en esta web?'),
	],
	[
		/ (?:(?:explain|describe) (?:to me )?(?:this|the|your) (?:page|site|website|web)(?: to me)?|(?:explicame|describeme|describe) (?:esta |la |tu )?(?:web|pagina)) $/,
		again('what is on this site?||¿qué hay en esta web?'),
	],
	[
		/ (?:read|leeme|lee|leer) (?:me |us )?(?:out )?(?:la |esta |toda la |the |this |whole )+(?:page|site|web|pagina)/,
		tells(
			'aloud',
			[
				'I can’t read aloud, but I can go through it with you or sum it up.',
				'En voz alta no sé leer, pero puedo ir contigo por la página o resumírtela.',
			],
			[GUIDE, 'sum everything up||resúmelo todo'],
		),
	],
	[
		/ (?:imprime|imprimir|imprimeme|print) (?:la |esta |the |this |your )?(?:page|site|web|pagina|website) $/,
		tells(
			'print',
			[
				'For paper, the CV works better: two pages, with a light version for printing.',
				'Para papel va mejor el CV: son dos páginas y tiene una versión clara para imprimir.',
			],
			['open the cv||abre el cv', CONTACT],
		),
	],
	[
		/ (?:por que se mueven?|why (?:is|does|do) (?:the |that |your |those )?(?:logo|letters?) (?:move|moving)|why do the letters move) /,
		tells(
			'moves',
			['Because it is drawn live, as if it were liquid. It isn’t a video.', 'Porque se dibuja en directo, como si fuera líquido. No es un vídeo.'],
			['how was this site made?||¿cómo está hecha esta web?', 'surprise me||sorpréndeme'],
		),
	],
	[
		/^ (?:va|vas|esta|todo va|la (?:web|pagina) va|it is|its|this is|the (?:site|page) is|so|es|que|muy|really|very|un poco|a bit|too|demasiado|tan| )*(?:lent[oa]|slow|a tirones|laggy|lagging|trabad[oa])(?: la web| la pagina| esto)? $/,
		tells(
			'slow',
			[
				'The 3D drawing is the heaviest part. If you turn on “reduce motion” on your device, the page keeps still and runs lighter.',
				'Lo que más pesa es el dibujo en 3D. Si activas «reducir movimiento» en tu dispositivo, la página se queda quieta y va más ligera.',
			],
			['this is broken||no funciona', WHO],
		),
	],
	[
		/^ (?:esto |la web |la pagina |the page |the site |this |it )?(?:esta|is|looks) (?:rot[oa]|broken|estropead[oa]|mal) $/,
		again('this is broken||no funciona'),
	],
	/* --- where to be --- */
	[
		/^ (?:(?:vuelve|volver|ve|vuelveme|go|take me|por favor|please|un poco|para|hacia) )*(?:atras|back|donde estaba|where i was)(?: por favor| please)? $/,
		() => {
			const y = state.cameFrom;
			return y == null
				? again('go to the top||ve arriba')()
				: say('back', ['Back where you were.', 'De vuelta donde estabas.'], [PROJECTS, GUIDE], {
						act: () => scrollTo({ top: y, behavior: still() }),
					});
		},
	],
	[
		/^ (?:(?:sube|subir|ve|llevame|vuelve|scroll|go|al|a) )+(?:arriba|principio|inicio|del todo|up)(?: del todo)? $/,
		again('go to the top||ve arriba'),
	],
	[
		/ (?:(?:llevame|ensename|muestrame|ve|vamos|quiero ver|ver|take me|show me|go|let me see|i want to see)(?: a| to| con| the| la| tu| su| your| his)* (?:luna|perra|perrita|perro|dog)|(?:la|las|the|his|sus|una|alguna|a) (?:fotos?|photos?|pictures?)(?: de (?:el|david|luna))?) (?:por favor |please )?$/,
		() => (
			(state.sofaWho = 'luna'),
			(state.sofaAt = state.sofaTurn),
			say(
				'luna',
				[
					'Here is Luna, with David. Run a finger over the photo to pet her.',
					'Aquí está Luna, con David. Pasa el dedo por la foto para acariciarla.',
				],
				['who is Luna?||¿quién es Luna?', 'how old is she?||¿cuántos años tiene?'],
				{ go: [by.about] },
			)
		),
	],
	[
		/ (?:hazlo|haz(?:me)?(?: la)?|ponlo|pon|make it|make this)(?: todo)?(?: letra)?(?: mas)? (?:grande|bigger|larger) $/,
		again('make the text bigger||haz la letra más grande'),
	],
	/* --- the conversation --- */
	[
		/ (?:borra\w*|limpia\w*|vacia\w*|elimina\w*|clear|delete|erase|wipe) (?:la |el |esta |todo |toda |the |this |all |my |mi )*(?:conversacion|chat|historial|conversation|history|messages|mensajes) /,
		() =>
			say(
				'clear',
				['Cleared. Nothing you write here leaves your browser anyway.', 'Borrada. De todas formas, lo que escribes aquí no sale de tu navegador.'],
				[GUIDE, WHO],
				{
					act: () => {
						document.querySelectorAll('.run.old').forEach(e => e.remove());
						state.topic = state.list = null;
					},
				},
			),
	],
	[
		/^ (?:empieza|empezar|empezamos|vuelve a empezar|volver a empezar|empecemos|start|begin|reinicia|reset|restart)(?: de nuevo| otra vez| de cero| desde cero| desde el principio| over| again)? $/,
		tells('start', ['From the start, then. Where to?', 'Desde el principio. ¿Por dónde?'], [GUIDE, WHO, PROJECTS]),
	],
	[
		/ (?:no me (?:has |estas |)(?:entend\w+|entiend\w+|escuchas|escuchando|lees|leido)|no (?:es|era) (?:eso|lo que)|(?:eso|esto) no (?:es|era)(?: lo)?(?: que)?|no te he (?:dicho|pedido|preguntado) eso|te he (?:dicho|pedido|preguntado)|no has entendido|no entiendes|(?:you |u )?(?:didnt|dont|did not|do not) (?:understand|get) (?:me|it|that|what|my)|thats not (?:it|what)|not what i (?:asked|meant|said)|i (?:asked|said|told) you|no te enteras|no te has enterado|no me has (?:contestado|respondido)|(?:you )?didnt answer) /,
		tells(
			'misread',
			[
				[
					'Sorry, I read that wrong. Try other words, or pick one of these.',
					'Perdona, lo he entendido mal. Dímelo con otras palabras o elige una de estas.',
				],
				[
					'My mistake. I work with rules, so shorter questions go better. These I do know:',
					'Fallo mío. Funciono con reglas, así que las preguntas cortas me van mejor. Estas sí las sé:',
				],
			],
			[GUIDE, PROJECTS, CONTACT],
		),
	],
	[
		/^ (?:(?:give me|dame|some|any|alguna|algunas|unas|otra|otras|more|mas) )+(?:ideas?|sugerencias?|suggestions?|opciones|options) $|^ (?:no se que (?:preguntar\w*|decir\w*|poner|hacer|pedirte)|i dont know what to (?:ask|say|do)|no (?:se me ocurre nada|quiero eso)|no otra cosa|otra cosa distinta|something else|help me out|me ayudas|echame una mano|help me|que (?:me )?(?:recomiendas|sugieres|propones)|what do you (?:recommend|suggest)) $/,
		tells(
			'ideas',
			[
				['Three good ones to start with:', 'Tres buenas para empezar:'],
				['Try one of these:', 'Prueba con una de estas:'],
			],
			[GUIDE, 'which project is best?||¿cuál es el mejor proyecto?', 'why should I hire him?||¿por qué contratarle?'],
		),
	],
	[
		/^ (?:hazlo (?:tu|por mi)|elige tu|tu eliges|decide tu|como quieras|lo que quieras|you (?:choose|pick|decide)|up to you|whatever you want|me da igual) $/,
		again('surprise me||sorpréndeme'),
	],
	[
		/^ (?:(?:ok|vale|pues|y|bueno) )*(?:ya esta|ya|nada mas|eso es todo|nada|thats all|thats it|all done|im done|nothing|nothing else|listo|he terminado)(?: gracias| thanks)? $/,
		tells(
			'done',
			['All right. I’m here if you need anything else.', 'Perfecto. Aquí estoy si necesitas algo más.'],
			[CONTACT, 'open the cv||abre el cv'],
		),
	],
	[
		/^ (?:(?:ok|vale|el|la|the|y|and) )*(?:siguiente|proximo|next)(?: one)? $/,
		tells(
			'next',
			['Next of what? I can take you round the page, one stop at a time.', '¿Siguiente de qué? Si quieres, te llevo por la página, parada a parada.'],
			[GUIDE, PROJECTS],
		),
	],
	[/^ (?:and then|and after that|y luego|y despues|y entonces) $/, again('what else?||¿y qué más?')],
	[/^ (?:hola |buenas |hey )?que tal(?: estas| todo| va| vas)? $/, again('how are you?||¿cómo estás?')],
	/* --- messages for David --- */
	[
		/ (?:dile|decirle|diselo|felicita\w*|saluda\w*|dale|pasale|tell|let|say hi to|say hello to|congratulate|greet|give)(?: \w+){0,3} (?:david|a el|him)(?: |$).*(?:que|parte|recuerdos|gracias|saludos|abrazo|beso|hola|this|that|hes|great|thanks|hi|know|regards|love|job|work) |^ (?:felicita\w*|saluda\w*|congratulate|greet|say (?:hi|hello) to) (?:a )?(?:david|him) /,
		() =>
			say(
				'tell',
				[
					'I can’t pass messages on: I only run in your browser. By email it does reach him.',
					'No puedo pasarle recados, porque solo funciono en tu navegador. Por correo sí le llega.',
				],
				[PROJECTS, GUIDE],
				{ gate: gateMail('Hello from your portfolio', 'Hola desde tu portfolio') },
			),
	],
	[
		/ (?:(?:puedo|podria|quiero|se puede|me gustaria|como puedo) hablar con (?:david|el)|(?:can|could|may) i (?:talk|speak|chat) (?:to|with) (?:david|him)|(?:i want|id like) to (?:talk|speak) (?:to|with) (?:david|him)|esta david(?: por ahi| ahi| aqui)?|is david (?:there|here|around)|pasame con david|ponme con david) /,
		() =>
			say(
				'him',
				[
					'David isn’t in this chat: you’re talking to his agent. The way to reach him is email.',
					'David no está en este chat: hablas con su agente. A él se le escribe por correo.',
				],
				[WHO, PROJECTS],
				{ gate: gateMail('Hello from your portfolio', 'Hola desde tu portfolio') },
			),
	],
	/* --- small things --- */
	[
		/^ (?:vete|escondete|quitate(?: de(?: en)? medio)?|aparta(?:te)?|largo|fuera|me tapas|estorbas|get out of the way|you are in the way|move away) $/,
		tells(
			'hide',
			[
				'I can’t leave the page, but I can close this. Drag me wherever I’m not in the way.',
				'De la página no puedo salir, pero esto lo cierro. Arrástrame a donde no moleste.',
			],
			[GUIDE],
			{ close: 1 },
		),
	],
	[
		/^ (?:no sabes nada|no me sirves|no sirves(?: para nada)?|eres (?:inutil|malisimo|un inutil|muy malo)|youre useless|you know nothing|que malo eres) $/,
		tells(
			'dumb',
			[
				'Fair complaint: I’m a handful of rules. Try other words, or one of these.',
				'Tienes razón en quejarte: soy un puñado de reglas. Prueba con otras palabras o con una de estas.',
			],
			[GUIDE, PROJECTS, CONTACT],
		),
	],
	[
		/ (?:videos?|clips?)(?: de (?:los proyectos|\w+))?(?: por favor| please)? $/,
		() =>
			say(
				'videos',
				[
					'They open from the “Screens” button on each project. Start with this one.',
					'Se abren con el botón «Capturas» de cada proyecto. Empieza por este.',
				],
				['show me Alavera||enséñame Alavera', PROJECTS],
				{
					go: [by.agentglass],
				},
			),
	],
	[
		/^ (?:que (?:son|es)(?: los| un)?|what (?:are|is)(?: a)?) commits? $/,
		tells(
			'commit',
			[
				'A commit is a saved step in a project: what changed, when, and why. He made 15,876 in 2026.',
				'Un commit es un paso guardado de un proyecto: qué cambió, cuándo y por qué. En 2026 hizo 15.876.',
			],
			['his longest streak?||¿su racha más larga?', 'what is GitHub?||¿qué es GitHub?'],
		),
	],
	[
		/^ (?:tira|lanza|roll)(?: me)?(?: un| el| a| the)? (?:dado|dice|die) $/,
		() => (n => say('die', [`A ${n}.`, `Un ${n}.`], ['flip a coin||tira una moneda', GUIDE]))(1 + Math.floor(Math.random() * 6)),
	],
	[
		/^ (?:luna )?(?:es|is)(?: luna| she| it)?(?: un| a)? (?:perro o (?:una )?perra|macho o hembra|chico o chica|(?:boy|male) or (?:a )?(?:girl|female))(?: luna)? $|^ luna es un perro o una perra $/,
		tells('girl', ['A girl.', 'Es una perra.'], ['who is Luna?||¿quién es Luna?', 'can I pet her?||¿la puedo acariciar?']),
	],
	[
		/^ (?:y )?(?:que ha hecho|what (?:has he done|did he do)) (?:este ano|en 2026|this year|in 2026) $/,
		tells(
			'year',
			[
				'In 2026 he started at Smith.ai in January and released agentglass, Fulla, Solfa and Rigset. On GitHub that adds up to 15,876 commits.',
				'En 2026 empezó en Smith.ai, en enero, y publicó agentglass, Fulla, Solfa y Rigset. En GitHub suma 15.876 commits.',
			],
			['his longest streak?||¿su racha más larga?', JOB],
		),
	],
	[
		/ (?:que|cual|what|which) (?:sistema(?: operativo)?|os|operating system|ordenador y sistema)(?: usa| tiene| does he use| is he on)?(?: david| el)? $/,
		tells(
			'os',
			['Linux: Omarchy, with Hyprland.', 'Linux: Omarchy, con Hyprland.'],
			['what is Omarchy?||¿qué es Omarchy?', 'what editor does he use?||¿qué editor usa David?'],
		),
	],
	[
		/^ (?:y )?(?:que|con que|what|which) (?:editor|ide)(?: de codigo| de texto)?(?: usa| programa| does he use| uses)?(?: david| el)? $/,
		() =>
			say(
				'editor',
				[
					'These days, agentglass: it replaced the terminal as his daily driver. Before that it was Neovim, and he says Vim motions have ruined every other editor for him. The system is Linux, with Omarchy and Hyprland.',
					'Hoy, agentglass: ha sustituido a la terminal en su día a día. Antes era Neovim, y dice que los movimientos de Vim le han estropeado cualquier otro editor. El sistema es Linux, con Omarchy y Hyprland.',
				],
				['what is Vim?||¿qué es Vim?', 'show me the keyboard||enséñame el teclado'],
				{ go: [by.agentglass] },
			),
	],
	/* --- him, asked in passing --- */
	[
		/^ (?:quiero saber (?:mas|algo mas|cosas)(?: de (?:el|david))?|cuentame (?:cosas )?(?:de|sobre) (?:el|david)|hablame (?:de|sobre) (?:el|david)|i want to know (?:more )?about (?:him|david)|more about (?:him|david)|mas (?:de|sobre) (?:el|david)) $/,
		again(WHO),
	],
	[/^ (?:y |and |pero )?(?:que|what) (?:hace|does)(?: el)? ?(?:david|he)(?: do)?(?: ahora| now)? $/, again('what does he do now?||¿qué hace ahora?')],
	[
		/ (?:en que (?:esta|anda|trabaja)(?: trabajando| metido)?|que esta haciendo)(?: david| el)?(?: ahora| ahora mismo| actualmente| estos dias| ultimamente)? $/,
		() =>
			say(
				'now',
				[
					'At work, Smith.ai. On his own, agentglass first: it’s the tool he builds everything else with. The newest in public is Rigset, from December 2026.',
					'En el trabajo, Smith.ai. Por su cuenta, primero agentglass: es la herramienta con la que construye lo demás. El más nuevo en público es Rigset, de diciembre de 2026.',
				],
				[JOB, 'what is Rigset?||¿qué es Rigset?'],
				{ go: [by.smith, by.agentglass], src: 'cv' },
			),
	],
	[
		/ (?:cuentame|dime|dame|tell me|give me)(?: (?:mas|otro|otra|some|another))? (?:algo|una? (?:dato|curiosidad|cosa)|something|a fact|one thing)(?! (?:mal[oa]|negativ[oa]|bad|negative))(?: curioso| interesante| interesting)?(?: \w+){0,3} (?:de|sobre|about) (?:david|el|him) /,
		tells(
			'fact',
			[
				[
					'Before he wrote code for a living he worked in recruiting, and studied programming part-time.',
					'Antes de vivir de programar trabajaba en selección de personal, y estudiaba programación a media jornada.',
				],
				['In 2026 he made commits on GitHub for 63 days in a row.', 'En 2026 estuvo 63 días seguidos haciendo commits en GitHub.'],
				[
					'His keyboard has 56 keys, split in two halves. The rest he does with layers.',
					'Su teclado tiene 56 teclas, partidas en dos mitades. Lo demás lo hace con capas.',
				],
			],
			['another fact about him||otra cosa sobre él', WHO],
		),
	],
	[/^ (?:otra cosa sobre el|another fact about him) $/, again('tell me something about him||cuéntame algo de él')],
	[
		/^ (?:es|is|parece|seems)(?: he| david| el| a| an| muy| very| un| una)* (?:buena gente|buena persona|buen tio|buen chico|majo|simpatico|nice(?: guy| person)?|good (?:guy|person)|friendly|kind)(?: david)? $/,
		tells(
			'nice',
			[
				'That is better judged by people who know him. My notes only cover his work, so write to him and see for yourself.',
				'Eso lo dirá mejor quien le conozca. Yo solo tengo su trabajo, así que escríbele y lo ves tú.',
			],
			[CONTACT, 'is he a team player?||¿trabaja bien en equipo?'],
		),
	],
	[
		/^ (?:es|is)(?: he| david| el)? (?:buen[oa]|good|any good)(?: en lo suyo| en su trabajo| programando| programador| at (?:it|his job|this|what he does))?(?: david)? $/,
		again('why should I hire him?||¿por qué contratarle?'),
	],
	[
		/ (?:como|donde) (?:aprendio|empezo) (?:david )?(?:a programar|en (?:esto|la programacion)|a ser programador) | como llego (?:david )?a (?:la programacion|programar|esto|ser programador) |^ (?:cuentame |cual es |dime )?(?:su historia|la historia de david)(?: por favor)? $/,
		again('how did he get into programming?||¿cómo empezó a programar?'),
	],
	[
		/ (?:quiero|necesito|hazme|haceis|hace|haria|puede hacerme|i want|i need|make me|build me)(?: \w+){0,2} (?:una? |a )?(?:web|pagina|site|website|page|portfolio)(?: \w+)? (?:como|igual|asi|like|similar) /,
		again('can he build me a website?||¿me puede hacer una web?'),
	],
	/* --- projects --- */
	[
		/^ (?:y |and |a ver )?(?:(?:que|cuales|what|which|dime|ensename|lista|show me)(?: son| are)?(?: sus| los| his| the)? ?(?:proyectos|projects)(?: (?:tiene|ha hecho|hizo|hay|has he (?:done|made|built)|does he have|did he (?:do|make)|are there))?(?: david| el)?) $/,
		again(PROJECTS),
	],
	[
		/ (?:rutas?|excursiones|senderismo|hiking|routes?|trails?) (?:por|en|de|cerca|in|near|around) /,
		() =>
			say(
				'routes',
				[
					'I don’t have any routes myself. The closest is Rumio, his project for sharing outdoor routes.',
					'Rutas no tengo. Lo más parecido es Rumio, su proyecto para compartir rutas al aire libre.',
				],
				['how does Rumio work?||¿cómo funciona Rumio?', PROJECTS],
				{ go: [by.rumio], topic: by.rumio },
			),
	],
	[
		/ (?:que (?:significa|es|son)|what (?:is|are|does)) (?:el |los |esos |the |that |those )?(?:306|15 ?876|15876)(?: dias| days| commits)?(?: mean)? $/,
		again('how many commits?||¿cuántos commits?'),
	],
	[
		/ (?:tu|your) (?:\w+ )?(?:parte|part|cosa|thing|seccion|section) (?:favorit[oa]|preferid[oa]|favou?rite)/,
		tells(
			'fav',
			['The Alavera cover, which plays a match all by itself.', 'La portada de Alavera, que juega una partida ella sola.'],
			['show me Alavera||enséñame Alavera', PROJECTS],
		),
	],
	[
		/ (?:como (?:es|son)|how is|what is|whats)(?: \w+)? (?:su|el|his|the) (?:teclado|keyboard)(?: like)? $/,
		again('show me the keyboard||enséñame el teclado'),
	],
];

/* the same question in other words: what people type, and the question he does have an answer for */
const ALSO = [
	[
		'which project is best?||¿cuál es el mejor proyecto?',
		/^ (?:y )?(?:cual (?:me )?(?:recomiendas|recomendarias|elegirias|es (?:el )?mejor|miro primero|veo primero)(?: tu)?|which one (?:do you recommend|would you pick|is (?:the )?best|should i (?:see|try|open)(?: first)?)) $/,
	],
	[
		'take me to the projects||llévame a los proyectos',
		/^ (?:no (?:encuentro|veo) (?:los |sus )?proyectos|donde (?:estan|veo) (?:los |sus )?proyectos|i (?:cant|dont) (?:find|see) (?:the |his )?projects|where are (?:the |his )?projects) $/,
	],
	[
		'guide me step by step||guíame paso a paso',
		/^ (?:empieza tu|empezamos|ensename\w* tu(?: \w+){0,4}|vamos a ver (?:la |esta )?(?:pagina|web)(?: juntos)?|que me recomiendas ver(?: primero)?|show me the ropes|me he perdido|estoy perdid[oa]|im lost|you start) $/,
	],
	[
		'what can you do?||¿qué puedes hacer?',
		/^ (?:para que (?:estas|sirves)|what are you (?:for|here for)|que (?:sabes|puedes) (?:hacer|decirme|contarme)) $/,
	],
	['who made you?||¿quién te hizo?', /^ (?:y )?quien te (?:ha )?(?:creado|creo|hecho|programado|programo|inventado|invento) $/],
	[
		'explain it simply||explícamelo fácil',
		/^ (?:por favor )?(?:habla mas (?:claro|facil|sencillo)|(?:sin|no uses) (?:palabras raras|tecnicismos|palabros)|mas (?:facil|sencillo|claro)|en cristiano|speak plainly|in plain (?:english|words)|simpler|no jargon) $/,
	],
	[
		'I don’t know anything about computers||no entiendo de informática',
		/^ (?:yo )?(?:no soy (?:programador\w*|informatic[oa]|tecnic[oa]|desarrollador\w*)|im not (?:a )?(?:programmer|developer|coder|techie)) $/,
	],
	[
		'I’m a recruiter||soy recruiter',
		/^ (?:im|i am|i work|soy|trabajo|estoy)(?: from| in| de| en)? (?:hr|human resources|recursos humanos|rrhh|seleccion) $/,
	],
	[
		'how long at Smith?||¿cuánto tiempo lleva en Smith?',
		/^ (?:y )?(?:cuanto(?: tiempo)? lleva (?:en su (?:trabajo|empresa|puesto)|trabajando (?:ahi|alli))|how long (?:has he been )?(?:in|at) his (?:current )?(?:job|company)) $/,
	],
	[
		'list his jobs||lista sus trabajos',
		/^ (?:y )?(?:cuantos (?:trabajos|empleos) ha tenido|en cuantos (?:sitios|empresas) ha trabajado|how many jobs has he had) $/,
	],
	[
		'what makes him different?||¿qué le diferencia de otros?',
		/^ (?:que (?:le|lo) hace (?:diferente|especial|distinto|unico)|que tiene de especial|what makes him (?:special|unique)) $/,
	],
	['who is he?||¿quién es?', /^ (?:describe(?:me)?(?: a)?(?: david| el)?|como es(?: el| david)?|describe him|whats he like|what is he like) $/],
	[
		'where is he from?||¿de dónde es?',
		/^ (?:y )?(?:es (?:de (?:sevilla|andalucia|espana|canarias|madrid|barcelona|aqui|fuera)|andaluz|sevillano)|(?:nacio|donde nacio)(?: en \w+)?|is he from \w+|was he born in \w+|where was he born) $/,
	],
	['would he move?||¿se mudaría?', /^ (?:se )?(?:viajaria|iria|vendria|mudaria|trasladaria)(?: a vivir)?(?: a \w+)?(?: \w+)? $/],
	[
		'any weaknesses?||¿cuáles son sus puntos débiles?',
		/^ (?:que se le da (?:mal|peor)|en que es (?:malo|peor)|ha (?:tenido|cometido) (?:algun |algunos )?(?:fracasos?|errores?)|has he ever failed) $/,
	],
	[
		'I want to hire him||quiero contratarle',
		/^ (?:le quiero|quiero|queria|me gustaria)(?: ofrecerle?)?(?: ofrecer(?:le)?)? un (?:trabajo|puesto|empleo) $|^ i (?:want to offer|have) (?:him )?a job(?: for him)? $/,
	],
	[
		'write him an email||escríbele un correo',
		/^ (?:manda|mandale|envia|enviale|escribe|send|write)(?: him)? (?:un |an |a )?(?:correo|email|mail|mensaje|message) $/,
	],
	['his github?||¿su github?', /^ (?:abre|open|ver|ensename|show me|ve a) (?:el |the )?github $/],
	[
		'what can I try now?||¿qué puedo probar ahora?',
		/^ (?:hay |tiene |is there |does he have )?(?:algo|alguna cosa|alguna|anything|something) (?:que (?:pueda|puedo) (?:usar|probar)(?: yo)?|i can (?:use|try)|para mi|for me|util) $/,
	],
	[
		'what is Fulla?||¿qué es Fulla?',
		/^ (?:(?:tiene|hay|has he|quiero|necesito|is there) )?(?:algo|una app|something|an app|anything)(?: \w+)? (?:para|for|to)(?: \w+)?(?: mis| los| las| my| the)? (?:gastos|cuentas|dinero|ahorrar|expenses|money|bills|budget)(?: de casa)? $/,
	],
	[
		'what is PawCook?||¿qué es PawCook?',
		/^ (?:tengo (?:un |una |dos )?(?:perr[oa]s?|gat[oa]s?)|i have (?:a |an |two )?(?:dogs?|cats?))(?: \w+){0,5} (?:sirve|usar|algo|use|me|it|help)(?: me)? $/,
	],
	[
		'what is Vecinal?||¿qué es Vecinal?',
		/^ (?:vivo en una comunidad|soy presidente de (?:la |mi )?comunidad|soy administrador de fincas)(?: \w+){0,6} $/,
	],
	[
		'show me Alavera||enséñame Alavera',
		/^ (?:quiero ver|ver|dejame ver|let me see|i want to see|show me|ensename)(?: el| the| su| his)? (?:juego(?: de cartas)?|card game|game|alavera) $/,
	],
	['show me agentglass||enséñame agentglass', /^ (?:quiero ver|ver|dejame ver|let me see|i want to see) agentglass $/],
	[
		'can I pet her?||¿la puedo acariciar?',
		/^ (?:acaricia(?:la)?|acariciar|pet|stroke|toca|dale (?:un |una )?(?:premio|caricia|beso|abrazo|mimo|galleta|chuche)|dale mimos)(?: a)?(?: la)?(?: luna| perra| perrita| the dog| her)? $/,
	],
	[
		'play with me||juega conmigo',
		/^ (?:vamos a jugar|jugamos|juguemos|lets play|echamos una partida|quiero jugar)(?: a algo| something| contigo| with you)? $/,
	],
	['come here||ven aquí', /^ (?:come (?:here|closer|to me|over)|acercate|ven) $/],
	[
		'surprise me||sorpréndeme',
		/^ (?:(?:vale|pues|y|ok) )*(?:(?:ensename|muestrame|dime|cuentame|show me|tell me) )?(?:mas cosas|algo mas|otra cosa|something else|another thing) $|^ (?:(?:vale|pues|y|ok) )*(?:ensename|muestrame|show me) (?:mas|more) $/,
	],
	[
		'this is broken||no funciona',
		/^ (?:no (?:me )?(?:sale|carga|se mueve|va|funciona|responde)(?: nada| bien)?|no (?:pasa|hace) nada(?: cuando \w+| al \w+)?|nothing happens(?: when i \w+)?|it doesnt (?:load|move|respond)|its stuck|se ha (?:colgado|quedado pillado)) $/,
	],
	[
		'make the text bigger||haz la letra más grande',
		/^ (?:las letras?|el texto|la letra|the text|text)? ?(?:no se (?:lee|leen|ve|ven)(?: bien| nada)?|es muy pequen[oa]|is too small|is hard to read) $/,
	],
	[
		'nice website||bonita web',
		/^ (?:(?:menuda|vaya|que|pedazo de|una) )+(?:pasada|maravilla|chulada|preciosidad|currada|locura)(?: de)? ?(?:web|pagina|portfolio|site)? $/,
	],
	['merry christmas||feliz navidad', /^ (?:ya )?(?:estamos en|es) navidad(?:es)? $|^ (?:its|it is) christmas(?: time)? $/],
	[
		'how did he get into programming?||¿cómo empezó a programar?',
		/^ (?:y )?(?:como|cuando) (?:empezo|se metio)(?: en)?(?: esto| en esto| a programar| la informatica)? $/,
	],
];
const OPEN_QUESTION =
	/^ (?:y )?(?:(?:como|donde) (?:lo |la |se )?(?:instalo|instala|descargo|descarga|bajo|consigo|pruebo)(?: el| la)?|es (?:de pago|gratis|seguro|publico|open source)|esta en (?:google play|la app store|play store)|funciona en (?:windows|mac|iphone|android|linux|el movil)|how do i (?:install|download|get|try) it|is it (?:free|safe|paid|public)|does it (?:work|run) on (?:windows|mac|iphone|android|linux)) $/;

export const REQUEST = (c, text) => {
	const q = flat(text),
		n = ' ' + c.n.replace(/ñ/g, 'n').trim() + ' ',
		k = q.trim().split(' ').length;
	if (k > 14) return null;
	const list = fromList(q);
	if (list) return list;
	const t = state.topic;
	/* the project he was talking about, even if the last question moved away from it */
	const recent = state.lastProject,
		last = t && PROJ(t) ? t : recent && state.lastProjectTurn - recent[1] < 5 ? recent[0] : null;
	if (/^ (?:(?:y|ok|vale|and|por favor|please) )*(?:abrel[oa]|abremel[oa]|open it|open that)(?: por favor| please)? $/.test(q) && t && PROJ(t))
		return { again: L(`open ${t.name}`, `abre ${t.name}`), keep: 1 };
	if (
		/^ (?:y |and |pero |but )?(?:para que (?:lo|la) (?:quiero|querria|necesito)(?: yo)?|(?:why would i|what would i) (?:want|need|use) it(?: for)?|de que me sirve(?: a mi)?|a mi de que me sirve) $/.test(
			q,
		) &&
		last
	)
		return { again: L(`why would I use ${last.name}?`, `¿para qué quiero ${last.name}?`), keep: 1 };
	if (/^ (?:since when|desde cuando|y desde cuando|and since when) $/.test(q) && !state.lastTech)
		return {
			again: t?.from ? L(`since when at ${t.name}?`, `¿cuánto tiempo en ${t.name}?`) : L('since when does he code?', '¿desde cuándo programa?'),
			keep: 1,
		};
	/* "explain agentglass": first what it is, the engine room comes after */
	if (
		/^ (?:(?:por favor|please|puedes|podrias|can you|could you|y|and) )*(?:explicame|explicarme|explica|explain|explain to me|que es eso de|tell me what is)(?: (?:que es|what is|lo de|el|la|to me|about))? [\w ]+ $/.test(
			q,
		) &&
		k < 6 &&
		c.named.length === 1 &&
		PROJ(c.named[0]) &&
		!/ (?:like|como|to my|para) /.test(q)
	)
		return what(c.named[0]);
	/* "is it free?", before any project has come up: which one? */
	if (OPEN_QUESTION.test(q) && !last && !c.named.length)
		return say(
			'which',
			['Which one? These can be downloaded:', '¿Cuál? Estos se pueden descargar:'],
			['what can I try now?||¿qué puedo probar ahora?', PROJECTS],
			{
				chips: [by.agentglass, by.fulla, by.rigset, by.solfa, by.swapkin],
			},
		);
	/* "and before that?", one job further back */
	if (/^ (?:y |and )?(?:antes|antes de eso|que hacia antes|before|before that|what did he do before(?: that| smith)?) $/.test(q)) {
		const d = by[PATH[Math.max(0, PATH.indexOf(t?.id)) + 1]] || by.trigo;
		return what(d);
	}
	for (const [to, r] of ALSO)
		if (r.test(q) || r.test(n)) {
			const p = { again: L(...to.split('||')), keep: 1 };
			if (flat(p.again) !== q) return p;
		}
	if (c.named.length && / (?:get|entiendo|understand) /.test(q)) return null;
	for (const [r, f] of TABLE)
		if (r.test(q) || r.test(n)) {
			const p = f(c);
			if (!p.again || flat(p.again) !== q) return p;
		}
	return null;
};

/* something is being asked for, not told */
const VERB_ES =
		/^ (?:(?:y|ok|vale|venga|por favor|oye|pues|a ver|ahora|bueno|anda|mira) )*(?:quiero|quisiera|necesito|me gustaria|puedes|podrias|vamos a|prueba|pon|ponte|haz|ve|vete|ven|di|dime|dame|abre|cierra|busca|baja|sube|mueve|manda|envia|escribe|lee|canta|cuenta|calcula|traduce|crea|genera|dibuja|pinta|borra|quita|cambia|activa|desactiva|enciende|apaga|reproduce|descarga|guarda|copia|comparte|compra|reserva|llama|recuerda|avisa|programa|muestra|ensena|explica|resume|compara|lista|elige|juega|salta|corre|gira|continua|repite|empieza|termina|[a-z]{2,}(?:[aei]me|[aei]mel[oa])|(?:haz|pon|deja|quita|busca|manda|envia|cambia|traduce|prueba|mira|lee|canta|mueve|borra)l[oa]s?) /,
	VERB_EN =
		/^ (?:(?:and|ok|okay|please|hey|so|now|just) )*(?:i want|i need|id like|can you|could you|would you|will you|lets|let me|show|tell|give|take|go|open|close|find|search|make|do|write|read|sing|play|draw|paint|send|call|book|buy|translate|calculate|create|generate|delete|remove|change|turn|switch|start|stop|download|save|copy|share|remind|explain|describe|list|compare|pick|choose|move|scroll|jump|run|help|bring|put|set|try) /,
	NOT_ONE =
		/ (?:me (?:gusta|encanta|flipa)|que chulo|puedo decir|you know|i want to (?:thank|say)) |^ (?:dame me|llame|dame un segundo|give me a (?:second|minute)|vale) /;
export const isRequest = q => (VERB_ES.test(q) || VERB_EN.test(q)) && !NOT_ONE.test(q);
export const CANNOT = () =>
	say(
		'cannot',
		[
			[
				'I don’t know how to do that. What I can do is show you his work, or take you round the page.',
				'Eso no lo sé hacer. Lo que sí puedo es enseñarte su trabajo o llevarte por la página.',
			],
			[
				'That one is beyond me. I know about David’s work and this page. For example:',
				'A eso no llego. Yo sé del trabajo de David y de esta página. Por ejemplo:',
			],
		],
		[GUIDE, PROJECTS, JOB],
	);
