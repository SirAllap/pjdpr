import { by, norm } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { gateMail } from '../plans/basics.js';
import { state } from '../state.js';

/* The guided visit: one stop at a time, and the visitor decides when to move on. `state.visit` remembers the stop. */
const place = (name, sel, view) => ({ id: '', type: 'fact', name, sel, view });
const STOPS = [
	{
		at: () => by.smith,
		tell: () =>
			L(
				'We start with his job. Since January 2026 he has been a Software Engineer at Smith.ai, working remotely: Python and Django behind, TypeScript and Vue in front.',
				'Empezamos por su trabajo. Desde enero de 2026 es Software Engineer en Smith.ai, en remoto: Python y Django por detrás, TypeScript y Vue por delante.',
			),
		more: () => L('what does he do at Smith?', '¿qué hace en Smith?'),
	},
	{
		at: () => by.trigo,
		tell: () =>
			L(
				'Before that, TRIGO, in Seville, from September 2024 to December 2025. He was the only developer, so the backend and the frontend were both his.',
				'Antes estuvo en TRIGO, en Sevilla, de septiembre de 2024 a diciembre de 2025. Era el único desarrollador, así que llevaba el backend y el frontend.',
			),
		more: () => L('what did he do at TRIGO?', '¿qué hacía en TRIGO?'),
	},
	{
		at: () => by.agentglass,
		tell: () =>
			L(
				'Now what he builds on his own. agentglass puts all his coding agents in one window: their terminals, their changes and whatever is waiting for his approval. He uses it every day.',
				'Ahora, lo que hace por su cuenta. agentglass junta en una ventana todos sus agentes de código: sus terminales, sus cambios y lo que espera su aprobación. La usa a diario.',
			),
		more: () => L('why did he build agentglass?', '¿por qué hizo agentglass?'),
	},
	{
		at: () => by.alavera,
		tell: () =>
			L(
				'Alavera TCG, a card game you play live against another person or an AI. The cover is playing a match by itself. It isn’t public yet.',
				'Alavera TCG, un juego de cartas para jugar en directo contra otra persona o contra una IA. La portada está jugando sola una partida. Todavía no es público.',
			),
		more: () => L('how do you play Alavera?', '¿cómo se juega a Alavera?'),
	},
	{
		at: () => by.rumio,
		tell: () =>
			L(
				'His other projects are around here. Rumio is for outdoor routes, Fulla for household expenses and Vecinal for residents’ communities. Tap one to see it up close, or carry on.',
				'Por aquí están sus otros proyectos. Rumio es para rutas al aire libre, Fulla para los gastos de casa y Vecinal para comunidades de vecinos. Toca uno para verlo de cerca, o seguimos.',
			),
		chips: () => [by.rumio, by.fulla, by.vecinal],
		more: () => L('which project is best?', '¿cuál es el mejor proyecto?'),
	},
	{
		at: () => by.about,
		tell: () =>
			L(
				'This is David, with Luna, his dog. You can pet her: run a finger over the photo.',
				'Este es David, con Luna, su perra. La puedes acariciar: pasa el dedo por la foto.',
			),
		more: () => L('who is Luna?', '¿quién es Luna?'),
	},
	{
		at: () => place('2026', '#blocks', '[data-slot=year]'),
		tell: () =>
			L(
				'His 2026 on GitHub. Each block is a day, and it is taller when he made more commits: 15,876 in all, up to 23 December.',
				'Su 2026 en GitHub. Cada bloque es un día, y es más alto cuantos más commits hizo: 15.876 en total, hasta el 23 de diciembre.',
			),
		more: () => L('his longest streak?', '¿su racha más larga?'),
	},
	{
		at: () => ({ ...by.keyboard, view: '#board' }),
		tell: () =>
			L(
				'The keyboard he types on: split in two, with 56 keys and six layers. Hold down a letter and it comes off.',
				'El teclado con el que escribe: partido en dos, con 56 teclas y seis capas. Mantén pulsada una letra y se suelta.',
			),
		more: () => L('what is Miryoku?', '¿qué es Miryoku?'),
	},
	{
		at: () => place(L('contact', 'contacto'), '#hola'),
		tell: () =>
			L(
				'And this is the last stop. If you want to talk to him, write to him from here.',
				'Y esta es la última parada. Si quieres hablar con él, escríbele desde aquí.',
			),
		gate: () => gateMail('Hello from your portfolio', 'Hola desde tu portfolio'),
		next: () => [
			L('why should I hire him?', '¿por qué contratarle?'),
			L('surprise me', 'sorpréndeme'),
			L('start the visit again', 'repetir la visita'),
		],
	},
];

const FIRST_PROJECT = 2,
	LAST = STOPS.length - 1,
	QUICK = / (?:rapid[oa]|cort[oa]|automatic[oa]|quick|quickly|short|fast) /,
	/* asking to be led, in any wording */
	GUIDE_VERB = / (?:guiame|guianos|guiarme|guiarnos|guiandome|guiandonos|guies|guie|guieis|guiar|giame|guide (?:me|us)|guiding me) /,
	GUIDE_NOUN =
		/^ (?:guia|guiada|guide) $| (?:tour|recorrido|paseo guiado|visita guiada) | (?:haz\w*|haces|hacer\w*|se|eres|seras|quiero|necesito|dame|empie\w+|empezar|empezamos|comenzar|comienza) (?:\w+ ){0,3}(?:guia|visita) |^ (?:la )?visita $| (?:my|a) guide $/,
	STEPS =
		/ (?:paso a paso|paso por paso|pasito a pasito|por pasos|por partes|parte por parte|poco a poco|uno a uno|una a una|step by step|one step at a time|bit by bit|one by one|one thing at a time) /,
	LEAD =
		/ (?:llevame|llevanos|acompaname|acompananos|paseame|mueveme|recorre|recorrer|recorramos|recorremos|ensename|ensenarme|ensenandome|ensenanos|muestrame|mostrarme|explicame|explicarme|explica|presentame|walk me|walk us|take me|take us|lead me|talk me|show me|show us|explain) /,
	WHOLE_PAGE =
		/ (?:la |tu |esta |su |toda la |the |this |your |his |whole )(?:web|pagina|website|site|page|portfolio)(?: entera| completa)?(?: conmigo| por favor| please| with me| to me)? $| (?:todo|todo esto|todo lo que hay|everything|around|all of it|el sitio|el portfolio|el portafolio|through it|through this)(?: por favor| please| here| aqui)? $/,
	NOT_THE_PAGE =
		/ (?:how|como|instal\w*|install\w*|career|carrera|trayectoria|jobs?|trabajos?|experience|experiencia|codigo|code|oferta|offer|proceso|process|cv|curriculum|cuanto|how long|hecha|hecho|made|built|visitas|estilo|style) /,
	RESUME =
		/ (?:seguir|sigue|sigamos|seguimos|continua|continuar|continuemos|retoma|retomar|volver|vuelve|volvamos|back|return|continue|resume|carry on|go on) (?:con |a |to |with )?(?:la |el |the )?(?:visita|visit|tour|recorrido) /,
	RESTART =
		/^ (?:repetir|repite|reinicia|empieza|empezar|start|restart|begin) (?:otra vez |de nuevo )?(?:la |el |the )?(?:visita|visit|tour|recorrido)(?: otra vez| de nuevo| again| over)? $/,
	AFRESH =
		/^ (?:empieza|empezar|empezamos|vuelve a empezar|volver a empezar|desde el principio|start over|start again|from the start|restart)(?: de nuevo| otra vez| desde el principio)? $/,
	/* what people say to somebody who is showing them round */
	ON =
		/^ (?:(?:y|a|la|el|and|the|ok|okay|okey|vale|venga|va|dale|si|claro|yes|yep|yeah|sure|sigue|seguimos|sigamos|seguir|siguiente|proxima|proximo|parada|continua|continuar|continuemos|adelante|vamos|pasa|pasamos|luego|despues|ahora|que|mas alla|otra|otro|perfecto|genial|guay|bien|muy|listo|lista|hecho|visto|entendido|interesante|next|stop please|go|on|ahead|keep|going|continue|then|now|what|what else|ready|got|it|cool|great|nice|good|por favor|please|gracias|thanks|que mas|y que mas) )+$/,
	ON_FIRM =
		/^ (?:(?:y|ok|vale|la|el|the|and) )*(?:siguiente|proxima|proximo|sigue|continua|continuar|next|continue|go on|keep going)(?: parada| stop| one| por favor| please)? $/,
	BACK = /^ (?:(?:vuelve|volver|ve|ir|go|la|el|the|a|y|parada|un paso) )*(?:atras|anterior|back|previous)(?: one| stop| parada)? $/,
	OUT =
		/^ (?:(?:ok|vale|no|ya|pues) )*(?:para|parar|parate|stop|basta|no|ya|ya esta|salir|sal|termina|terminar|acaba|acabar|fin|end|exit|quit|cancela|cancelar|cancel|dejalo|enough|no gracias|no thanks|no quiero mas|no more|thats enough)(?: ya| (?:la |el |the )?(?:visita|visit|tour|recorrido))? $/,
	MORE =
		/^ (?:y |and )?(?:mas|cuentame mas|dime mas|explicame mas|cuentame|mas info\w*|mas detalles?|amplia|profundiza|more|tell me more|more info\w*|more details?)(?: sobre (?:eso|esto|el|ella)| de (?:eso|esto)| about (?:it|that|this))? $/,
	REPEAT = /^ (?:repite|repitelo|otra vez|repeat|repeat that|again|say that again|come again) $/;

export const flat = text =>
	' ' +
	norm(text)
		.replace(/[’']/g, '')
		.replace(/[^a-z0-9ñ ]/g, ' ')
		.replace(/\b(?:q|k|ke|qe)\b/g, 'que')
		.replace(/ensen(?:n|gn|ny)?ame/g, 'ensename')
		.replace(/ñ/g, 'n')
		.replace(/ +/g, ' ')
		.trim() +
	' ';

const stopAt = i => {
	const s = STOPS[i],
		d = s.at();
	state.visit = { at: i, idle: 0 };
	return {
		k: 'visit',
		visit: L(`stop ${i + 1} of ${STOPS.length}`, `parada ${i + 1} de ${STOPS.length}`),
		compact: i > 0,
		keep: 1,
		src: 'cv',
		step: [L('visit', 'visita'), `${i + 1}/${STOPS.length}`],
		go: [d],
		topic: d.id ? d : null,
		tell: s.tell(),
		chips: s.chips?.(),
		gate: s.gate?.(),
		next: s.next || (() => [L('next', 'siguiente'), L('more', 'más'), i ? L('stop', 'parar') : L('quick tour', 'tour rápido')]),
	};
};

export const VISIT = (c, text) => {
	const q = flat(text),
		X = r => r.test(q),
		words = q.trim().split(' ').length,
		v = state.visit;
	if (words > 16) return null;
	if (X(RESTART)) return stopAt(0);
	if (X(RESUME)) return stopAt(v ? Math.min(v.at + (v.idle ? 1 : 0), LAST) : 0);
	if (v && v.at === LAST) {
		/* the visit is over, except for one look back */
		state.visit = null;
		if (X(BACK)) return stopAt(LAST - 1);
	} else if (v) {
		if (X(OUT)) {
			state.visit = null;
			return {
				k: 'visit',
				visit: 1,
				keep: 1,
				topic: undefined,
				src: 'none',
				tell: L(
					'We’ll leave it there. Ask me anything you like, and I can pick the visit up again whenever you want.',
					'Lo dejamos aquí. Pregúntame lo que quieras, y si te apetece retomamos la visita.',
				),
				next: () => [
					L('his projects', 'sus proyectos'),
					L('how do I contact him?', '¿cómo le contacto?'),
					L('start the visit again', 'repetir la visita'),
				],
			};
		}
		if (X(AFRESH)) return stopAt(0);
		if (X(BACK)) return stopAt(Math.max(0, v.at - 1));
		if (X(REPEAT)) return stopAt(v.at);
		if (
			!v.idle &&
			X(/^ (?:y )?(?:que es (?:esto|eso)|(?:esto|eso) que es|what is (?:this|that)|whats (?:this|that)) $/) &&
			STOPS[v.at].at().type === 'project'
		) {
			const d = STOPS[v.at].at();
			return { again: L(`what is ${d.name}?`, `¿qué es ${d.name}?`), keep: 1 };
		}
		if (!v.idle && X(MORE)) return { again: STOPS[v.at].more(), keep: 1 };
		if (X(v.idle ? ON_FIRM : ON) && !X(/^ (?:muchas )?(?:gracias|thanks|please|por favor)(?: \w+)? $/)) return stopAt(v.at + 1);
		const n = q.match(/^ (?:ve a la |go to |la )?(?:parada|stop) (\d) $/);
		if (n && +n[1] > 0) return stopAt(Math.min(+n[1], STOPS.length) - 1);
	}
	if (X(QUICK) && X(/ (?:tour|recorrido|visita) /)) return { k: 'quick', visit: 1, quick: 1 };
	if (c.named.length || c.tech.length) return null;
	const projects = X(/ (?:proyectos?|projects?) /);
	if (X(GUIDE_VERB) && !X(/ (?:trabajos?|jobs?|experiencia|experience|carrera|career|trayectoria) /)) return stopAt(projects ? FIRST_PROJECT : 0);
	if (X(NOT_THE_PAGE)) return null;
	if (X(GUIDE_NOUN) || (X(STEPS) && (words < 5 || X(LEAD) || X(/ (?:vamos|ve|vete|go|lets|web|pagina|site|page) /))) || (X(LEAD) && X(WHOLE_PAGE)))
		return stopAt(projects ? FIRST_PROJECT : 0);
	return null;
};
/* any other question during the visit is answered as usual, and the way back stays in sight */
export const visitChips = (onVisit, next) => {
	const v = state.visit;
	if (!v || onVisit || v.at === LAST) return next;
	if (++v.idle > 6) {
		state.visit = null;
		return next;
	}
	return [L('back to the visit', 'seguir la visita'), ...next.filter(Boolean).slice(0, 2)];
};
