import { evidence } from '../knowledge/evidence.js';
import { by, norm } from '../knowledge/projects.js';
import { L, list } from '../language/language.js';
import { PROJ, follow } from '../memory.js';
import { aspect } from '../plans/aspects.js';
import { gateMail } from '../plans/basics.js';
import { late } from '../late.js';
import { state } from '../state.js';

/* second table: follow-ups that lean on the question before, and things people say without asking anything */
const TOYS = [
	[
		'Hold a letter of the keyboard',
		'Mantén una letra del teclado',
		'it comes off, and the page loses it',
		'se arranca y la página la pierde',
		'take the E',
		'quita la letra E',
	],
	['Drag me over the page', 'Arrástrame por la página', 'you see what an agent sees', 'ves lo que ve un agente', 'go to Luna', 'llévame a Luna'],
	[
		'Tap a tag',
		'Toca una etiqueta',
		'a thread takes you to everywhere he used it',
		'un hilo te lleva a todos los sitios donde la usó',
		'follow React',
		'sigue el hilo de React',
	],
	[
		'Hold a big letter',
		'Mantén una letra grande',
		'it charges up; let go and it flashes',
		'se carga; suéltala y lanza un destello',
		'go to the top',
		'sube arriba',
	],
	[
		'Say “lights off”',
		'Di «apaga la luz»',
		'somebody lives here, and your finger is the lamp',
		'aquí vive alguien, y tu dedo es la linterna',
		'lights off',
		'apaga la luz',
	],
	['Say /compact', 'Di /compact', 'the whole page in a couple of screens', 'la página entera en un par de pantallas', '/compact', '/compact'],
	[
		'Ask the letters',
		'Pregunta a las letras',
		'D, P and R vote on anything with a yes or a no',
		'D, P y R votan cualquier cosa de sí o no',
		'should we order pizza?',
		'¿pedimos pizza?',
	],
	[
		'Say “rubber duck”',
		'Di «patito de goma»',
		'for when you have a bug and nobody to tell',
		'para cuando tienes un bug y nadie a quien contárselo',
		'rubber duck',
		'patito de goma',
	],
];
const RUBY = {
	ruby: 'Django',
	rails: 'Django',
	java: 'Kotlin',
	spring: 'Django',
	golang: 'Python',
	rust: 'TypeScript',
	'c#': 'TypeScript',
	dotnet: 'Django',
	scala: 'Kotlin',
	elixir: 'Django',
	swift: 'Kotlin',
	symfony: 'Laravel',
	nestjs: 'Node.js',
	angular: 'React',
	svelte: 'React',
	flask: 'Django',
	fastapi: 'Django',
};
const FLOW2 = c => {
		const n = c.n,
			k = c.w.length,
			none = !c.named.length && !c.tech.length,
			q = n,
			Q0 = state.lastQ
				? ' ' +
					norm(state.lastQ)
						.replace(/[^a-z0-9 ]/g, ' ')
						.replace(/ +/g, ' ')
						.trim() +
					' '
				: '';
		const A = (key, en, es_, nx, o = {}) => ({ k: key, keep: 1, topic: undefined, tell: L(en, es_), next: () => nx, ...o }),
			best = () => L('which project is best?', '¿cuál es el mejor proyecto?'),
			mail = () => L('how do I contact him?', '¿cómo le contacto?'),
			again = (a, b) => ({ again: L(a, b), keep: 1 });
		/* leaving */
		if (
			k < 14 &&
			/ (?:(?:i will|i ll|ill|let me|need to|gotta|have to) (?!talk to (?:the |real |him|david|a human|someone))(?:think|sleep|discuss|talk|check|get back|come back|go|leave|run)|think about it|get back to you|me lo (?:pienso|pensare)|lo pensare|lo comento|lo hablo|tengo que irme|me voy|hasta luego|nos vemos|see you|bye|adios|ciao|chao|good night|buenas noches) /.test(
				q,
			) &&
			!/ (?:does|did|what|which|que hace) /.test(q)
		)
			return A(
				'leave',
				"Take your time, I don't go anywhere. If it helps, the CV is one tap away and his email doesn't bite. Luna might.",
				'Sin prisa, yo no me muevo de aquí. Si te sirve, el CV está a un toque y su correo no muerde. Luna, igual sí.',
				[L('open the cv', 'abre el cv'), mail()],
				{ move: 'jump' },
			);
		/* a short reaction, not a question */
		if (
			k < 5 &&
			none &&
			/^ (?:oh |ah |ok |vaya |ay )?(?:shame|pity|too bad|damn|sad|bummer|what a (?:shame|pity)|que (?:pena|lastima|mal|rollo)|una pena|lastima|vaya|jo|jope|joe|ouch|oof) $/.test(
				q,
			)
		)
			return A(
				'pity',
				'I know. I would rather disappoint you now than in week three.',
				'Ya. Prefiero decepcionarte ahora que en la tercera semana.',
				[mail(), L('match a job offer', 'analiza una oferta')],
			);
		if (
			k < 7 &&
			none &&
			/ (?:the real one|a real one|for real|seriously|the truth|el de verdad|uno de verdad|ahora en serio|la verdad|sin excusas|no excuses) /.test(
				q,
			) &&
			/ (?:weak|worst|flaw|bad|defect\w*|debil\w*|malo|peor|fallo) /.test(Q0)
		)
			return late.SAME('come on something worse');
		if (
			k < 7 &&
			none &&
			/ (?:longer|more detail|in detail|elaborate|expand|go on|keep going|mas largo|mas detalle|con detalle|amplia|desarrolla|sigue|cuentame mas|tell me more) /.test(
				q,
			) &&
			!/ (?:job|trabajo) /.test(q) &&
			state.topic &&
			PROJ(state.topic)
		)
			return aspect(state.topic, 'feat') || aspect(state.topic, 'how');
		/* the page itself */
		if (
			k < 14 &&
			/ (?:font|fonts|typeface|typography|tipografia|tipografias|fuente|fuentes|que letra) /.test(q) &&
			!/ (?:change|cambia\w*|pon|make|use|bigger) /.test(q)
		)
			return A(
				'font',
				"Rubik for reading and a monospace for anything that sounds like a terminal, me included. The letters up there aren't a font: they're his logo, poured out of tens of thousands of particles.",
				'Rubik para leer y una monoespaciada para todo lo que suena a terminal, yo incluido. Las letras de arriba no son una fuente: son su logo, hecho con decenas de miles de partículas.',
				[L('change the font', 'cambia la letra'), L('how is this site made?', '¿cómo está hecha esta web?')],
				{ src: 'none' },
			);
		if (
			k < 9 &&
			none &&
			/ (?:colou?rs?|palette|paleta|dark|oscuro|grey|gris) /.test(q) &&
			/ (?:the|these|this|why|and|los|la|estos|por que|y|que|site|page|web) /.test(q) &&
			!/ (?:make|change|pon|cambia|favou?rite|favorit\w*|his|su|mode|modo|turn|switch|prefer\w*) /.test(q)
		)
			return A(
				'hue',
				'Graphite and off-white, so the projects bring the colour. If you miss some, tell me one and I paint the page.',
				'Grafito y blanco roto, para que el color lo pongan los proyectos. Si echas de menos alguno, dímelo y pinto la página.',
				[L('make it green', 'ponlo verde'), L('make it pink', 'ponlo rosa')],
				{ src: 'none' },
			);
		if (
			k < 14 &&
			/ (?:coolest|best|hidden|secret|secrets|easter eggs?|tricks?|fun|funniest|escondid\w*|secretos?|trucos?|mas chulo|lo mejor|divertido) /.test(
				q,
			) &&
			/ (?:page|site|website|web|portfolio|here|this|pagina|aqui|esto) /.test(q) &&
			none
		)
			return {
				k: 'toys',
				keep: 1,
				topic: null,
				tell: L('Things to try with your hands:', 'Cosas para probar con las manos:'),
				rows: TOYS.map(t => [1, L(t[0], t[1]), L(t[2], t[3])]),
				next: () => TOYS.slice(0, 3).map(t => L(t[4], t[5])),
			};
		if (state.lastK === 'toys' && k < 8 && / (?:how|como|do it|hago|try|probar|show) /.test(q)) return again(TOYS[0][4], TOYS[0][5]);
		if (
			k < 12 &&
			/ (?:dpr) /.test(q) &&
			/ (?:what|stand|mean\w*|que|significa|initials|iniciales|why|por que|letters|letras) /.test(q) &&
			!/ (?:made|hech\w*|how|como|build) /.test(q)
		)
			return A(
				'dpr',
				'David Pallarés Robaina, his initials, in his own logo, made of particles. Tell me your name and I put yours up there.',
				'David Pallarés Robaina, sus iniciales, en su propio logo, hecho de partículas. Dime tu nombre y pongo ahí las tuyas.',
				[L('put my initials there', 'pon mis iniciales'), L('who is he?', '¿quién es?')],
			);
		if (
			k < 13 &&
			/ (?:bald|beard\w*|sunglasses|tattoo\w*|calvo|barba|gafas|cartoon|drawing|portrait|illustration|dibujo|retrato|ilustracion|guy|man|tio|hombre|senor) /.test(
				q,
			) &&
			/ (?:who|why|what|is|quien|por que|que|es|hay) /.test(q) &&
			/ (?:the|that|a|ese|el|un|dog|perro|there) /.test(q) &&
			none &&
			!/ (?:right|best|good|hire|for|drew|draw|made|dibujo el|hizo|artist) /.test(q)
		)
			return A(
				'him',
				"That's David, with Luna. She photographs better. You can pet her.",
				'Ese es David, con Luna. Ella sale mejor en las fotos. La puedes acariciar.',
				[L('who is he?', '¿quién es?'), L('can I pet her?', '¿la puedo acariciar?')],
				{ go: [by.about] },
			);
		if (
			k < 6 &&
			none &&
			/ (?:why|por que) /.test(q) &&
			/ (?:react|site|page|web|pagina) /.test(Q0) &&
			/ (?:made|built|hech\w*|site|page|web|pagina) /.test(Q0) &&
			/ (?:this|esta|the site|la web) /.test(Q0)
		)
			return A(
				'whyplain',
				"A portfolio is one page that shouldn't make you wait. Plain JavaScript was enough for that. He uses React where there is an app behind it, like agentglass.",
				'Un portfolio es una sola página y no debería hacerte esperar. Con JavaScript a secas bastaba. React lo usa cuando detrás hay una aplicación, como en agentglass.',
				[L('where does he use React?', '¿dónde usa React?'), L('how do you work?', '¿cómo funcionas?')],
				{ src: 'none' },
			);
		/* why he makes free things */
		if (
			k < 11 &&
			none &&
			/ (?:why|por que|para que) /.test(q) &&
			/ (?:do them|does them|make them|build them|bother|free|los hace|las hace|gratis|do it|do that|se molesta|side projects|proyectos propios) /.test(
				q,
			) &&
			!onProject()
		)
			return A(
				'whyfree',
				'The tools are ones he can use himself: agentglass replaced his terminal, and Swapkin and Rigset run on the desktop he works in. My notes also say he likes starting from scratch as much as fixing what exists.',
				'Las herramientas le sirven a él mismo: agentglass sustituyó a su terminal, y Swapkin y Rigset funcionan en el escritorio con el que trabaja. Mis notas también dicen que empezar de cero le gusta tanto como mejorar lo que ya existe.',
				[best(), L('which projects are open source?', '¿qué proyectos son open source?')],
				{ chips: [by.agentglass, by.swapkin, by.rigset] },
			);
		if (k < 8 && none && / (?:open ?source|public|publicos?|codigo abierto|abiertos?) /.test(q) && / (?:how many|cuant[oa]s) /.test(q))
			return {
				k: 'nopen',
				keep: 1,
				topic: null,
				src: 'cv',
				tell: L(
					'Eight of the ten with a cover here have public code. Alavera and Vecinal are private, but he can walk you through them.',
					'Ocho de los diez con portada tienen el código público. Alavera y Vecinal son privados, pero te los puede enseñar él.',
				),
				chips: ['agentglass', 'rumio', 'rigset', 'fulla', 'solfa', 'swapkin', 'pawcook', 'context-diet'].map(i => by[i]).filter(Boolean),
				next: () => [best(), L('his github?', '¿su github?')],
			};
		if (k < 5 && none && / (?:cuales|quienes|which|who|whom|con cuales|con quien|names?) /.test(q) && / (?:clients?|customers?|clientes?) /.test(Q0))
			return {
				k: 'whocl',
				topic: null,
				src: 'cv',
				tell: L(
					"Two with a site of their own. At Nextpyme there were more, and my notes don't name them.",
					'Dos con web propia. En Nextpyme hubo más, y mis notas no dicen cuáles.',
				),
				chips: [by.dietista, by.gmf].filter(Boolean),
				next: () => [L('what is Tu Dietista Online?', '¿qué es Tu Dietista Online?'), best()],
			};
		if (
			k < 14 &&
			none &&
			/ (?:useful|help\w*|relevant|worth|sirve|ayuda|aporta|util|valor|vale) /.test(q) &&
			/ (?:recruit\w*|talent|sourc\w*|clarity|antes de ser|before) /.test(Q0 + q) &&
			/ (?:now|today|that|ahora|eso|hoy|algo|job|trabajo|dev\w*|code) /.test(q) &&
			!/ (?:you|tu) /.test(q)
		)
			return A(
				'usehr',
				"He has sat on your side of the table: screening people and holding first interviews. My notes don't draw a line from that to his code, so I won't either.",
				'Ha estado en tu lado de la mesa: filtrando candidatos y haciendo primeras entrevistas. Mis notas no trazan una línea de eso a su código, así que yo tampoco.',
				[
					L('how did he get into tech?', '¿cómo llegó a la programación?'),
					L('what should I ask him in an interview?', '¿qué le pregunto en una entrevista?'),
				],
				{ src: 'cv' },
			);
		/* learning speed */
		if (
			k < 14 &&
			/ (?:learn\w*|pick(?:s|ing)? (?:things |stuff |it )?up|ramp up|onboard\w*|adapt\w*|aprende\w*|adapta\w*|se pone al dia) /.test(q) &&
			/ (?:fast|quick\w*|speed|how|rapid\w*|cuanto|would|could|can|facil\w*|easily|adapt\w*) /.test(q) &&
			!/ (?:did he learn|learned to|aprendio|learn to code|you) /.test(q)
		) {
			const w = c.w.find(x => RUBY[x]),
				t = w && RUBY[w];
			if (w)
				return {
					k: 'adapt',
					topic: null,
					src: 'cv',
					step: [L('compare', 'comparar'), `${w} / ${t}`, ''],
					tell: L(
						`There is no ${w[0].toUpperCase() + w.slice(1)} in his work, so day one would be new. The closest he has is ${t}, in ${list(
							evidence(t)
								.slice(0, 3)
								.map(d => d.name),
						)}. He has moved between Python, PHP, TypeScript, Kotlin and QML before, so ask him how he'd do it.`,
						`No hay ${w[0].toUpperCase() + w.slice(1)} en su trabajo, así que el primer día sería nuevo. Lo más cercano que tiene es ${t}, en ${list(
							evidence(t)
								.slice(0, 3)
								.map(d => d.name),
						)}. Ya ha pasado por Python, PHP, TypeScript, Kotlin y QML, así que pregúntale cómo lo haría.`,
					),
					next: () => [L(`where does he use ${t}?`, `¿dónde usa ${t}?`), L('match a job offer', 'analiza una oferta')],
				};
			return {
				k: 'learn',
				topic: null,
				src: 'cv',
				tell: L(
					'The dates answer that one. Bootcamp in October 2021, first developer work in March 2023, and by September 2024 he was the only developer of a company. He has also built Fulla in Kotlin and Rigset in QML.',
					'Eso lo contestan las fechas. Bootcamp en octubre de 2021, primer trabajo de desarrollo en marzo de 2023, y en septiembre de 2024 ya era el único desarrollador de una empresa. Además ha hecho Fulla en Kotlin y Rigset en QML.',
				),
				chips: [by.fulla, by.rigset],
				next: () => [
					L('how did he get into tech?', '¿cómo llegó a la programación?'),
					L('what is his strongest skill?', '¿cuál es su punto fuerte?'),
				],
			};
		}
		if (state.lastK === 'learn' && k < 5 && none && / (?:example|ejemplo|such as|like what|show me|prove it|proof|prueba) /.test(q))
			return {
				k: 'learnex',
				go: [by.fulla],
				topic: by.fulla,
				src: 'cv',
				tell: L(
					'Fulla. Android, Kotlin and Supabase, and none of his jobs lists the first two. It is out, with its code.',
					'Fulla. Android, Kotlin y Supabase, y los dos primeros no aparecen en ninguno de sus trabajos. Está publicada, con su código.',
				),
				next: () => follow(by.fulla),
			};
		/* start dates */
		if (
			k < 14 &&
			/ (?:start\w*|empez\w*|empiece|incorpor\w*|join|onboard|begin) /.test(q) &&
			/ (?:monday|tomorrow|today|now|asap|immediately|next week|this week|next month|right away|when|soon|lunes|manana|hoy|ya|inmediat\w*|semana|mes|cuando) /.test(
				q,
			) &&
			!/ (?:did|since|smith|trigo|nextpyme|code|coding|programming|programar|empezo|at) /.test(q)
		)
			return again('when could he start?', '¿cuándo podría empezar?');
		if (
			k < 8 &&
			/ (?:what|whats|que|cual) /.test(q) &&
			/ (?:next for him|his next step|his plans?|does he want next|quiere hacer despues|sus planes|siguiente paso|future|futuro) /.test(q)
		)
			return A(
				'nextstep',
				"He hasn't told me what he wants next, and I'd be guessing. Today he is a full-stack engineer at Smith.ai. That one is a good opening question for him.",
				'No me ha contado qué quiere hacer después, y me lo estaría inventando. Hoy es ingeniero full-stack en Smith.ai. Es una buena primera pregunta para él.',
				[mail(), L('what should I ask him in an interview?', '¿qué le pregunto en una entrevista?')],
				{ src: 'none' },
			);
		if (
			k < 9 &&
			/ (?:prefer\w*|rather|prefiere|gusta mas) /.test(q) &&
			/ (?:startups?|corporates?|corporations?|big compan\w*|enterprise|small compan\w*|empresas? grandes?|empresas? pequenas?|multinacional\w*) /.test(
				q,
			)
		)
			return A(
				'sizepref',
				"He hasn't said. What he has lived is mostly small: next to a CEO at Nextpyme, the only developer at TRIGO, and now a product team.",
				'No lo ha dicho. Lo que ha vivido es más bien pequeño: al lado de un CEO en Nextpyme, único desarrollador en TRIGO y ahora un equipo de producto.',
				[L('does he work well in a team?', '¿trabaja bien en equipo?'), mail()],
				{ src: 'cv' },
			);
		if (
			k < 9 &&
			/ (?:reply|replies|answer|answers|respond\w*|contesta\w*|awake|despierto|asleep|online) /.test(q) &&
			/ (?:he|him|el|david|fast|quick\w*|rapido|now|ahora|would|ever|email|mail|correo) /.test(q) &&
			!/ (?:you|your|tu|question|pregunta) /.test(q)
		) {
			const h = +new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hour12: false, timeZone: 'Europe/Madrid' }).format(new Date());
			return A(
				'reply',
				h >= 23 || h < 8
					? "I'd bet he's asleep: it's the middle of the night in Seville. Email works at any hour, though."
					: "I can't promise how fast he answers, but it's daytime in Seville. Email is the way in.",
				h >= 23 || h < 8
					? 'Apuesto a que duerme: en Sevilla es de noche. Pero el correo funciona a cualquier hora.'
					: 'No te puedo prometer cuánto tarda, pero en Sevilla es de día. Lo mejor es el correo.',
				[L('what time is it there?', '¿qué hora es allí?'), mail()],
				{ src: 'none', gate: gateMail('Hello from your portfolio', 'Hola desde tu portfolio') },
			);
		}
		if (
			k < 6 &&
			none &&
			/ (?:how|como) /.test(q) &&
			/ (?:know|se|sabes|sure|prove|check|compruebo) /.test(q) &&
			/ (?:ingles|english|idiomas|languages) /.test(Q0)
		)
			return A(
				'howeng',
				'Best test there is: write to him in English, or hold the interview in it. His READMEs and his CV are in English too.',
				'La mejor prueba: escríbele en inglés, o haz la entrevista en inglés. Sus README y su CV también están en inglés.',
				[mail(), L('his github?', '¿su github?')],
				{ src: 'cv' },
			);
		if (
			k < 6 &&
			/ (?:english|ingles) /.test(q) &&
			/ (?:ok|then|fine|entonces|vale|please|por favor|go) /.test(q) &&
			!/ (?:his|he|su|level|nivel|does) /.test(q)
		)
			return A('eng', 'English it is. What would you like to know about him?', 'Pues en inglés, cuando quieras: escríbeme en inglés y te sigo.', [
				L('who is he?', '¿quién es?'),
				best(),
			]);
		if (
			k < 5 &&
			none &&
			/^ (?:y |and |but |pero )?(?:why|why not|por que|por que no|why should i|and why) $/.test(q) &&
			/ (?:recommend|recomiendas|recomendarias|would you hire|le contratarias) /.test(Q0)
		)
			return again('why should I hire him?', '¿por qué contratarle?');
		if (k < 7 && / (?:car|coche|drive|drives|driving licen[cs]e|carnet|conduce) /.test(q) && !onProject())
			return A(
				'car',
				"No car in my notes, and no licence either way. He works remotely, so it hasn't come up.",
				'En mis notas no hay ningún coche, ni carnet. Trabaja en remoto, así que no ha salido el tema.',
				[L('would he relocate?', '¿se mudaría?'), mail()],
				{ src: 'none' },
			);
		return null;
	},
	onProject = () => (state.topic && PROJ(state.topic) ? state.topic : null);

export { FLOW2 };
