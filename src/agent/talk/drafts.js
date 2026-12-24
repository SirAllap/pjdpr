import { L } from '../language/language.js';
import { BOT } from '../../mascot/mascot.js';
import { state } from '../state.js';

/* the draft for LinkedIn or email, asked for again: shorter, warmer, the other language */
let draftNow = null;
export const DRAFT = (c, text) => {
	const q =
			' ' +
			c.n
				.replace(/[^a-z0-9ñ ]/g, ' ')
				.replace(/ +/g, ' ')
				.trim() +
			' ',
		k = q.trim().split(' ').length,
		X = r => r.test(q),
		on = draftNow || /^(?:Fill in the brackets|Rellena los corchetes)/.test(state.lastSay);
	if (!on || k > 7) {
		draftNow = null;
		return null;
	}
	const o = draftNow || { es: state.es, n: 0, s: 0 },
		sh = X(/ (?:shorter|short|brief|corto|mas corto|corta|mas corta|breve|resumido|reduce|cut|recorta) /),
		sp = X(/ (?:spanish|espanol|castellano) /),
		en = X(/ (?:english|ingles) /),
		ot = X(/ (?:another|other|again|otro|otra|different|distinto|warmer|friendlier|cercano|formal|informal|funny|gracioso|simpatico) /);
	if (!sh && !sp && !en && !ot) {
		draftNow = null;
		return null;
	}
	if (sp || en) {
		o.es = sp;
		state.es = sp;
		BOT.lang(sp);
	}
	if (sh) o.s = 1;
	if (ot) o.n++;
	draftNow = o;
	const E = [
			[
				'Hi David, I went through your page and stopped at [project]. We’re building [what] and I’d like to hear how you’d approach it. [your name]',
				'Hi David, your agent let me in. I liked [project], and I have one question about it: [question]. [your name]',
			],
			[
				'Hi David, I liked [project]. I’m working on [what]. Up for a short chat, no strings? [your name]',
				'Hi David, [project] made me write. One question: [question]? [your name]',
			],
		],
		Z = [
			[
				'Hola, David: he estado mirando tu página y me he parado en [proyecto]. Estamos construyendo [qué] y me gustaría saber cómo lo enfocarías tú. Sin prisa, sé que no buscas trabajo. [tu nombre]',
				'Hola, David: me ha abierto tu agente. Me ha gustado [proyecto] y tengo una pregunta: [pregunta]. [tu nombre]',
			],
			[
				'Hola, David: me ha gustado [proyecto]. Yo estoy con [qué]. ¿Te apetece hablar un rato, sin compromiso? [tu nombre]',
				'Hola, David: te escribo por [proyecto]. Una pregunta: ¿[pregunta]? [tu nombre]',
			],
		];
	const b = (o.es ? Z : E)[o.s][o.n % 2];
	return {
		k: 'inv25',
		keep: 1,
		topic: undefined,
		src: 'none',
		tell: [L(o.s ? 'Shorter:' : 'Another one:', o.s ? 'Más corto:' : 'Otra versión:'), b],
		copy: b,
		next: () => [L('another one', 'otra versión'), o.es ? 'en inglés' : 'in Spanish', ...(o.s ? [] : [L('shorter', 'más corto')])],
	};
};
