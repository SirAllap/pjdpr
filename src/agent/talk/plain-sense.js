import { norm } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { vary } from '../memory.js';
import { DESERVE, FITS } from '../phrases/general-answers.js';
import { CH } from '../phrases/small-talk.js';
import { CHITS, CHPLAN } from './closest.js';
import { NO_ANSWER, isQuestion } from './no-answer.js';
import { late } from '../late.js';
import { state } from '../state.js';

/* ---- the long way round: when a short, everyday sentence has no word of his world in it, a keyword match is a guess ---- */
const HIS_WORLD =
	/ (?:work\w*|job\w*|trabaj\w*|curr\w+|empleo\w*|puesto\w*|empresa\w*|compan\w+|cv|resume|curriculum|hir\w+|contrat\w+|fich\w+|recruit\w*|reclut\w*|interview\w*|entrevist\w*|offer\w*|oferta\w*|salar\w+|sueldo\w*|cobra\w*|pay|paid|rate|tarifa\w*|freelance\w*|autonom\w+|senior\w*|junior\w*|mid|experien\w+|years|anos|career|carrera|role\w*|rol\w*|team\w*|equipo\w*|lead\w*|lider\w*|manage\w*|jefe\w*|boss|colleague\w*|companer\w+|client\w*|customer\w*|remot\w+|office|oficina|reloca\w*|mud\w+|visa|notice|preaviso|available|disponib\w+|start|empez\w+|empiez\w+|contact\w*|email|mail|correo|linkedin|github|repo\w*|code\w*|codigo\w*|coding|program\w+|develop\w*|desarroll\w+|engineer\w*|ingenier\w+|software|web\w*|page|pagina\w*|site|portfolio|app\w*|project\w*|proyecto\w*|tool\w*|herramienta\w*|build|built|builds|construy\w+|made|make\w*|hizo|hecho|stack|tech\w*|tecnolog\w+|language\w*|idioma\w*|lenguaje\w*|english|ingles|spanish|espanol|french|frances|german|aleman|test\w*|deploy\w*|despl\w+|bug\w*|debug\w*|review\w*|revis\w+|agent\w*|agente\w*|ofrec\w+|doble|double|sirve|seria|cubo|cube|ojos|eyes|deadline\w*|plazo\w*|slow|lent[oa]s?|chat|call|guardia\w*|css|funciona\w*|works|dentro|inside|cover|ai|ia|llm\w*|gpt|chatgpt|claude|model\w*|modelo\w*|prompt\w*|token\w*|data\w*|datos|sql|cloud|nube|server\w*|servidor\w*|api\w*|front\w*|back\w*|fullstack|full|keyboard\w*|teclad\w*|key\w*|tecla\w*|layer\w*|capa\w*|vim|linux|omarchy|mac|windows|android|iphone|movil|phone|ordenador|computer|laptop|licen\w+|open|source|abierto|gratis|free|cost\w*|cuest\w*|price|precio|study|studi\w*|estudi\w+|bootcamp\w*|degree|titul\w+|universi\w+|certif\w+|learn\w*|aprend\w+|strength\w*|weak\w*|punto\w*|debil\w*|fuerte\w*|best|mejor\w*|worst|peor\w*|proud|orgullos\w+|difficult\w*|dificil\w*|hard\w*|challenge\w*|reto\w*|problem\w*|fail\w*|fall\w+|fracas\w+|mistake\w*|error\w*|gap\w*|paron\w*|hueco\w*|leave|left|dejo|quit|why|sevill\w*|seville|spain|espana|live|lives|vive|based|time|hora\w*|zone|huso|photo|foto\w*|portrait|retrato|tour|game\w*|juego\w*|juega\w*|jugar|play\w*|card\w*|carta\w*|board|tablero|music\w*|song\w*|cancion\w*|video\w*|color\w*|colour\w*|theme|tema|dark|light|oscur\w+|clar\w+|joke\w*|chiste\w*|surprise|sorprend\w+|secret\w*|secreto\w*|flip|voltereta\w*|dance|baila\w*|draw|dibuj\w+|haiku|poem\w*|poema\w*|commit\w*|privacy|privac\w+|cookie\w*|track\w*|rastre\w+|secur\w+|segur\w+|cyber\w*|ciber\w+|meeting\w*|reunion\w*|hobb\w+|aficion\w*|weather|tiempo|vacation\w*|download|descarg\w+|print|imprim\w+|pdf|summary|resum\w+|compare|compar\w+|match|encaj\w+|fit|reference\w*|referencia\w*|value\w*|valor\w*|product\w*|producto\w*|design\w*|disen\w+|startup\w*|clarity|oxygen|smith|trigo|nextpyme|reboot|agentglass|alavera|vecinal|rumio|rigset|fulla|solfa|swapkin|pawcook) /;
const isCasual = (c, text) =>
	!c.named.length &&
	!c.tech.length &&
	!/\d/.test(text) &&
	c.n.trim().split(/\s+/).length <= 9 &&
	!HIS_WORLD.test(
		' ' +
			norm(text)
				.replace(/[’']/g, ' ')
				.replace(/[^a-z0-9ñ ]/g, ' ')
				.replace(/ +/g, ' ')
				.trim() +
			' ',
	);
/* drawers that answer with the note that looks most alike. Fine for work, a lottery for small talk */
const LOOSE = /^(?:b\d+|rnd|vote|salary|edu|money|\w+\.(?:why|who|hard|how|what|for|like|best|next))$/;
const STEP_BACK = (c, text) => {
	if (/ (?:tu|eres|tienes|te|ti|you|your|youre) /.test(' ' + norm(text).replace(/[^a-z0-9ñ ]/g, ' ') + ' ')) {
		state.sofaWho = 'bot';
		state.sofaAt = state.sofaTurn;
	}
	const w = state.sofaWho,
		fresh = state.sofaTurn - state.sofaAt < 4;
	state.sofaAt = state.sofaTurn;
	const e = {
			bot: [
				'About me there isn’t much more to tell: I blink, I look things up and I get dragged around.',
				'You’ve run past the end of my autobiography. It was short.',
				'That one I can’t answer, and I’d only be making it up.',
			],
			luna: ['That about Luna isn’t in my notes, and I don’t make things up about her. She’d find out.', 'On that, Luna has made no statement.'],
			he: [
				'He hasn’t told me that, and I won’t make it up.',
				'That isn’t in my notes. You’d have to ask him.',
				'I don’t have that one. I know his work, his projects and his dog.',
			],
		},
		s = {
			bot: [
				'De mí no hay mucho más que contar: parpadeo, busco cosas y me arrastran.',
				'Se me ha acabado la autobiografía. Era corta.',
				'Esa no te la sé contestar, y sería inventármela.',
			],
			luna: ['Eso de Luna no está en mis notas, y de ella no me invento nada. Se entera.', 'Sobre eso, Luna no ha hecho declaraciones.'],
			he: [
				'Eso no me lo ha contado, y no me lo voy a inventar.',
				'No está en mis notas. Habría que preguntárselo a él.',
				'Esa no la tengo. Sé de su trabajo, de sus proyectos y de su perra.',
			],
		};
	const who = fresh && e[w] ? w : 'he',
		ask =
			/\?|^\W*(?:que|qué|quien|quién|como|cómo|cuando|cuándo|donde|dónde|cual|cuál|cuant[oa]s?|cuánt[oa]s?|por que|es|tiene|le|se|what|who|how|when|where|which|why|is|does|do|did|has|can|would|will)\b/i.test(
				text,
			);
	const t = ask
		? vary('h26' + who, ...e[who].map((x, i) => L(x, s[who][i])))
		: vary(
				'h26x',
				L('I’m not sure what to do with that. Here’s what I’m good at:', 'No sé muy bien qué hacer con eso. Lo mío va más por aquí:'),
				L('You’ve lost me there. Try one of these:', 'Ahí me has perdido. Prueba con una de estas:'),
			);
	return {
		k: 'h26',
		keep: 1,
		topic: undefined,
		src: 'none',
		tell: t,
		next: () =>
			who === 'luna' && ask
				? [L('tell me more about Luna', 'cuéntame más de Luna'), L('who is he?', '¿quién es?')]
				: [L('what does he do?', '¿a qué se dedica?'), L('who is Luna?', '¿quién es Luna?'), L('surprise me', 'sorpréndeme')],
	};
};
/* words that say plainly which answer is wanted, however far the rest of the sentence is from my examples */
const PLAINLY =
	/ (?:speciali\w*|especiali\w*|a?ch[ei]+v\w*|logros?|awards?|premios?|blog|talks|charlas|conferenc\w*|describe|describ\w*|contar|cuentame|sabe hacer|mentor\w*|remember|recuerdas|acuerdas|real|smart|cv|q tal|que tal|nobody|nadie|alone|solo|desde cuando|asked|pregunte|hobb\w*|aficion\w*|fun|weakness\w*|strengths?|fuertes?|debil\w*|help|ayuda|what can i do|que puedo hacer|something|algo que|quien es|who is|whos) /;
/* a sentence about these is about his work, even without a question mark */
const ABOUT_WORK =
	/ (?:mac|windows|linux|espana|spain|legal\w*|junior|senior|mid|proyectos?|projects?|chat|slow|lento|trabaja|works|cv|recom\w+|remot\w+|horario|sueldo|salary|visa|papeles) /;
const ABOUT_LUNA = /^(?:dog|lunaq|lunaop)$/;
const DRAWER =
		/^(?:b\d+|career|pickelse|rude|reply|sure|r18-age|lunaq|dog|latest|salary|gaps|edu|looks|here|best|worst|weak|smith\.\w+|livesin|contact|firstjob|area|list|users|taste|private|source|limits|role|age|team|lead|cost|small|enough|whose|testing|security|day)$/,
	IS_ORDER =
		/^ (?:(?:please|por favor|ok|vale|y|and|venga|a ver|now|ahora|oye|hey|bueno|pues) )*(?:tell|show|open|give|compare|explain|list|take|make|put|turn|switch|draw|write|send|play|find|say|go|let|convince|sell|impress|surprise|describe|summari\w*|dime|cuentame|cuenta|ensename|ensena|muestra\w*|abre|dame|compara\w*|explica\w*|lista|lleva\w*|pon\w*|quita\w*|cambia\w*|dibuja\w*|escribe\w*|envia\w*|manda\w*|busca\w*|haz\w*|vende\w*|sorprende\w*|resume\w*|describe\w*|hablame|baja|sube|vuelve|repite|flip|hide|esconde|the|el|la) /,
	ON_THE_JOB =
		/ (?:mac|windows|linux|espana|spain|legal\w*|junior|senior|mid|proyectos?|projects?|chat|slow|lento|cv|curriculum|resume|recom\w+|remot\w+|horario|sueldo|salary|visa|papeles|hir\w+|recruit\w*|busco|looking|contrat\w*|company|companies|empresas?|team|equipo|site|web|page|pagina|developer|dev|cto|ceo|software|code|codigo|capturas|experienc\w*|knows?|sabe|teclas|letras|quiero|pasas|puedes|podrias|dale|esto|honest|looks) /,
	ABOUT_SELF =
		/ (?:agentglass|alavera|vecinal|rumio|rigset|fulla|solfa|swapkin|pawcook|context|smith|trigo|nextpyme|oxygen|clarity|frogger|peekbeats|gmf|omarchy|miryoku) /;
export const plainSense = (c, text, plans, by) => {
	if (plans.length > 1) return plainSenseRules(c, text, plans, by);
	const h = CHITS(c, text),
		k0 = plans[0]?.k || '';
	if (h && !/^(?:c27|t26|ch)-/.test(k0) && (h.lv === 3 || (h.lv === 2 && by === 'think' && !plans[0]?.again && plans[0]?.force == null)))
		return [h.plan()];
	/* he was told something, nothing he knows looks like it, and the answer comes out of a general drawer: better to just listen */
	if (by === 'think' && !plans[0]?.again && plans[0]?.force == null && state.V && !c.tech.length && (k0 === '' || DRAWER.test(k0))) {
		const q =
				' ' +
				norm(text)
					.replace(/[’']/g, '')
					.replace(/[^a-z0-9ñ ]/g, ' ')
					.replace(/ +/g, ' ')
					.trim() +
				' ',
			n = q.trim().split(' ').length,
			told = !isQuestion(text, q) && !IS_ORDER.test(q);
		if (n > 2 && n < 14 && !ON_THE_JOB.test(q) && !ABOUT_SELF.test(q) && !PLAINLY.test(q)) {
			const k = CH.score(text).k;
			if (told && k < 0.6) return h ? [h.plan()] : [NO_ANSWER(c, text)];
			if (!told && isCasual(c, text) && k < 0.47 && /^(?:pickelse|rude|sure|reply)$/.test(k0) && !/ (?:he|him|his|david|el|su) /.test(q))
				return h ? [h.plan()] : [STEP_BACK(c, text)];
		}
	}
	if (k0 === 'praise' && / (?:perr\w+|dog|doggo|puppy|luna|cachorr\w+) /.test(' ' + norm(text).replace(/[^a-z0-9ñ ]/g, ' ') + ' '))
		return [CHPLAN('dogaww')];
	if (
		by !== 'sure' &&
		plans[0] &&
		!plans[0].again &&
		plans[0].force == null &&
		state.V &&
		isCasual(c, text) &&
		!ABOUT_SELF.test(' ' + norm(text) + ' ') &&
		DESERVE[k0] &&
		k0 !== '*'
	) {
		const w = text.trim().split(/\s+/).length;
		if (w > 1 && CH.score(text).k < 0.6 && FITS(text, k0) < (k0 ? 0.25 : 0.35)) {
			const q =
				' ' +
				norm(text)
					.replace(/[’']/g, '')
					.replace(/[^a-z0-9ñ ]/g, ' ')
					.replace(/ +/g, ' ')
					.trim() +
				' ';
			return h ? [h.plan()] : [isQuestion(text, q) ? STEP_BACK(c, text) : NO_ANSWER(c, text)];
		}
	}
	const out = plainSenseRules(c, text, plans, by);
	return h && /^(?:r26|h26)/.test(out[0]?.k || '') ? [h.plan()] : out;
};
const plainSenseRules = (c, text, plans, by) => {
	if (by === 'sure' || plans.length > 1) return plans;
	const p = plans[0],
		q =
			' ' +
			norm(text)
				.replace(/[’']/g, '')
				.replace(/[^a-z0-9ñ ]/g, ' ')
				.replace(/ +/g, ' ')
				.trim() +
			' ',
		n = c.n.trim().split(/\s+/).length,
		cas = isCasual(c, text),
		ask = isQuestion(text, q),
		named = c.named.length || c.tech.length || /\d/.test(text),
		told =
			!ask &&
			!named &&
			n < 16 &&
			!/^ (?:(?:please|por favor|ok|vale|y|and|venga|a ver|now|ahora) )*(?:tell|show|open|give|compare|explain|list|take|make|put|turn|switch|draw|write|send|play|find|say|do|go|let|convince|sell|impress|surprise|describe|summari\w*|dime|cuentame|cuenta|ensename|ensena|muestra\w*|abre|dame|compara\w*|explica\w*|lista|lleva\w*|pon\w*|quita\w*|cambia\w*|dibuja\w*|escribe\w*|envia\w*|busca\w*|di|haz\w*|ve|vete|vende\w*|sorprende\w*|resume\w*|describe\w*|hablame|baja|sube|vuelve|repite) /.test(
				q,
			);
	if (p?.again || p?.force != null || /^(?:rnd|tall|sums|wiki)$/.test(p?.k || '')) return plans;
	if (!p)
		return told
			? [NO_ANSWER(c, text)]
			: !cas || n > 8 || state.topic?.type === 'job' || / (?:antes|before|after|despues|next|then|luego) /.test(c.n)
				? plans
				: [NO_ANSWER(c, text)];
	const m = window.__m,
		k = p.k || '';
	let g = m && norm(m.q || '') === norm(c.text || '') && m.g ? m.g[0] : null;
	if (g == null && told && /^b\d/.test(k) && state.V) {
		const v = late.embed(late.lex(c.text, state.es)),
			z = v.w.length && late.nearest(v, state.V.bank[0], c.n);
		g = z ? z.s : null;
	}
	if (!cas)
		return told && g != null && g < 0.8 && by === 'think' && !PLAINLY.test(q) && !ABOUT_WORK.test(q) && LOOSE.test(k) ? [NO_ANSWER(c, text)] : plans;
	if (k === 'vote' && !/ (?:or|o|versus|vs|better|mejor) /.test(c.n)) return [NO_ANSWER(c, text)];
	/* Luna's long story is for people who ask for it */
	if (
		by === 'think' &&
		ABOUT_LUNA.test(k) &&
		n > 2 &&
		!/ (?:who|whos|quien|take me|llevame|show|ensename|go to|what is|whats|about|sobre|de luna|se llama|called|raza|breed|name|historia|story|cuentame|hablame|como (?:es|esta)|how is|hows|cotilleo|gossip|tiene perro|have a dog|or|o|real|viva|alive|exist\w*|opinions?|and the dog|y la perra|y el perro) /.test(
			q,
		)
	) {
		state.sofaWho = 'luna';
		state.sofaAt = state.sofaTurn;
		return [NO_ANSWER(c, text)];
	}
	if (k === 'private' && / (?:mi|my|me) /.test(q) && !/ (?:he|his|him|david|el|su) /.test(q)) return [NO_ANSWER(c, text)];
	if (k === 'mention' && / (?:she|her|you|your|ella|tu|te) /.test(q)) return [NO_ANSWER(c, text)];
	if (by === 'think' && !PLAINLY.test(q) && !ABOUT_WORK.test(q) && g != null && g < 0.86 && k) return [NO_ANSWER(c, text)];
	return by !== 'think' && !PLAINLY.test(q) && !ABOUT_WORK.test(q) && LOOSE.test(k) && g != null && g < 0.86 ? [NO_ANSWER(c, text)] : plans;
};

Object.assign(late, { STEP_BACK });
