import { evidence } from '../knowledge/evidence.js';
import { F } from '../knowledge/notes.js';
import { by, norm } from '../knowledge/projects.js';
import { L, list } from '../language/language.js';
import { PROJ, follow, nowYM, vary } from '../memory.js';
import { aspect } from '../plans/aspects.js';
import { gateMail } from '../plans/basics.js';
import { late } from '../late.js';
import { state } from '../state.js';

/* fourth table */
export const FLOW4 = c => {
	const n = c.n,
		q = n,
		k = c.w.length,
		none = !c.named.length && !c.tech.length,
		P = c.named.find(PROJ) || (state.topic && PROJ(state.topic) && !c.named.length ? state.topic : null),
		Q0 = state.lastQ
			? ' ' +
				norm(state.lastQ)
					.replace(/[^a-z0-9 ]/g, ' ')
					.replace(/ +/g, ' ')
					.trim() +
				' '
			: '';
	const A = (key, en, es_, nx, o = {}) => ({ k: key, keep: 1, topic: undefined, tell: L(en, es_), next: () => nx, ...o }),
		again = (a, b) => ({ again: L(a, b), keep: 1 }),
		mail = () => L('how do I contact him?', '¿cómo le contacto?'),
		best = () => L('which project is best?', '¿cuál es el mejor proyecto?'),
		offer = () => L('match a job offer', 'analiza una oferta');
	if (
		k < 10 &&
		none &&
		((/ (?:budget|presupuesto|paying|we pay|pagamos|offering|ofrecemos|salary range|rango salarial) /.test(q) && / (?:\d+ ?k?|\d+k|k) /.test(q)) ||
			/^ (?:it is |is )?\d{2,3}k(?: .*)? $/.test(q))
	)
		return A(
			'budget',
			"I can't say yes or no to a number for him, but I can get it to him. Put it in the first line of the email: he'll thank you.",
			'No puedo decirte sí o no a una cifra por él, pero sí hacérsela llegar. Ponla en la primera línea del correo: te lo agradecerá.',
			[offer(), L('is he available?', '¿está disponible?')],
			{ src: 'none', gate: gateMail('A role, with the number up front', 'Un puesto, con la cifra por delante') },
		);
	if (
		k < 5 &&
		none &&
		/^ (?:so |and |any |your |ok |y |que |tu )?(?:thoughts|opinion|opinions|what do you think|verdict|piensas|opinas|ves|que te parece|te parece|como lo ves|lo ves) $/.test(
			q,
		)
	)
		return late.OFF.last && state.offerAge < 8
			? again('should I still interview him?', '¿le entrevisto igualmente?')
			: A(
					'verdict',
					"From what I've read: if the job is backend, Python or agents, talk to him. If it needs ten years or Kubernetes, don't. Paste the offer and I'll be less vague.",
					'Por lo que he leído: si el puesto es de backend, Python o agentes, habla con él. Si pide diez años o Kubernetes, no. Pega la oferta y seré menos vago.',
					[offer(), mail()],
					{ src: 'cv' },
				);
	if (
		k < 16 &&
		/ (?:when|how soon|how fast|how quickly|what date|cuando|como de pronto|en que fecha|para cuando) /.test(q) &&
		/ (?:can|could|would|might|able|puede|podria|pueda|se) (?:he |david |el )?(?:be able to |to )?(?:start|join|begin|onboard|empezar|incorporar\w*|entrar|unirse|comenzar) /.test(
			q,
		)
	)
		return again('when could he start', '¿cuándo podría empezar?');
	if (
		k < 14 &&
		/ (?:cheat\w*|cheaters?|hack\w*|trampas?|tramposos?|hacer trampa) /.test(q) &&
		!c.named.some(d => d.id !== 'alavera') &&
		(c.named.length || /best|quick/.test(state.lastK) || state.topic?.id === 'alavera') &&
		!/ (?:ai|ia) /.test(q)
	)
		return {
			k: 'alavera.cheat',
			go: [by.alavera],
			topic: by.alavera,
			tell: L(
				"In Alavera the rules live in a Python engine on the server, so the browser only asks to move. That closes the easy door. My notes don't list anything beyond that.",
				'En Alavera las reglas viven en un motor en Python, en el servidor: el navegador solo pide la jugada. Eso cierra la puerta fácil. De ahí para allá mis notas no cuentan más.',
			),
			next: () => follow(by.alavera),
		};
	if (
		P &&
		k < 11 &&
		F[P.id]?.plat &&
		/ (?:mobile|phone|movil|telefono|tablet|desktop|escritorio) /.test(q) &&
		/ (?:version|app|on|en|for|para|companion|run|runs|va|funciona) /.test(q) &&
		!/ (?:code|built|hecho|made) /.test(q)
	)
		return aspect(P, 'plat');
	if (
		k < 11 &&
		/ (?:designers?|disenador\w*) /.test(q) &&
		/ (?:along|work|works|with|con|lleva|trabaja) /.test(q) &&
		none &&
		!/ (?:who|quien|portrait|retrato) /.test(q)
	)
		return again('can he work with designers', '¿sabe trabajar con diseñadores?');
	if (
		none &&
		k < 11 &&
		/ (?:sandwich|soup|cereal|pineapple|pizza|tortilla|wet|flat earth|chicken|egg|gallina|huevo|pina|croquetas?|gazpacho|salmorejo) /.test(q) &&
		!/ (?:he|his|david) /.test(q) &&
		/ (?:is|are|does|do|should|or|which|what|o|es|con|sin|va|que|prefieres|first|antes) /.test(q)
	)
		return A(
			'silly',
			vary(
				'silly',
				'I live in a text field. My strongest opinion on food is PawCook, and that one cooks for dogs and cats.',
				'Above my permissions. Ask me something about David and I turn useful.',
			),
			vary(
				'silly',
				'Vivo en un campo de texto. De comida, lo más serio que sé es PawCook, y cocina para perros y gatos.',
				'Eso supera mis permisos. Pregúntame algo de David y me vuelvo útil.',
			),
			[L('what is PawCook?', '¿qué es PawCook?'), L('surprise me', 'sorpréndeme')],
			{},
		);
	/* a visit with a clock */
	if (
		k < 20 &&
		/ (?:first|start|open|see|look|abro|abrir|empiezo|veo|mirar|primero) /.test(q) &&
		/ (?:minute|minutes|min|seconds|hurry|only|minuto|minutos|prisa|solo) /.test(q) &&
		/ (?:which|what|where|cual|que|donde) /.test(q)
	)
		return {
			k: 'quick',
			go: [by.agentglass],
			topic: by.agentglass,
			tell: L(
				"One minute: agentglass. The demo opens in the browser and it's the tool he works in.",
				'Un minuto: agentglass. La demo se abre en el navegador y es la herramienta con la que trabaja.',
			),
			gate: by.agentglass.demo ? [L('open agentglass', 'abrir agentglass'), by.agentglass.demo] : null,
			next: () => [L('and if I have ten?', '¿y si tengo diez?'), L('give me the tour', 'hazme un tour')],
		};
	if (state.lastK === 'quick' && k < 9 && !/ (?:open|abre|abrelo|abrela|llevame|take me) /.test(n))
		return {
			k: 'quick2',
			go: [by.alavera],
			topic: null,
			tell: L(
				"Ten: the agentglass demo, then PawCook, which also runs in the browser, then Alavera's cover here. Finish with one repository and read how he explains it.",
				'Diez: la demo de agentglass, luego PawCook, que también va en el navegador, y luego la portada de Alavera aquí. Acaba con un repositorio y mira cómo lo explica.',
			),
			chips: [by.agentglass, by.pawcook, by.alavera],
			next: () => [L('give me the tour', 'hazme un tour'), L('his github?', '¿su github?')],
		};
	/* is it true that… */
	{
		const m =
			/ (?:works?|worked|working|trabaja|trabajo|trabajaba) (?:at|for|en|para) (google|amazon|meta|facebook|apple|microsoft|netflix|openai|anthropic|spotify|uber|tesla|glovo|cabify|telefonica|indra|accenture|airbnb|stripe|twitter|nvidia|ibm|oracle|deloitte|capgemini)\b/.exec(
				q,
			);
		if (m) {
			const W = m[1][0].toUpperCase() + m[1].slice(1);
			return A(
				'notthere',
				`Not that I know of. ${W} isn't anywhere in his timeline: today it's Smith.ai, and before that TRIGO.`,
				`Que yo sepa, no. ${W} no sale en su cronología: hoy es Smith.ai, y antes TRIGO.`,
				[L('where has he worked?', '¿dónde ha trabajado?'), L('his linkedin?', '¿su linkedin?')],
				{ src: 'cv', step: [L('check', 'comprobar'), W, '0'] },
			);
		}
	}
	if (
		k < 12 &&
		/ (?:big|large|huge|grande|grandes|multinacional\w*|corporation|corporacion) /.test(q) &&
		/ (?:company|companies|empresa|empresas|corporation|multinacional\w*|corporacion) /.test(q) &&
		/ (?:ever|worked|trabajado|trabajo|has he|alguna vez|did he) /.test(q)
	)
		return A(
			'bigco',
			"My notes don't give company sizes, so I can't measure them. What they do say: at TRIGO, an aerospace, defence and rail company, he was the only developer on his product, and at Clarity AI he was in recruiting.",
			'Mis notas no dan tamaños de empresa, así que no puedo medirlas. Lo que sí dicen: en TRIGO, del sector aeroespacial, defensa y ferroviario, era el único desarrollador de su producto, y en Clarity AI estuvo en selección.',
			[L('what did he do at TRIGO?', '¿qué hacía en TRIGO?'), mail()],
			{ src: 'cv' },
		);
	if (k < 7 && none && / (?:regrets?|regretted|arrepiente|arrepentid[oa]|miss(?:es)? it|echa de menos) /.test(q))
		return A(
			'regret',
			"He hasn't told me. He did go for it part-time, with a job on top, and he's still here. Draw your own line.",
			'No me lo ha contado. Lo hizo a media jornada y con un trabajo encima, y aquí sigue. Saca tú la conclusión.',
			[L('how did he get into tech?', '¿cómo llegó a la programación?'), mail()],
			{ src: 'cv' },
		);
	if (k < 9 && none && / (?:who|quien) /.test(q) && / (?:pays?|funds?|sponsor\w*|paga|financia) /.test(q))
		return A(
			'whopays',
			"Nobody. The projects are his own time, the public ones are free, and I run on your phone's battery. Sorry about that.",
			'Nadie. Los proyectos los hace en su tiempo, los públicos son gratis y yo funciono con la batería de tu móvil. Perdona.',
			[L('which projects are open source?', '¿qué proyectos son open source?'), L('how do you work?', '¿cómo funcionas?')],
		);
	if (
		(k < 9 &&
			/ (?:steal|copy|fork|reuse|borrow|take|robar\w*|copiar\w*|reutilizar|usar) /.test(q) &&
			/ (?:your|the|this|his|tu|el|su|este|la) (?:code|site|page|design|idea|ideas|codigo|web|pagina|diseno) /.test(q)) ||
		(/licen[cs]e|licencia/.test(q) && / (?:steal|copy|fork|code|robar|copiar) /.test(Q0) && k < 7)
	)
		return A(
			'steal',
			"Read it, learn from it, sure: the code is on GitHub. I don't have a licence for this site in my notes, so ask him before you reuse it. His tools are different: most of them are MIT.",
			'Léelo y aprende de él, claro: el código está en GitHub. En mis notas no hay ninguna licencia para esta web, así que pregúntale antes de reutilizarla. Con sus herramientas es distinto: casi todas son MIT.',
			[L('which projects are open source?', '¿qué proyectos son open source?'), L('how is this site made?', '¿cómo está hecha esta web?')],
			{ src: 'none' },
		);
	if (
		k < 6 &&
		/^ (?:and |y )?(?:what about |que hay de )?(?:the |los |las |el )?(?:other|others|rest|otras|otros|demas|resto)(?: ones| layers| capas)? $/.test(
			q,
		) &&
		/ (?:layers?|capas?) /.test(Q0)
	)
		return A(
			'layers',
			'Six in all: base for typing, nav for the arrows, mouse, media, symbols and numbers. Hold a thumb key and the letters change under your fingers. The buttons above the board switch them.',
			'Seis en total: base para escribir, nav para las flechas, ratón, multimedia, símbolos y números. Mantienes una tecla del pulgar y las letras cambian bajo los dedos. Los botones de encima del teclado las cambian.',
			[L('show the symbols layer', 'enseña la capa de símbolos'), L('show the numbers layer', 'enseña la capa de números')],
			{ go: [by.keyboard] },
		);
	if (k < 9 && / (?:hates?|odia|against|allergic to|alergico) /.test(q) && / (?:mice|mouse|raton|ratones) /.test(q))
		return A(
			'mice',
			"He doesn't hate mice. He built a whole panel for them, Rigset. He just gave the mouse a layer on his keyboard, so his hands stay home.",
			'No odia los ratones: les hizo un panel entero, Rigset. Pero al ratón le ha dado una capa de su teclado, y así no mueve las manos.',
			[L('show the mouse layer', 'enseña la capa del ratón'), L('what is Rigset?', '¿qué es Rigset?')],
			{ chips: [by.rigset] },
		);
	if (
		k < 9 &&
		!P &&
		/ (?:contractor|contract|freelance|freelancer|b2b|part time|autonomo|media jornada|por horas|hourly) /.test(q) &&
		/ (?:can|could|would|does|start|open|hire|work|accept|puede|aceptaria|trabajaria|seria|as|como|de) /.test(q) &&
		!/ (?:did|was|when|worked|hizo|cuando) /.test(q)
	)
		return A(
			'contract',
			"He has done freelance work before, in 2023. Whether he'd do it now is his call: today he has a job at Smith.ai.",
			'Ya trabajó por su cuenta en 2023. Si lo haría ahora, le toca a él decirlo: hoy tiene trabajo en Smith.ai.',
			[offer(), L('what did he do as a freelancer?', '¿qué hizo como autónomo?')],
			{ src: 'cv', gate: gateMail('Contract work', 'Un trabajo por proyecto') },
		);
	if (
		k < 10 &&
		none &&
		/ (?:does|do|is|are|tiene|sale|aparece|pone|habla) /.test(q) &&
		/ (?:cv|resume|curriculum) /.test(q) &&
		/ (?:salary|money|age|photo|salario|sueldo|edad|foto) /.test(q)
	)
		return A(
			'cvsal',
			"No. It has jobs, dates, stack and studies. Money isn't on it, or in me.",
			'No. Lleva trabajos, fechas, tecnologías y estudios. De dinero no habla, ni yo tampoco.',
			[L('open the cv', 'abre el cv'), mail()],
			{ src: 'cv' },
		);
	if (
		k < 18 &&
		/ (?:\d+) ?\+? ?(?:or more )?(?:years|yrs|anos) /.test(q) &&
		/ (?:need|want|looking|someone|require\w*|is that him|does he|necesito|busco|buscamos|necesitamos|tiene|alguien|es el) /.test(q) &&
		!c.tech.length &&
		!c.named.length &&
		c.text.length < 140
	) {
		const y = +/ (\d+) ?\+? ?(?:or more )?(?:years|yrs|anos) /.exec(q)[1],
			m = (nowYM()[0] - 2023) * 12 + nowYM()[1] - 3,
			Y = Math.floor(m / 12);
		if (y < 30)
			return A(
				'needyears',
				y <= Y
					? `Yes, by the calendar: he has worked as a developer since March 2023. Tell me the stack and I'll check the rest.`
					: `By the calendar, no: he has worked as a developer since March 2023, so under ${Y + 1} years. If the number bends, look at what came out of them.`,
				y <= Y
					? 'Por calendario, sí: trabaja como desarrollador desde marzo de 2023. Dime las tecnologías y te miro el resto.'
					: `Por calendario, no: trabaja como desarrollador desde marzo de 2023, menos de ${Y + 1} años. Si la cifra es flexible, mira lo que ha salido de ahí.`,
				[offer(), best()],
				{ src: 'cv' },
			);
	}
	if (k < 7 && none && / (?:who else|anyone else|someone else|alguien mas|quien mas|otro candidato|other candidates?|alternatives?) /.test(q))
		return A(
			'whoelse',
			'I only represent one. My whole agency is a cursor. But I can tell you honestly whether he fits, and save you both an hour.',
			'Solo represento a uno: mi agencia entera es un cursor. Pero puedo decirte con sinceridad si encaja y ahorraros una hora a los dos.',
			[offer(), L('what are his weak points?', '¿cuáles son sus puntos débiles?')],
		);
	if (
		k < 8 &&
		none &&
		/ (?:i am|i m|im|soy) (?:his|su|el|la|david s) (?:mum|mom|mother|dad|father|brother|sister|wife|girlfriend|boyfriend|friend|boss|cousin|madre|padre|hermano|hermana|mujer|novia|novio|amigo|amiga|jefe|jefa|primo|prima|tio|tia) /.test(
			q,
		)
	)
		return A(
			'family',
			"Then you know him better than I do. He's fine: working, writing code that lasts, and Luna is in the picture. Shall I explain what he does, without jargon?",
			'Entonces le conoces mejor que yo. Aquí está bien: trabajando, haciendo código que dura, y Luna sale en la foto. ¿Te explico a qué se dedica, sin tecnicismos?',
			[L('explain what he does to my mum', 'explícale a mi madre a qué se dedica'), L('who is Luna?', '¿quién es Luna?')],
			{ move: 'jump' },
		);
	if (k < 8 && none && / (?:say|speak|talk|write|something|di|dime|habla) /.test(q) && / (?:in|en) (?:spanish|espanol|castellano) /.test(q))
		return A(
			'hablo',
			"Claro: David vive en Sevilla y programa mejor de lo que yo cuento chistes. Write to me in Spanish and I'll stay in it.",
			'Claro: David vive en Sevilla y programa mejor de lo que yo cuento chistes.',
			['¿quién es?', '¿en qué trabaja ahora?'],
		);
	if (k < 9 && none && / (?:translate|traduce\w*) /.test(q) && !/ (?:site|page|web|pagina) /.test(q) && state.lastQ)
		return A(
			'trans',
			"I don't translate, I answer in both. Ask me the same thing in the language you want and you'll get it there.",
			'No traduzco, contesto en los dos. Hazme la misma pregunta en el idioma que quieras y te la doy en ese.',
			[L('who is he?', '¿quién es?')],
		);
	{
		const m = /([\d.,]+)\s*%\s*(?:of|de|del)\s*([\d.,]+)/i.exec(c.text);
		if (m && k < 12) {
			const f = s => +s.replace(/[.,](?=\d{3}\b)/g, '').replace(',', '.'),
				r = (f(m[1]) * f(m[2])) / 100;
			if (isFinite(r))
				return A(
					'math',
					`${m[1]}% of ${m[2]} is ${+r.toFixed(2)}. Percentages I can do.`,
					`El ${m[1]} % de ${m[2]} es ${+r.toFixed(2)}. Con porcentajes sí puedo.`,
					[L('how do you work?', '¿cómo funcionas?'), best()],
				);
		}
	}
	if (
		k < 8 &&
		none &&
		/ (?:flowers?|flor|flores|shirt|camisa|camiseta|window|ventana|town|pueblo|houses?|casas?|background|fondo) /.test(q) &&
		/ (?:what|which|why|que|por que|cual|is|es|donde|where) /.test(q) &&
		!/ (?:color|change|make|pon|cambia) /.test(q)
	)
		return A(
			'portrait',
			"I can see it from here, but my notes don't explain the portrait: sunglasses, a flower, a village behind, and Luna stealing the picture.",
			'Lo veo desde aquí, pero mis notas no explican el retrato: gafas de sol, una flor, un pueblo detrás y Luna robándole el plano.',
			[L('can I pet her?', '¿la puedo acariciar?'), L('who drew the portrait?', '¿quién hizo el retrato?')],
			{ go: [by.about], src: 'none' },
		);
	if (
		k < 9 &&
		!c.named.length &&
		/ (?:websockets?|django|react|redis|docker|celery|postgresql|postgres|kotlin|tmux|qml|electron|postgis|typescript|supabase|ci cd|rest apis?|orm) /.test(
			q,
		) &&
		/^ (?:and |y )?(?:explain|what is|what are|whats|que es|que son|explica|explicame|define) /.test(q)
	) {
		const D = {
				websockets: [
					'a phone line left open between the browser and the server, so either side can speak at any moment',
					'una línea de teléfono abierta entre el navegador y el servidor, para que cualquiera de los dos hable cuando quiera',
					'WebSockets',
				],
				django: [
					'a Python toolkit for the part of a web you do not see: data, users, permissions',
					'un conjunto de piezas en Python para la parte de la web que no se ve: datos, usuarios, permisos',
					'Django',
				],
				react: [
					'a way to build screens out of small pieces that update on their own',
					'una forma de construir pantallas con piezas pequeñas que se actualizan solas',
					'React',
				],
				redis: ['a very fast notepad that several servers share', 'una libreta rapidísima que comparten varios servidores', 'Redis'],
				docker: [
					'a box with the program and everything it needs, so it runs the same anywhere',
					'una caja con el programa y todo lo que necesita, para que funcione igual en cualquier sitio',
					'Docker',
				],
				celery: [
					'a queue for the jobs that can wait, so nobody has to wait for them',
					'una cola para las tareas que pueden esperar, para que nadie tenga que esperarlas',
					'Celery',
				],
				postgresql: [
					'a database: where the data lives, with strict rules about it',
					'una base de datos: donde viven los datos, con reglas estrictas',
					'PostgreSQL',
				],
				postgis: [
					'PostgreSQL with a sense of place: it knows about distances and routes',
					'PostgreSQL con sentido de la orientación: entiende de distancias y rutas',
					'PostGIS',
				],
				kotlin: ['the usual language for Android apps', 'el lenguaje habitual de las apps de Android', 'Kotlin'],
				typescript: [
					'JavaScript with labels, so mistakes show up before you run it',
					'JavaScript con etiquetas, para que los errores salgan antes de ejecutarlo',
					'TypeScript',
				],
				qml: ['a language for drawing desktop interfaces', 'un lenguaje para dibujar interfaces de escritorio', 'QML'],
				electron: ['a way to turn a web app into a desktop one', 'una forma de convertir una app web en una de escritorio', 'Electron'],
				supabase: ['a ready-made database with accounts and sync', 'una base de datos lista para usar, con cuentas y sincronización', 'Supabase'],
			},
			x = q
				.replace('websocket ', 'websockets ')
				.replace('postgres ', 'postgresql ')
				.split(' ')
				.find(w => D[w]);
		if (x) {
			const [a, b, t] = D[x],
				e = evidence(t).slice(0, 3);
			return {
				k: 'define',
				topic: null,
				src: 'cv',
				tell: L(`In plain words: ${a}. He uses it in ${list(e.map(d => d.name))}.`, `En cristiano: ${b}. Lo usa en ${list(e.map(d => d.name))}.`),
				chips: e,
				next: () => [L(`how long with ${t}?`, `¿cuánto tiempo con ${t}?`), best()],
			};
		}
	}
	if (k < 9 && / (?:lines? of code|lineas de codigo|loc) /.test(q) && !P)
		return A(
			'loc',
			'I only have one count: about 140,000 lines in Alavera. For the rest, GitHub knows better than I do. Lines are a poor way to measure anyone, though.',
			'Solo tengo una cuenta: unas 140.000 líneas en Alavera. Del resto sabe más GitHub que yo. Aunque medir a alguien por líneas dice poco.',
			[L('what is Alavera?', '¿qué es Alavera?'), L('his github?', '¿su github?')],
			{ src: 'cv', go: [by.alavera] },
		);
	return null;
};
