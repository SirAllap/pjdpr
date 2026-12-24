import { norm } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { vary } from '../memory.js';
import { late } from '../late.js';
import { state } from '../state.js';
import { CANNOT, isRequest } from './requests.js';

/* ---- when no answer is safe: say something a person could say. Never a fact, never a guess ---- */
const GOOD_NEWS =
		/ (?:good|great|nice|cool|lovely|love|like|best|beautiful|pretty|cute|sweet|funny|fun|clever|smart|amazing|awesome|brilliant|genius|happy|glad|perfect|wow|impressive|sick|dope|neat|kind|bien|bueno|buena|buen|genial|guay|chulo|chula|bonito|bonita|precioso|preciosa|lindo|linda|majo|maja|mono|mona|listo|lista|gracioso|graciosa|divertido|divertida|encanta|encantan|gusta|gustan|mola|molan|mejor|feliz|alegro|alegra|perfecto|perfecta|crack|maquina|flipo|flipante|increible|impresionante|orgullosa|orgulloso|proud|carino|amor) /,
	BAD_NEWS =
		/ (?:bad|ugly|boring|sad|weird|strange|awful|terrible|hate|worst|slow|tired|annoying|scary|creepy|expensive|hard|difficult|lonely|confusing|confused|wrong|broken|sorry|poor|nah|meh|malo|mala|mal|feo|fea|aburrido|aburrida|triste|raro|rara|horrible|odio|peor|lento|lenta|cansado|cansada|pesado|pesada|miedo|caro|cara|dificil|solo|sola|lio|liado|roto|rota|pobre|pena|lastima|asco|tonto|tonta|culpa) /,
	isQuestion = (text, q) =>
		/\?/.test(text) ||
		/ (?:que (?:es|son|significa|hace)|what is (?:it|that|this)|whats that) $/.test(q) ||
		(/^ (?:and |but |so |ok |okay |y |pero |entonces |oye |vale |pues |a ver )*(?:sientes|crees|what|whats|who|whos|how|hows|when|where|wheres|which|why|is|are|does|do|did|has|have|can|could|would|will|should|was|were|que|quien|quienes|como|cuando|donde|cual|cuales|cuanto|cuanta|cuantos|cuantas|por que|para que|a que|de que|en que|con que|sabes|puedes|tiene|tienes|hay) /.test(
			q,
		) &&
			!(
				!/\?/.test(text) &&
				/^ (?:y |pero |pues |ay |jo |vaya |anda )*(?:que |how |what an? |so )(?:poco |muy |mas |tan |cara de |pedazo de )?(\w+)/.test(q) &&
				(GOOD_NEWS.test(' ' + RegExp.$1 + ' ') ||
					BAD_NEWS.test(' ' + RegExp.$1 + ' ') ||
					/^(?:recuerdos|risa|pasada|sorpresa|curioso|curiosa|curious|diplomatico|generoso|exagerado|listillo|sueno|hambre|envidia|suerte|locura|arte|fuerte|faena|marron)$/.test(
						RegExp.$1,
					))
			));
const nearestTalk = (text, n) => {
	const v = state.V && late.embed(late.lex(text, state.es));
	if (!v || !v.w.length) return [];
	const seen = new Set(),
		out = [];
	for (const [s, b] of state.V.bank[0]
		.map(b => {
			let s = 0;
			for (let k = 0; k < state.V.d; k++) s += v[k] * b.v[k];
			return [s, b];
		})
		.sort((a, b) => b[0] - a[0])) {
		if (s < 0.7 || out.length >= n) break;
		if (typeof b.t !== 'string' || seen.has(b.t)) continue;
		seen.add(b.t);
		out.push(L(...b.t.split('||')));
	}
	return out;
};
export const NO_ANSWER = (c, text) => {
	const q =
			' ' +
			norm(text)
				.replace(/[’']/g, '')
				.replace(/[^a-z0-9ñ ]/g, ' ')
				.replace(/ +/g, ' ')
				.trim() +
			' ',
		X = r => r.test(q),
		k = q.trim().split(' ').length,
		ask = isQuestion(text, q);
	const luna = X(/ (?:luna|lunas|perra|perrita|perro|perrito|dog|doggo|puppy|ella|she|shes|her) /),
		bot = X(/ (?:tu|eres|tienes|te|ti|contigo|you|your|youre|u|ur|bot|robot|cursor) /),
		him = X(
			/ (?:david|he|hes|his|him|el(?= (?:es|esta|tiene|dice|sabe|me|te|no|si|siempre|nunca|tambien) )|(?:a|con|para|por|de|que|y) el(?= $)|marido|husband|este (?:hombre|chico|tio|senor)|this (?:guy|man|dude)) /,
		),
		mine = X(/ (?:yo|soy|estoy|tengo|mi|mis|me|conmigo|nosotros|i|im|ive|id|my|me|we|our) /);
	const fresh = state.sofaTurn - state.sofaAt < 3,
		who = luna ? 'luna' : bot ? 'bot' : him ? 'he' : fresh && state.sofaWho === 'luna' && k < 5 ? 'luna' : 'he',
		good = X(GOOD_NEWS),
		bad = X(BAD_NEWS);
	if (isRequest(q)) return CANNOT();
	if (ask) {
		const h = late.STEP_BACK(c, text),
			nx = h.next,
			o = state.sofaWho === 'he' ? nearestTalk(text, 2) : [];
		return o.length ? { ...h, next: () => [...new Set([...o, ...nx()])].slice(0, 3) } : h;
	}
	state.sofaWho = who;
	state.sofaAt = state.sofaTurn;
	const say = (id, ...p) => ({
		k: 'r26-' + id,
		keep: 1,
		topic: undefined,
		src: 'none',
		tell: vary('r26' + id, ...p.map(x => L(...x))),
		next: () =>
			id === 'luna' || id === 'lunag'
				? [L('tell me more about Luna', 'cuéntame más de Luna'), L('can I pet her?', '¿la puedo acariciar?')]
				: id.startsWith('bot')
					? [L('do a flip', 'haz una voltereta'), L('who is he?', '¿quién es?')]
					: [L('who is he?', '¿quién es?'), L('guide me step by step', 'guíame paso a paso'), L('surprise me', 'sorpréndeme')],
	});
	if (X(/ (?:passed away|died|dead|death|funeral|murio|fallecio|ha muerto|se murio|se me murio|fallecido|cancer|hospital|cementerio|entierro) /))
		return say('sorry', [
			'I’m sorry. I have no line for that, and I won’t pretend I do.',
			'Lo siento mucho. Para eso no tengo frase, y no voy a fingir que la tengo.',
		]);
	if (who === 'luna')
		return good
			? say(
					'lunag',
					['I’ll pass it on. She’ll act as if she already knew.', 'Se lo digo. Hará como que ya lo sabía.'],
					['She’d agree with you.', 'Ella está de acuerdo contigo.'],
				)
			: say(
					'luna',
					['Luna neither confirms nor denies it.', 'Luna ni lo confirma ni lo desmiente.'],
					['That’s between you and her.', 'Eso ya es entre ella y tú.'],
				);
	if (who === 'bot')
		return bad
			? say(
					'botb',
					['Fair. I’m a small cursor doing my best.', 'Es justo. Soy un cursor pequeño haciendo lo que puedo.'],
					['I’ll take that on the chin, if I had one.', 'Lo encajo con la barbilla alta. Si tuviera barbilla.'],
				)
			: good
				? say(
						'botg',
						['Careful, I blush in pixels.', 'Cuidado, que me sonrojo en píxeles.'],
						['Thank you. I’ll be unbearable all day.', 'Gracias. Hoy no habrá quien me aguante.'],
					)
				: say(
						'bot',
						['Could be. I only see myself from the inside.', 'Puede ser. Yo solo me veo por dentro.'],
						['I’ll think about it while I blink.', 'Me lo pienso mientras parpadeo.'],
						['If you say so. You’ve got the better view.', 'Si tú lo dices. Desde ahí se ve mejor.'],
					);
	if (mine && !him && !(good && !bad))
		return bad
			? say(
					'meb',
					['Sorry to hear that. I can offer a dog and a flip.', 'Vaya. Te puedo ofrecer una perra y una voltereta.'],
					['That sounds like a long day. Something light, then?', 'Suena a día largo. ¿Algo ligerito, entonces?'],
				)
			: say(
					'me',
					['Noted. I’ll remember it until you close the tab.', 'Anotado. Me acuerdo hasta que cierres la pestaña.'],
					['Good to know. That makes you the interesting one here.', 'Bueno es saberlo. Aquí la parte interesante eres tú.'],
					['I’m listening. Well, reading.', 'Te escucho. Bueno, te leo.'],
				);
	if (him)
		return say(
			'he',
			['You may know him better than I do. I only have his notes.', 'A lo mejor le conoces mejor que yo. Yo solo tengo sus notas.'],
			['I won’t argue. He’s the one who writes my lines.', 'No te lo discuto, que las frases me las escribe él.'],
			['I’ll leave that one for him to answer.', 'Eso que lo conteste él.'],
		);
	if (good && !bad)
		return say('g', ['Glad to hear it. Shall we go on?', 'Me alegro. ¿Seguimos?'], ['I like how this is going.', 'Me gusta cómo va esto.']);
	if (bad)
		return say(
			'b',
			['It happens. Shall I show you something else?', 'Pasa. ¿Te enseño otra cosa?'],
			['Point taken. Let’s try another door.', 'Tomo nota. Probemos otra puerta.'],
		);
	if (k > 2)
		return say(
			'y',
			['I have no answer for that one. About David’s work I do.', 'Para eso no tengo respuesta. Sobre el trabajo de David, sí.'],
			['I didn’t quite get that. Can you put it another way?', 'No lo he pillado del todo. ¿Me lo dices de otra forma?'],
			['Nobody tells me these things. Go on.', 'A mí estas cosas no me las cuenta nadie. Sigue.'],
			['I had no idea. Cursors don’t get out much.', 'Ni idea tenía. Los cursores salimos poco.'],
		);
	return say(
		'x',
		['I didn’t get that one. What would you like to know about David?', 'Esa no la pillo. ¿Qué quieres saber de David?'],
		['All right. Where do we go next?', 'Vale. ¿Por dónde seguimos?'],
		['Ask me about his work, or I can take you round the page.', 'Pregúntame por su trabajo, o te llevo por la página.'],
	);
};

export { isQuestion };
