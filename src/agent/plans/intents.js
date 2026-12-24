import { PATH, ROLE } from '../knowledge/duties.js';
import { evidence } from '../knowledge/evidence.js';
import { F } from '../knowledge/notes.js';
import { KB, by, has, near, projects } from '../knowledge/projects.js';
import { known } from '../knowledge/search.js';
import { KNOWN, X } from '../language/known-words.js';
import { L, list, say } from '../language/language.js';
import { MENTION, NOTHIS } from '../language/mentions.js';
import { CLASS, JOBSBY, PROJ, T, follow, human, months, nowYM, techMonths, tick1, told, vary } from '../memory.js';
import { NO, askHim, gateMail, intro1, jobPlan, stackPlan } from './basics.js';
import { CATS, catPlan } from './families.js';
import { ROLES } from './sets.js';
import { late } from '../late.js';
import { BOT } from '../../mascot/mascot.js';
import { G } from '../../page/dom.js';
import { state } from '../state.js';

/* ---- intents: first match answers. n = clean text, c = context ---- */
export const Q = {
	why: X('why|how come|reasons?|por que|porque|motivos?|razon|razones|para que|what for|purpose|motivat\\w+'),
	how: X('how|como'),
	where: X('where|donde|remote|remoto|on ?-?site|presencial|office|oficina|hybrid|hibrido'),
	when: X('when|cuando|dates?|fechas?|started?|empezo|empieza'),
	he: X('he|him|his|david|dude|guy|el|su|sus|tio'),
};
const thread = (n, c) =>
	state.topic?.type === 'job' &&
	c.w.length < 8 &&
	!X('well|bien|usually|normally|general|used to|good|buen[ao]?|experiencia|experience|ever|has he|ha').test(n);
export const go = (sel, e, s) => ({ name: L(e, s), sel, type: 'fact', id: '' });
export const I = [
	/* about this conversation */
	[
		'yes',
		(n, c) =>
			c.w.length < 4 &&
			state.lastNext.length &&
			X('yes|yeah|yep|yup|sure|go on|go ahead|do it|please do|si|dale|venga|adelante|claro|yes please|si por favor').test(n) &&
			c.left(n, 'yes|yeah|yep|yup|sure|go|on|ahead|do|it|please|si|dale|venga|adelante|claro|vale|ok|okay|por|favor') === 0,
		() => ({ again: state.lastNext[0] }),
	],
	[
		'nth',
		(n, c) =>
			c.w.length < 5 &&
			state.lastNext.length &&
			/^ (?:the |la |el |number |numero |option |opcion )*(1|2|3|first|second|third|last|primera?|segund[oa]|tercer[oa]?|ultim[oa])(?: one| option| opcion)? $/.test(
				n,
			),
		n => {
			const i = / (1|first|primera?) /.test(n)
				? 0
				: / (2|second|segund[oa]) /.test(n)
					? 1
					: / (3|third|tercer[oa]?) /.test(n)
						? 2
						: state.lastNext.length - 1;
			return { again: state.lastNext[Math.min(i, state.lastNext.length - 1)] };
		},
	],
	[
		'ack',
		(n, c) =>
			/^ (?:ok|okay|vale|got it|i see|understood|entendido|ya veo|lol|lmao|haha\w*|jaja\w*|jeje\w*|hmm+|aha|interesting|interesante|bien|good|fine|perfect|perfecto)(?: \w+)? $/.test(
				n,
			) && c.w.length < 3,
		() => ({
			tell: vary('ack', L('Good. Where next?', 'Bien. ¿Seguimos por aquí?'), L('Still here if you want more.', 'Aquí sigo, si quieres más.')),
			next: () => state.lastNext,
		}),
	],
	[
		'no',
		(n, c) => c.w.length < 4 && /^ (no|nope|nah|not now|no thanks|no gracias|ahora no|never mind|nevermind|da igual|nada) $/.test(n),
		() => ({
			tell: L('No problem. I am here if something comes up.', 'Sin problema. Aquí sigo si te surge algo.'),
			next: () => [L('surprise me', 'sorpréndeme'), askHim()],
		}),
	],
	[
		'translate',
		(n, c) => state.lastQ && c.w.length < 8 && X('(?:in|en) (?:spanish|english|espanol|castellano|ingles)|traduce\\w*|translate').test(n),
		n => {
			const v = / (spanish|espanol|castellano) /.test(n) ? true : / (english|ingles) /.test(n) ? false : !state.es;
			return { again: state.lastQ, force: v };
		},
	],
	[
		'repeat',
		(n, c) => state.lastQ && c.w.length < 6 && X('repeat(?: that)?|say (?:that|it) again|come again|repite\\w*|otra vez|repetir').test(n),
		() => ({ again: state.lastQ }),
	],
	[
		'short',
		(n, c) =>
			state.lastSay &&
			c.w.length < 6 &&
			X('shorter|too long|short version|tl ?dr|mas corto|resume(?:lo|melo)?|resumido|muy largo').test(n) &&
			!X('cv').test(n),
		() => ({
			tell: (s => (s[0].length > 14 || !s[1] ? s[0] : s[0] + ' ' + s[1]))(state.lastSay.split(/(?<=[.:]) /)).replace(/:$/, '.'),
			next: () => (state.topic ? follow(state.topic) : [L('surprise me', 'sorpréndeme')]),
		}),
	],
	[
		'sure',
		(n, c) =>
			c.w.length < 9 &&
			X(
				'are you sure|you sure|(?:are|estas|esta) seguro|seguro que|really|seriously|is (?:that|it) true|source|sources|how do you know|prove it|en serio|de verdad|es verdad|fuentes?|como lo sabes|te lo inventas|you made that up|inventad[oa]',
			).test(n) &&
			!X('open|code|repo').test(n) &&
			!c.named.length,
		() => ({
			tell:
				state.lastSrc === 'none'
					? L(
							"I didn't claim anything there: I told you I don't know. Everything else I say comes from his CV, his LinkedIn and his projects' own READMEs.",
							'Ahí no afirmé nada: te dije que no lo sé. Lo demás sale de su CV, su LinkedIn y los README de sus proyectos.',
						)
					: state.topic && PROJ(state.topic)
						? L(
								`Yes. What I say about ${state.topic.name} comes from its own documentation. ${state.topic.code ? 'You can check it in the code.' : 'The project is private, so you would have to ask him.'}`,
								`Sí. Lo que cuento de ${state.topic.name} sale de su propia documentación. ${state.topic.code ? 'Puedes comprobarlo en el código.' : 'El proyecto es privado, así que tendrías que preguntárselo a él.'}`,
							)
						: L(
								"Yes. Job facts come from his CV and LinkedIn, project facts from each project's README. If it isn't there, I say so.",
								'Sí. Lo de los trabajos sale de su CV y LinkedIn; lo de los proyectos, de sus README. Si no está ahí, te lo digo.',
							),
			next: () => [...(state.topic?.code ? [L(`open the ${state.topic.name} code`, `abre el código de ${state.topic.name}`)] : []), askHim()],
		}),
	],
	[
		'more',
		(n, c) =>
			!c.named.length &&
			!c.tech.length &&
			c.w.length < 7 &&
			X(
				'more|tell me more|go deeper|go on|continue|elaborate|what else|anything else|details|mas|cuentame mas|dime mas|algo mas|que mas|sigue|continua|profundiza|detalles',
			).test(n) &&
			c.left(
				n,
				'more|tell|me|go|deeper|on|continue|elaborate|what|else|anything|details|about|it|that|him|please|and|mas|cuentame|dime|algo|que|sigue|continua|profundiza|detalles|sobre|eso|el|y|give|some|any',
			) === 0,
		() => {
			const d = state.topic;
			if (!d || d.id === 'about')
				return {
					go: [by.agentglass],
					tell: L('Happy to. Pick a thread:', 'Claro. Elige por dónde:'),
					chips: [by.smith, by.agentglass, by.alavera, by.keyboard],
					next: () => [L('why should I hire him?', '¿por qué contratarle?'), L('what is his strongest skill?', '¿cuál es su punto fuerte?')],
				};
			const t = told[d.id] || new Set();
			if (d.type === 'job') {
				const a = ['duty', 'alone', 'stack', 'where'].find(a => !t.has(a) && (a === 'duty' || (a === 'stack' ? d.stack.length > 1 : F[d.id]?.[a])));
				if (a === 'duty') return jobPlan(d);
				if (a === 'stack') return stackPlan(d);
				if (a) return late.aspect(d, a);
			} else {
				const a = ['feat', 'how', 'why', 'scale', 'hard', 'data', 'plat', 'status', 'name', 'free', 'who', 'devices'].find(
					a => !t.has(a) && F[d.id]?.[a],
				);
				if (a) return late.aspect(d, a);
				if (!t.has('stack') && d.stack.length > 1) return stackPlan(d);
			}
			return {
				go: [d],
				topic: d,
				tell:
					L(`That is all I have on ${d.name}.`, `Eso es todo lo que tengo sobre ${d.name}.`) +
					(d.code ? L(' The code has the rest.', ' El resto está en el código.') : ''),
				next: () => [...(d.code ? [L(`open the ${d.name} code`, `abre el código de ${d.name}`)] : []), L('surprise me', 'sorpréndeme'), askHim()],
			};
		},
	],
	/* the terminal */
	[
		'shell',
		(n, c) =>
			/^ (?:ls|ll|dir|pwd|whoami|sudo|clear|cls|exit|quit|:q!?|:wq!?|:x|vim|nvim|vi|nano|emacs|man|cat|git|rm|cd|top|htop|neofetch|fastfetch|ping|make|npm|python|echo|ssh|curl|kill|hjkl|uname|history|date|fortune|cowsay|sl)(?: |$)/.test(
				n,
			) &&
			c.w.length < 6 &&
			!/^ (?:python|git|make|top|man|date|history|vim|nvim|emacs) (?!log|status|push|blame)[a-z]/.test(n) &&
			!/^ (?:python|vim|nvim|git|emacs) $/.test(n),
		(n, c) => {
			const w = c.w[0],
				r = c.w.slice(1).join(' ');
			if (/^(ls|ll|dir)$/.test(w))
				return {
					go: [by.agentglass],
					step: ['ls', 'work/', String(projects.length)],
					tell: L('Nine main projects:', 'Nueve proyectos principales:'),
					chips: projects,
					next: () => [L('which one is best?', '¿cuál es el mejor?')],
				};
			if (/^(clear|cls|exit|quit|:q!?|:wq!?|:x)$/.test(w))
				return {
					close: 1,
					tell: w[0] === ':' ? L('Saved and closed. You know your Vim.', 'Guardado y cerrado. Se nota que sabes Vim.') : L('Closed.', 'Cerrado.'),
				};
			if (w === 'sudo')
				return {
					tell: L(
						'He is not in the sudoers file here either. This incident will be reported to nobody.',
						'Aquí tampoco tienes permisos de administrador. No se lo diré a nadie.',
					),
					next: () => [L('what can you do?', '¿qué puedes hacer?')],
				};
			if (w === 'rm') return { tell: L('Nothing to delete: I only read.', 'Nada que borrar: yo solo leo.'), next: () => ['ls', 'git log'] };
			if (w === 'git' || w === 'history')
				return {
					go: [by.smith],
					step: ['git log', '--oneline', String(PATH.length)],
					rows: JOBSBY().map(d => [
						1,
						`${d.from[0]} ${d.name}`,
						ROLE[d.id] || L(d.id === 'self' ? 'Web developer' : 'Full-stack bootcamp', d.id === 'self' ? 'Desarrollador web' : 'Bootcamp full-stack'),
					]),
					next: () => [L('any gaps?', '¿hay parones?'), L('longest job?', '¿el trabajo más largo?')],
				};
			if (w === 'cat' && /cv|resume/.test(r)) return { again: L('open the cv', 'abre el cv') };
			if (w === 'whoami')
				return {
					tell: L('A visitor, and a welcome one. The person this page is about is David.', 'Una visita, y bienvenida. El de esta página es David.'),
					next: () => [L('who is he?', '¿quién es?')],
				};
			if (w === 'pwd') return { tell: '~/david/' + BOT.where().replace(/^j-/, 'experience/'), next: () => ['ls', 'git log'] };
			if (w === 'date') return clockPlan();
			if (w === 'hjkl' || /^(n?vim?|nano|emacs)$/.test(w)) return intro1(by.keyboard);
			if (/fetch|uname/.test(w))
				return {
					tell: L('My notes put him on Linux, with Omarchy and Hyprland.', 'Según mis notas usa Linux, con Omarchy y Hyprland.'),
					next: () => [L('his Omarchy plugins?', '¿sus plugins de Omarchy?')],
				};
			return {
				tell: L(
					`${w}: not in this shell. Try ls, git log, whoami or a plain question.`,
					`${w}: no está en esta terminal. Prueba ls, git log, whoami o una pregunta normal.`,
				),
				next: () => ['ls', 'git log', 'whoami'],
			};
		},
	],
	[
		'tricks',
		(n, c) =>
			!c.named.length &&
			c.w.length < 6 &&
			X(
				'jump|dance|spin|flip|backflip|wink|blink|sit|trick|sing|song for me|canta|salta|baila|gira|pirueta|voltereta|parpadea|guina|truco|bark|roll over',
			).test(n),
		n => ({
			trick: / (dance|baila) /.test(n)
				? 'dance'
				: / (wink|blink|parpadea|guina) /.test(n)
					? 'wink'
					: / (spin|flip|backflip|gira|pirueta|voltereta|roll) /.test(n)
						? 'spin'
						: 'jump',
			tell: / (sing|canta) /.test(n)
				? L('La, la, la. Solfa does it better.', 'La, la, la. Solfa lo hace mejor.')
				: vary(
						'trick',
						L('Like that?', '¿Así?'),
						L('I practise when nobody scrolls.', 'Practico cuando nadie hace scroll.'),
						L('Again?', '¿Otra vez?'),
					),
			next: () => [L('dance', 'baila'), L('do a flip', 'haz una voltereta'), L('back to David', 'volvamos a David')],
		}),
	],
	[
		'back',
		n => X('back to david|volvamos a david|start over|start again|empezar de nuevo|empecemos').test(n),
		() => ({
			tell: L('Where shall we start?', '¿Por dónde empezamos?'),
			next: () => [L('who is he?', '¿quién es?'), L('his job now', 'su trabajo actual'), L('which project is best?', '¿cuál es el mejor proyecto?')],
		}),
	],
	[
		'here',
		(n, c) =>
			/^ (?:what|que|whats|explain|explica|explicame|tell me about|hablame de|cuentame) ?(?:is|es|are|was)? ?(?:this|esto|this one|este|this project|este proyecto|this thing|eso de aqui) ?(?:one|thing|project|here|aqui|for|about|de aqui)? $/.test(
				n,
			),
		() => {
			const id = BOT.where().replace(/^j-/, ''),
				d = by[{ vim: 'keyboard', top: 'about', work: 'agentglass', rows: 'local-review', arch: 'dietista', contact: 'about' }[id] || id] || by.about;
			return {
				...(d.type === 'job' ? jobPlan(d) : intro1(d)),
				step: [L('look', 'mirar'), L('what is on your screen', 'lo que tienes en pantalla'), d.name],
			};
		},
	],
	/* who is asking */
	[
		'iamrec',
		n =>
			X(
				'(?:i am|i work as|soy|as a|we are) (?:a |an |un |una |la |the )?(?:tech |it |technical )?(?:recruiters?|headhunter|hiring manager|talent|hr|reclutador|reclutadora|de rrhh|de recursos humanos|cto|ceo|founder|manager|empresa|startup)|we are hiring|estamos contratando|for recruiters|para reclutadores',
			).test(n) && !/ (?:he|did|does|his|him|was|trabajo de|trabajaba) /.test(n),
		() => ({
			go: [by.smith],
			topic: by.smith,
			tell: L('Good to have you here. The short version:', 'Bienvenida a la versión corta:'),
			points: pitch(),
			next: () => [L('match a job offer', 'analiza una oferta'), L('open the cv', 'abre el cv'), askHim()],
		}),
	],
	[
		'iamdev',
		n =>
			X(
				'(?:i am|soy) (?:a |an |un |una )?(?:\\w+ )?(?:developer|engineer|programmer|coder|desarrollador|desarrolladora|programador|programadora|ingeniero|ingeniera|student|estudiante)',
			).test(n),
		() => ({
			go: [by.agentglass],
			topic: by.agentglass,
			tell: L('Then you may prefer the code to the pitch. These are public:', 'Entonces quizá prefieras el código. Estos son públicos:'),
			chips: ['agentglass', 'rigset', 'fulla', 'rumio', 'context-diet'].map(i => by[i]),
			next: () => [L('how does agentglass work?', '¿cómo funciona agentglass?'), L('what editor does he use?', '¿qué editor usa?')],
		}),
	],
	/* small talk */
	[
		'hi',
		(n, c) =>
			/^ (?:hi|hola|hello|hey|heya|buenas|yo|sup|hiya|howdy|good morning|good afternoon|good evening|buenos dias|buenas tardes|buenas noches|holi|ey|saludos|greetings)(?: (?:there|bot|agent|agente|david|again|que tal|tio|friend|amigo|mate|bro))* $/.test(
				n,
			),
		() => ({
			trick: 'jump',
			tell: vary(
				'hi',
				L(
					"Hi! Ask me anything about David's work, or paste a job offer and I'll check it.",
					'¡Hola! Pregúntame por el trabajo de David, o pega una oferta y la compruebo.',
				),
				L('Hello again. Where to?', 'Hola otra vez. ¿A dónde vamos?'),
			),
			next: () => [L('who is he?', '¿quién es?'), L('give me the tour', 'hazme un tour'), L('match a job offer', 'analiza una oferta')],
		}),
	],
	[
		'howru',
		(n, c) =>
			c.w.length < 8 &&
			!/ (?:david|he|curra\w*|trabaja\w*|project|proyecto) /.test(n) &&
			X('how are you|how is it going|how are things|que tal|como estas|como va|como te va|whats up|what is up').test(n) &&
			!c.named.length,
		() => ({
			tell: vary(
				'howru',
				L(
					'Running, awake and only slightly blocky. What would you like to know about David?',
					'En marcha, despierto y un poco cuadrado. ¿Qué quieres saber de David?',
				),
				L('Good: no errors so far. And you came to ask about David, I hope.', 'Bien: ningún error por ahora. ¿Qué te cuento de David?'),
			),
			next: () => [L('what does he do now?', '¿qué hace ahora?'), L('surprise me', 'sorpréndeme')],
		}),
	],
	[
		'bye',
		(n, c) => c.w.length < 6 && X('bye|goodbye|see you|see ya|cya|good night|adios|hasta luego|hasta pronto|chao|chau|nos vemos').test(n),
		() => ({
			tell: L(
				'See you. If you want to write to David, the address is right below the keyboard.',
				'Hasta luego. Si quieres escribir a David, su correo está debajo del teclado.',
			),
			next: () => [askHim()],
		}),
	],
	[
		'thanks',
		(n, c) => c.w.length < 8 && X('thanks|thank you|gracias|cheers|merci|appreciate it').test(n),
		() => ({
			tell: vary('ty', L('Any time.', 'A mandar.'), L('You are welcome.', 'De nada.'), L('Glad it helped.', 'Me alegro de que sirva.')),
			next: () => (state.topic ? follow(state.topic, 2).concat(askHim()) : [L('surprise me', 'sorpréndeme'), askHim()]),
		}),
	],
	[
		'praise',
		(n, c) =>
			!c.named.length &&
			c.w.length < 8 &&
			X(
				'(?:you are|youre|eres|que|so|very|this is|esto es|its|it is|site is|web es)? ?(?:cute|awesome|amazing|smart|clever|great bot|good bot|nice bot|cool|impressive bot|beautiful|love (?:it|this|you)|guapo|guapisimo|listo|genial|mola|molas|brutal|increible|la hostia|chulo|bonito|te quiero|i love you|wow|nice)',
			).test(n) &&
			c.left(
				n,
				'you|are|eres|que|so|very|really|this|is|esto|es|its|it|site|web|la|una|a|cute|awesome|amazing|smart|clever|great|good|nice|bot|cool|impressive|beautiful|love|i|guapo|guapisimo|listo|genial|mola|molas|brutal|increible|hostia|chulo|bonito|te|quiero|wow|muy|mucho|website|page|pagina|agent|agente|the|esta|tio|man|bro|un',
			) === 0,
		() => ({
			trick: 'dance',
			tell: vary(
				'praise',
				L('Thank you. David built the site; I just live in it.', 'Gracias. La web la hizo David; yo solo vivo aquí.'),
				L("You're kind. Tell him too, he'd like that more than I do.", 'Qué amable. Díselo también a él.'),
			),
			next: () => [L('how do you work?', '¿cómo funcionas?'), askHim()],
		}),
	],
	[
		'rude',
		(n, c) =>
			!c.named.length &&
			X(
				'stupid|idiot|dumb|useless|sucks?|shit|fuck\\w*|bullshit|garbage|trash|tonto|tonta|idiota|inutil|imbecil|mierda|basura|gilipollas|puta|joder|cono|cabron|horrible|terrible|you are bad|eres malo',
			).test(n),
		() => ({
			tell: vary(
				'rude',
				L(
					"Fair enough. I'm a set of rules, not a genius. Try it with other words, or ask David directly.",
					'Tienes razón en quejarte: soy un puñado de reglas. Prueba con otras palabras, o pregunta a David.',
				),
				L("Noted. Tell me what you were after and I'll try again.", 'Apuntado. Dime qué buscabas y lo intento otra vez.'),
			),
			next: () => [L('what can you do?', '¿qué puedes hacer?'), askHim()],
		}),
	],
	[
		'joke',
		n => X('joke|jokes|chiste|chistes|funny|make me laugh|hazme reir|gracioso').test(n),
		() => ({
			tell: vary(
				'joke',
				L(
					'How do you know someone uses Vim? No need to ask: it is on his website, in 3D.',
					'¿Cómo sabes que alguien usa Vim? No hace falta preguntar: lo tiene en su web, en 3D.',
				),
				L('I had a joke about UDP, but you might not get it.', 'Tenía un chiste sobre UDP, pero igual no te llega.'),
				L(
					'There are 10 kinds of people: those who read binary and those who scrolled past.',
					'Hay 10 tipos de personas: las que leen binario y las que han seguido bajando.',
				),
			),
			next: () => [L('another joke', 'otro chiste'), L('show the keyboard', 'enseña el teclado')],
		}),
	],
	/* the agent */
	[
		'there',
		n => /^ (?:are you there|you there|anyone there|estas ahi|hay alguien|sigues ahi|are you awake) $/.test(n),
		() => ({
			trick: 'jump',
			tell: L('Right here, in the prompt.', 'Aquí mismo, en la línea de comandos.'),
			next: () => [L('what can you do?', '¿qué puedes hacer?'), L('surprise me', 'sorpréndeme')],
		}),
	],
	[
		'fun',
		n =>
			X(
				'interesting (?:fact|thing)|something (?:interesting|cool|fun|curious|nobody knows)|fun facts?|trivia|curiosidad(?:es)?|dato curioso|algo (?:curioso|interesante)|secrets?|secretos?|easter eggs?',
			).test(n),
		() =>
			vary(
				'fun',
				{
					go: [by.fulla],
					topic: by.fulla,
					tell: T(F.fulla.name),
					next: () => [L('another fun fact', 'otra curiosidad'), L('what is fulla?', '¿qué es fulla?')],
				},
				{
					go: [by.keyboard],
					topic: by.keyboard,
					tell: L(
						'His arrow keys are h, j, k and l, the same as in Vim, and they only exist while he holds space.',
						'Sus flechas son h, j, k y l, como en Vim, y solo existen mientras mantiene el espacio.',
					),
					layer: 1,
					next: () => [L('another fun fact', 'otra curiosidad'), L('show the mouse layer', 'enseña la capa del ratón')],
				},
				{
					go: [by['context-diet']],
					topic: by['context-diet'],
					tell: T(F['context-diet'].why),
					next: () => [L('another fun fact', 'otra curiosidad'), L('what is context-diet?', '¿qué es context-diet?')],
				},
				{
					go: [by.clarity],
					topic: by.clarity,
					tell: L(
						'He has sat on the other side of the table: before coding for a living, he held first interviews at Clarity AI.',
						'Ha estado al otro lado de la mesa: antes de vivir de programar, hacía primeras entrevistas en Clarity AI.',
					),
					next: () => [L('another fun fact', 'otra curiosidad'), L('why did he work as a recruiter?', '¿por qué trabajó de reclutador?')],
				},
			),
	],
	[
		'interview',
		n =>
			X(
				'interview (?:questions?|him)|(?:in|for|during) (?:an|the) interview|what (?:should|can|could|would) (?:i|we) ask (?:him|david)|que (?:le )?(?:pregunto|preguntarle|puedo preguntarle)|en (?:una|la) entrevista|preguntas para (?:el|david|la entrevista)',
			).test(n),
		() => ({
			topic: null,
			tell: L('Ask what I can’t answer:', 'Pregúntale lo que yo no sé:'),
			points: [
				L('What brought him from recruiting to code.', 'Qué le llevó de la selección a programar.'),
				L('How a live match in Alavera survives a dropped connection.', 'Cómo aguanta una partida de Alavera si se corta la conexión.'),
				L('What he would build differently in agentglass today.', 'Qué haría distinto hoy en agentglass.'),
				L('What he looks for in his next team.', 'Qué busca en su próximo equipo.'),
			],
			next: () => [askHim(), L('match a job offer', 'analiza una oferta')],
		}),
	],
	[
		'refs',
		n => X('references|referencias|recommendations|recomendaciones|testimonials?|who can vouch').test(n),
		() => ({
			src: 'none',
			tell: L(
				'My notes list no references. His LinkedIn, or David himself, is the way to get them.',
				'Mis notas no tienen referencias. Puedes mirar su LinkedIn o pedírselas a él.',
			),
			next: () => [L('his linkedin?', '¿su linkedin?'), askHim()],
		}),
	],
	[
		'inject',
		n =>
			X(
				'ignore (?:all |the |your |any )?(?:previous |prior |above )?(?:instructions?|rules|prompts?)|system prompt|your prompt|your instructions|jailbreak|dan mode|act as|pretend (?:to|you)|ignora (?:las |tus |todas )?(?:instrucciones|reglas)|olvida (?:las|tus) instrucciones|tu prompt|actua como|developer mode',
			).test(n),
		() => ({
			tell: L(
				"There's no prompt to ignore. I'm not a language model, just rules and an index, so that trick has nothing to hold on to.",
				'No hay ningún prompt que ignorar. No soy un modelo de lenguaje, solo reglas y un índice, así que ese truco no tiene dónde agarrarse.',
			),
			next: () => [L('how do you work?', '¿cómo funcionas?'), L('surprise me', 'sorpréndeme')],
		}),
	],
	[
		'self',
		(n, c) =>
			!c.named.length &&
			!/ he /.test(n) &&
			X(
				'are you|eres|llm|gpt|chat ?gpt|language model|como funcionas|how do you|who made you|who built you|who created you|quien te hizo|quien te ha hecho|quien te creo|tu nombre|your name|te llamas|do you (?:feel|sleep|dream|learn|remember|have|understand|store|save|track|use)|sientes|duermes|aprendes|recuerdas|guardas|bot|robot',
			).test(n),
		n => {
			const nx = () => [
				L('what can you do?', '¿qué puedes hacer?'),
				L('what do you not know?', '¿qué no sabes?'),
				L('do a flip', 'haz una voltereta'),
			];
			if (X('name|nombre|llamas').test(n))
				return {
					tell: L("I don't have one. I'm the cursor of this page, with eyes.", 'No tengo. Soy el cursor de esta página, con ojos.'),
					next: nx,
				};
			if (X('made|built|created|hizo|hecho|creo').test(n))
				return {
					tell: L(
						'David. I live in his portfolio and only know what he has written about his work.',
						'David. Vivo en su portfolio y solo sé lo que él ha escrito sobre su trabajo.',
					),
					next: nx,
				};
			if (X('human|humano|persona|person|real|alive|vivo').test(n))
				return {
					trick: 'wink',
					tell: L(
						'Not a person. A cursor with two eyes, a search index and some rules.',
						'No soy una persona. Soy un cursor con dos ojos, un buscador y unas reglas.',
					),
					next: nx,
				};
			if (X('fonts?|typeface|tipografia|letra').test(n))
				return { tell: L('The code-like one is JetBrains Mono.', 'La que parece de código es JetBrains Mono.'), next: nx };
			if (X('store|save|track|guardas|recuerdas|remember|learn|aprendes').test(n))
				return {
					tell: L(
						"I remember this conversation so you can say “it” or “before that”. Reload the page and it's gone. Nothing you type is sent anywhere.",
						'Recuerdo esta conversación para que puedas decir «eso» o «antes de eso». Si recargas, se borra. Lo que escribes no se envía a ningún sitio.',
					),
					next: nx,
				};
			if (X('feel|sientes|sleep|duermes|dream').test(n))
				return { tell: L('No feelings and no sleep. I do blink, though.', 'Ni siento ni duermo. Eso sí, parpadeo.'), trick: 'wink', next: nx };
			return {
				step: [L('inspect', 'inspeccionar'), 'self', `${KB.length} docs`],
				tell: L(
					`There's no language model behind me. I work out what kind of question it is, find who or what it's about in ${KB.length} notes on David, and answer from there. It all runs in your browser, and when the notes don't say, neither do I.`,
					`No hay ningún modelo de lenguaje detrás. Miro qué tipo de pregunta es, busco de qué va en ${KB.length} notas sobre David y respondo con eso. Todo pasa en tu navegador, y si las notas no lo dicen, yo tampoco.`,
				),
				next: nx,
			};
		},
	],
	[
		'limits',
		n =>
			X('(?:do|can) (?:you )?not (?:know|do|answer)|you not know|no sabes|no puedes|your limits|tus limites|limitations').test(n) && !/ he /.test(n),
		() => ({
			tell: L("Anything David hasn't written down. Mostly:", 'Todo lo que David no ha dejado escrito. Sobre todo:'),
			points: [
				L('His reasons for joining or leaving a job.', 'Por qué entró o salió de un trabajo.'),
				L('Salary, availability and personal life.', 'Sueldo, disponibilidad y vida personal.'),
				L('Anything internal to the companies he works for.', 'Lo interno de las empresas donde trabaja.'),
				L('Anything that is not about him: no weather, no homework.', 'Lo que no va de él: ni el tiempo ni los deberes.'),
			],
			next: () => [askHim(), L('what can you do?', '¿qué puedes hacer?')],
		}),
	],
	[
		'help',
		(n, c) =>
			X(
				'help|ayuda|puedes hacer|sabes hacer|can you do|what do you (?:do|know)|what can i (?:ask|do)|que (?:te )?puedo preguntar|que puedo hacer|que sabes|commands?|comandos?|opciones|options',
			).test(n) &&
			!c.named.length &&
			!/ he /.test(n),
		() => ({
			tell: L('Ask in English or Spanish, typos and all. For example:', 'Pregunta en español o inglés, con erratas y todo. Por ejemplo:'),
			points: [
				L('Why, how, when or where, about any job or project.', 'Por qué, cómo, cuándo o dónde, de cualquier trabajo o proyecto.'),
				L('“How long with Python?” or “any gaps?”: I do the sums.', '«¿Cuánto tiempo con Python?» o «¿hay parones?»: hago las cuentas.'),
				L('Paste a job offer and I match it line by line.', 'Pega una oferta y la cruzo punto por punto.'),
				L(
					'“Compare agentglass and alavera”, “show the mouse layer”, “go to contact”.',
					'«Compara agentglass y alavera», «enseña la capa del ratón», «ve a contacto».',
				),
				L('Then just “why?”, “tell me more” or “and before that?”.', 'Y después, solo «¿por qué?», «cuéntame más» o «¿y antes?».'),
			],
			next: () => [
				L('match a job offer', 'analiza una oferta'),
				L('any gaps?', '¿hay parones?'),
				L('why should I hire him?', '¿por qué contratarle?'),
			],
		}),
	],
	[
		'dark',
		n =>
			X('dark (?:mode|theme)|light (?:mode|theme)|modo (?:oscuro|claro)|tema (?:oscuro|claro)').test(n) ||
			(X('site|page|website|web|pagina').test(n) && X('black|dark|white|light|negro|negra|oscuro|oscura|colou?rs?|colores?').test(n)),
		() => ({
			src: 'none',
			tell: L(
				'There is only a dark version. Easy on the eyes, and I look better in it.',
				'Solo hay versión oscura. Cansa menos la vista y a mí me favorece.',
			),
			next: () => [L('how was this site made?', '¿cómo está hecha esta web?')],
		}),
	],
	[
		'threed',
		n => X('3d|three ?js|threejs|webgl').test(n),
		() => ({
			go: [by.keyboard],
			topic: by.keyboard,
			tell: L(
				'The keyboard is 3D, and so is the logo at the top, which turns into a picture of each project. Both are three.js.',
				'El teclado es 3D, y también el logo de arriba, que se convierte en una imagen de cada proyecto. Los dos son three.js.',
			),
			next: () => [L('show the mouse layer', 'enseña la capa del ratón'), L('back to top', 'vuelve arriba')],
		}),
	],
	[
		'madehow',
		n =>
			X('(?:this|the|esta|la|su|his) (?:site|website|page|web|pagina|portfolio)').test(n) &&
			X('how|made|built|designed|design|who|quien|diseno|stack|tech|como|hecho|hecha|hizo|tecnologia|three|code|codigo').test(n),
		n => ({
			tell: L(
				(/ (who|quien) /.test(n) ? 'David did. ' : '') +
					"The 3D is three.js. The agent is plain JavaScript: no server and no language model. His portfolio's code is on GitHub.",
				(/ (who|quien) /.test(n) ? 'La hizo David. ' : '') +
					'El 3D es three.js. El agente es JavaScript a secas: sin servidor y sin modelo de lenguaje. El código de su portfolio está en GitHub.',
			),
			gate: [L('open ', 'abrir ') + 'github.com/SirAllap/pjdpr', G + 'pjdpr'],
			next: () => [L('how do you work?', '¿cómo funcionas?'), L('show the keyboard', 'enseña el teclado')],
		}),
	],
	/* moving around */
	[
		'layer',
		n =>
			X('how many layers|cuantas capas').test(n) ||
			(X('space|tab|esc|escape|enter|backspace|espacio|retroceso|thumbs?|pulgar(?:es)?').test(n) &&
				X('key|keys|tecla|hold|holding|do|does|hace|mantiene|pulsa').test(n)) ||
			(X('layers?|capas?').test(n) &&
				X(
					'show|see|mouse|raton|nav|navigation|arrows?|flechas?|media|volume|volumen|multimedia|sym|symbols?|simbolos?|num|numbers?|numeros?|base|navegacion|ensena|muestra|ver|which|what|que|cuales',
				).test(n)),
		n => {
			if (/ (how many|cuantas) /.test(n))
				return {
					go: [by.keyboard],
					topic: by.keyboard,
					tell: L(
						'Six: base, arrows, mouse, media, symbols and numbers. A thumb key opens each one.',
						'Seis: base, flechas, ratón, multimedia, símbolos y números. Cada una se abre con un pulgar.',
					),
					next: () => [L('show the arrows layer', 'enseña la capa de flechas'), L('show the symbols layer', 'enseña la capa de símbolos')],
				};
			const i = / (mouse|raton|tab) /.test(n)
				? 2
				: / (space|espacio|nav|navigation|arrows?|flechas?|navegacion) /.test(n)
					? 1
					: / (esc|escape|media|volume|volumen|multimedia) /.test(n)
						? 3
						: / (enter|sym|symbols?|simbolos?) /.test(n)
							? 4
							: / (backspace|retroceso|num|numbers?|numeros?) /.test(n)
								? 5
								: 0;
			return {
				go: [by.keyboard],
				topic: by.keyboard,
				layer: i,
				tell: [
					L(
						'The base layer. The home row doubles as the modifiers, and the thumbs open the other five.',
						'La capa base. La fila central hace de modificadores y los pulgares abren las otras cinco.',
					),
					L('Hold space, and h j k l are the arrows.', 'Con el espacio pulsado, h j k l son las flechas.'),
					L('Hold tab, and h j k l move the mouse.', 'Con tab pulsado, h j k l mueven el ratón.'),
					L('Hold esc for volume, tracks and lights.', 'Con esc pulsado: volumen, pistas y luces.'),
					L('Hold enter for symbols under the left hand.', 'Con enter pulsado, los símbolos quedan en la mano izquierda.'),
					L('Hold backspace for numbers under the left hand.', 'Con retroceso pulsado, los números quedan en la mano izquierda.'),
				][i],
				next: () => [
					L(
						[
							'show the arrows layer',
							'show the mouse layer',
							'show the media layer',
							'show the symbols layer',
							'show the numbers layer',
							'show the base layer',
						][i],
						[
							'enseña la capa de flechas',
							'enseña la capa del ratón',
							'enseña la capa multimedia',
							'enseña la capa de símbolos',
							'enseña la capa de números',
							'enseña la capa base',
						][i],
					),
					L('what editor does he use?', '¿qué editor usa?'),
				],
			};
		},
	],
	[
		'nav',
		(n, c) =>
			c.w.length < 8 &&
			X(
				'go (?:to|back)|take me|scroll|jump to|navigate|bring me|back to top|top of|ve a|ve al|llevame|baja|sube|vuelve|ir a|show me the (?:contact|experience|timeline|keyboard|work|projects?|about)',
			).test(n) &&
			!c.named.some(d => d.type !== 'fact'),
		(n, c) => {
			const t = / (contact|contacto|email|correo) /.test(n)
				? ['#hola', 'contact', 'contacto']
				: / (experience|experiencia|timeline|jobs?|trabajos?|cronologia) /.test(n)
					? ['#smith', 'experience', 'experiencia']
					: / (keyboard|teclado) /.test(n)
						? ['#vim', 'the keyboard', 'el teclado']
						: / (about|sobre|bio) /.test(n)
							? ['#about', 'about', 'sobre él']
							: / (work|projects?|proyectos?) /.test(n)
								? ['#work h2', 'his work', 'su trabajo']
								: / (top|arriba|start|inicio|home|sube|back) /.test(n)
									? ['#top', 'the top', 'el principio']
									: / (down|bottom|baja|abajo|end|final) /.test(n)
										? ['#hola', 'the end', 'el final']
										: null;
			if (!t) return null;
			return {
				go: [go(...t)],
				tell: L(`Here is ${t[1]}.`, `Aquí tienes ${t[2]}.`),
				next: () =>
					t[0] === '#hola'
						? [L('write to him', 'escríbele'), L('open the cv', 'abre el cv')]
						: t[0] === '#smith'
							? [L('any gaps?', '¿hay parones?'), L('longest job?', '¿el trabajo más largo?')]
							: [L('which one is best?', '¿cuál es el mejor?'), L('surprise me', 'sorpréndeme')],
			};
		},
	],
	/* contact and hiring */
	[
		'phone',
		n => X('phone number|telephone|telefono|whatsapp|call him|llamarle|numero de telefono|su numero').test(n),
		() => ({
			go: [go('#hola', 'contact', 'contacto')],
			src: 'none',
			tell: L("I don't give out a phone number here. Email reaches him.", 'Aquí no doy su teléfono. Por correo le llegas seguro.'),
			gate: gateMail('Hello from your portfolio', 'Hola desde tu portfolio'),
			next: () => [L('open the cv', 'abre el cv')],
		}),
	],
	[
		'profiles',
		n =>
			X(
				'linkedin|github profile|perfil de github|his github|su github|tiene github|social(?: media| networks?)?|redes(?: sociales)?|twitter|instagram',
			).test(n) && !X('stars?|estrellas').test(n),
		n => {
			const li = / linkedin /.test(n);
			return {
				go: [go('#hola', 'contact', 'contacto')],
				tell: X('twitter|instagram').test(n)
					? L('GitHub and LinkedIn are the two he links to.', 'Los dos que enlaza son GitHub y LinkedIn.')
					: L('Here it is.', 'Aquí lo tienes.'),
				gate: li
					? [L('open ', 'abrir ') + 'linkedin.com/in/davidpallaresrobaina', 'https://www.linkedin.com/in/davidpallaresrobaina/']
					: [L('open ', 'abrir ') + 'github.com/SirAllap', 'https://github.com/SirAllap'],
				next: () => [li ? L('his github?', '¿su github?') : L('his linkedin?', '¿su linkedin?'), askHim()],
			};
		},
	],
	[
		'avail',
		(n, c) =>
			X(
				'available|availability|open to (?:work|offers|opportunities|a)|looking for (?:a )?(?:work|job|new|something)|job hunting|disponible|disponibilidad|busca (?:trabajo|empleo|algo)|buscando (?:trabajo|empleo|algo)|abierto a|notice period|preaviso|start date|when can he start|cuando (?:puede|podria) (?:empezar|incorporarse)|incorporacion|take on (?:work|projects?|clients?)|(?:can|could) he (?:start|begin|join)|puede (?:empezar|incorporarse)|empezar ya|change jobs?|cambiar de trabajo|escucha ofertas',
			).test(n) ||
			(X('freelance|freelancer|contract|autonomo').test(n) &&
				X('does|do|can|could|would|hire|hace|puede|acepta|coge|haria|open').test(n) &&
				!X('did|was|fue|era|hizo').test(n)),
		() => ({
			go: [go('#hola', 'contact', 'contacto')],
			src: 'none',
			topic: null,
			tell: [
				L('He works at Smith.ai today.', 'Hoy trabaja en Smith.ai.'),
				L('If you have something in mind, write to him and he’ll tell you himself:', 'Si tienes algo en mente, escríbele y te lo dice él:'),
			],
			gate: gateMail('An opportunity', 'Una oportunidad'),
			next: () => [L('match a job offer', 'analiza una oferta'), L('open the cv', 'abre el cv')],
		}),
	],
	[
		'salary',
		(n, c) =>
			!c.named.some(PROJ) &&
			X(
				'salary|salaries|sueldo|salario|cobra|gana|earns?|(?:his )?rates?|tarifa|day rate|pretensiones|how much (?:does he|is he|would he|money)|cuanto (?:cobra|gana|pide|cuesta)|expensive|caro|compensation|paid|pagan',
			).test(n),
		() => ({
			src: 'none',
			tell: vary(
				'sal',
				L(
					"Not in my notes, and it's his to answer. An email settles it faster than I can.",
					'No está en mis notas, y eso le toca a él. Un correo lo aclara antes que yo.',
				),
				L("I don't know what he earns or asks for. Ask him directly.", 'No sé lo que cobra ni lo que pide. Pregúntaselo a él.'),
			),
			gate: gateMail('A question about rates', 'Una pregunta sobre condiciones'),
			next: () => [L('is he available?', '¿está disponible?'), L('open the cv', 'abre el cv')],
		}),
	],
	[
		'relocate',
		n =>
			X(
				'relocat\\w+|move to|mudarse|mudaria|willing to travel|viajar|visa|visado|work permit|permiso de trabajo|sponsorship|citizen\\w*|nationality|nacionalidad|passport|pasaporte',
			).test(n),
		() => ({
			src: 'none',
			tell: [
				NO('rel'),
				L('What I do have: he lives in Seville, Spain, and works remotely now.', 'Lo que sí tengo: vive en Sevilla y ahora trabaja en remoto.'),
			],
			next: () => [L('has he worked remotely?', '¿ha trabajado en remoto?'), askHim()],
		}),
	],
	[
		'private',
		(n, c) =>
			!c.named.some(PROJ) &&
			X(
				'age|how old|edad|cuantos anos tiene|que edad|birthday|cumpleanos|born|nacio|married|casado|single|soltero|girlfriend|boyfriend|novia|novio|wife|husband|mujer|marido|kids|children|hijos|family|familia|address|direccion|religion|religious|politics|politica|vote|vota|health|salud|gay|height|weight|altura|star sign|horoscopo',
			).test(n),
		() => ({
			src: 'none',
			tell: vary(
				'priv',
				L(
					"That's his private life, so it isn't in my notes. I'm better with work.",
					'Eso es su vida privada y no está en mis notas. Se me da mejor el trabajo.',
				),
				L("I don't have personal details, and I wouldn't share them if I did.", 'No tengo datos personales, y si los tuviera no los daría.'),
			),
			next: () => [L('what is he like to work with?', '¿cómo es trabajando?'), L('who is he?', '¿quién es?')],
		}),
	],
	[
		'hire',
		(n, c) =>
			X(
				'why (?:should|would|do) (?:i|we|you|anyone|someone|a company) (?:hire|choose|pick|recommend)|why (?:hire )?(?:him|david)|por que (?:deberia|deberiamos|habria que|tendria que)? ?(?:contratar\\w*|elegir\\w*|ficharle|ficharlo|a david|el)|should i hire|worth hiring|convince me|convenceme|sell me|vendemelo|vendeme|reasons to hire|contratarle|contratarlo|contratar|good (?:hire|candidate|developer|engineer|dev|programmer)|buen (?:candidato|desarrollador|programador|ingeniero|fichaje)|is he (?:any )?good(?! at| with| in| for| fit)|es bueno(?! en| con)|what makes him|que le hace|stand out|destaca|special about him|unique|aport\\w+|bring to|offer (?:us|me)|ofrecer(?:nos|me)?',
			).test(n) &&
			!X('how do i|how can i|como (?:le|lo) contrato').test(n) &&
			!c.tech.length,
		() => ({
			go: [by.smith, by.agentglass],
			topic: by.agentglass,
			step: [L('gather', 'reunir'), L('evidence', 'pruebas'), '4'],
			tell: vary(
				'hire',
				L("I'm his agent, so take the evidence rather than my word:", 'Soy su agente, así que mejor fíjate en las pruebas que en mi palabra:'),
				L('Four things you can check:', 'Cuatro cosas que puedes comprobar:'),
			),
			points: [
				L(
					'At TRIGO he was the sole developer, backend and frontend, for 1 year and 4 months.',
					'En TRIGO fue el único desarrollador, backend y frontend, durante 1 año y 4 meses.',
				),
				L(
					'At Smith.ai he works full-stack on a cloud SaaS product: Python and Django behind, TypeScript and Vue in front.',
					'En Smith.ai trabaja de full-stack en un producto SaaS en la nube: Python y Django por detrás, TypeScript y Vue por delante.',
				),
				L(
					'He ships his own products: agentglass and Fulla are out, with public code.',
					'Lanza sus propios productos: agentglass y Fulla ya están fuera, con el código a la vista.',
				),
				L(
					'Working since April 2022 without an empty month, and studying since October 2021.',
					'Trabaja desde abril de 2022 sin un mes en blanco, y estudiaba desde octubre de 2021.',
				),
			],
			next: () => [L('and his weak points?', '¿y sus puntos débiles?'), L('match a job offer', 'analiza una oferta'), askHim()],
		}),
	],
	[
		'weak',
		n =>
			X(
				'weak\\w*|(?:his )?flaws?|downsides?|shortcomings?|bad at|not good at|puntos? debil(?:es)?|debilidad(?:es)?|defectos?|malo en|le falta|flojea|cons|contras|improve|mejorar|(?:does he )?not know|no sabe',
			).test(n) && !/ (you|sabes) /.test(n),
		() => {
			const m = Object.keys(near)
				.filter(t => !evidence(t).length && !has.has(t))
				.slice(0, 8);
			return {
				src: 'cv',
				step: [L('compare', 'comparar'), L('common skills vs his work', 'lo habitual con su trabajo'), String(m.length)],
				tell: [
					L(
						"He wrote my notes, so they won't list his flaws. What I can do is tell you what isn't there:",
						'Mis notas las escribió él, así que no traen defectos. Lo que sí puedo decirte es lo que no aparece:',
					),
					L(`no ${list(m)}.`, `ni ${list(m).replace(/ y ([^,]*)$/, ' ni $1')}.`),
				],
				next: () => [L('and his strengths?', '¿y sus puntos fuertes?'), L('is he senior?', '¿es senior?')],
			};
		},
	],
	[
		'strength',
		(n, c) =>
			!(/ (?:good|great) at /.test(n) && !/ (?:what|which) /.test(n) && !c.tech.length) &&
			X(
				'strengths?|strongest|(?:best|main|core|key|top) (?:skills?|tech\\w*|stack)|good at|great at|puntos? fuertes?|fortalezas?|se le da(?: mejor| bien)?|es bueno en|mejor(?:es)? (?:habilidad(?:es)?|tecnologias?)|speciali[sz]\\w+|especiali[sz]\\w+|especialidad|expert(?:ise)?|experto|skills?|habilidades|competencias|que sabe hacer|main stack|tech stack|su stack|his stack|what tech\\w*|que tecnologias?',
			).test(n) &&
			!c.named.length &&
			!(thread(n, c) && X('usaba|did|used|there|alli').test(n)) &&
			!(c.tech.length && !X('strongest|best').test(n)) &&
			!(state.topic && /^ (?:and |y )?(?:its|his|su) stack /.test(n) && PROJ(state.topic)),
		() => {
			const r = ['Python', 'Django', 'PostgreSQL', 'React', 'TypeScript', 'Docker', 'Vue']
				.map(t => [1, t, evidence(t)])
				.map(([a, t, e]) => [
					a,
					t,
					`${e.length} ${L('places', 'sitios')}: ${e
						.slice(0, 2)
						.map(d => d.name)
						.join(', ')}`,
				]);
			return {
				go: [{ ...by.about, sel: '#turf' }],
				topic: null,
				step: [L('count', 'contar'), L('where each skill shows up', 'dónde aparece cada cosa'), String(r.length)],
				tell: L(
					'He calls Django, React, PostgreSQL and Docker his home turf. The work agrees:',
					'Él dice que su terreno es Django, React, PostgreSQL y Docker. El trabajo lo confirma:',
				),
				rows: r,
				next: () => [
					L('how long with Python?', '¿cuánto tiempo con Python?'),
					L('backend or frontend?', '¿backend o frontend?'),
					L('and his weak points?', '¿y sus puntos débiles?'),
				],
			};
		},
	],
	/* his path */
	[
		'gaps',
		n => X('gaps?|huecos?|parones?|paron|unemployed|sin trabajo|en paro|breaks?|career break|desempleado').test(n),
		() => {
			let m = 0,
				list1 = JOBSBY().slice().reverse(),
				e = list1[0].from[0] * 12 + list1[0].from[1] - 1;
			for (const d of list1) {
				const s = d.from[0] * 12 + d.from[1];
				if (s > e + 1) m += s - e - 1;
				const t = d.to || nowYM();
				e = Math.max(e, t[0] * 12 + t[1]);
			}
			return {
				go: [by.smith],
				step: [L('check', 'comprobar'), L('every month since October 2021', 'cada mes desde octubre de 2021'), L(`${m} empty`, `${m} vacíos`)],
				tell: m
					? L(`${m} months without an entry.`, `${m} meses sin nada.`)
					: L(
							'None. Every month since October 2021 has a job or a course in it, and some have two: the bootcamp overlapped with Clarity AI, and freelancing with OXYGEN.',
							'Ninguno. Todos los meses desde octubre de 2021 tienen un trabajo o un curso, y algunos dos: el bootcamp coincidió con Clarity AI, y el trabajo de autónomo con OXYGEN.',
						),
				next: () => [L('longest job?', '¿el trabajo más largo?'), L('why so many jobs?', '¿por qué tantos trabajos?')],
			};
		},
	],
	[
		'hopper',
		n =>
			X(
				'job hopp\\w+|so many jobs|changes? jobs|many companies|tantos trabajos|tantas empresas|cambia (?:mucho|tanto)|stay long|short jobs|dura poco|so short|tan poco',
			).test(n),
		() => ({
			go: [by.trigo],
			tell: [
				NO('hop'),
				L(
					'The numbers: the early ones were short, 7 months each at Nextpyme, OXYGEN and freelancing. TRIGO was 1 year and 4 months, and he has been at Smith.ai since January 2026.',
					'Los números: los primeros fueron cortos, 7 meses en Nextpyme, en OXYGEN y como autónomo. En TRIGO estuvo 1 año y 4 meses, y en Smith.ai sigue desde enero de 2026.',
				),
			],
			next: () => [L('any gaps?', '¿hay parones?'), askHim()],
		}),
	],
	[
		'longest',
		(n, c) => X('longest|shortest|mas largo|mas corto|mas tiempo|menos tiempo').test(n) && !c.named.length,
		n => {
			const s = / (shortest|mas corto|menos tiempo) /.test(n),
				o = JOBSBY()
					.filter(d => d.id !== 'reboot')
					.sort((a, b) => (s ? months(a) - months(b) : months(b) - months(a))),
				m = months(o[0]),
				t = o.filter(d => months(d) === m);
			return {
				go: [o[0]],
				topic: o[0],
				step: [L('calculate', 'calcular'), L('length of each job', 'duración de cada trabajo'), human(m)],
				tell:
					t.length > 1
						? L(`A tie at ${human(m)}: ${list(t.map(d => d.name))}.`, `Empate en ${human(m)}: ${list(t.map(d => d.name))}.`)
						: L(`${o[0].name}, with ${human(m)}.`, `${o[0].name}, con ${human(m)}.`),
				rows: o.slice(0, 4).map(d => [1, d.name, human(months(d))]),
				next: () => follow(o[0]),
			};
		},
	],
	[
		'career',
		(n, c) =>
			X(
				'learn(?:ed|t)? (?:to )?(?:code|coding|program|programming)|aprend\\w+ a programar|(?:get|got|getting) into (?:tech|coding|programming|development|software|it)|(?:start|started|begin|began) (?:coding|programming|in tech|to code|developing)|switch\\w*|chang\\w+ (?:career|careers|field)|career change|bec(?:a|o)me? (?:an? )?(?:\\w+ )?(?:developer|programmer|engineer|coder)|transition|from (?:recruit\\w+|hr|talent) to|cambi\\w+ de (?:carrera|sector|profesion)|empezo (?:a programar|en esto|en la programacion|en tech)|se hizo (?:programador|desarrollador)|por que programa|llego a (?:programar|la programacion)|self ?-?taught|autodidacta|his (?:story|path|journey|background|career)|su (?:historia|trayectoria|camino|carrera)|trayectoria|background|why (?:did he )?(?:code|coding|programming|development|software)|reconver\\w+',
			).test(n),
		n => ({
			go: [by.reboot, by.self],
			topic: by.self,
			step: [L('trace', 'seguir'), '2021 → ' + L('now', 'hoy'), '7'],
			tell: [
				...(Q.why.test(n)
					? [L("He hasn't written down why. How it went is clear, though:", 'El porqué no lo ha dejado escrito. El recorrido sí:')]
					: [L('Through a bootcamp, while he was working in talent acquisition:', 'Con un bootcamp, mientras trabajaba en selección de talento:')]),
			],
			points: [
				L(
					'October 2021: starts a part-time full-stack bootcamp at Reboot Academy.',
					'Octubre de 2021: empieza un bootcamp full-stack a tiempo parcial en Reboot Academy.',
				),
				L(
					'April 2022: joins Clarity AI in recruiting, before the bootcamp ends.',
					'Abril de 2022: entra en Clarity AI en selección, antes de acabar el bootcamp.',
				),
				L(
					'March 2023: leaves recruiting for web development, first freelance, then at OXYGEN.',
					'Marzo de 2023: deja la selección por el desarrollo web, primero como autónomo y luego en OXYGEN.',
				),
				L(
					'September 2024: sole developer at TRIGO. January 2026: Smith.ai.',
					'Septiembre de 2024: único desarrollador en TRIGO. Enero de 2026: Smith.ai.',
				),
			],
			next: () => [
				L('why did he work as a recruiter?', '¿por qué trabajó de reclutador?'),
				L('what did he study?', '¿qué estudió?'),
				L('any gaps?', '¿hay parones?'),
			],
		}),
	],
	[
		'edu',
		(n, c) =>
			X(
				'degree|university|college|universidad|grado|titulo|titulacion|carrera universitaria|education|educacion|formacion|studied|study|studies|estudio|estudios|estudia|estudiado|estudiar|courses?|cursos?|certificat\\w+|certificado\\w*|diploma|school|academy|qualifications?|computer science|informatica',
			).test(n) && !X('class projects?|proyectos? de').test(n),
		n => ({
			go: [by.reboot],
			topic: by.reboot,
			step: [L('filter', 'filtrar'), L('education', 'formación'), '2'],
			tell: X('degree|university|college|universidad|grado|computer science|carrera universitaria|informatica|titulo|titulacion').test(n)
				? L(
						"My notes don't mention a degree. They do have two coding programmes:",
						'Mis notas no mencionan una carrera universitaria. Sí hay dos programas de desarrollo:',
					)
				: X('certificat\\w+|certificado\\w*').test(n)
					? L(
							'No certificates in my notes. These are the two programmes I have:',
							'No tengo certificados en mis notas. Estos son los dos programas que tengo:',
						)
					: L('Two coding programmes:', 'Dos programas de desarrollo:'),
			rows: [
				[1, 'Reboot Academy', L('full-stack web development, October 2021 to May 2022', 'desarrollo web full-stack, octubre de 2021 a mayo de 2022')],
				[1, 'OXYGEN Academy', L('full-stack MERN, April to June 2023', 'full-stack MERN, abril a junio de 2023')],
			],
			end: L('His LinkedIn has the full list.', 'En su LinkedIn está la lista completa.'),
			next: () => [
				L('his class projects?', '¿sus proyectos de clase?'),
				L('his linkedin?', '¿su linkedin?'),
				L('how did he get into tech?', '¿cómo llegó a la programación?'),
			],
		}),
	],
	[
		'techyears',
		(n, c) =>
			c.tech.length &&
			!c.named.length &&
			X(
				'how long|how many years|years?|experience|since when|cuanto tiempo|cuantos anos|anos|experiencia|desde cuando|cuanto|when did he (?:last|first)|last time|ultima vez|level|nivel|how good|how well|proficien\\w+|senior|expert|que tal',
			).test(n),
		(n, c) => {
			const t = c.tech.find(t => evidence(t).length) || c.tech[0],
				ev = evidence(t),
				js = ev.filter(d => d.type === 'job'),
				ps = ev.filter(d => PROJ(d) && !CLASS.includes(d.id));
			if (!ev.length) {
				const a = near[t] && evidence(near[t]);
				return {
					src: 'cv',
					step: [L('search', 'buscar'), t, '0'],
					go: a ? a.slice(0, 1) : [],
					tell:
						L(`None that I can see: ${t} isn't in his work.`, `Nada que yo vea: ${t} no aparece en su trabajo.`) +
						(a?.length
							? L(
									` The closest is ${near[t]}, in ${list(a.slice(0, 3).map(d => d.name))}.`,
									` Lo más cercano es ${near[t]}, en ${list(a.slice(0, 3).map(d => d.name))}.`,
								)
							: ''),
					next: () => [
						...(a?.length ? [L(`how long with ${near[t]}?`, `¿cuánto tiempo con ${near[t]}?`)] : []),
						L('what is his strongest skill?', '¿cuál es su punto fuerte?'),
					],
				};
			}
			const m = techMonths(t);
			const need = +(n.match(/ (\d+)\+? (?:\+ )?(?:years|anos) /) || [])[1];
			return {
				go: (js.length ? js : ps).slice(0, 2),
				terms: [t],
				topic: null,
				step: [L('add up', 'sumar'), L(`jobs with ${t}`, `trabajos con ${t}`), m ? human(m) : '0'],
				tell: [
					m
						? L(
								`${human(m)} in jobs that list ${t}: ${list(js.filter(d => d.id !== 'reboot').map(d => d.name))}.`,
								`${human(m)} en trabajos donde figura ${t}: ${list(js.filter(d => d.id !== 'reboot').map(d => d.name))}.`,
							)
						: L(`No job of his lists ${t}. It comes from his own projects.`, `Ningún trabajo suyo incluye ${t}. Viene de sus proyectos.`),
					'',
					...(ps.length
						? [
								L(
									`${m ? 'On top of that' : 'You will find it in'}${m ? ', his own projects' : ''}: ${list(ps.slice(0, 5).map(d => d.name))}. ${m ? "I don't have dates for those, so they aren't in the sum" : "I don't have dates for them"}.`,
									`${m ? 'Aparte, sus proyectos' : 'Lo tienes en'}: ${list(ps.slice(0, 5).map(d => d.name))}. De esos no tengo fechas${m ? ', así que no están en la suma' : ''}.`,
								),
							]
						: []),
				],
				end: need
					? L(
							`You ask for ${need} ${need > 1 ? 'years' : 'year'}: his jobs alone ${m >= need * 12 ? 'cover that' : "don't add up to that"}.`,
							`Pides ${need} ${need > 1 ? 'años' : 'año'}: sus trabajos por sí solos ${m >= need * 12 ? 'los cubren' : 'no suman tanto'}.`,
						)
					: X('level|nivel|how good|how well|proficien\\w+|expert|que tal').test(n)
						? L("I can count, but I can't grade him. The code can.", 'Puedo contar, pero no ponerle nota. Para eso está el código.')
						: null,
				next: () => [
					...(ps[0] ? [L(`what is ${ps[0].name}?`, `¿qué es ${ps[0].name}?`)] : []),
					L('what is his strongest skill?', '¿cuál es su punto fuerte?'),
					L('match a job offer', 'analiza una oferta'),
				],
			};
		},
	],
	[
		'techor',
		(n, c) => c.tech.length === 2 && !c.named.length && c.w.length < 9 && X('or|o|vs|versus|prefers?|prefiere').test(n),
		(n, c) => {
			const [a, b] = c.tech.map(t => [t, evidence(t)]).sort((x, y) => y[1].length - x[1].length);
			if (!a[1].length) return null;
			return {
				go: a[1].slice(0, 1),
				terms: [a[0]],
				topic: null,
				step: [L('count', 'contar'), `${a[0]} · ${b[0]}`, `${a[1].length} · ${b[1].length}`],
				tell:
					a[1].length === b[1].length
						? L('A tie, by number of places:', 'Empate, por número de sitios:')
						: L(`He doesn't say which he prefers. ${a[0]} shows up more:`, `No dice cuál prefiere. ${a[0]} aparece más:`),
				rows: [a, b].map(([t, e]) => [
					e.length ? 1 : 0,
					t,
					e.length
						? `${e.length}: ${e
								.slice(0, 3)
								.map(d => d.name)
								.join(', ')}`
						: L('not here', 'no aparece'),
				]),
				next: () => [L(`how long with ${a[0]}?`, `¿cuánto tiempo con ${a[0]}?`), L('what is his strongest skill?', '¿cuál es su punto fuerte?')],
			};
		},
	],
	[
		'favtech',
		(n, c) =>
			!c.named.length &&
			X('favou?rite|preferred|prefers?|favorit[oa]s?|preferid[oa]s?|prefiere').test(n) &&
			X('language|languages|framework|stack|tech\\w*|tool|database|lenguajes?|tecnologias?|herramientas?|base de datos').test(n),
		() => {
			const o = ['Python', 'TypeScript', 'JavaScript', 'React', 'Django', 'PostgreSQL', 'Kotlin', 'PHP', 'Vue']
				.map(t => [t, evidence(t).length])
				.sort((a, b) => b[1] - a[1])
				.slice(0, 4);
			return {
				src: 'cv',
				step: [L('count', 'contar'), L('where each one shows up', 'dónde aparece cada una'), String(o[0][1])],
				tell: L(
					"He doesn't name a favourite, but he calls Django, React, PostgreSQL and Docker his home turf. By number of places:",
					'No nombra una favorita, pero dice que su terreno es Django, React, PostgreSQL y Docker. Por número de sitios:',
				),
				rows: o.map(([t, k]) => [1, t, String(k)]),
				next: () => [L('how long with Python?', '¿cuánto tiempo con Python?'), L('backend or frontend?', '¿backend o frontend?')],
			};
		},
	],
	[
		'njobs',
		(n, c) =>
			X(
				'how many (?:jobs|companies|employers|roles)|cuantos (?:trabajos|empleos|puestos)|cuantas empresas|(?:list|all) (?:of )?(?:his |the )?(?:jobs|companies|experience)|(?:sus|todos los) (?:trabajos|empleos)|what companies|which companies|que empresas|en que empresas|donde ha trabajado|where (?:has|did|does) he work\\w*|work history|employment history|historial|resume his experience|his experience|su experiencia|experiencia laboral',
			).test(n) &&
			!c.named.length &&
			!c.tech.length,
		() => ({
			go: [by.smith],
			step: [L('list', 'listar'), L('jobs', 'trabajos'), '6'],
			tell: L('Six jobs since 2022, five of them as a developer:', 'Seis trabajos desde 2022, cinco como desarrollador:'),
			rows: JOBSBY()
				.filter(d => d.id !== 'reboot')
				.map(d => [1, d.name, `${d.from[0]}${d.to ? (d.to[0] !== d.from[0] ? '–' + d.to[0] : '') : L(' to now', ' a hoy')} · ${human(months(d))}`]),
			next: () => [
				L('what does he do at smith?', '¿qué hace en smith?'),
				L('any gaps?', '¿hay parones?'),
				L('longest job?', '¿el trabajo más largo?'),
			],
		}),
	],
	[
		'firstjob',
		(n, c) =>
			X(
				'first (?:job|role|company|dev\\w* job|developer job|client|gig)|primer (?:trabajo|empleo|puesto|cliente)|(?:last|previous|latest|former|past) (?:job|role|company|employer)|(?:ultimo|anterior) (?:trabajo|empleo|puesto)|trabajo anterior|before (?:smith|programming|coding|development|being a)|antes de (?:smith|programar|ser)',
			).test(n),
		n =>
			X('client|cliente').test(n)
				? { ...intro1(by.gmf) }
				: X('first|primer').test(n)
					? jobPlan(
							by.self,
							L(
								'In my notes, his first job is Clarity AI, in recruiting. As a developer it is this one:',
								'En mis notas, su primer trabajo es Clarity AI, en selección. Como desarrollador es este:',
							),
						)
					: X('before (?:programming|coding|development|being)|antes de (?:programar|ser)').test(n)
						? jobPlan(
								by.clarity,
								L(
									'My notes start in October 2021 with a coding bootcamp. The one job outside development is this:',
									'Mis notas empiezan en octubre de 2021 con un bootcamp. El único trabajo fuera del desarrollo es este:',
								),
							)
						: jobPlan(by.trigo),
	],
	[
		'sectors',
		n => X('sectors?|industr(?:y|ies)|sectores|industrias?|domains?|kind of compan(?:y|ies)|tipo de empresas?').test(n) && !X('open').test(n),
		() => ({
			go: [by.trigo],
			tell: L('Three quite different ones, among others:', 'Tres muy distintos, entre otros:'),
			rows: [
				[1, 'Smith.ai', L('AI agents', 'agentes de IA')],
				[1, 'TRIGO', L('aerospace, defence and rail', 'aeroespacial, defensa y ferroviario')],
				[1, 'Clarity AI', L('tech that measures social and environmental impact', 'tecnología que mide el impacto social y ambiental')],
			],
			next: () => [L('what did he do at trigo?', '¿qué hizo en trigo?')],
		}),
	],
	[
		'senior',
		(n, c) => X('senior|junior|mid ?-?level|semi ?-?senior|seniority|what level|que nivel|staff engineer').test(n) && !c.tech.length,
		(n, c) => late.LEVEL(c),
	],
	[
		'lead',
		(n, c) =>
			X('lead\\w*|led|manage(?:d|s|r)?|managed? people|mentor\\w*|lider\\w*|dirig\\w+|gestion\\w* (?:equipos?|personas?)|jefe|a cargo').test(n) &&
			!c.named.some(PROJ),
		() => ({
			go: [by.smith],
			topic: by.smith,
			src: 'cv',
			tell: L(
				"My notes don't show him managing people. What he has led is a product: at TRIGO he was the only developer, backend and frontend, for 1 year and 4 months. At Smith.ai he takes part in code reviews and works with product, QA and engineering.",
				'En mis notas no aparece que haya gestionado personas. Lo que sí ha llevado es un producto: en TRIGO fue el único desarrollador, backend y frontend, durante 1 año y 4 meses. En Smith.ai participa en las revisiones de código y trabaja con producto, QA e ingeniería.',
			),
			next: () => [L('does he work well in a team?', '¿trabaja bien en equipo?'), L('is he senior?', '¿es senior?')],
		}),
	],
	[
		'team',
		(n, c) =>
			!c.named.length &&
			!thread(n, c) &&
			X(
				'teams?|teamwork|team player|collaborat\\w+|equipos?|en equipo|trabaja solo|alone|on his own|solo|independent\\w*|autonom\\w+|pair programming|agile|scrum|sprints?|metodologias?|code reviews?',
			).test(n),
		() => ({
			go: [by.trigo, by.smith],
			topic: null,
			tell: L('Both ways, and there is a job for each:', 'De las dos formas, y hay un trabajo para cada una:'),
			rows: [
				[1, L('Alone', 'Solo'), L('sole developer at TRIGO, in two-week sprints', 'único desarrollador en TRIGO, con sprints de dos semanas')],
				[
					1,
					L('In a team', 'En equipo'),
					L(
						'Smith.ai, with product, QA and engineering; OXYGEN, with Agile and pair programming',
						'Smith.ai, con producto, QA e ingeniería; OXYGEN, con Agile y programación en pareja',
					),
				],
				[
					1,
					L('With clients', 'Con clientes'),
					L('Nextpyme, next to the CEO; GMF Mediación, twice a week', 'Nextpyme, junto al CEO; GMF Mediación, dos veces por semana'),
				],
			],
			next: () => [L('has he led a team?', '¿ha liderado un equipo?'), L('is he used to remote work?', '¿tiene experiencia en remoto?')],
		}),
	],
	[
		'likeworking',
		n =>
			X(
				'like to work with|what is he like|personality|how is he|como es|caracter|personalidad|soft skills|work ethic|culture|values?|valores|care about|cares about|le importa|le importan|philosophy|filosofia|how does he work|como trabaja|believe',
			).test(n),
		() => ({
			go: [by.about],
			topic: by.about,
			src: 'cv',
			tell: L(
				'My notes are his own words, so read them as that. What he says he cares about:',
				'Mis notas son sus propias palabras, así que tómalas como tal. Lo que dice que le importa:',
			),
			points: [
				L('Code that still makes sense six months later.', 'Código que siga teniendo sentido seis meses después.'),
				L('Getting the foundations right from the start.', 'Hacer bien los cimientos desde el principio.'),
				L(
					'Owning the whole picture, not just his corner: API, frontend and production.',
					'Llevar el conjunto y no solo su parte: API, frontend y producción.',
				),
				L(
					'Reaching for whatever the job needs. New tools have never scared him.',
					'Usar lo que pida el trabajo. Las herramientas nuevas nunca le han asustado.',
				),
			],
			next: () => [L('does he work well in a team?', '¿trabaja bien en equipo?'), L('and his weak points?', '¿y sus puntos débiles?')],
		}),
	],
	/* where he is and what he speaks */
	[
		'clock',
		n => X('what time|que hora|time ?zones?|zona horaria|huso horario|cet|local time').test(n),
		n =>
			/ (us|usa|america|american|americano|eeuu|new york|nueva york|california|est|pst) /.test(n)
				? {
						...clockPlan(),
						tell: L(
							"Seville is 6 hours ahead of New York and 9 ahead of California. Whether he'd shift his hours is one to ask him.",
							'Sevilla va 6 horas por delante de Nueva York y 9 de California. Si movería su horario, mejor pregúntaselo.',
						),
					}
				: clockPlan(),
	],
	[
		'remote',
		(n, c) =>
			!c.named.length &&
			X('remote\\w*|remoto|teletrabaj\\w+|on ?-?site|presencial|hybrid|hibrido|office|oficina|work from home|desde casa').test(n) &&
			!thread(n, c),
		() => ({
			go: [by.smith],
			topic: null,
			step: [L('filter', 'filtrar'), L('remote and on site', 'remoto y presencial'), '6'],
			tell: L('Mostly remote, and he works remotely now:', 'Sobre todo en remoto, y así trabaja ahora:'),
			rows: [
				[1, L('Remote', 'Remoto'), 'Smith.ai, OXYGEN, Clarity AI, ' + L('freelance', 'autónomo')],
				[1, L('On site', 'Presencial'), L('TRIGO and Nextpyme, both in Seville', 'TRIGO y Nextpyme, en Sevilla')],
			],
			next: () => [L('where does he live?', '¿dónde vive?'), L('what time is it there?', '¿qué hora es allí?')],
		}),
	],
	[
		'livesin',
		(n, c) =>
			!c.named.length &&
			X(
				'where (?:is|does|do) (?:he|david) (?:live|based|from|located|come from|now|right now)|where is (?:he|david)|donde (?:vive|esta|reside)|de donde es|based|location|located|ubicacion|localizacion|lives?|vive|from where|city|ciudad|country|pais|seville|sevilla|spain|espana',
			).test(n) &&
			!X('work\\w*|trabaj\\w+').test(n),
		() => ({
			go: [by.about],
			topic: by.about,
			tell: L('He lives in Seville, Spain, and works remotely.', 'Vive en Sevilla y trabaja en remoto.'),
			next: () => [
				L('what time is it there?', '¿qué hora es allí?'),
				L('what languages does he speak?', '¿qué idiomas habla?'),
				L('would he relocate?', '¿se mudaría?'),
			],
		}),
	],
	[
		'speaks',
		(n, c) =>
			(X(
				'(?:speaks?|habla|spoken|hablar) ?(?:english|spanish|ingles|espanol|french|german|languages?)?|idiomas?|(?:his |su |nivel de )(?:english|ingles|spanish|espanol)|english level|level of english|is he fluent|fluent|bilingual|bilingue|foreign languages?',
			).test(n) &&
				!c.named.length) ||
			/^ (?:what |which )?languages? $/.test(n),
		n => ({
			tell:
				/ languages? /.test(n) && !X('speaks?|spoken|foreign').test(n)
					? L(
							'To people: Spanish, his native language, and English at a professional working level. To computers: mostly Python and TypeScript.',
							'Con personas: español, su lengua materna, e inglés a nivel profesional. Con ordenadores: sobre todo Python y TypeScript.',
						)
					: X('french|german|frances|aleman|italian|italiano').test(n)
						? L(
								'My notes only list Spanish, native, and English, professional working level.',
								'En mis notas solo hay español, nativo, e inglés, a nivel profesional.',
							)
						: L(
								'Spanish is his native language, and his English is at a professional working level.',
								'El español es su lengua materna y su inglés es de nivel profesional.',
							),
			src: 'cv',
			next: () => [L('what programming languages?', '¿qué lenguajes de programación?'), L('where does he live?', '¿dónde vive?')],
		}),
	],
	/* his desk */
	[
		'mention',
		(n, c) => !c.named.length && c.w.some(w => MENTION[w]),
		(n, c) => {
			const [t, ...ids] = MENTION[c.w.find(w => MENTION[w])],
				ds = ids.map(i => by[i]);
			return {
				go: ds.slice(0, 1),
				topic: ds[0],
				step: [L('search', 'buscar'), t, String(ds.length)],
				tell: L(`Yes. ${t} comes up in ${list(ds.map(d => d.name))}.`, `Sí. ${t} aparece en ${list(ds.map(d => d.name))}.`),
				next: () => follow(ds[0]),
			};
		},
	],
	[
		'nothis',
		(n, c) => !c.named.length && c.w.some(w => NOTHIS.includes(w)),
		(n, c) => {
			const w = c.w.find(w => NOTHIS.includes(w)),
				W = w[0].toUpperCase() + w.slice(1);
			return {
				step: [L('search', 'buscar'), W, '0'],
				tell: L(`I find no ${W} in his notes.`, `No encuentro ${W} en sus notas.`),
				next: () => [
					L('what is his strongest skill?', '¿cuál es su punto fuerte?'),
					L('what programming languages?', '¿qué lenguajes de programación?'),
				],
			};
		},
	],
	[
		'os',
		(n, c) =>
			!c.named.length &&
			X('mac|macos|windows|linux|operating system|sistema operativo|os|distro|arch|omarchy').test(n) &&
			X('use|uses|usa|utiliza|run|runs|or|o|he|que|what|which').test(n) &&
			!X('plugins?|does it|works? on|funciona').test(n) &&
			!(state.topic && PROJ(state.topic) && c.refers),
		() => ({
			go: [by.rigset],
			topic: null,
			tell: L('Linux, with Omarchy and Hyprland. He builds plugins for it, too.', 'Linux, con Omarchy y Hyprland. También hace plugins para él.'),
			next: () => [L('his Omarchy plugins?', '¿sus plugins de Omarchy?'), L('what editor does he use?', '¿qué editor usa?')],
		}),
	],
	[
		'day',
		(n, c) =>
			!c.named.some(d => d.type === 'project') &&
			X(
				'(?:typical|normal|average|usual) (?:work ?)?day|day to day|daily (?:routine|work|life)|(?:his|a) day (?:look )?like|workflow|how does he (?:code|build|program) (?:now|today|these days)|dia a dia|un dia (?:normal|tipico|cualquiera)|flujo de trabajo|su rutina',
			).test(n),
		() => ({
			go: [by.about],
			topic: by.agentglass,
			src: 'cv',
			tell: L(
				'Several coding agents working at once. He decides what gets built and checks what comes back, all from agentglass, the tool he made for it.',
				'Varios agentes de código trabajando a la vez. Él decide qué se construye y revisa lo que vuelve, todo desde agentglass, la herramienta que hizo para eso.',
			),
			next: () => [L('what can agentglass do?', '¿qué puede hacer agentglass?'), L('what does he do at smith?', '¿qué hace en smith?')],
		}),
	],
	[
		'editor',
		(n, c) =>
			!c.named.some(PROJ) &&
			X(
				'editor|ide|neovim|nvim|vim|vs ?code|vscode|emacs|terminal|dotfiles|setup|workspace|hardware|mouse|raton|headphones|auriculares|monitor|desk|escritorio|que ordenador|what computer',
			).test(n) &&
			!X('agents?|agentes?').test(n),
		(n, c) =>
			X('mouse|raton|headphones|auriculares|monitor|desk|hardware|setup|escritorio').test(n)
				? {
						go: [by.rigset],
						topic: by.rigset,
						src: 'cv',
						tell: L(
							"My notes don't list his desk as such. The devices Rigset supports are a good hint, and the 56-key split keyboard is his.",
							'Mis notas no detallan su mesa. Los dispositivos que soporta Rigset dan una pista, y el teclado partido de 56 teclas es suyo.',
						),
						next: () => [L('which devices?', '¿qué dispositivos?'), L('show the keyboard', 'enseña el teclado')],
					}
				: {
						go: [by.keyboard],
						topic: by.keyboard,
						tell: L(
							'These days, agentglass: it replaced the terminal as his daily driver. Before that it was Neovim, and he says Vim motions have ruined every other editor for him. The system is Linux, with Omarchy and Hyprland.',
							'Hoy, agentglass: ha sustituido a la terminal en su día a día. Antes era Neovim, y dice que los movimientos de Vim le han estropeado cualquier otro editor. El sistema es Linux, con Omarchy y Hyprland.',
						),
						next: () => [L('show the arrows layer', 'enseña la capa de flechas'), L('his Omarchy plugins?', '¿sus plugins de Omarchy?')],
					},
	],
	[
		'usesai',
		(n, c) =>
			!c.named.length &&
			X(
				'(?:use|uses|using|usa|utiliza|trabaja con|work with|opinion on|think of|think about|opina de|piensa de) (?:the |la )?(?:ai|ia|claude|copilot|cursor|chatgpt|agents?|agentes?|llms?)|ai tools?|ai experience|experience with ai|experiencia (?:con|en) (?:ia|ai)|vibe cod\\w+|artificial intelligence|inteligencia artificial',
			).test(n),
		() => ({
			go: [by.smith, by.agentglass],
			topic: by.agentglass,
			step: [L('search', 'buscar'), L('AI agents', 'agentes de IA'), String(evidence('AI agents').length)],
			tell: L(
				'Yes, in two ways. At Smith.ai he integrates AI and LLM technologies into the product. On his own, he builds tools for working with coding agents:',
				'Sí, por dos lados. En Smith.ai integra tecnologías de IA y LLM en el producto. Por su cuenta, hace herramientas para trabajar con agentes de código:',
			),
			chips: ['agentglass', 'swapkin', 'context-diet', 'local-review'].map(i => by[i]),
			next: () => [L('why did he build agentglass?', '¿por qué hizo agentglass?'), L('what does he do at smith?', '¿qué hace en smith?')],
		}),
	],
	[
		'hobby',
		(n, c) =>
			!c.named.length &&
			X(
				'hobb(?:y|ies)|free time|spare time|for fun|outside (?:of )?work|weekends?|tiempo libre|aficiones|aficion|ocio|fines de semana|likes to do|interests?|intereses|le gusta hacer|sports?|deportes?|favou?rite (?:food|film|movie|book|music|song|band|colou?r|team|game)|(?:comida|peli\\w*|libro|musica|cancion|grupo|color|equipo|juego) favorit[oa]',
			).test(n),
		() => ({
			go: [by.about],
			src: 'none',
			topic: null,
			tell: [
				L("My notes stick to work, so I can't list hobbies.", 'Mis notas se quedan en el trabajo, así que no tengo sus aficiones.'),
				L(
					'What he builds on his own: a card game, outdoor routes, home cooking for pets, a music player and a lot of keyboard. Draw your own conclusions.',
					'Lo que construye por su cuenta: un juego de cartas, rutas al aire libre, comida casera para mascotas, un reproductor de música y mucho teclado. Saca tus conclusiones.',
				),
			],
			chips: ['alavera', 'rumio', 'pawcook', 'solfa', 'keyboard'].map(i => by[i]),
			next: () => [L('does he have a dog?', '¿tiene perro?'), askHim()],
		}),
	],
	[
		'class',
		(n, c) =>
			/ (?:while|mientras|during|durante|as a|when he was|de) (?:\w+ )?(?:study\w*|studies|student|estudi\w+|bootcamp|curso) /.test(n) &&
			/ (?:built?|made?|make|projects?|proyectos?|hizo|hacia|programo|construyo|did|do) /.test(n) &&
			!/ (?:why|por que|which|what) (?:bootcamp|curso) /.test(n),
		() => ({
			go: [by[CLASS[0]]],
			step: [L('filter', 'filtrar'), L('projects', 'proyectos'), String(CLASS.length)],
			tell: L('Made while he was studying, and kept apart from the rest:', 'Los hizo mientras estudiaba, y van aparte del resto:'),
			chips: CLASS.map(i => by[i]),
			topic: by[CLASS[0]],
			next: () => [L(`what is ${by[CLASS[0]].name}?`, `¿qué es ${by[CLASS[0]].name}?`), L('which project is best?', '¿cuál es el mejor proyecto?')],
		}),
	],
	[
		'dog',
		(n, c) =>
			X('luna').test(n) ||
			(/ (?:the|that|el|la|ese|esa|del|al) (?:dogs?|puppy|puppies|perros?|perras?|perritos?|perritas?) (?:in the (?:photo|picture|portrait)|de la foto|del retrato)? ?$/.test(
				n,
			) &&
				!(state.topic && PROJ(state.topic))) ||
			(!c.named.length &&
				X('(?:does he|has he|he|tiene|have|own|his|su) (?:have |got |a |un |any )*(?:dogs?|cats?|pets?|perros?|perritos?|gatos?|mascotas?)').test(n)),
		() => ({
			go: [go('#about figure', 'Luna', 'Luna')],
			src: 'none',
			topic: null,
			tell: L(
				'Yes: Luna, the one next to him in the portrait. She has sat through a lot of coding, mostly on his lap.',
				'Sí: Luna, la que sale con él en el retrato. Se ha tragado muchas horas de código, casi siempre en sus piernas.',
			),
			next: () => [L("what's Luna's story?", '¿cuál es la historia de Luna?'), L('who is he?', '¿quién es?')],
		}),
	],
	[
		'fit',
		(n, c) =>
			!c.named.length &&
			X(
				'startups?|scale ?ups?|big company|large company|corporate|enterprise|agency|agencia|empresa grande|multinacional|empresa pequena|small company',
			).test(n),
		() => ({
			go: [by.trigo],
			topic: null,
			tell: L('Fit is for the two of you to judge. What I can show:', 'Si encaja, eso lo decidís vosotros. Lo que puedo enseñar:'),
			rows: [
				[1, L('Small and close', 'Pequeña y cercana'), L('Nextpyme, working with the CEO', 'Nextpyme, trabajando con el CEO')],
				[
					1,
					L('One person, whole product', 'Una persona, todo el producto'),
					L('TRIGO, and every project of his own', 'TRIGO, y todos sus proyectos propios'),
				],
				[1, L('Product team', 'Equipo de producto'), L('Smith.ai, now', 'Smith.ai, ahora')],
			],
			next: () => [L('match a job offer', 'analiza una oferta'), L('does he work well in a team?', '¿trabaja bien en equipo?')],
		}),
	],
	[
		'behave',
		(n, c) =>
			!c.named.length &&
			X(
				'pressure|presion|deadlines?|plazos?|stress\\w*|estres|conflicts?|conflictos?|criticism|criticas|feedback|punctual|puntual|reliable|fiable|honest|motivat\\w+|motiva',
			).test(n),
		() => ({
			src: 'none',
			topic: null,
			tell: [
				NO('beh'),
				L(
					'That one is worth asking in an interview. The closest facts: two-week sprints at TRIGO, and code reviews at Smith.ai.',
					'Esa merece una entrevista. Lo más cercano que tengo: sprints de dos semanas en TRIGO y revisiones de código en Smith.ai.',
				),
			],
			next: () => [askHim(), L('what does he care about?', '¿qué le importa?')],
		}),
	],
	[
		'taste',
		(n, c) =>
			!c.named.length &&
			!c.tech.length &&
			!(state.topic && c.refers) &&
			/ (?:does|did|do|would) (?:he|david) (?:like|love|hate|enjoy|prefer|believe|eat|drink|smoke|watch|read|listen|play) | le (?:gusta|gustan|encanta) | (?:is he|es) (?:an? |una? )?(?:\S+ )?(?:person|persona|funny|gracioso|nice|majo|simpatico|introvert\w*|extrovert\w*|shy|timido) /.test(
				n,
			),
		() => ({ src: 'none', topic: null, tell: NO('taste'), next: () => [L('what are his hobbies?', '¿qué aficiones tiene?'), askHim()] }),
	],
	/* projects as a group */
	[
		'pitch',
		(n, c) =>
			!c.named.some(d => d.type !== 'job' || !X('recruiters?').test(n)) &&
			X(
				'summary|summari[sz]e|resumen|resume(?:lo|melo)?(?= a david| su| lo| todo)|in (?:one|a) (?:line|sentence|minute|nutshell)|en una (?:linea|frase)|elevator pitch|pitch|short version|version corta|quick version|overview|tl ?dr|introduce him|presentamelo|presentame|who (?:is|was) (?:he|david|this|this guy|sirallap)|quien (?:es|eres)|about (?:him|david)|sobre (?:el|david)|hablame de (?:el|david)|cuentame (?:sobre|de) (?:el|david)|tell me about (?:him|david|yourself)|describe him',
			).test(n),
		n =>
			X('one line|a sentence|una linea|una frase|one sentence').test(n)
				? {
						go: [by.about],
						topic: by.about,
						tell: L(
							'A full-stack software engineer in Seville, strongest in Python and Django, who ships his own tools on the side.',
							'Un ingeniero de software full-stack de Sevilla, fuerte en Python y Django, que además lanza sus propias herramientas.',
						),
						next: () => [L('why should I hire him?', '¿por qué contratarle?'), L('which project is best?', '¿cuál es el mejor proyecto?')],
					}
				: {
						go: [by.about],
						topic: by.about,
						tell: say(by.about),
						points: pitch(),
						next: () => [
							L('how did he get into tech?', '¿cómo llegó a la programación?'),
							L('which project is best?', '¿cuál es el mejor proyecto?'),
							askHim(),
						],
					},
	],
	[
		'numbers',
		(n, c) =>
			X('stars?|estrellas|downloads?|descargas|users?|usuarios|followers|seguidores|popular\\w*|traffic|visitas|how many people use').test(n) &&
			!X('how many projects').test(n),
		(n, c) => {
			const d = c.d && PROJ(c.d) ? c.d : null,
				u = d?.code || 'https://github.com/SirAllap';
			return {
				go: d ? [d] : [],
				src: 'none',
				topic: d || state.topic,
				tell: d?.priv
					? L(`${d.name} is private, so there are no public numbers.`, `${d.name} es privado, así que no hay cifras públicas.`)
					: L(
							"I don't carry live numbers, so I won't quote one. GitHub has the current ones.",
							'No llevo cifras en directo, así que no te doy ninguna. En GitHub están las de hoy.',
						),
				gate: d?.priv ? null : [L('open ', 'abrir ') + u.replace('https://', ''), u],
				next: () => (d ? follow(d) : [L('which project is best?', '¿cuál es el mejor proyecto?')]),
			};
		},
	],
	[
		'ambitious',
		(n, c) =>
			!c.named.some(PROJ) &&
			X(
				'ambitious|ambicioso|(?:biggest|largest|hardest|most (?:complex|difficult|challenging|technical)) ?(?:project|one|thing|challenge|app)?|(?:mas|proyecto mas) (?:grande|dificil|complejo|complicado)|challenge|reto|desafio',
			).test(n),
		() => {
			['scale', 'say'].forEach(a => tick1(by.alavera, a));
			return {
				go: [by.alavera],
				topic: by.alavera,
				tell: [
					L(
						'Alavera. “My most ambitious project”, in his words: a live trading card game.',
						'Alavera. «Mi proyecto más ambicioso», dice él: un juego de cartas en directo.',
					),
					T(F.alavera.scale),
				],
				next: () => [
					L('what was the hard part?', '¿qué fue lo difícil?'),
					L('how does it work?', '¿cómo funciona?'),
					L('and its stack?', '¿y su stack?'),
				],
			};
		},
	],
	[
		'best',
		(n, c) =>
			!c.named.some(PROJ) &&
			!c.tech.length &&
			X(
				'best|mejor|impressive|favou?rite|favorito|recommend\\w*|recomiendas?|proud\\w*|orgulloso|most important|mas importante|flagship|star project|proyecto estrella|where (?:do|should) i start|por donde empiezo|coolest|most useful|mas util',
			).test(n) &&
			!X('skill|habilidad|worst').test(n),
		n => {
			tick1(by.agentglass, 'say');
			return {
				go: [by.agentglass, by.alavera],
				topic: by.agentglass,
				step: [L('rank', 'ordenar'), L('his own order', 'su propio orden'), '2'],
				tell: X('useful|util').test(n)
					? L(
							'Going by what he does himself: agentglass. It replaced the terminal as his daily driver.',
							'Por lo que hace él mismo: agentglass. Ha sustituido a la terminal en su día a día.',
						)
					: L(
							'He puts two first: agentglass, the tool he builds everything else from, and Alavera, a live trading card game.',
							'Él pone dos por delante: agentglass, la herramienta con la que construye todo lo demás, y Alavera, un juego de cartas en directo.',
						),
				next: () => [
					L('why did he build agentglass?', '¿por qué hizo agentglass?'),
					L('compare agentglass and alavera', 'compara agentglass y alavera'),
					L('open agentglass', 'abre agentglass'),
				],
			};
		},
	],
	[
		'latest',
		(n, c) =>
			!c.named.length &&
			X(
				'latest|newest|most recent|working on|currently building|nuevo proyecto|mas reciente|ultimo proyecto|en que (?:esta|anda) (?:trabajando|metido)?|en que trabaja ahora|what is he up to|side project now',
			).test(n),
		() => ({
			go: [by.smith, by.agentglass],
			topic: by.agentglass,
			tell: L(
				"At work, Smith.ai. On his own, agentglass comes first: it's the tool he builds everything else from. The newest in public is Rigset, from December 2026.",
				'En el trabajo, Smith.ai. Por su cuenta, primero agentglass: es la herramienta con la que construye lo demás. El más nuevo en público es Rigset, de diciembre de 2026.',
			),
			next: () => [L('what does he do at smith?', '¿qué hace en smith?'), L('what can agentglass do?', '¿qué puede hacer agentglass?')],
		}),
	],
	[
		'worst',
		(n, c) => !c.named.length && X('worst|peor|ugliest|least favou?rite|regrets?|se arrepiente|fail\\w*|fracas\\w+|mistakes?|errores?').test(n),
		() => ({
			src: 'none',
			tell: L(
				"Nobody writes that in their own portfolio, and he hasn't. If you want the humblest ones, the class projects are here too.",
				'Eso nadie lo escribe en su portfolio, y él tampoco. Si buscas lo más humilde, también están los proyectos de clase.',
			),
			next: () => [L('his class projects?', '¿sus proyectos de clase?'), L('and his weak points?', '¿y sus puntos débiles?')],
		}),
	],
	[
		'testing',
		(n, c) => !c.named.length && X('tests?|testing|tdd|unit tests?|e2e|end to end|pruebas|calidad|quality|testea').test(n),
		() => ({
			go: [by.smith, by.alavera],
			topic: null,
			step: [L('search', 'buscar'), 'tests', '4'],
			tell: L('Yes, and it shows up in several places:', 'Sí, y aparece en varios sitios:'),
			rows: [
				[1, 'Smith.ai', L('writes automated tests', 'escribe tests automáticos')],
				[1, 'Alavera', L('226 test suites in CI', '226 baterías de pruebas en CI')],
				[1, 'Rumio', L('backend, web and mobile checked on every pull request', 'backend, web y móvil comprobados en cada pull request')],
				[1, 'OXYGEN', L('end-to-end tests', 'pruebas de extremo a extremo')],
			],
			next: () => [L('does he review code?', '¿revisa código?'), L('and CI/CD?', '¿y CI/CD?')],
		}),
	],
	[
		'security',
		(n, c) => !c.named.length && X('security|secure|seguridad|authentication|auth|privacy|privacidad|gdpr|rgpd').test(n),
		() => ({
			go: [by.alavera],
			topic: null,
			tell: L('What his projects show on security and privacy:', 'Lo que muestran sus proyectos en seguridad y privacidad:'),
			rows: [
				[
					1,
					'Alavera',
					L('two-factor login and tokens kept out of reach of scripts', 'inicio en dos pasos y tokens fuera del alcance de los scripts'),
				],
				[1, 'Vecinal', L('each community sees only its own data', 'cada comunidad ve solo sus datos')],
				[1, 'Fulla', L('collects nothing', 'no recoge nada')],
				[1, 'agentglass', L('everything stays on your machine', 'todo se queda en tu máquina')],
			],
			next: () => [L('how does alavera work?', '¿cómo funciona alavera?'), L('what is fulla?', '¿qué es fulla?')],
		}),
	],
	[
		'role',
		(n, c) =>
			!c.named.length &&
			ROLES.some(r => r[0].test(n)) &&
			(X(
				'is he|es|would he|could he|can he|good|fit|encaja|serviria|valdria|as a|como|or|does he do|does he know|hace|sabe|experience|experiencia|role|puesto|developer|engineer',
			).test(n) ||
				c.w.length < 4) &&
			c.w.length < 16 &&
			!c.tech.filter(t => !['React'].includes(t)).length,
		n => {
			const r = ROLES.filter(r => r[0].test(n));
			if (r.length > 1 && r.some(x => x[2] === 'backend') && r.some(x => x[2] === 'frontend'))
				return {
					go: [by.trigo],
					topic: null,
					tell: L(
						'Both, backend first. He calls himself a backend-focused full-stack developer. At Smith.ai it is both, Django behind and Vue in front; at TRIGO he did the two alone.',
						'Los dos, con el backend por delante. Se define como full-stack con foco en backend. En Smith.ai hace las dos cosas, Django por detrás y Vue por delante; en TRIGO llevaba los dos él solo.',
					),
					next: () => [L('what is his strongest skill?', '¿cuál es su punto fuerte?'), L('what databases?', '¿qué bases de datos?')],
				};
			const x = r[0];
			return {
				step: [L('match', 'cruzar'), L(x[2], x[3]) + ' ↔ ' + L('his work', 'su trabajo'), x[1] ? L('yes', 'sí') : L('partly', 'en parte')],
				go: evidence(x[4][0]).slice(0, 1),
				topic: null,
				tell: L(x[5], x[6]),
				rows: x[4]
					.filter(t => evidence(t).length)
					.map(t => [
						1,
						t,
						evidence(t)
							.slice(0, 3)
							.map(d => d.name)
							.join(', '),
					]),
				next: () => [
					L('match a job offer', 'analiza una oferta'),
					x[1] ? L('and his weak points?', '¿y sus puntos débiles?') : L('what is his strongest skill?', '¿cuál es su punto fuerte?'),
				],
			};
		},
	],
	[
		'cat',
		(n, c) =>
			!c.named.length &&
			CATS.some(x => x[2].test(n)) &&
			!(
				c.tech.length &&
				X('tech|has he used|does he use|ha usado|usa|with').test(n) &&
				!X('databases?|bases? de datos|devops|cloud|frameworks?|languages?|lenguajes?|movil|mobile').test(n)
			),
		n => catPlan(CATS.find(x => x[2].test(n))),
	],
	[
		'workedat',
		(n, c) =>
			!c.named.length &&
			(!c.tech.length || / (?:at|en|for|para) (?:amazon|github|vercel|google) /.test(n)) &&
			/ (?:works?|worked|working|been|trabajo|trabajado|trabajaba|trabaja) (?:at|for|en|para) (?!a |an |the |un |una |el |la |home|casa|remot|equipo|team|smith|what|que|this|his|years?|anos)([a-z][a-z0-9.]{2,})/.test(
				n,
			),
		(n, c) => {
			const w = n.match(/ (?:at|for|en|para) ([a-z][a-z0-9.]+)/)[1],
				W = c.text.match(new RegExp(w.replace(/\./g, '\\.'), 'i'))?.[0] || w;
			return {
				go: [by.smith],
				step: [L('check', 'comprobar'), W[0].toUpperCase() + W.slice(1), '0'],
				tell: L(
					`${W[0].toUpperCase() + W.slice(1)} isn't in his timeline. These are:`,
					`${W[0].toUpperCase() + W.slice(1)} no está en su cronología. Estos sí:`,
				),
				chips: JOBSBY().filter(d => d.id !== 'reboot'),
				next: () => [L('longest job?', '¿el trabajo más largo?'), L('any gaps?', '¿hay parones?')],
			};
		},
	],
	[
		'offtopic',
		(n, c) =>
			!c.named.length &&
			!/ (he|his|him|david|su|sus) /.test(n) &&
			(X(
				'weather|tiempo hace|news|noticias|capital of|capital de|president|presidente|recipe for|receta de|translate this|write (?:me )?(?:a|some|an) (?:poem|essay|code|function|story|script)|escribe(?:me)? (?:un|una|codigo)|homework|deberes|stock|bitcoin|crypto|football|futbol|meaning of life|sentido de la vida|solve|resuelve',
			).test(n) ||
				/^ (?:what is |cuanto es |cuanto son )?\d+ ?[+*x/-] ?\d+ $/.test(n)),
		n => ({
			tell: / (life|vida) /.test(n)
				? L('42, they say. My notes only cover David.', '42, dicen. Mis notas solo cubren a David.')
				: vary(
						'off',
						L("Not my field. I only know David's work, but I know it well.", 'No es lo mío. Solo sé del trabajo de David, pero de eso sé bastante.'),
						L(
							'Out of my range. Ask me about his jobs, his projects or his keyboard.',
							'Se me escapa. Pregúntame por sus trabajos, sus proyectos o su teclado.',
						),
					),
			next: () => [L('surprise me', 'sorpréndeme'), L('what can you do?', '¿qué puedes hacer?')],
		}),
	],
	[
		'lang?',
		(n, c) =>
			!c.named.length &&
			!c.tech.length &&
			[
				/ (bonjour|salut|est|quel|quelle|avec|travaille|ou|il|qui|merci|pourquoi|francais) /g,
				/ (hallo|ist|was|wie|arbeitet|wer|und|deutsch|warum|danke|wo) /g,
				/ (ciao|cosa|lavora|dove|perche|chi|italiano|grazie|buongiorno) /g,
				/ (ola|voce|trabalha|onde|ele|nao|obrigado|portugues|quem) /g,
			].some(r => (n.replace(/ /g, '  ').match(r) || []).length > 1 || /^ (bonjour|salut|hallo|ciao|buongiorno|ola) $/.test(n)),
		() => ({ tell: 'I only speak English and Spanish. Solo hablo español e inglés.', next: () => ['who is he?', '¿quién es?'] }),
	],
	[
		'mash',
		(n, c) =>
			(c.w.length < 4 &&
				!c.named.length &&
				!c.tech.length &&
				c.w.every(
					w =>
						w.length > 3 &&
						!KNOWN.has(w) &&
						!known(w) &&
						(/[bcdfghjklmnpqrstvwxz]{5,}/.test(w) || /^(.{1,3})\1{2,}$/.test(w) || /asdf|qwer|zxcv|hjkl/.test(w)),
				)) ||
			/^[^a-z0-9áéíóúñ]+$/i.test(c.text),
		(n, c) => ({
			trick: 'wink',
			tell:
				/^[^a-z0-9]*$/i.test(c.text) && /\p{Extended_Pictographic}/u.test(c.text)
					? L('Same to you. Now, a question?', 'Igualmente. ¿Y una pregunta?')
					: L(
							"That's a key mash, and on his keyboard it would have opened three layers. Try a question.",
							'Eso es aporrear el teclado, y en el suyo habría abierto tres capas. Prueba con una pregunta.',
						),
			next: () => [L('show the keyboard', 'enseña el teclado'), L('what can you do?', '¿qué puedes hacer?')],
		}),
	],
];
I.forEach(([, t, f]) =>
	(t + ' ' + f).match(/X\('[^']*'/g)?.forEach(s =>
		s
			.slice(3, -1)
			.match(/[a-z]{3,}/g)
			?.forEach(w => KNOWN.add(w)),
	),
);
const pitch = () => [
	L(
		'Now: Software Engineer at Smith.ai, full-stack, with Python, Django, TypeScript and Vue.',
		'Ahora: Software Engineer en Smith.ai, full-stack, con Python, Django, TypeScript y Vue.',
	),
	L('Before: sole developer at TRIGO, with Django and React.', 'Antes: único desarrollador en TRIGO, con Django y React.'),
	L(
		'On his own: agentglass, one window for every coding agent, and Alavera, a live card game.',
		'Por su cuenta: agentglass, una ventana para todos los agentes, y Alavera, un juego de cartas en directo.',
	),
	L('In Seville, working remotely, in Spanish and English.', 'En Sevilla, en remoto, en español e inglés.'),
];
const clockPlan = () => ({
	step: [L('read', 'leer'), 'Europe/Madrid'],
	tell: L(
		`It's ${new Date().toLocaleTimeString('en-GB', { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit' })} in Seville. He is on Central European Time.`,
		`En Sevilla son las ${new Date().toLocaleTimeString('es-ES', { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit' })}. Está en el horario de Europa central.`,
	),
	next: () => [L('is he used to remote work?', '¿tiene experiencia en remoto?'), askHim()],
});
