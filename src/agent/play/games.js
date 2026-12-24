import { norm } from '../knowledge/projects.js';
import { L, list } from '../language/language.js';
import { close, open } from '../pane/answer.js';
import { wait } from '../pane/session.js';
import { VANISH } from './blind-spot.js';
import { DUCKS, DUCKW, hashQ, voted } from './duck.js';
import { GUESS } from './guess-the-project.js';
import { SECRET } from './moving-text.js';
import { RANSOM } from './ransom-note.js';
import { calm } from '../../page/dom.js';

const GAMES = c => {
	const t = c.text.trim(),
		q =
			' ' +
			norm(t)
				.replace(/[^a-z0-9ñ ]/g, ' ')
				.replace(/ +/g, ' ')
				.trim() +
			' ';
	const m =
		/^\W*(?:(?:write|make|send|do|create|escribe|escribeme|haz|hazme|crea)\s+(?:me\s+)?)?(?:a\s+|una\s+)?(?:ransom note|nota de rescate|nota de secuestro)\b[\s:,-]*(?:(?:that says|saying|which says|que diga|que ponga|diciendo|for|para)\b[\s:]*)?([\s\S]*)$/i.exec(
			t,
		);
	const h = /^\W*(?:hide|esconde|oculta)(?:\s+(?:this|esto|the words?|the message|el mensaje|las palabras))?\s*[:,]\s*([\s\S]+)$/i.exec(t);
	if (h) {
		const w = h[1]
			.replace(/["“”«»]/g, '')
			.replace(/\s+/g, ' ')
			.trim();
		if ([...w].length > 36)
			return {
				k: 'hidelong',
				keep: 1,
				topic: undefined,
				src: 'none',
				tell: L('Shorter: up to 36 letters, or the grain is too small to read.', 'Más corto: hasta 36 letras, o el grano no da para leerlo.'),
				next: () => [L('hide: let’s talk', 'esconde: hablamos')],
			};
		return {
			k: 'hide',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L('Hidden. Show it to someone and ask them for a screenshot.', 'Escondido. Enséñaselo a alguien y pídele una captura.'),
			act: R => SECRET(R, w),
			next: () => [L('can you disappear?', '¿puedes desaparecer?')],
		};
	}
	if (
		c.w.length < 10 &&
		/ (?:tell me a secret|a secret|have a secret|any secrets|secret message|cuentame un secreto|un secreto|algun secreto|mensaje secreto) /.test(q) &&
		!/ (?:his|david|su|keep|guarda\w*|trade|key|api) /.test(q)
	)
		return {
			k: 'secret',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L('Read this, then take a screenshot of it. Go on.', 'Lee esto y luego hazle una captura. Venga.'),
			act: R => SECRET(R, L('call David', 'llama a David')),
			end: null,
			next: () => [L('hide: see you at six', 'esconde: nos vemos a las seis'), L('can you disappear?', '¿puedes desaparecer?')],
		};
	if (
		c.w.length < 8 &&
		/ (?:disappear|vanish|desaparece\w*|hazte invisible|become invisible|go invisible|desaparecer|blind spot|punto ciego) /.test(q) &&
		c.named.length === 0 &&
		!/ (?:arrows?|flechas?|text|texto|page|pagina|web|he|david|him) /.test(q)
	)
		return {
			k: 'vanish',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L('Yes, and I don’t even move. You need one eye covered.', 'Sí, y sin moverme. Necesitas taparte un ojo.'),
			act: async () => {
				setTimeout(VANISH, calm.matches ? 0 : 1100);
			},
			next: () => [L('tell me a secret', 'cuéntame un secreto'), L('who is he?', '¿quién es?')],
		};
	if (m) {
		const w = m[1]
			.replace(/["“”«»]/g, '')
			.replace(/\s+/g, ' ')
			.trim();
		if (!w)
			return {
				k: 'note0',
				keep: 1,
				topic: undefined,
				src: 'none',
				tell: L(
					'Give me the words and I cut them out of his covers. Up to 60 letters, like this:',
					'Dame el texto y lo recorto de sus portadas. Hasta 60 letras, por ejemplo:',
				),
				next: () => [
					L('ransom note: call David', 'nota de rescate: llama a David'),
					L('ransom note: bring snacks', 'nota de rescate: trae la merienda'),
				],
			};
		if ([...w].length > 60)
			return {
				k: 'notelong',
				keep: 1,
				topic: undefined,
				src: 'none',
				tell: L(
					`That's ${[...w].length} letters and I have one pair of scissors. Keep it under 60.`,
					`Son ${[...w].length} letras y tengo unas tijeras. Que no pase de 60.`,
				),
				next: () => [L('ransom note: call David', 'nota de rescate: llama a David')],
			};
		return {
			k: 'note',
			keep: 1,
			topic: undefined,
			src: 'none',
			step: [L('cut', 'recortar'), L('his covers', 'sus portadas'), String([...w.replace(/ /g, '')].length)],
			act: R => RANSOM(R, w),
			next: () => [L('guess my project', 'adivina mi proyecto'), L('who is he?', '¿quién es?')],
		};
	}
	if (
		c.w.length < 14 &&
		(/ (?:guess who|guess my project|guess the project|guess which project|adivina (?:mi|el|que|cual|en que) ?(?:proyecto)?|quien es quien|read my mind|leeme la mente|lee mi mente) /.test(
			q,
		) ||
			(/ (?:think|thinking|thought|pienso|pensando|pensado) /.test(q) &&
				/ (?:project|proyecto) /.test(q) &&
				/ (?:guess|adivina\w*|which|cual) /.test(q)))
	)
		return {
			k: 'guess',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L('Think of one of these nine. Don’t tell me which.', 'Piensa en uno de estos nueve. No me digas cuál.'),
			act: R => GUESS(R),
		};
	return null;
};
export const PLAY = c => {
	{
		const g = GAMES(c);
		if (g) return g;
	}
	const q =
			' ' +
			norm(c.text)
				.replace(/[^a-z0-9ñ ]/g, ' ')
				.replace(/ +/g, ' ')
				.trim() +
			' ',
		k = c.w.length,
		none = !c.named.length;
	if (DUCK.on) {
		if (
			/ (?:got it|oh|ohh|aha|solved|fixed|i know|found it|figured it out|exit|quit|stop|bye|enough|thanks|thank you|ya lo tengo|ya esta|ya se|resuelto|arreglado|lo encontre|salir|para|adios|basta|gracias|ajá|vale ya) /.test(
				q,
			) &&
			k < 9
		) {
			DUCK.quack();
			setTimeout(() => DUCK.set(false), 700);
			return {
				k: 'duckout',
				keep: 1,
				topic: undefined,
				tell: L('Quack. You did that, I only listened.', 'Cuac. Lo has resuelto tú, yo solo escuchaba.'),
				next: () => [L('who is he?', '¿quién es?'), L('match a job offer', 'analiza una oferta')],
			};
		}
		if (
			(!none && k < 12) ||
			(/ (?:he|him|his|david) /.test(q) && /\?|^ (?:who|what|where|why|how|is|does|has|can) /.test(q)) ||
			/^ (?:quien es|por que contratarle|analiza una oferta|match a job offer|give me the tour|hazme un tour) /.test(q)
		) {
			DUCK.set(false);
			return null;
		}
		const w = DUCKW.find(x => x[0].test(q) && DUCK.last !== x),
			d = w || DUCKS[DUCK.i++ % DUCKS.length];
		DUCK.last = w;
		DUCK.quack();
		return { k: 'duck', keep: 1, topic: undefined, tell: w ? L(w[1], w[2]) : L(d[0], d[1]), next: () => [L('oh, got it', 'ah, ya lo tengo')] };
	}
	if (
		k < 12 &&
		/ (?:rubber duck\w*|rubberduck|duck mode|patito de goma|pato de goma|modo pato|help me debug|debug with me|ayudame a depurar|i have a bug|tengo un bug|my code does not work|no me funciona el codigo) /.test(
			q,
		)
	) {
		DUCK.set(true);
		DUCK.i = 0;
		return {
			k: 'duckin',
			keep: 1,
			topic: undefined,
			tell: L(
				"Quack. I don't know the answer and I never will: that's the point. Tell me the bug, one sentence at a time.",
				'Cuac. No sé la respuesta ni la voy a saber, y esa es la gracia. Cuéntame el bug, frase a frase.',
			),
			next: () => [L('it works on my machine', 'en mi máquina funciona'), L('stop', 'para')],
		};
	}
	if (k < 9 && / (?:flip|toss|throw|tira\w*|lanza\w*|echa\w*) (?:a |the |una |la |me una )?(?:coin|moneda) | heads or tails | cara o cruz /.test(q)) {
		const h = crypto.getRandomValues(new Uint8Array(1))[0] & 1;
		COIN(h);
		return {
			k: 'coin',
			keep: 1,
			topic: undefined,
			tell: h ? L('Heads. You can see my face.', 'Cara. La mía, ya la ves.') : L("Tails. That's the back of me.", 'Cruz. Esa es mi espalda.'),
			next: () => [L('flip a coin', 'tira una moneda'), L('should we order pizza?', '¿pedimos pizza?')],
		};
	}
	const ex =
		/ (?:vote|votes|votad|votar|vota|votacion|ask the letters|pregunta a las letras|preguntale a las letras|what do the letters think|que opinan las letras) /.test(
			q,
		);
	if (ex && k < 4)
		return {
			k: 'vote0',
			keep: 1,
			topic: undefined,
			tell: L(
				'The letters vote on anything with a yes or a no. Not on people, and not on anything serious. Try one:',
				'Las letras votan cualquier cosa de sí o no. Nada de personas ni de temas serios. Prueba:',
			),
			next: () => [L('should we order pizza?', '¿pedimos pizza?'), L('should I go to bed?', '¿me voy a la cama?')],
		};
	if (
		k < 16 &&
		none &&
		!c.tech.length &&
		(ex ||
			/^ (?:y |and |so |ok )?(?:should (?:i|we)|shall (?:i|we)|will (?:i|it|we)|am i going to|deberia|deberiamos|debo|debemos|hago|pido|pedimos|me compro|nos vamos|me voy|voy|salgo|salimos|abro|abrimos|quedamos) /.test(
				q,
			))
	) {
		if (
			/ (?:die|dead|kill\w*|suicid\w*|hurt|cancer|sick|ill|doctor|medicine|pills?|pregnan\w*|abort\w*|divorc\w*|depress\w*|drugs?|gun|police|lawsuit|sue|election|trump|president|god|war|morir\w*|matar\w*|muert\w*|enferm\w*|medico|pastillas|embaraz\w*|divorci\w*|depri\w*|drogas|guerra|dios|elecciones|denunci\w*|bet|gamble|invest\w*|crypto|apost\w*|invertir|bitcoin) /.test(
				q,
			)
		)
			return {
				k: 'novote',
				keep: 1,
				topic: undefined,
				tell: L(
					'The letters abstain. That one deserves a person, not a typeface.',
					'Las letras se abstienen. Eso merece una persona, no una tipografía.',
				),
				next: () => [L('who is he?', '¿quién es?')],
			};
		const him = / (?:he|him|david|hire|hiring|interview|contrat\w*|entrevist\w*|le|call|email|contact\w*|llam\w*|escrib\w*) /.test(q);
		if (him && !ex) return null;
		if (!ex && / (?:worry|care|know|look|start|read|ask|see|click|learn|expect|preocupar\w*|saber|mirar|empezar|leer|preguntar\w*|aprender) /.test(q))
			return null;
		const h = hashQ(q),
			v = him ? [2, 2, 2] : [(h >> 3) & 1, (h >> 9) & 1, (h >> 14) & 1],
			y = v[0] + v[1] + v[2],
			again = voted.has(q);
		voted.add(q);
		const show = async () => {
			close();
			scrollTo({ top: 0, behavior: calm.matches ? 'instant' : 'smooth' });
			await wait(calm.matches ? 0 : 620);
			window.VOTE = { v, t: null };
			await wait(calm.matches ? 0 : him ? 1500 : 3500);
			open();
		};
		const N = ['D', 'P', 'R'],
			who = (x, j) => list(N.filter((_, i) => v[i] === x));
		const say = him
			? L(
					"All three turned the light away. Conflict of interest: they're his initials.",
					'Las tres han apartado la luz. Conflicto de intereses: son sus iniciales.',
				)
			: y === 3
				? L('Yes. All three lit up.', 'Sí. Se han encendido las tres.')
				: y === 0
					? L("No. All three melted. I'd listen.", 'No. Se han derretido las tres. Yo haría caso.')
					: y === 2
						? L(`Yes, two to one. ${who(0)} is not happy about it.`, `Sí, dos a una. ${who(0)} no está conforme.`)
						: L(`No, two to one. ${who(1)} was on your side.`, `No, dos a una. ${who(1)} estaba de tu parte.`);
		return {
			k: 'vote',
			keep: 1,
			topic: undefined,
			step: [L('vote', 'votar'), 'D, P, R', him ? '0' : `${y}/3`],
			act: async R => {
				await show();
				R.tell(
					(again ? L('We already voted on that. Same result: ', 'Eso ya se votó. Mismo resultado: ') : '') +
						(again ? say[0].toLowerCase() + say.slice(1) : say),
				);
			},
			next: () => [L('should I go to bed?', '¿me voy a la cama?'), L('flip a coin', 'tira una moneda'), L('who is he?', '¿quién es?')],
		};
	}
	return null;
};
