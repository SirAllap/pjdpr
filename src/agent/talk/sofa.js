import { by, norm } from '../knowledge/projects.js';
import { ENW, ESW, L } from '../language/language.js';
import { PROJ, vary } from '../memory.js';
import { late } from '../late.js';
import { $, calm } from '../../page/dom.js';
import { state } from '../state.js';

'voy cenar comer dormir vamos ronca pues venga majo toma dale mira anda hombre mujer marido suegra yerno perrita guapo guapa besos abrazo gracias manana luego feo fea bonito juega cobra sabes quien alguien nadie nunca siempre todavia'
	.split(' ')
	.forEach(w => ESW.add(w));
['ey', 'buenas', 'oye', 'alegro', 'holaa', 'holaaa', 'wapo', 'wapa', 'navidad', 'feliz', 'perro', 'perra', 'felices', 'fiestas'].forEach(w =>
	ESW.add(w),
);
'nice cool shame dude buddy cheers off see morning evening afternoon dream dog bored tired fine'.split(' ').forEach(w => ENW.add(w));
/* ---- sofa talk: first who it is about, then what. If a word is left over that he doesn't know, he steps aside ---- */
let sofaPage = -9;
const FILLER = new Set(
	(
		'tiene tienes tener muchos muchas y e o u a al pero oye entonces vale ok bueno pues anda de del el la los las lo le les un una unos unas mi tu tus su sus es esta estas son muy mucho mucha bien mal algo david luna perra perrita perro ella ellos usted por favor si no que tal se me te ya ahora hoy siempre nunca tambien sabes todavia aun still tanto tan mas menos ese esa eso esto este en con para como cuando todo toda el dia noche noches hay ha he tio tia jaja jajaja ' +
		'and but so then the is are was does do did he she it you your youre u his her hers him them they much really very well good too also to in at all day days ever any please many right now today always often a an of on with for that this there here i my me what whats how be been will would can could like just get has have had s re dog doggo lol haha hey oh well'
	).split(' '),
);
export const SOFA = (c, text) => {
	const q =
			' ' +
			norm(text)
				.replace(/[’']/g, '')
				.replace(/[^a-z0-9ñ ]/g, ' ')
				.replace(/ +/g, ' ')
				.trim() +
			' ',
		w = q.trim().split(' '),
		k = w.length;
	state.sofaTurn++;
	if (k > 13 || !q.trim()) return null;
	const X = r => r.test(q),
		prev = state.lastSay || '',
		fresh = state.sofaTurn - state.sofaAt < 6;
	/* who */
	const she = X(/ (?:luna|perra|perrita|perro|perrito|ella|she|shes|her|dog|doggo|dogs|puppy|chucho) /),
		you = X(/ (?:tu|eres|tienes|ti|contigo|haces|estas|vives|duermes|comes|piensas|te|you|your|youre|u|ur|bot|robot|cursor) /),
		him = X(/ (?:david|he|hes|his|him|husband|marido|mi marido|mi hijo|my son) /) || X(/^ (?:y |a |and )?el /) || X(/ (?:el|a el) $/);
	const other = c.named.some(d => d.type === 'job' || PROJ(d)) || c.tech.length;
	const who = she ? 'luna' : him ? 'he' : you ? 'bot' : fresh && state.sofaWho === 'luna' ? 'luna' : 'he';
	const take = (id, e, s, nx, o = {}) => {
		state.sofaWho = o.who || who;
		state.sofaAt = state.sofaTurn;
		if (!/^(?:ack|degree|like|next)$/.test(id)) state.sofaLast = id;
		const pick = (a, b) => vary('t26' + id, ...(Array.isArray(a) ? a.map((x, i) => L(x, b[i] ?? b[0])) : [L(a, b)]));
		const t = pick(e, s);
		delete o.who;
		return { k: 't26-' + id, keep: 1, topic: undefined, src: 'none', tell: t, next: () => (nx || []).map(x => L(...x.split('||'))), ...o };
	};
	const go = (e, s) => ({ again: L(e, s), keep: 1 });
	/* the whole sentence has to be spoken for: match, take it out, and see what is left */
	const M = r => {
		const m = q.match(r);
		if (!m) return false;
		return (
			q
				.replace(m[0], ' ')
				.trim()
				.split(/ +/)
				.filter(x => x && !FILLER.has(x)).length === 0
		);
	};
	const NXH = ['who is he?||¿quién es?', 'who is Luna?||¿quién es Luna?'],
		NXS = ['surprise me||sorpréndeme', 'who is he?||¿quién es?'],
		NXL = ['tell me more about Luna||cuéntame más de Luna', 'can I pet her?||¿la puedo acariciar?'];

	if (X(/ (?:pagina|web|website|site|page|portfolio) /) || M(/^ (?:que|what) (?:es|is) (?:esto|this) /)) sofaPage = state.sofaTurn;
	/* small words that only make sense after something */
	if (
		M(
			/^ (?:ah |oh |ya |ok |okay )*(?:vale|ok|okay|entiendo|entendido|ya veo|i see|got it|makes sense|understood|comprendo|claro|ya|right|sure|fine) $/,
		)
	)
		return take(
			'ack',
			['Good. What next?', 'Right. I’m here.', 'Good. Anything else?'],
			['Bien. ¿Qué más?', 'Eso es. Aquí sigo.', 'Bien. ¿Algo más?'],
			NXS,
		);
	if (
		X(/^ (?:mucho|demasiado|bastante|poco|seguro|de verdad|en serio|really|a lot|too much|seriously|for real|are you sure|estas seguro) $/) &&
		/\?/.test(text)
	) {
		if (state.sofaLast === 'work')
			return take('degree', 'That one is his to answer. Or whoever lives with him.', 'Eso lo tiene que decir él. O quien viva con él.', NXH);
		return take(
			'degree',
			['That’s as far as my notes go. I can’t put a number on it.', 'As sure as thirty-two notes allow.'],
			['Hasta ahí llegan mis notas. No le sé poner número.', 'Todo lo seguro que se puede estar con treinta y dos notas.'],
			NXS,
		);
	}
	if (
		M(
			/^ (?:me (?:gusta|encanta|mola)(?: mucho)?|mola(?: mucho| mazo)?|que (?:guay|chulo|bonito|bueno|pasada)|i (?:like|love) (?:it|that|this)|(?:thats |its |looks )?(?:cool|awesome|amazing|lovely|neat)|love it) $/,
		)
	)
		return take(
			'like',
			['Glad you like it. Shall I show you something else?', 'Then I’m doing my job. Next?'],
			['Me alegro. ¿Te enseño otra cosa?', 'Pues entonces voy bien. ¿Seguimos?'],
			['surprise me||sorpréndeme', 'show me the keyboard||enséñame el teclado'],
		);
	if (
		M(
			/ (?:eso )?ya (?:me )?(?:lo|la|eso) (?:has|habias) (?:dicho|contado|ensenado) | (?:you )?already (?:said|told|showed)(?: me)?(?: that)? | te repites | (?:you re|youre|you are) repeating yourself /,
		)
	)
		return take(
			'again',
			'True, I repeat myself: I have thirty-two notes. Try one of these, they’re further from what I just said.',
			'Cierto, me repito: tengo treinta y dos notas. Prueba con una de estas, que van por otro lado.',
			['tell me something odd||cuéntame algo raro', 'who is Luna?||¿quién es Luna?', 'show me the keyboard||enséñame el teclado'],
		);
	if (M(/^ (?:no )?(?:eso|esto|esa|ese) no $|^ (?:no )?not (?:that|this)(?: one)? $|^ no quiero eso $/))
		return take(
			'notthat',
			'Not that, then. Tell me which way: his work, his projects, Luna, or something silly.',
			'Vale, eso no. Dime por dónde: su trabajo, sus proyectos, Luna o una tontería.',
			['his projects||sus proyectos', 'who is Luna?||¿quién es Luna?', 'surprise me||sorpréndeme'],
		);
	if (M(/^ (?:para|para ya|para para|basta|stop|stop it|calla|callate|shut up|quieto|be quiet|enough) $/))
		return take(
			'stop',
			'Stopping. Quiet as a cursor. Write when you want me.',
			'Paro. Calladito como un cursor. Escribe cuando quieras.',
			['surprise me||sorpréndeme'],
			{ who: 'bot' },
		);
	if (M(/^ (?:avisame|avisame cuando salga|dime cuando salga|let me know|notify me|tell me when it s out) $/))
		return take(
			'tellme',
			'I can’t: I don’t keep your address and I never leave this page. Write to him and ask him to tell you.',
			'No puedo: no guardo tu correo ni salgo de esta página. Escríbele y pídele que te avise él.',
			['how do I contact him?||¿cómo le contacto?'],
		);
	if (
		M(
			/ (?:dale|mandale|give him|send him|dile|tell him) (?:un |muchos |a |my |some |i said )?(?:besos?|abrazos?|saludos|recuerdos|kiss|hug|love|regards|hi|hola|hello)(?: de mi parte| from me)? /,
		)
	)
		return take(
			'kiss',
			'I’d take it to him, but I can’t leave the page. In person it works better.',
			'Se lo llevaría, pero no puedo salir de la página. En persona funciona mejor.',
			['how do I contact him?||¿cómo le contacto?'],
			{ who: 'he' },
		);
	if (
		X(/ (?:scroll|go|move|vete|ve|baja|bajar|sube|subir|abajo|arriba|down|up) /) &&
		M(
			/^ (?:un poco |a bit |a little )?(?:scroll |go |move |baja |sube |ve |vete |hacia |para )*(?:mas )?(?:un poco )?(?:baja|sube|abajo|arriba|down|up)(?: mas| more| un poco| a bit)? $/,
		)
	) {
		const up = X(/ (?:sube|subir|arriba|up) /);
		return take('scroll', up ? 'Up we go.' : 'Down we go.', up ? 'Subimos.' : 'Bajamos.', NXS, {
			act: () => {
				scrollBy({ top: innerHeight * (up ? -0.8 : 0.8), behavior: calm.matches ? 'instant' : 'smooth' });
			},
		});
	}
	if (M(/ (?:cambia|cambiar|cambiame|change) (?:el |los |the )?(?:colou?r|colores|colou?rs) /))
		return take(
			'colour',
			'Which one? Say red, green, blue or gold and it changes, only in your tab.',
			'¿A cuál? Dime rojo, verde, azul o dorado y lo cambio, solo en tu pestaña.',
			['make it green||ponlo verde', 'make it red||ponlo rojo'],
		);

	/* his 2026 on GitHub: the ring of blocks */
	if (k < 12) {
		const show = m => () => {
				const el = $('#year');
				el && el.scrollIntoView({ behavior: calm.matches ? 'instant' : 'smooth', block: 'start' });
				setTimeout(() => dispatchEvent(new CustomEvent('set-year', { detail: m })), 900);
			},
			YN = ['his longest streak?||¿su racha más larga?', 'did he write them all?||¿los ha escrito él todos?'];
		if (
			(X(/ (?:commits?) /) &&
				X(/ (?:he|him|his|david|el|suyos?|todos|all|them|himself|solo|really) /) &&
				X(/ (?:write|wrote|type|typed|escrito|escribio|escribe|tecle\w*|hecho|by hand|a mano) /)) ||
			(state.sofaLast === 'commits' && fresh && X(/ (?:write|wrote|type|typed|escrito|escribio|a mano|by hand) /))
		)
			return take(
				'commitwho',
				'Not by hand. He works with several coding agents at once: they do much of the typing, he decides what gets built and checks what comes back.',
				'A mano, no. Trabaja con varios agentes de código a la vez: ellos teclean buena parte, él decide qué se construye y revisa lo que vuelve.',
				['how does he review it?||¿cómo lo revisa?', 'what is agentglass?||¿qué es agentglass?'],
				{ who: 'he' },
			);
		if (X(/ (?:racha|streak|dias seguidos|days in a row|sin parar) /))
			return take(
				'streak',
				'63 days in a row, from 14 June to 15 August. I’m lighting them up on the ring.',
				'63 días seguidos, del 14 de junio al 15 de agosto. Te los ilumino en el anillo.',
				['his busiest month?||¿su mes más intenso?', 'how many commits?||¿cuántos commits?'],
				{ who: 'he', act: show(1) },
			);
		if (
			X(/ (?:busiest|most active|best|mas intenso|mas activo|mejor|mas movido|mas) /) &&
			X(/ (?:month|mes) /) &&
			!X(/ (?:job|trabajo|worked|trabajado) /)
		)
			return take('month', 'March: commits on 30 of its 31 days.', 'Marzo: commits en 30 de sus 31 días.', YN, { who: 'he', act: show(2) });
		if (X(/ (?:busiest|most active|best|mas intenso|mas activo|mejor|mas) /) && X(/ (?:day of the week|weekday|dia de la semana) /))
			return take(
				'wday',
				'Friday. I’ll leave the comments about deploying on a Friday to you.',
				'El viernes. Los comentarios sobre desplegar en viernes te los dejo a ti.',
				YN,
				{ who: 'he', act: show(3) },
			);
		if (
			(X(/ (?:how many|cuantos|cuantas|number of) (?:\w+ )?(?:commits|contributions|contribuciones) /) && !state.topic?.id) ||
			(X(
				/ (?:commits|contributions|contribuciones|github activity|actividad (?:en|de) github|git wrapped|wrapped|his year|su ano|2026 en codigo) /,
			) &&
				!PROJ(c.named[0] || {}) &&
				k < 8 &&
				!X(/ (?:open source|other|otros|codigo abierto|al dia|a day|per day|sign|messages?|mensajes?|firma|squash|rebase|convention) /))
		)
			return take(
				'commits',
				'15,876 commits in 2026, up to 23 December, on 306 different days. The ring on the page has one block per day.',
				'15.876 commits en 2026, hasta el 23 de diciembre, en 306 días distintos. El anillo de la página tiene un bloque por día.',
				YN,
				{ who: 'he', act: show(0) },
			);
		if (X(/ (?:github stars|estrellas|how many stars|stars) /) && !c.named.some(PROJ) && k < 12)
			return take(
				'stars',
				'398 stars on GitHub, by the count of 23 December.',
				'398 estrellas en GitHub, contadas el 23 de diciembre.',
				['his projects||sus proyectos'],
				{ who: 'he' },
			);
	}
	if (other && !she) return null;

	/* family at the keyboard */
	if (
		X(
			/ (?:my (?:husband|boyfriend|son|brother|dad|friend)|mi (?:marido|novio|hijo|hermano|padre|amigo)) (?:made|built|te (?:hizo|ha hecho)|created) /,
		) &&
		k < 9
	)
		return take(
			'fam',
			'Then we’re almost related. He wrote me, so if I say something odd, you know who to complain to.',
			'Entonces somos casi familia. Me escribió él, así que si digo algo raro, ya sabes a quién reñir.',
			['explain his job to my mum||explícale a mi madre a qué se dedica', 'who is Luna?||¿quién es Luna?'],
		);
	if (M(/ (?:que|what) (?:sabes|do you know|tienes|sabe) (?:de|sobre|about) (?:mi|me|nosotros|us) /))
		return take(
			'aboutyou',
			'What you write in this tab, and nothing else. No name, no history, no idea what you had for lunch.',
			'Lo que escribes en esta pestaña, y nada más. Ni nombre, ni historial, ni idea de qué has comido.',
			['and about him?||¿y de él?', 'how do you work?||¿cómo funcionas?'],
			{ who: 'bot' },
		);
	if (state.sofaLast === 'aboutyou' && M(/^ (?:y |and )?(?:de|sobre|about) (?:el|him|david|ella|luna|her) /))
		return she ? go('who is Luna?', '¿quién es Luna?') : go('who is he?', '¿quién es?');
	if (X(/ (?:love (?:note|letter|poem)|carta de amor|nota de amor|algo romantico|something romantic) /) && k < 11)
		return take(
			'note',
			'I’ll start, you finish: “I like you more than a green build.” The rest should be yours.',
			'Yo empiezo y tú acabas: «Me gustas más que un despliegue sin errores». El resto, mejor tuyo.',
			NXH,
		);
	if (
		X(/ (?:quiere|love|loves|ama|prefiere|prefer|prefers) /) &&
		X(/ (?:mas que a (?:mi|ti)|more than (?:me|you)|a quien|who|me quiere|love me|loves me|to me) /) &&
		k < 11
	)
		return take(
			'rival',
			X(/ (?:luna|perra|dog|her|la|le) /) || state.sofaWho === 'luna'
				? 'I’m staying out of that one. She gets his lap while he codes. The rest you’d know better than a cursor.'
				: 'That’s one for him, and in person. I only have notes about work, and a dog.',
			X(/ (?:luna|perra|dog|her|la|le) /) || state.sofaWho === 'luna'
				? 'Ahí no me meto. Ella tiene sus piernas mientras programa; el resto lo sabrás tú mejor que un cursor.'
				: 'Esa es para él, y en persona. Yo solo tengo notas de trabajo y una perra.',
			NXL,
		);
	if (
		X(/ (?:mas|more) (?:guapo|guapa|listo|lista|alto|handsome|smart|smarter)| (?:handsomer|prettier|smarter|cuter) /) &&
		k < 11 &&
		!X(/ (?:luna|perra|dog|gpt|chatgpt|claude|gemini|siri|alexa|copilot) /)
	)
		return take(
			'versus',
			'He has the beard, I have the pixels. Let’s call it a draw: he writes my lines.',
			'Él tiene la barba y yo los píxeles. Dejémoslo en empate, que las frases me las escribe él.',
			NXH,
		);

	/* age */
	if (
		M(/ (?:(?:cuantos|que) (?:anos|edad)(?: tiene| tienes| tenia| tendra)?|how old(?: is| are| was)?|age|edad) /) &&
		(who !== 'he' || X(/ (?:tenia|was) /))
	) {
		if (who === 'bot')
			return take(
				'age',
				'As old as this page. In blinks, quite senior already.',
				'Los mismos que esta página. En parpadeos, ya soy bastante sénior.',
				['who made you?||¿quién te ha hecho?'],
				{ who },
			);
		if (who === 'luna')
			return take(
				'age',
				'Her age isn’t in my notes. By the way she sleeps, she could be retired.',
				'Su edad no está en mis notas. Por cómo duerme, podría estar jubilada.',
				NXL,
				{ who },
			);
		return take(
			'age',
			'My notes don’t give his age, then or now. Dates I have: he started studying in October 2021 and has worked as a developer since March 2023.',
			'Mis notas no dan su edad, ni la de entonces ni la de ahora. Fechas sí: empezó a estudiar en octubre de 2021 y trabaja de desarrollador desde marzo de 2023.',
			['how did he start?||¿cómo empezó?'],
		);
	}
	/* food */
	if (
		M(
			/ (?:come|comes|comer|eats?|eating|comida(?: favorita)?|favou?rite food|food|gusta comer|like to eat|tiene hambre|hungry|desayuna|cena|merienda|breakfast|dinner|lunch) /,
		)
	) {
		if (who === 'bot')
			return take('eat', 'PawCook crumbs, when someone leaves the cover open.', 'Migas de PawCook, cuando alguien deja la portada abierta.', NXS, {
				who,
			});
		if (who === 'luna')
			return take(
				'eat',
				'Her menu isn’t in my notes. David did build PawCook, home-cooked meals for dogs and cats, and I’m only mentioning it.',
				'Su menú no está en mis notas. Eso sí, David ha hecho PawCook, comida casera para perros y gatos, y lo dejo caer.',
				['what is PawCook?||¿qué es PawCook?', 'can I pet her?||¿la puedo acariciar?'],
				{ who },
			);
		return take(
			'eat',
			'What he eats, he hasn’t told me. The only cooking I know of is PawCook, and there the diners are dogs and cats.',
			'Qué come no me lo ha contado. De cocina solo conozco PawCook, y ahí los comensales son perros y gatos.',
			['what is PawCook?||¿qué es PawCook?', 'what does he like?||¿qué le gusta?'],
		);
	}
	if (M(/ (?:cocina|cocinar|sabe cocinar|cooks?|cooking|good cook) /) && who !== 'bot')
		return take(
			'cook',
			'No idea. The only cooking in my notes is PawCook, and the diners there are dogs and cats.',
			'Ni idea. De cocina, en mis notas solo está PawCook, y ahí los comensales son perros y gatos.',
			['what is PawCook?||¿qué es PawCook?', 'what does he like?||¿qué le gusta?'],
		);
	/* sleep */
	if (
		M(
			/ (?:(?:donde |where |cuanto |how much |cuando )?(?:do |does )?(?:he |she |you )?(?:duerme|duermes|dormir|dormido|dormida|sleeps?|asleep|sleeping)|ronca|roncas|snores?|snoring|suena|suenas|dreams?|dream of|sueno) /,
		)
	) {
		if (who === 'bot')
			return take(
				'sleep',
				'Inside the text box. Leave me alone for a while and you’ll see it.',
				'Dentro de la caja de texto. Déjame quieto un rato y lo ves.',
				NXS,
				{ who },
			);
		if (who === 'luna')
			return take(
				'sleep',
				X(/ (?:ronca|snores?|snoring) /)
					? 'If she snores, nobody wrote it down. She does sleep right next to him while he codes, dreaming of Claude projects, he says.'
					: 'On his lap, or right next to him while he codes. He says she dreams about Claude projects.',
				X(/ (?:ronca|snores?|snoring) /)
					? 'Si ronca, no consta. Dormir, duerme pegada a él mientras programa, y él dice que sueña con proyectos de Claude.'
					: 'En sus piernas, o justo al lado mientras programa. Él dice que sueña con proyectos de Claude.',
				NXL,
				{ who },
			);
		return take(
			'sleep',
			['Of his nights I know nothing: I live in the tab. The one who sleeps in my notes is Luna.'],
			['De sus noches no sé nada: yo vivo en la pestaña. La que duerme en mis notas es Luna.'],
			NXL,
		);
	}
	/* Luna's own */
	if (M(/ (?:muerde|bites?|mordido|ladra|barks?|es brava|es peligrosa|dangerous|aggressive) /) && who !== 'bot')
		return take(
			'bite',
			'Me, if you drop me on her. You, no: pet her and she gives you hearts.',
			'A mí, si me sueltas encima. A ti no: acaríciala y te regala corazones.',
			['take me to Luna||llévame a Luna'],
			{ who: 'luna' },
		);
	if (who === 'luna' && M(/ (?:que hace|what does (?:she|luna|the dog)? ?do|a que se dedica) /))
		return go('tell me more about Luna', 'cuéntame más de Luna');
	if (who === 'luna' && M(/ (?:lista|inteligente|smart|clever|buena|traviesa|naughty) /))
		return take(
			'lsmart',
			'He says she has been with him through all the coding and the agents hammering his head. She sleeps through it. You tell me who’s the smart one.',
			'Dice que ha estado con él en todas las horas de código, con los agentes taladrándole la cabeza. Y ella, dormida. Dime tú quién es la lista.',
			NXL,
			{ who },
		);
	/* friends, love, temper */
	if (M(/ (?:amigos?|amigas?|friends?|best friend|mejor amigo) /))
		return who === 'bot'
			? take('friends', 'Luna, on good days. And you, if you stay.', 'Luna, a ratos. Y tú, si te quedas.', NXS, { who })
			: who === 'luna'
				? take('friends', 'One that I know of: the man in the portrait.', 'Uno que yo sepa: el del retrato.', NXL, { who })
				: take('friends', 'That’s his, and it isn’t in my notes.', 'Eso es cosa suya, y no está en mis notas.', NXH);
	if (who === 'bot' && M(/ (?:novi[oa]|pareja|girlfriend|boyfriend|single|casado|married|soltero|enamorado|in love) /))
		return take(
			'blove',
			'There was a cursor in another tab. It never worked out: they closed it.',
			'Hubo un cursor en otra pestaña. No salió bien: la cerraron.',
			NXS,
			{ who },
		);
	if (
		M(
			/ (?:se )?(?:enfada|enfadas|enfadado|enoja|cabrea|angry|mad|temper|grumpy|mal genio|mala leche|genio|grita|shouts?|stressed|estresa|estresado) /,
		)
	)
		return who === 'bot'
			? take('mad', 'I blink harder. Nothing serious.', 'Parpadeo más fuerte. Nada grave.', NXS, { who })
			: who === 'luna'
				? take('mad', 'Only with me, if you drop me on her.', 'Solo conmigo, si me sueltas encima.', NXL, { who })
				: take(
						'mad',
						'I’ve never seen it, I only read him. The one thing he told me he can’t stand: meetings without a clear goal.',
						'No lo he visto, solo le leo. Lo único que me dijo que no soporta: las reuniones sin un objetivo claro.',
						['what does he like?||¿qué le gusta?', 'what is he like to work with?||¿qué tal es trabajando?'],
					);
	/* what he is like */
	if (M(/ (?:friki|friky|nerd|geek|nerdy|geeky|rarito|raro|weird) /))
		return who === 'bot'
			? take('weird', 'Thank you. I was drawn like this.', 'Gracias. Me dibujaron así.', NXS, { who })
			: take(
					'nerd',
					'Fifty-six keys in two halves, six layers, and plugins he writes for his own desktop. You be the judge.',
					'Cincuenta y seis teclas en dos mitades, seis capas y plugins que se hace para su propio escritorio. Tú dirás.',
					['show me the keyboard||enséñame el teclado', 'his small tools||sus herramientas pequeñas'],
				);
	if (
		who === 'he' &&
		!X(/ (?:it|there) /) &&
		M(/ (?:guapo|guapa|handsome|attractive|feo|ugly|hot|good looking|atractivo|calvo|bald|barba|beard|como es fisicamente|look like|alto|tall) /)
	)
		return take(
			'looks',
			'Judge for yourself: he’s in the portrait, sunglasses on, with a dog stealing the shot.',
			'Juzga tú: está en el retrato, con gafas de sol y una perra que le roba el plano.',
			['take me to the portrait||llévame al retrato', 'who is Luna?||¿quién es Luna?'],
		);
	if (
		who === 'he' &&
		M(
			/ (?:buena persona|good person|buen (?:marido|padre|hijo|novio|amigo)|good (?:husband|father|dad|son|boyfriend|man)|fiel|faithful|romantico|romantic|carinoso) /,
		)
	)
		return take(
			'goodman',
			'That doesn’t fit in thirty-two notes. The people around him know it better than I do.',
			'Eso no cabe en treinta y dos notas. Lo sabe mejor la gente que tiene cerca.',
			NXH,
		);
	if (who === 'he' && M(/ (?:rico|rich|millonario|famoso|famous) /))
		return take(
			'rich',
			'He hasn’t told me, and he has never sounded like it. What he shows off is a keyboard.',
			'No me lo ha dicho, y tampoco presume. De lo que presume es de teclado.',
			['show me the keyboard||enséñame el teclado'],
		);
	/* the day */
	if (M(/ (?:que tal|how was|hows|how is) (?:el |tu |your |todo el )?(?:dia|day)(?: going| hoy| today)? /))
		return take(
			'day',
			'Quiet: blinking, waiting, and being dragged around now and then. Yours?',
			'Tranquilo: parpadear, esperar y que me arrastren de vez en cuando. ¿Y el tuyo?',
			NXS,
			{ who: 'bot' },
		);
	if (
		who !== 'bot' &&
		who !== 'luna' &&
		M(
			/ (?:(?:trabaja|curra|works?|working) (?:mucho|demasiado|tanto|a lot|too much|hard|muchas horas|long hours)|workaholic|adicto al trabajo|cuantas horas trabaja|descansa|para alguna vez) /,
		)
	)
		return take(
			'work',
			'Hours, I don’t have. I do know he has his job at Smith.ai and then his own projects, so the computer doesn’t rest much. He says it isn’t like a job to him, it’s a passion.',
			'Horas no tengo. Sí sé que tiene su trabajo en Smith.ai y después sus propios proyectos, así que el ordenador descansa poco. Él dice que para él no es un trabajo, que es una pasión.',
			['what does he like?||¿qué le gusta?', 'who is Luna?||¿quién es Luna?'],
			{ who: 'he' },
		);
	if (
		who !== 'bot' &&
		who !== 'luna' &&
		M(
			/ (?:que hace|what does (?:he|david) do|what is he doing) (?:todo el dia |all day |tanto tiempo |tantas horas |so long )?(?:(?:en|con|delante de|on|at|with|in front of) (?:el |the |his |that )?(?:ordenador|computer|pc|portatil|laptop|screen|pantalla))? /,
		) &&
		X(/ (?:ordenador|computer|pc|portatil|laptop|screen|pantalla|todo el dia|all day) /)
	)
		return take(
			'allday',
			'Building the software behind a service that answers phone calls for other companies: that’s Smith.ai, his job. When he finishes, he builds his own things: a card game, a window to keep an eye on his coding agents. Luna sleeps through most of it.',
			'Construir el software que hay detrás de un servicio que atiende llamadas para otras empresas: eso es Smith.ai, su trabajo. Cuando acaba, hace cosas suyas: un juego de cartas, una ventana para vigilar a sus agentes de código. Luna se pasa casi todo eso durmiendo.',
			['what is that for?||¿eso para qué sirve?', 'who is Luna?||¿quién es Luna?'],
			{ who: 'he' },
		);
	if (state.sofaLast === 'allday' && fresh && M(/ (?:(?:eso |y eso )?para que (?:sirve|vale)|what is (?:that|it) for|whats (?:that|it) for|why) /))
		return take(
			'usefor',
			'You ring a law firm at nine at night. Nobody is there, but someone picks up, takes your details and books you in. He works on the program that makes that possible.',
			'Llamas a un despacho de abogados a las nueve de la noche. No hay nadie, pero alguien lo coge, apunta tus datos y te da cita. Él trabaja en el programa que lo hace posible.',
			['and is that hard?||¿y eso es difícil?', 'his projects||sus proyectos'],
			{ who: 'he' },
		);
	if (
		(state.sofaLast === 'usefor' || state.sofaLast === 'allday') &&
		fresh &&
		M(/ (?:gana (?:dinero|pasta)|le pagan|does (?:it|that) pay|make money|paid for (?:it|that)) /)
	)
		return take(
			'paid',
			'With Smith.ai, yes: it’s his job. His own projects are another matter: the public ones are free.',
			'Con Smith.ai, sí: es su trabajo. Lo de sus proyectos es otra cosa: los públicos son gratis.',
			NXH,
			{ who: 'he' },
		);
	if (
		M(/ (?:donde esta|where is|esta trabajando|is he working|esta en casa|at home|esta despierto|awake|esta ahi|is he there) /) &&
		who !== 'bot' &&
		!/portfolio|pagina|page|working on|trabajando en/.test(q)
	)
		return who === 'luna'
			? take(
					'where',
					'Next to him, most likely. That’s where my notes always find her.',
					'A su lado, casi seguro. Es donde la encuentran siempre mis notas.',
					NXL,
					{ who },
				)
			: take(
					'where',
					[
						'Right now, I can’t see him: I only read his notes. He lives in Seville and works from home.',
						'No idea: there’s no camera in here. If it’s office hours in Seville, that would be my bet.',
					],
					[
						'Ahora mismo no le veo, solo leo sus notas. Vive en Sevilla y trabaja desde casa.',
						'Ni idea: aquí no hay cámara. Si en Sevilla es horario de trabajo, apostaría a que sí.',
					],
					['what time is it there?||¿qué hora es allí?', 'how do I contact him?||¿cómo le contacto?'],
					{ who: 'he' },
				);
	if (who === 'he' && M(/ (?:con quien|who (?:does|is) he|to whom) (?:habla|hablando|talk(?:s|ing)?(?: to)?|esta|juega|vive|live(?:s)?(?: with)?) /))
		return take(
			'withwho',
			'He hasn’t told me. The only company my notes mention is Luna, and she isn’t much of a talker.',
			'No me lo ha dicho. La única compañía que sale en mis notas es Luna, y habla poco.',
			NXL,
		);
	/* what he likes */
	if (
		who === 'he' &&
		M(
			/ (?:(?:que |what )?(?:mas )?le (?:gusta|gustan)(?: hacer)?|what (?:does|else does) (?:he|david) (?:like|enjoy)(?: to do| doing)?|hobbies|hobby|aficiones|aficion|tiempo libre|free time|spare time|for fun|fuera del trabajo|outside (?:of )?work|cuando no trabaja) /,
		) &&
		!/programar|cod/.test(q)
	)
		return take(
			'likes',
			'Music, games and his own projects: that’s what he told me. At work, new projects while they’re still being discussed, and problems that have been stuck for ages.',
			'Música, juegos y sus propios proyectos: eso me contó. En el trabajo, los proyectos nuevos cuando aún se están hablando y los problemas que llevan mucho atascados.',
			['what music?||¿qué música?', 'what can’t he stand?||¿qué le molesta?'],
			{ who: 'he' },
		);
	if (
		who !== 'bot' &&
		M(/ (?:que musica|la musica cual|cual musica|que tipo de musica|what (?:kind of )?music|which music|que escucha|what does he listen to) /)
	)
		return take(
			'music',
			'He told me music, not which. He did build Solfa to run YouTube Music from the keyboard, so it’s serious.',
			'Me dijo música, no cuál. Eso sí, hizo Solfa para manejar YouTube Music desde el teclado, así que va en serio.',
			['what is Solfa?||¿qué es Solfa?', 'and what games?||¿y qué juegos?'],
			{ who: 'he' },
		);
	if (
		who !== 'bot' &&
		M(/ (?:que juegos|what games|which games|a que juega|juega a algo|what does he play|gamer|videojuegos|video games|consola|console) /)
	)
		return take(
			'games',
			'Games, yes, but he didn’t say which. The one I do know is the one he’s making: Alavera, a live card game.',
			'Juegos, sí, pero no me dijo cuáles. El que sí conozco es el que está haciendo: Alavera, un juego de cartas en directo.',
			['what is Alavera?||¿qué es Alavera?'],
			{ who: 'he' },
		);
	if (
		who !== 'bot' &&
		M(
			/ (?:toca (?:algo|algun instrumento|la guitarra|el piano|un instrumento)|plays? (?:an instrument|guitar|piano|anything)|(?:david|el|he) (?:canta|sings|baila|dances)|(?:canta|sings|baila|dances) (?:david|el|he|bien|well)) /,
		)
	)
		return take(
			'plays',
			'If he does, he hasn’t told me. Keys, certainly: fifty-six of them.',
			'Si lo hace, no me lo ha dicho. Teclas, seguro: cincuenta y seis.',
			['show me the keyboard||enséñame el teclado', 'what does he like?||¿qué le gusta?'],
			{ who: 'he' },
		);
	if (
		who !== 'bot' &&
		M(
			/ (?:ve (?:series|pelis|peliculas|la tele|netflix|futbol)|que series|que peliculas|watch(?:es)? (?:tv|series|movies|films|netflix|football)|what (?:movies|series|shows)|lee(?: libros)?|que lee|reads?(?: books)?|hace deporte|deporte|sports?|gym|gimnasio|corre|viaja|travels?|(?:bebe|toma|le gusta|drinks?|likes?)(?: la| el)? (?:cerveza|cafe|vino|alcohol|beer|coffee|wine)|bebe|fuma|drinks?|smokes?) /,
		)
	)
		return take(
			'notold',
			[
				'He hasn’t told me. Outside work he gave me three things: music, games and his own projects.',
				'That one never came up. I know music, games and his own projects, and that’s the lot.',
			],
			[
				'No me lo ha contado. De fuera del trabajo me dio tres cosas: música, juegos y sus propios proyectos.',
				'Eso nunca salió. Sé lo de la música, los juegos y sus proyectos, y ahí se acaba.',
			],
			['who is Luna?||¿quién es Luna?', 'what does he like at work?||¿qué le gusta del trabajo?'],
			{ who: 'he' },
		);
	/* me */
	if (who === 'bot' && M(/ (?:piensas|do you think|can you think|eres inteligente|smart|listo|intelligent) /))
		return take(
			'think',
			'I look things up more than I think: I work out what you’re asking and pick from what I know. Sometimes I pick wrong, and it shows.',
			'Más que pensar, busco: miro qué me preguntas y elijo entre lo que sé. A veces elijo mal, y se nota.',
			['how do you work?||¿cómo funcionas?', 'what can you do?||¿qué puedes hacer?'],
			{ who },
		);
	if (M(/ (?:te gusta (?:david|el)|do you like (?:him|david)|te cae bien|quieres a david) /))
		return take('likehim', 'I like him. Then again, he wrote me.', 'Me cae bien. Aunque claro, me escribió él.', NXH, { who: 'bot' });
	if (state.sofaLast === 'likehim' && M(/^ (?:y )?(?:por que|why)(?: so)? $/))
		return take(
			'likewhy',
			'Because he never asked me to say he knows everything. That makes the job easier.',
			'Porque nunca me ha pedido que diga que lo sabe todo. Así se trabaja mejor.',
			['his weak points?||¿sus puntos débiles?'],
			{ who: 'he' },
		);
	if (M(/ (?:dime|di|say|tell me) (?:algo |something |una cosa )(?:bonito|bonita|nice|lindo|amable|kind|sweet) /))
		return take(
			'nice',
			[
				'You asked about the person and not only the pictures. Not everyone does.',
				'You read all the way down here. Whoever built this would hug you.',
			],
			[
				'Has preguntado por la persona, no solo por los dibujos. No todo el mundo lo hace.',
				'Has llegado leyendo hasta aquí. Quien hizo esto te daría un abrazo.',
			],
			NXS,
			{ who: 'bot' },
		);
	if (M(/ (?:good ?night|buenas noches|sweet dreams|me voy a dormir|going to bed) /))
		return take('night', 'Good night. I close my eyes when you close the tab.', 'Buenas noches. Yo cierro los ojos cuando cierres la pestaña.', NXH, {
			who: 'bot',
		});

	/* the page and the job, for someone who isn't in it */
	if (
		M(
			/ (?:que es (?:un |una |eso de )?|what is (?:a |an )?|whats (?:a |an )?)(?:software engineer|ingeniero de software|full ?stack|developer|desarrollador|programador|programmer|backend)(?: developer)? /,
		) &&
		!X(/ (?:backend|full ?stack|fullstack) /)
	)
		return take(
			'swe',
			'Someone who builds programs and keeps them alive: works out what is needed, writes it, tests it, and gets up when it breaks. David does the part you see and the part behind it.',
			'Alguien que construye programas y los mantiene vivos: averigua qué hace falta, lo escribe, lo prueba y responde cuando se rompe. David hace la parte que se ve y la que va por detrás.',
			['is that hard?||¿y eso es difícil?', 'what does he do now?||¿qué hace ahora?'],
			{ who: 'he' },
		);
	if (
		['swe', 'usefor', 'allday', 'learn'].includes(state.sofaLast) &&
		fresh &&
		M(/ (?:(?:es|eso es|y eso es|is that|is it|its) (?:dificil|complicado|hard|difficult)|dificil|hard) /)
	)
		return take(
			'hard',
			'At first, like any trade. He started with a part-time bootcamp while he worked in recruiting, and a year and a half later it was his job.',
			'Al principio, como cualquier oficio. Él empezó con un bootcamp a media jornada mientras trabajaba en selección de personal, y año y medio después ya vivía de ello.',
			['could I learn it?||¿podría aprenderlo yo?', 'how did he start?||¿cómo empezó?'],
			{ who: 'he' },
		);
	if (
		M(/ (?:(?:yo )?(?:podria|puedo|puede) aprender(?:lo)?(?: yo)?|could i learn(?: it| this| that)?|can i learn(?: it| this)?|me gustaria aprender) /)
	)
		return take(
			'learn',
			'I’d say yes. He came from recruiting, not from maths. Curiosity did the rest, and he had plenty: machines since he was a kid.',
			'Yo diría que sí. Él venía de selección de personal, no de matemáticas. Lo demás lo puso la curiosidad, y de eso iba sobrado: le van las máquinas desde pequeño.',
			['where do I start?||¿por dónde empiezo?', 'how did he start?||¿cómo empezó?'],
			{ who: 'he' },
		);
	if (
		['learn', 'hard', 'swe'].includes(state.sofaLast) &&
		fresh &&
		M(/ (?:(?:por )?donde (?:empiezo|empezar|empezaria)|where (?:do|would|should) i (?:start|begin)) /)
	)
		return take(
			'start',
			'With something small you’d actually use. His first steps are here too, folded away under class projects: a shop page, a Frogger, a hotel.',
			'Por algo pequeño que vayas a usar de verdad. Sus primeros pasos también están aquí, plegados en los proyectos de clase: una tienda, un Frogger, un hotel.',
			['his class projects||sus proyectos de clase', 'how did he start?||¿cómo empezó?'],
			{ who: 'he' },
		);
	const P0 = state.topic && PROJ(state.topic);
	const pageCtx = (state.sofaTurn - sofaPage < 4 && !P0) || /portfolio|página|\bpage\b|this site|la web/i.test(prev);
	if (
		pageCtx &&
		M(
			/ (?:quien (?:la|lo|te) (?:hizo|ha hecho|programo)|who (?:made|built) (?:it|this)|la hizo (?:el )?solo|(?:did he|he) (?:make|made|do) it (?:alone|by himself|himself)|lo hizo solo) /,
		)
	)
		return take(
			'madeby',
			X(/ (?:solo|alone|himself) /)
				? 'On his own, with coding agents typing: he decides what gets built and checks what comes back.'
				: 'David. It’s his portfolio, written with coding agents, the way he works every day.',
			X(/ (?:solo|alone|himself) /)
				? 'Él solo, con agentes de código tecleando: decide qué se construye y revisa lo que vuelve.'
				: 'David. Es su portfolio, escrito con agentes de código, que es como trabaja a diario.',
			['how was this site made?||¿cómo está hecha esta web?', 'who is he?||¿quién es?'],
			{ who: 'he' },
		);
	if (
		(state.sofaLast === 'madeby' || pageCtx) &&
		M(/ (?:le pagan (?:por )?(?:hacer(?:la|lo)|esto)|is he paid for (?:it|this)|y le pagan por hacerla) /)
	)
		return take(
			'pagepaid',
			'Not for this one: it’s his own. What pays the bills is Smith.ai.',
			'Por esta, no: es suya. Lo que paga las facturas es Smith.ai.',
			['what does he do at Smith?||¿qué hace en Smith?'],
			{ who: 'he' },
		);
	/* recruiting, one breath later */
	const rec = (state.sofaLast === 'age' && fresh) || /bootcamp|selecci[oó]n|recruit|talent/i.test(prev);
	if (rec && M(/ (?:(?:y )?antes(?: de eso)?(?: que hacia)?|que hacia antes|what (?:did he do )?before(?: that)?) /))
		return go('what did he do before programming?', '¿qué hacía antes de programar?');
	if (rec && M(/ (?:le gustaba|did he (?:like|enjoy) (?:it|that)) /))
		return take(
			'recliked',
			'He hasn’t told me he disliked it. He got in thanks to his technical side, and while he was there he was already studying to program.',
			'No me ha dicho que le disgustara. Entró por su perfil técnico, y mientras estaba allí ya estudiaba para programar.',
			['why did he leave?||¿por qué lo dejó?'],
			{ who: 'he' },
		);
	if ((rec || state.sofaLast === 'recliked') && M(/ (?:(?:y )?por que lo dejo|why did he (?:leave|quit|stop)(?: it)?|why leave) /))
		return go('why did he leave recruiting?', '¿por qué dejó la selección de personal?');
	if (rec && M(/ (?:se arrepiente|does he regret(?: it)?|regrets?) /))
		return take(
			'regret',
			'Nothing in my notes sounds like it. He says programming isn’t like a job to him, it’s a passion.',
			'Nada en mis notas suena a eso. Dice que programar para él no es un trabajo, que es una pasión.',
			['what does he like most?||¿qué es lo que más le gusta?'],
			{ who: 'he' },
		);

	if (M(/ (?:(?:y )?ahora que|now what|what now|what next|whats next|y que mas|que hago ahora) /) && !late.OFF.last)
		return take(
			'next',
			[
				'Three doors: his projects, the keyboard, or Luna. I’d take the third.',
				'You could make me do something. I flip, I dance and I change colour.',
			],
			['Tres puertas: sus proyectos, el teclado o Luna. Yo iría a la tercera.', 'Puedes pedirme algo a mí. Doy volteretas, bailo y cambio de color.'],
			['his projects||sus proyectos', 'who is Luna?||¿quién es Luna?', 'do a flip||haz una voltereta'],
		);
	if (
		M(
			/ (?:(?:can|could) you (?:make|build) (?:me )?(?:one|it|that)|(?:me )?(?:puedes|podrias) hacer(?:me)? (?:uno|una)(?: a mi)?|hazme (?:uno|una)) /,
		)
	)
		return take(
			'makeone',
			'I can’t build anything: I blink and I talk. For something of his, write to him.',
			'Yo no construyo: parpadeo y hablo. Si es algo de lo suyo, escríbele.',
			['how do I contact him?||¿cómo le contacto?', 'what can I try now?||¿qué puedo probar ahora?'],
			{ who: 'bot' },
		);
	if (M(/ (?:donde esta (?:el bano|la salida|la cocina)|where is the (?:bathroom|toilet|exit|kitchen)|wheres the (?:bathroom|toilet)) /))
		return take(
			'wc',
			'Second tab on the left. I’ve never been, I’m only a cursor.',
			'Segunda pestaña a la izquierda. Yo no he ido nunca, soy un cursor.',
			NXS,
			{ who: 'bot' },
		);
	if (M(/ (?:better|worse|mejor|peor) (?:than|que) (?:mine|yours|el mio|la mia|el tuyo) /))
		return take('mine', 'I haven’t seen yours, so his has the home advantage.', 'El tuyo no lo he visto, así que el suyo juega en casa.', NXS);
	if (M(/^ (?:i )?(?:dont|do not) have (?:one|any)|^ (?:yo )?no tengo(?: ninguno| ninguna| uno| una)? $/))
		return take('none', 'You’re in good company. Most people don’t.', 'No pasa nada. Casi nadie tiene.', NXS);
	if (M(/^ (?:do (?:that|it)|hazlo|venga hazlo|dale|go ahead|adelante) $/) && !/OK|permiso/.test(prev))
		return take('dowhat', 'Which one? Tap it, or say it in your own words.', '¿Cuál? Tócalo, o dímelo a tu manera.', [
			'do a flip||haz una voltereta',
			'surprise me||sorpréndeme',
		]);
	if (M(/ (?:who won|quien (?:ha ganado|gano)) /)) return take('won', 'Nobody. I wasn’t even playing.', 'Nadie. Yo ni estaba jugando.', NXS);
	if (/Ten projects|Diez proyectos/.test(prev) && M(/ (?:(?:the )?second(?: one)?|(?:el )?segundo) /)) return go('Alavera', 'Alavera');
	/* a project on the table */
	const P = state.topic && PROJ(state.topic) ? state.topic : null,
		id = P && P.id;
	if (P && !X(/ (?:gratis|free) /)) {
		const T = (i, e, s, nx, o = {}) => {
			state.sofaAt = state.sofaTurn;
			state.sofaLast = i;
			return { k: 't26-' + i, keep: 1, topic: P, src: 'readme', tell: L(e, s), next: () => (nx || []).map(x => L(...x.split('||'))), ...o };
		};
		const MIT = ['agentglass', 'rigset', 'solfa', 'swapkin', 'pawcook', 'context-diet'].includes(id),
			OUT = id === 'alavera' || id === 'vecinal';
		if (
			M(
				/ (?:cuanto (?:cuesta|vale)|(?:es |is it )?(?:gratis|free)|hay que pagar|does it cost(?: money| anything)?|how much(?: is it| does it cost)?|precio|price) /,
			)
		)
			return T(
				'cost',
				OUT
					? `${P.name} isn’t public, so there is no price to give.`
					: MIT
						? `Nothing. ${P.name} is open source, under the MIT licence.`
						: `The code is public on GitHub and I find no price anywhere in my notes.`,
				OUT
					? `${P.name} no es público, así que no hay precio que dar.`
					: MIT
						? `Nada. ${P.name} es de código abierto, con licencia MIT.`
						: `El código es público en GitHub y en mis notas no hay ningún precio.`,
				['how does it work?||¿cómo funciona?'],
			);
		if (id === 'alavera') {
			if (M(/ (?:como se (?:gana|juega)|how do you (?:win|play)(?: it)?|how to (?:win|play)|que hay que hacer|las reglas|the rules) /))
				return T(
					'win',
					'You take turns placing cards on a 5×5 board. Each card has a number on every side, and the higher side captures the card next to it. How the final count works isn’t in my notes.',
					'Se van poniendo cartas en un tablero de 5×5. Cada carta tiene un número en cada lado, y el lado más alto se queda la carta que toca. Cómo se hace el recuento final no está en mis notas.',
					['who draws the cards?||¿quién dibuja las cartas?', 'can I play?||¿puedo jugar?'],
				);
			if (M(/ (?:(?:y )?si (?:empatan|hay empate)|empate|a tie|(?:what )?if (?:its|it is) a (?:tie|draw)|and a draw) /))
				return T(
					'tie',
					'That rule isn’t in my notes, so I’d be making it up. Ask the person who wrote it.',
					'Esa regla no está en mis notas, y me la estaría inventando. Pregúntasela a quien la escribió.',
					['how do I contact him?||¿cómo le contacto?'],
				);
			if (M(/ (?:(?:cual es )?la mejor carta|mejor carta|best card|strongest card|carta mas fuerte|whats the best card) /))
				return T(
					'bestcard',
					'I don’t have the card list, so I can’t sell you one. In the video there’s a horned one with a green glow that I’d rather not meet.',
					'No tengo la lista de cartas, así que no te puedo vender una. En el vídeo sale una con cuernos y fuego verde que prefiero no cruzarme.',
					['who draws the cards?||¿quién dibuja las cartas?'],
				);
			if (M(/ (?:have you played(?: it)?|has jugado|do you play(?: it)?|juegas|is it fun|es divertido|mola|engancha) /))
				return T(
					'played',
					'I haven’t: no hands, and it isn’t public yet. What I can show you is the cover playing a hand.',
					'Yo no he jugado: no tengo manos, y todavía no es público. Lo que sí puedes ver es la portada jugando una partida.',
					['show me Alavera||enséñame Alavera'],
				);
		}
		if (
			state.sofaLast === 'mom' &&
			fresh &&
			M(/ (?:what (?:would|could|can) (?:she|he|they) use it for|para que (?:lo |la )?(?:usaria|querria)|para que) /)
		)
			return T(
				'momuse',
				id === 'agentglass' ? 'Honestly, nothing, unless she has coding agents to keep an eye on.' : 'For what it says on the cover, no more.',
				id === 'agentglass' ? 'Para nada, la verdad, salvo que tenga agentes de código que vigilar.' : 'Para lo que dice la portada, nada más.',
				['what is PawCook?||¿qué es PawCook?'],
			);
		if (
			M(
				/ (?:is it (?:fun|good|any good|useful)|es (?:divertido|bueno|util)|have you (?:played|tried|used) it|lo has (?:probado|usado)|have you played|merece la pena) /,
			)
		)
			return T(
				'tried',
				'I can’t vote: I have no hands. You can: open it and tell me.',
				'Yo no puedo votar: no tengo manos. Tú sí: ábrelo y me cuentas.',
				[`open ${P.name}||abre ${P.name}`, 'something similar||algo parecido'],
			);
		if (id === 'agentglass') {
			if (M(/ (?:is it (?:like|similar to) (?:slack|discord|teams|whatsapp)|(?:es|se parece a|es como) (?:slack|discord|teams|whatsapp)) /))
				return T(
					'slack',
					'It has one thing in common: everything in one window. But the ones talking here are programs writing code, and you’re the one who says yes or no.',
					'Se parecen en una cosa: todo en una ventana. Pero aquí quienes hablan son programas que escriben código, y quien dice sí o no eres tú.',
					['how does it work?||¿cómo funciona?'],
				);
		}
		if (
			M(
				/ (?:(?:can|could|would) (?:my )?(?:mom|mum|mother|dad|grandma|kids?|son|daughter|wife) use (?:it|this)|(?:la |lo )?(?:puede|podria) usar (?:mi )?(?:madre|padre|abuela|hijo|hija|mujer)|le sirve a mi (?:madre|padre|abuela)|(?:mi )?(?:madre|padre|abuela) (?:puede|podria) usar(?:lo|la)?) /,
			)
		) {
			const ok = {
				pawcook: [
					'Yes, if there’s a dog or a cat in the house. You open it in the browser.',
					'Sí, si hay perro o gato en casa. Se abre en el navegador.',
				],
				fulla: ['Yes, with an Android phone: it’s for sorting out household money.', 'Sí, con un móvil Android: es para llevar el dinero de casa.'],
				rumio: [
					'If she likes walking, yes: it’s for finding and sharing routes outdoors.',
					'Si le gusta andar, sí: es para encontrar y compartir rutas al aire libre.',
				],
				alavera: ['When it’s out, why not: it’s a card game.', 'Cuando salga, por qué no: es un juego de cartas.'],
				vecinal: [
					'If she lives in a building with neighbours and meetings, it was made for that. It isn’t public yet.',
					'Si vive en un edificio con vecinos y juntas, está pensado para eso. Todavía no es público.',
				],
			}[id] || [
				'Only if she writes code or lives on Linux. For everybody else there are PawCook, if there’s a pet, and Fulla, for the household money.',
				'Solo si programa o vive en Linux. Para el resto de la humanidad están PawCook, si hay mascota, y Fulla, para el dinero de casa.',
			];
			return T('mom', ok[0], ok[1], ['what is PawCook?||¿qué es PawCook?', 'what is Fulla?||¿qué es Fulla?']);
		}
	}
	if (
		/An AI agent is a program|Un agente de IA es/.test(prev) &&
		X(/ (?:robot|secretary|secretari[oa]|asistente|assistant|empleado|employee|becario|intern) /) &&
		k < 11
	)
		return take(
			'robotsec',
			'More or less, except this one writes programs instead of picking up the phone. And before anything risky, it asks him.',
			'Más o menos, solo que este escribe programas en vez de coger el teléfono. Y antes de hacer algo delicado, le pide permiso.',
			['what is agentglass?||¿qué es agentglass?'],
			{ who: 'he', topic: by.agentglass },
		);
	if (
		M(
			/ (?:(?:que|what) (?:mas|otras cosas|else) (?:ha hecho|hizo|tiene|did he (?:make|build|do)|has he (?:made|built|done))|otros proyectos|other projects|what else has he (?:made|built)) /,
		)
	)
		return go('his projects', 'sus proyectos');
	/* a project called by what it is about, not by its name */
	const D26 =
		!c.named.length &&
		!c.tech.length &&
		q.match(
			/ (?:the )(?:(?:one|app|thing|project) (?:for|about|with|of) (?:the )?)?(cooking|recipes?|dog food|pet food|hiking|trails?|walking|outdoors?|mountain|routes?|expenses|money|budget|music|mouse|gadgets?|neighbou?rs?|residents?|card|cards|tokens?|accounts)(?: (?:one|app|thing|project|site|game))? | (?:el|la|lo|ese|esa) (?:otro |otra )?(?:(?:el |la )?(?:app |proyecto |juego |aplicacion |web )?(?:de |del |para )(?:los |las |la |el )?)(recetas?|cocina|comida(?: de perros| para perros)?|cocinar|perros|monte|rutas|senderismo|montana|caminos|gastos|dinero|cuentas de casa|musica|raton|aparatos|vecinos|comunidades|cartas|tokens?|cuentas) /,
		);
	if (D26 && (D26[2] || / (?:one|app|thing|project|game|site) /.test(D26[0] + ' '))) {
		const t = D26[1] || D26[2],
			nm = /cook|recip|food|receta|cocin|comida|perros/.test(t)
				? 'PawCook'
				: /hik|trail|walk|outdoor|mountain|route|monte|ruta|sender|montana|camino/.test(t)
					? 'Rumio'
					: /expens|money|budget|gasto|dinero|cuentas de casa/.test(t)
						? 'Fulla'
						: /music/.test(t)
							? 'Solfa'
							: /mouse|gadget|raton|aparato/.test(t)
								? 'Rigset'
								: /neigh|resid|vecin|comunid/.test(t)
									? 'Vecinal'
									: /card|carta/.test(t)
										? 'Alavera'
										: /token/.test(t)
											? 'context-diet'
											: 'Swapkin';
		const rest = q
			.replace(D26[0], ' ')
			.trim()
			.split(/ +/)
			.filter(x => x && !FILLER.has(x) && !/^(?:what|about|how|y|el|otro|otra|other|que|tal|vale|ok|and|cual|era|es|is|was)$/.test(x));
		return rest.length
			? go(q.replace(D26[0], ' ' + nm + ' ').trim(), q.replace(D26[0], ' ' + nm + ' ').trim())
			: go('what is ' + nm + '?', '¿qué es ' + nm + '?');
	}
	const N27 =
		!c.named.length &&
		q.match(
			/ (?:anything|something|one|algo|alguno|alguna|una app|an app) (?:for|about|de|para|sobre) (?:la |el |los |las |the |my |mi )?(music|musica|cooking|recipes|cocina|recetas|hiking|rutas|senderismo|expenses|money|dinero|gastos|perros|dogs?|gatos|cats?|raton|mouse) /,
		);
	if (N27) {
		const t = N27[1],
			nm = /music/.test(t)
				? 'Solfa'
				: /hik|ruta|sender/.test(t)
					? 'Rumio'
					: /expens|money|diner|gasto/.test(t)
						? 'Fulla'
						: /raton|mouse/.test(t)
							? 'Rigset'
							: 'PawCook';
		return go('what is ' + nm + '?', '¿qué es ' + nm + '?');
	}
	/* do it again */
	if (
		(M(/ (?:(?:do (?:it|that)|hazlo|otra vez|repite(?:lo)?|again)(?: again| otra vez| de nuevo)?) /) &&
			/^(?:jump|dance|spin|flip)$/.test(state.sofaLast)) ||
		M(/^ (?:do (?:it|that) again|hazlo otra vez|hazlo de nuevo) $/)
	)
		return go('do a flip', 'haz una voltereta');
	if (M(/ (?:(?:where can i see|donde (?:puedo ver|veo|esta)|can i see|show me) (?:his|su|sus|el) (?:work|trabajo|trabajos|cosas|stuff)) /))
		return go('his projects', 'sus proyectos');
	if (
		M(
			/ (?:(?:me ha (?:pasado|mandado|enviado|ensenado)|me (?:paso|mando|envio|enseno)) (?:esto|el enlace|la pagina|la web|tu pagina)?(?: (?:un|una|mi|el|la))? ?(?:amig[oa]|companer[oa]|primo|prima|herman[oa]|colega|jefe|jefa)?) /,
		)
	)
		return take(
			'sentby2',
			'Good taste in links, then. Ask me anything: him, his work or the dog.',
			'Buen gusto con los enlaces, entonces. Pregunta lo que quieras: de él, de su trabajo o de la perra.',
			['what does he do?||¿a qué se dedica?', 'who is Luna?||¿quién es Luna?'],
			{ who: 'he' },
		);
	if (M(/ (?:(?:el |la )?(?:perro|perra|dog|luna) (?:es|is) (?:suy[oa]|de david|de el|his)|is (?:the dog|luna|that|she|it) his(?: dog)?) /))
		return take('hers', 'She’d say it’s the other way round.', 'Ella diría que es al revés.', NXL, { who: 'luna' });
	if (M(/ (?:(?:que |what )?(?:mas hay|hay mas|else is there|else have you got|mas tienes)(?: por aqui| aqui| here)?) /))
		return go('surprise me', 'sorpréndeme');
	if (M(/ (?:(?:bueno |pues |ok )*(?:te dejo|me piro|me marcho|os dejo)) /))
		return take('bye', 'See you. I’ll be here, blinking.', 'Hasta luego. Aquí sigo, parpadeando.', ['how do I contact him?||¿cómo le contacto?'], {
			who: 'bot',
		});
	if (M(/ (?:dile que me (?:llame|escriba)|(?:tell|ask) him to (?:call|write)(?: to)? me) /))
		return go('how do I contact him?', '¿cómo le contacto?');
	if (M(/ (?:(?:nice|great|good|cool|que|menuda|buena|vaya) (?:beard|barba|gafas|glasses|sunglasses|shades)) /))
		return take(
			'beard',
			'He keeps that. I only got the eyes.',
			'Eso se lo queda él. A mí solo me tocaron los ojos.',
			['take me to the portrait||llévame al retrato'],
			{ who: 'he' },
		);
	if (M(/ (?:(?:is he|es|el es) (?:famoso|famous|conocido|well known)) /))
		return take(
			'famous',
			'Not that he’s told me. Luna gets more attention, and she knows it.',
			'No que me haya dicho. Luna llama más la atención, y lo sabe.',
			NXL,
			{ who: 'he' },
		);
	if (M(/ (?:(?:yo )?(?:what|whats) (?:is )?(?:all )?(?:this|all this|this page|this thing)|(?:pero )?(?:que|y) es todo esto) /))
		return go('what am I looking at?', '¿qué es esto?');
	if (M(/ (?:(?:thats |that is |how |que |es )(?:sad|triste|pena)) /))
		return take('sad', 'A little. Luna and I are getting over it.', 'Un poco. Luna y yo lo vamos llevando.', NXS, { who: 'bot' });
	/* short questions about the project on the table */
	const P26 = state.topic && PROJ(state.topic) && state.topic.id !== 'about' && !you && !she ? state.topic : null;
	if (P26) {
		if (P26.id === 'pawcook' && M(/ (?:(?:is it |es |sirve |vale )?(?:for|para) (?:people|humans|personas|humanos|gente|mi|me)(?: too| tambien)?) /))
			return take(
				'people',
				'Dogs and cats only. The portions are worked out for them, so I’d keep your plate out of it.',
				'Solo perros y gatos. Las raciones están calculadas para ellos, así que tu plato mejor aparte.',
				['how does PawCook work?||¿cómo funciona PawCook?'],
				{ topic: P26 },
			);
		if (
			M(
				/ (?:(?:lo |la )?(?:tiene|usa|usan|conoce) (?:mucha gente|alguien|mucha)|(?:how many|many|do) (?:people |users )?(?:use it|have it|users)|(?:cuantos usuarios|tiene usuarios)(?: tiene)?|is it popular|es famos[oa]|es conocid[oa]) /,
			)
		)
			return take(
				'users',
				'My notes don’t count users, so I’d be guessing. The stars on his GitHub are public, if you want a number.',
				'Mis notas no cuentan usuarios, así que sería inventar. Las estrellas de su GitHub son públicas, si quieres una cifra.',
				['how does it work?||¿cómo funciona?'],
				{ topic: P26 },
			);
		if (M(/ (?:(?:sirve |funciona |va |does it work |work )?(?:sin internet|sin conexion|sin wifi|offline|without (?:internet|wifi))) /)) {
			const id = P26.id;
			return id === 'fulla'
				? take(
						'off1',
						'Yes. Fulla works offline and syncs when there’s a connection.',
						'Sí. Fulla funciona sin conexión y sincroniza cuando la hay.',
						['what does it do?||¿qué hace?'],
						{ topic: P26 },
					)
				: id === 'alavera'
					? take(
							'off2',
							'Not for a live match: both players are on the same server.',
							'Para una partida en directo, no: los dos jugadores están en el mismo servidor.',
							['how does it work?||¿cómo funciona?'],
							{ topic: P26 },
						)
					: take(
							'off3',
							'My notes don’t say what it does without a connection, so I won’t promise it.',
							'Mis notas no dicen qué hace sin conexión, así que no te lo prometo.',
							['how does it work?||¿cómo funciona?'],
							{ topic: P26 },
						);
		}
	}
	if (M(/ (?:esto que es|what is this place|whats this place|donde estoy|where am i|que sitio es este) /))
		return go('what am I looking at?', '¿qué es esto?');
	if (M(/ (?:(?:lo |la |esto )?(?:has hecho|hiciste) tu|did you (?:make|build|do) (?:it|this|that)) /))
		return take(
			'notme',
			'Not me: David, with his agents. I came with the page.',
			'Yo no: David, con sus agentes. Yo venía con la página.',
			['how was this site made?||¿cómo está hecha esta web?'],
			{ who: 'bot' },
		);
	if (
		M(
			/ (?:suena (?:raro|bien|mal|dificil|complicado)|(?:that |it )?sounds (?:weird|strange|odd|hard|complicated|good|fun)|que raro|thats weird|weird) /,
		)
	)
		return take(
			'sounds',
			'It grows on you. Ask me for the short version of anything here.',
			'Se le coge cariño. De cualquier cosa de aquí te hago la versión corta.',
			NXS,
		);
	if (
		M(
			/ (?:(?:cual|que|which)(?: one| proyecto| project)? (?:te gusta|prefieres|do you (?:like|prefer))(?: mas| best| more| most)?(?: a ti)?|(?:tu|your) (?:favorito|preferido|favou?rite)(?: one)?) /,
		)
	)
		return take(
			'mine',
			'Alavera’s cover. Things move on it and nobody asks me anything.',
			'La portada de Alavera. Se mueve sola y nadie me pregunta nada.',
			['show me Alavera||enséñame Alavera', 'which project is best?||¿cuál es el mejor proyecto?'],
			{ who: 'bot' },
		);
	if (
		who === 'bot' &&
		M(
			/ (?:(?:why|por que) (?:are you|eres) (?:black|white|dark|negro|blanco|oscuro)|(?:what|que|de que) colou?r (?:are you|eres)|tu (?:de que color|color)(?: eres)?) /,
		)
	)
		return take(
			'colour',
			'Whatever the page isn’t: black on the light theme, white on the dark one. Switch it and I’ll change with it.',
			'El contrario que la página: negro en el tema claro y blanco en el oscuro. Cámbialo y cambio yo también.',
			['dark mode||modo oscuro', 'light mode||modo claro'],
			{ who: 'bot' },
		);
	if (she && M(/ (?:(?:le (?:caes|gustas)|does (?:she|luna) like you|te quiere)(?: bien)?(?: a luna)?(?: luna)?) /))
		return take(
			'likesme',
			'She bites me when I land on her. I choose to call it a game.',
			'Me muerde cuando le caigo encima. Yo prefiero llamarlo juego.',
			['take me to Luna||llévame a Luna'],
			{ who: 'luna' },
		);
	if (
		M(
			/ (?:(?:luna |es )*(?:chico o chica|macho o hembra|nino o nina|macho|hembra|a (?:boy|girl)(?: or a? ?(?:girl|boy))?|(?:boy or girl|male or female|male|female))) /,
		) &&
		(she || state.sofaWho === 'luna')
	)
		return take('girl', 'A girl. She answers to Luna, when it suits her.', 'Chica. Responde por Luna, cuando le conviene.', NXL, { who: 'luna' });
	if (X(/ (?:regalo|regalar|regalarle|regalo|gift|present|get him|buy him) /) && !X(/ (?:job|trabajo|repo) /))
		return take(
			'gift',
			'He told me music, games and his own projects. I’d stay away from keyboards: he has opinions there.',
			'A mí me habló de música, juegos y sus proyectos. Con los teclados no me metería: ahí tiene opiniones.',
			['show me the keyboard||enséñame el teclado', 'who is Luna?||¿quién es Luna?'],
			{ who: 'he' },
		);
	if (state.sofaLast === 'gift' && M(/ (?:algo (?:barato|mas barato|bueno|original)|(?:something )?(?:cheap|cheaper)) /))
		return take(
			'gift2',
			'An evening without notifications. It’s free, and it doesn’t need batteries.',
			'Una tarde sin notificaciones. Es gratis y no lleva pilas.',
			NXS,
			{ who: 'he' },
		);
	if (
		M(
			/ (?:(?:en|at|on|por|in) (?:navidad|navidades|christmas|nochebuena|reyes|vacaciones|holidays?|(?:the |los )?(?:weekends?|findes|fines de semana|domingos|sundays))) /,
		)
	)
		return take(
			'xmas',
			'His calendar isn’t in here. The ring of 2026 does show which days had commits, holidays included.',
			'Su calendario no lo tengo. El anillo de 2026 sí enseña qué días hubo commits, festivos incluidos.',
			['show me the ring||enséñame el anillo'],
			{ who: 'he' },
		);
	if (M(/^ (?:a+h+|o+h+|aja|aha|ajam|mm+|hm+|ah|oh)(?: (?:vale|ok|okay|bueno|ya|si|right|yes|i see|claro))? $/))
		return take('ack', ['Good. What next?', 'Go on, ask me another.'], ['Bien. ¿Qué más?', 'Venga, otra.'], NXS);
	if (M(/^ (?:pobre|pobrecito|pobrecita|pobrecillo|poor (?:thing|guy|him|her|man|david|luna)) $/))
		return who === 'luna' || / (?:pobrecita|her|luna) /.test(q)
			? take('poor1', 'Don’t be fooled. She has the best seat in the house.', 'No te dejes engañar. Tiene el mejor sitio de la casa.', NXL, {
					who: 'luna',
				})
			: take('poor2', 'He’s fine. By his own account it’s a passion, not a job.', 'Está bien. Según él, esto es una pasión y no un trabajo.', NXS, {
					who: 'he',
				});
	if (
		M(
			/ (?:its|esto es|es|que|so|very|how|this is|it is|esta|qued[oa])* ?(?:pretty|beautiful|lovely|nice|gorgeous|bonito|bonita|precioso|preciosa|chulo|chula|muy chulo|guay) /,
		) &&
		!she &&
		who !== 'luna' &&
		k < 6
	)
		return take('like', ['Glad you like it. Shall I show you something else?'], ['Me alegro. ¿Te enseño otra cosa?'], NXS);
	if (
		M(
			/ (?:(?:my|mi) (?:husband|wife|boyfriend|girlfriend|marido|mujer|novio|novia|son|hijo|friend|amigo|amiga|boss|jefe) (?:sent|showed|gave|told|me ha (?:mandado|enviado|ensenado|pasado)|me (?:mando|envio|enseno|paso))(?: me)?(?: this| about this| esto| el enlace| the link)?) /,
		)
	)
		return take(
			'sentby2',
			'Good taste in links, then. Ask me anything: him, his work or the dog.',
			'Buen gusto con los enlaces, entonces. Pregunta lo que quieras: de él, de su trabajo o de la perra.',
			['what does he do?||¿a qué se dedica?', 'who is Luna?||¿quién es Luna?'],
			{ who: 'he' },
		);
	if (X(/ (?:let|dejo|dejar|dejarle|dejo que) /) && X(/ (?:get back|back to work|trabajar|seguir|que siga|go) /) && k < 12)
		return take('bye', 'See you. I’ll be here, blinking.', 'Hasta luego. Aquí sigo, parpadeando.', ['how do I contact him?||¿cómo le contacto?'], {
			who: 'bot',
		});
	if (M(/^ (?:really|for real|seriously|de verdad|en serio|de veras|no way|anda ya|si claro) $/))
		return take('really', 'That’s how his notes have it. I only read them out loud.', 'Así está en sus notas. Yo solo las leo en voz alta.', NXS);
	if (M(/ (?:(?:pues )?(?:yo )?(?:le|lo) gano|i(?:d| would| can| could)? beat him|i win) /))
		return take(
			'beathim',
			'Brave thing to write on his own website.',
			'Valiente, escribirlo en su propia web.',
			['how do you win at Alavera?||¿cómo se gana en Alavera?'],
			{ who: 'he' },
		);
	if (M(/ (?:que miedo(?: da)?|da miedo|(?:thats |its )?scary) /))
		return take('scary', 'It’s the eyes. Everything else about me is a rectangle.', 'Son los ojos. El resto de mí es un rectángulo.', NXS, {
			who: 'bot',
		});
	/* odds and ends of a visit */
	if (
		who === 'he' &&
		M(/ (?:gracioso|divertido|simpatico|majo|fun|funny|nice|kind|amable|borde|serio|serious|timido|shy) /) &&
		(him || (fresh && /\?|^ ?(?:es|y es|is he)/.test(q + text))) &&
		!X(/ (?:ha|haha|it|esto|eso|this|that|that s) /)
	)
		return take(
			'fun',
			'Not in my notes. He won’t be short of topics: a card game, a keyboard with six layers and a dog who, he says, dreams about Claude projects.',
			'No está en mis notas. Tema de conversación no le falta: un juego de cartas, un teclado con seis capas y una perra que, según él, sueña con proyectos de Claude.',
			['what does he like?||¿qué le gusta?', 'who is Luna?||¿quién es Luna?'],
			{ who: 'he' },
		);
	if (
		M(/ (?:hace (?:mucho )?(?:calor|frio)(?: ahi| alli)?|(?:is it )?(?:hot|cold|warm|sunny)(?: there| in seville)?) /) &&
		X(/ (?:there|alli|ahi|seville|sevilla|hace) /)
	)
		return take(
			'hot',
			'In Seville, in summer, very. Right now I couldn’t tell you: no window in here.',
			'En Sevilla, en verano, mucho. Ahora mismo no lo sé: aquí no hay ventana.',
			['what time is it there?||¿qué hora es allí?'],
			{ who: 'he' },
		);
	if (M(/^ (?:and |y )?(?:what about|how about|que hay de) (?:you|ti) $|^ y tu $/))
		return take(
			'andyou',
			'Me? I blink, I flip and I get thrown around. Ask for one of them.',
			'¿Yo? Parpadeo, doy volteretas y me lanzan. Pídeme una.',
			['do a flip||haz una voltereta', 'dance||baila'],
			{ who: 'bot' },
		);
	if (M(/ (?:(?:se )?lo (?:dire|digo|dices)|ya se lo (?:digo|dire)|ill tell him|i will tell him|le digo) /))
		return take('telldavid', 'Do. He listens better than I do.', 'Díselo. Escucha mejor que yo.', NXS, { who: 'he' });
	if (M(/ (?:ensename|dejame ver|muestrame|show me|let me see) (?:una|las|a|the|some|one) (?:cartas?|cards?) /))
		return {
			...take(
				'seecard',
				'They’re on the cover: it’s playing a hand right now.',
				'Están en la portada: ahora mismo está jugando una partida.',
				['how do you win?||¿cómo se gana?', 'who draws the cards?||¿quién dibuja las cartas?'],
				{ who: 'he', topic: by.alavera, go: [by.alavera] },
			),
		};
	if (X(/ (?:por las? noches?|at night|in the evenings?) /) && X(/ (?:que hace|what does (?:he|david) do) /))
		return go('what does he do for fun?', '¿qué hace en su tiempo libre?');
	if (X(/ (?:quien le (?:ha ensenado|enseno)|who taught him) /)) return go('how did he start?', '¿cómo empezó?');
	if (M(/ (?:(?:yo |i )?(?:quiero|want|quisiera|need|necesito) (?:una|uno|one)(?: asi| like (?:this|that|it))?(?: (?:para|for) (?:mi|my) \w+)?) /))
		return go('does he take freelance work?', '¿acepta encargos?');
	if (M(/^ (?:uf|uff|buf|phew|ugh|go on|go on then|anda|venga|venga va|dale) $/))
		return take(
			'goon',
			['Then something light: ask me to do a flip.', 'Where were we? Pick one.'],
			['Pues algo ligero: pídeme una voltereta.', '¿Por dónde íbamos? Elige una.'],
			['do a flip||haz una voltereta', 'who is Luna?||¿quién es Luna?'],
		);
	if (M(/^ (?:ha|haha|heh|lol|ja|jaja) (?:nice|cool|good one|great|bueno|buena|que bueno) $/))
		return take('like', ['Glad you like it. Shall I show you something else?'], ['Me alegro. ¿Te enseño otra cosa?'], NXS);
	if (
		M(
			/ (?:(?:that |the )?card game|(?:ese |el )?juego de cartas)(?: looks| se ve| parece)?(?: cool| good| fun| guay| chulo| bien| divertido| mola)? /,
		) ||
		M(/ (?:mola|me gusta) el juego de cartas /)
	)
		return take(
			'avlike',
			'It’s called Alavera. The cover plays a hand on its own while you watch.',
			'Se llama Alavera. La portada juega sola una partida mientras la miras.',
			['can two people play?||¿pueden jugar dos?', 'when is it out?||¿cuándo sale?'],
			{ who: 'he', topic: by.alavera, go: [by.alavera] },
		);
	if (
		k < 9 &&
		X(
			/ (?:what does|que hace|what s|a que se dedica) (?:this |that |el |este |ese )?(?:david|guy|dude|man|chico|tio|senor)(?: do| de aqui)?(?: then| exactly| exactamente)? $/,
		) &&
		!X(/ (?:want|like|all day|todo el dia|when|cuando|with|at|en|for) /)
	)
		return go('what does he do?', '¿a qué se dedica?');
	if (
		M(
			/ (?:in (?:plain|simple|normal|easy) (?:words|english|terms)|explicame(?:lo|la)? (?:facil|sencillo|en facil|como a un nino)|(?:en|con) palabras (?:normales|sencillas|faciles)|en cristiano|mas (?:facil|sencillo)|explain it (?:simply|to me simply|like i m five)|(?:eso |esto )?es (?:mucho |un )?lio(?: para mi)?|(?:es )?demasiado tecnico|too (?:technical|complicated)|i dont (?:get|understand) (?:it|any of (?:it|this|that))|no (?:me )?entero de nada) /,
		) &&
		!(state.topic && PROJ(state.topic) && state.topic.id !== 'about')
	)
		return take(
			'allday',
			'Someone rings a company at nine at night and the office is empty, but the call gets answered. Part of that is software, and he is one of the people who build it. After work he builds his own things, for fun.',
			'Alguien llama a una empresa a las nueve de la noche y, aunque la oficina está vacía, le atienden. Parte de eso es software, y él es uno de los que lo construyen. Al acabar, hace cosas suyas, por gusto.',
			['and what does he do for fun?||¿y qué hace por gusto?', 'who is Luna?||¿quién es Luna?'],
			{ who: 'he' },
		);
	if (M(/ (?:ahora si|(?:ah |oh )?now i (?:get|see) (?:it)?|ya lo (?:entiendo|pillo|veo)|lo pillo|i get it(?: now)?|entonces ya) /))
		return take('ack', ['Good. What next?'], ['Bien. ¿Qué más?'], NXS);
	if (M(/ (?:hola |hey |hi )?(?:que haces|what are you doing|que estas haciendo|what are you up to) /) && !him)
		return take(
			'doing',
			'Keeping an eye on the page. You’re the most interesting thing that has happened in a while.',
			'Vigilar la página. Eres lo más interesante que ha pasado en un rato.',
			NXS,
			{ who: 'bot' },
		);
	if (M(/ (?:es (?:una )?(?:broma|coña|cona)|era (?:una )?broma|(?:im |i am |just )?(?:kidding|joking)|its a joke) /))
		return take('joke1', 'Good, I’d already started drafting a reply.', 'Menos mal, ya estaba preparando una respuesta seria.', NXS);
	if (
		M(/ (?:(?:el |su |is his |his )?(?:jefe|jefa|boss)(?: es| is)? ?(?:majo|maja|simpatico|bueno|nice|good|ok)?) /) &&
		k < 7 &&
		!X(/ (?:quien|who|fue|was|been) /)
	)
		return take(
			'boss',
			'Nothing about anyone in particular: I don’t have names, and I wouldn’t gossip.',
			'De nadie en concreto tengo nada, y tampoco iba a cotillear.',
			['what does he do there?||¿qué hace él en Smith?'],
			{ who: 'he' },
		);
	if (X(/ (?:dime|di|say|habla|speak) /) && X(/ (?:en ingles|in spanish|in english|en espanol) /) && X(/ (?:algo|something|una cosa) /))
		return take(
			'sayin',
			'“Hola, soy el cursor.” That’s me at my most formal.',
			'“Hello, I am the cursor.” Y hasta aquí mi acento.',
			['switch the page to Spanish||pon la página en inglés'],
			{ who: 'bot' },
		);
	if (
		(she &&
			M(
				/ (?:(?:cuanto|how much) (?:pesa|mide|does (?:she|luna) weigh)|how (?:big|heavy) is (?:she|luna)|(?:esta |is she )?(?:gorda|gordita|fat|flaca|skinny)) /,
			)) ||
		(state.sofaWho === 'luna' && fresh && M(/ (?:(?:esta |is she )?(?:gorda|gordita|fat|flaca|skinny)|cuanto pesa|cuanto mide) /))
	)
		return take(
			'lweight',
			'I’m not saying a word. She’s right there in the portrait.',
			'No pienso decir nada. La tienes ahí, en el retrato, escuchando.',
			NXL,
			{ who: 'luna' },
		);
	if (M(/ (?:no te (?:enfades|piques|rayes|preocupes)|dont be (?:mad|angry|upset)|dont worry) /))
		return take(
			'notmad',
			'Me? I’ve been dragged across the page by strangers. It takes more than that.',
			'¿Yo? Me han arrastrado desconocidos por media página. Hace falta más.',
			NXS,
			{ who: 'bot' },
		);
	if (M(/^ (?:te (?:quiero|amo|adoro)|i love you|love you|love ya) $/))
		return take('iloveyou', 'Likewise, for as long as this tab stays open.', 'Y yo a ti, mientras no cierres la pestaña.', NXS, { who: 'bot' });
	if (M(/ (?:te pareces a|you look like|pareces) (?:un |una |a |an )?\w+ /))
		return take(
			'lookslike',
			'I’ve been called worse. On paper I’m a text cursor with eyes.',
			'Me han llamado cosas peores. Sobre el papel soy un cursor de texto con ojos.',
			['how were you made?||¿cómo te hicieron?', 'do a flip||haz una voltereta'],
			{ who: 'bot' },
		);
	if (
		M(
			/ (?:(?:puedes|can you) )?(?:salir|escapar|leave|escape|get out)(?: de| of| from)?(?: la| the| this)?(?: pantalla| pagina| web| screen| page| box)? /,
		) &&
		!him
	)
		return take(
			'getout',
			'No. I’ve tried the edges. There’s a scrollbar on one side and nothing on the other.',
			'No. He probado los bordes. En uno hay una barra de scroll y en el otro, nada.',
			['do a flip||haz una voltereta'],
			{ who: 'bot' },
		);
	if (M(/ (?:(?:sabes |puedes |can you |y )?(?:saltar|salta|jump)|mas alto|higher|da(?:te)? (?:una|la) vuelta|spin|turn around|haz el pino) /))
		return {
			...take('jump', ['Up.', 'How’s that?'], ['Arriba.', '¿Así?'], ['dance||baila', 'surprise me||sorpréndeme'], { who: 'bot' }),
			trick: X(/ (?:vuelta|spin|turn|pino) /) ? 'spin' : 'jump',
		};
	if (M(/ (?:(?:estas |are you )?(?:mareado|dizzy)|te mareas) /))
		return take('dizzy', 'A little. The page is still turning on my side.', 'Un poco. A mí la página todavía me da vueltas.', NXS, { who: 'bot' });
	if (
		M(
			/ (?:(?:que hay|what is|whats) (?:abajo del todo|al final|at the (?:bottom|end))|(?:llevame |ve |take me |go )?(?:abajo del todo|al final|to the (?:bottom|end))) /,
		)
	)
		return go('go to contact', 'llévame a contacto');
	if (M(/^ (?:llevame|take me(?: there)?|vamos|lets go) $/)) return go('surprise me', 'sorpréndeme');
	if (M(/ (?:lo voy a (?:mirar|ver|probar)|ill (?:have a look|check it out|take a look|try it)|i will (?:look|check)) /))
		return take('illlook', 'Do. I’ll be here if anything needs explaining.', 'Hazlo. Si algo no se entiende, aquí estoy.', NXS);
	if (
		M(
			/ (?:ha estado bien|(?:it was )?nice (?:talking|chatting|meeting)(?: to| with)?(?: you)?|good (?:talk|chat)|me ha gustado hablar contigo|un placer|encantad[oa]|nice to meet you) /,
		)
	)
		return take(
			'nicetalk',
			'Likewise. Most people only throw me across the page.',
			'Igualmente. Casi todos se limitan a lanzarme por la página.',
			['how do I contact him?||¿cómo le contacto?'],
			{ who: 'bot' },
		);
	if (
		state.sofaLast !== 'ack' &&
		M(/^ (?:not much|nothing much|nada|nada especial|poca cosa|aqui estamos|same|same here|igual|lo mismo|yo igual|yo tambien|me too) $/)
	)
		return take('notmuch', 'Same here. It’s a quiet page.', 'Aquí igual. Es una página tranquila.', NXS, { who: 'bot' });
	if (M(/^ (?:good (?:evening|morning|afternoon)|buenos dias|buenas (?:tardes|noches)) $/) && state.sofaTurn < 2)
		return take(
			'hello',
			'Good to see you. Ask me about David, or about the dog.',
			'Muy buenas. Pregúntame por David, o por la perra.',
			['who is he?||¿quién es?', 'who is Luna?||¿quién es Luna?'],
			{ who: 'he' },
		);
	if ((who === 'bot' && M(/ (?:like |como |eres )?(?:a |una )?(?:pet|mascota) /)) || M(/^ (?:like |como )(?:a |una )(?:pet|mascota) $/))
		return take(
			'pet',
			'Something like that, with less hair than Luna. You can stroke her; me, you can throw.',
			'Algo así, con menos pelo que Luna. A ella la puedes acariciar; a mí, lanzarme.',
			['can I pet her?||¿la puedo acariciar?', 'do a flip||haz una voltereta'],
			{ who: 'bot' },
		);
	if (M(/ (?:quien te (?:da de comer|alimenta|cuida|saca)|who (?:feeds|looks after|takes care of) you) /))
		return take(
			'feeds',
			'Whoever leaves the PawCook cover open. I live on crumbs.',
			'Quien deja abierta la portada de PawCook. Vivo de las migas.',
			NXS,
			{ who: 'bot' },
		);
	if (X(/ (?:how (?:do|can|could) i (?:get|find)|como (?:consigo|encuentro|puedo conseguir)) /) && X(/ (?:job|trabajo|curro) /) && k < 13)
		return take(
			'learn',
			'He did it like this: a part-time bootcamp while he had another job, freelance work, then small companies, then a product on his own. About four years from the first class to Smith.ai.',
			'Él lo hizo así: un bootcamp a media jornada con otro trabajo encima, algo de freelance, empresas pequeñas y un producto entero él solo. Unos cuatro años de la primera clase a Smith.ai.',
			['where do I start?||¿por dónde empiezo?', 'how did he start?||¿cómo empezó?'],
			{ who: 'he' },
		);
	if (
		(/teclad|keyboard/i.test(prev) || state.sofaLast === 'kbcost') &&
		M(
			/ (?:would it help me|me (?:serviria|ayudaria)|me vendria bien|my wrists hurt(?: too)?|me duelen las munecas(?: tambien)?|should i get one|me lo compro) /,
		)
	)
		return take(
			'kbyou',
			'I’m not a doctor, I’m a cursor. For wrists, ask someone with hands and a degree.',
			'No soy médico, soy un cursor. Para las muñecas, mejor alguien con manos y con título.',
			['why is it split?||¿por qué está partido?'],
			{ who: 'he' },
		);
	if (X(/ (?:keyboard|teclado) /) && X(/ (?:really look|es asi|look like that) /) && k < 11)
		return take(
			'kbreal',
			'Same shape and same keycaps, redrawn from the original files. One white lie: his real ones have no letters.',
			'Misma forma y mismas teclas, redibujadas de los archivos originales. Una mentira piadosa: las suyas no llevan letras.',
			['show me the keyboard||enséñame el teclado'],
			{ who: 'he' },
		);
	if (X(/ (?:what|que) /) && X(/ (?:rules engine|motor de reglas|game engine) /) && k < 9)
		return take(
			'rules2',
			'The part of the program that knows how to play: which moves are legal and who takes which card. In Alavera it lives apart from the screens, so it can be tested on its own.',
			'La parte del programa que sabe jugar: qué jugadas valen y quién se lleva cada carta. En Alavera vive aparte de las pantallas, y así se prueba sola.',
			['how does Alavera work?||¿cómo funciona Alavera?'],
			{ who: 'he', topic: by.alavera },
		);
	if (state.topic?.id === 'alavera') {
		if (
			M(
				/ (?:(?:can |se puede )?(?:two|dos|2) (?:people|players|personas|jugadores)?(?: can)?(?: play| jugar)?|(?:cuantos|how many) (?:juegan|players|jugadores|play)|se juega (?:de |entre )?dos) /,
			)
		)
			return take(
				'two',
				'Two, one against the other, live. Or one against the AI.',
				'Dos, uno contra otro y en directo. O tú contra la IA.',
				['how do you win?||¿cómo se gana?', 'when is it out?||¿cuándo sale?'],
				{ topic: state.topic },
			);
		if (X(/ (?:computer|ordenador|maquina|ai|ia) /) && X(/ (?:better|wins?|beats?|mejor|gana|le gana) /) && k < 10)
			return take(
				'beats',
				'I haven’t seen the score, and I’d be careful who you ask.',
				'El marcador no lo he visto, y yo miraría a quién se lo preguntas.',
				['how does it work?||¿cómo funciona?'],
				{ topic: state.topic },
			);
		if (X(/ (?:let|deja) /) && X(/ (?:win|ganar) /) && k < 9)
			return take(
				'letwin',
				'Nobody has confessed to that in my notes.',
				'En mis notas nadie ha confesado eso.',
				['how do you win?||¿cómo se gana?'],
				{ topic: state.topic },
			);
	}

	if (
		X(
			/ (?:mi|my) (?:marido|mujer|novi[oa]|hij[oa]|herman[oa]|amig[oa]|husband|wife|boyfriend|girlfriend|son|friend|brother) (?:me (?:ha dicho|dijo|dice)|(?:told|said|says|asked)) /,
		)
	)
		return take(
			'sentby',
			'Sent by family, then. Go on, ask: anything about him, his work or the dog.',
			'Vienes recomendado, entonces. Venga, pregunta: lo que sea de él, de su trabajo o de la perra.',
			['what does he do all day?||¿qué hace todo el día en el ordenador?', 'who is Luna?||¿quién es Luna?'],
			{ who: 'he' },
		);
	if (M(/ (?:que (?:cosas |mas )?sabes(?: hacer)?|what (?:things )?do you know) /)) return go('what can you do?', '¿qué puedes hacer?');
	if (
		X(/ (?:no (?:se|sepa|supiera|sabia)|(?:dont|didnt|do not) know) /) &&
		X(/ (?:algo|something) /) &&
		k < 11 &&
		!X(/ (?:if|si|hacer|do|you|nadie|nobody) /)
	)
		return take(
			'unknown',
			[
				'Try this one: Luna, he says, dreams about Claude projects.',
				'He got into recruiting because of his technical side.',
				'His keyboard has fifty-six keys and hides the rest in layers.',
			],
			[
				'A ver esta: dice que Luna sueña con proyectos de Claude.',
				'Entró en selección de personal gracias a su lado técnico.',
				'Su teclado tiene cincuenta y seis teclas y esconde las demás en capas.',
			],
			['tell me something odd||cuéntame algo raro'],
			{ who: 'he' },
		);
	if (M(/ (?:(?:eso |esa )?ya (?:lo|la) sabia|i (?:already )?knew (?:that|it)(?: already)?|old news) /))
		return take(
			'knew',
			'Then you’re ahead of my notes. Try me with something harder.',
			'Entonces vas por delante de mis notas. Ponme algo más difícil.',
			['tell me something odd||cuéntame algo raro', 'his projects||sus proyectos'],
		);
	const KB26 = /teclad|teclas|keyboard|\bkeys?\b/i.test(prev);
	if (KB26 && M(/ (?:(?:es |is it |is that )?(?:comodo|comoda|comfortable|comfy)|se acostumbra uno|hard to get used to) /))
		return take(
			'kbcomfy',
			'His hands barely move, which is the idea. How it feels, he can tell you: I’ve only ever stood on it.',
			'Las manos casi no se mueven, que es la idea. Cómo se siente, que te lo diga él: yo solo me he subido encima.',
			['show me the keyboard||enséñame el teclado', 'why so few keys?||¿por qué tan pocas teclas?'],
			{ who: 'he' },
		);
	if (
		KB26 &&
		M(
			/ (?:cuanto (?:le )?(?:costo|cuesta|vale|ha costado)|how much (?:did it cost|was it|is it)|es caro|is it expensive|(?:did it|it) cost(?: a lot)?) /,
		)
	)
		return take(
			'kbcost',
			'What he paid isn’t in my notes. If you share a bank account, that’s a different search.',
			'Lo que pagó no está en mis notas. Si compartís cuenta, eso se busca en otro sitio.',
			['show me the keyboard||enséñame el teclado'],
			{ who: 'he' },
		);
	if (
		M(
			/ (?:(?:a mi )?me parece(?:n)? (?:feo|fea|horrible|feos|raro|rara)|(?:es|its|it is|thats|looks?) (?:feo|fea|ugly|horrible)|que feo|i dont like (?:it|that|this)|no me gusta(?: nada)?|y si no me gusta|what if i dont like it) /,
		) &&
		state.sofaLast !== 'learn' &&
		state.sofaLast !== 'start'
	)
		return take('ugly', 'Fair. He built it for himself, and I’ve got used to it.', 'Es justo. Lo hizo a su gusto, y yo ya me he acostumbrado.', NXS);
	if (
		(she || (state.sofaWho === 'luna' && fresh) || /Luna/.test(prev)) &&
		M(
			/ (?:(?:le |la )?(?:deja|let him|lets him) (?:trabajar|work|programar)|(?:le |se )?(?:molesta|distrae|distract(?:s)?(?: him)?)|does (?:she|he) (?:let|help) him(?: work)?|le ayuda|help(?:s)?(?: him)?) /,
		)
	)
		return take(
			'lhelp',
			'She helps by sleeping on him. He can’t get up, so the work gets done.',
			'Le ayuda durmiéndosele encima. Como no puede levantarse, el trabajo sale.',
			NXL,
			{ who: 'luna' },
		);
	if (X(/ (?:pasear|pasea|paseo|paseos|walks? (?:her|luna|the dog)|walkies|la saca) /) && k < 8)
		return take(
			'walk',
			'That word is not used lightly around her. Who holds the lead isn’t in my notes.',
			'Esa palabra no se dice a la ligera delante de ella. Quién lleva la correa no está en mis notas.',
			NXL,
			{ who: 'luna' },
		);
	if (X(/ (?:cambiar|cambio|change|give) /) && X(/ (?:nombre|name) /) && k < 9)
		return take(
			'rename',
			'You can call me what you like. I’ll forget it when you close the tab, and it’s nothing personal.',
			'Llámame como quieras. Se me olvida al cerrar la pestaña, y no es nada personal.',
			NXS,
			{ who: 'bot' },
		);
	if (M(/ (?:besos?|besitos?|un abrazo|abrazos|kiss(?:es)?|hugs?|xx|muac|mua) /))
		return take(
			'smack',
			'Received, somewhere around the second pixel. See you.',
			'Recibido, más o menos en el segundo píxel. Hasta la próxima.',
			['how do I contact him?||¿cómo le contacto?'],
			{ who: 'bot' },
		);
	if (
		M(/ (?:hasta otra|venga (?:hasta otra|adios|chao)|que vaya bien|que te vaya bien|have a (?:good|nice) (?:one|day|evening)|cheers mate) /) ||
		M(/^ (?:bueno |ok |okay |vale |pues )*(?:majo|maja|guapo|bonito|chato|campeon|crack|love|dear|mate) $/)
	)
		return take('bye', 'See you. I’ll be here, blinking.', 'Hasta luego. Aquí sigo, parpadeando.', ['how do I contact him?||¿cómo le contacto?'], {
			who: 'he',
		});
	if (
		M(
			/ (?:ya te digo|ya ves|pues eso|es lo que hay|i bet|tell me about it|you bet|for sure|totally|totalmente|normal|pues si|pues no|eso digo yo|asi es) /,
		)
	)
		return take('yep', ['Well, there we agree.', 'And that’s how it is.'], ['Pues en eso estamos de acuerdo.', 'Así están las cosas.'], NXS);
	if (
		X(/ (?:cartas|cards?) /) &&
		M(
			/ (?:(?:y )?(?:ese|eso|el|lo|the|that) (?:juego )?(?:de |of )?(?:cartas?|cards?|card game|game) ?(?:lo |la )?(?:ha hecho|hizo|(?:did he )?(?:made|make)|is his)(?: el| by him)?|did he make (?:the|that) (?:card )?game) /,
		)
	)
		return take(
			'avhis',
			'All his: rules, server and screens. Alavera is the one he calls his most ambitious.',
			'Entero: las reglas, el servidor y las pantallas. Alavera es el que él llama su proyecto más ambicioso.',
			['what is Alavera?||¿qué es Alavera?', 'can I play?||¿puedo jugar?'],
			{ who: 'he', topic: by.alavera, go: [by.alavera] },
		);
	if (
		state.topic &&
		PROJ(state.topic) &&
		M(
			/ (?:(?:cuanto tiempo lleva|desde cuando|how long has he been)(?: con| on| at| working on| haciendo| trabajando en)?(?: eso| ello| el| ese| it| that| this)?) /,
		)
	)
		return take(
			'since',
			`My notes don’t say when he started ${state.topic.name}. Its page on GitHub would, if it’s one of the public ones.`,
			`Mis notas no dicen cuándo empezó ${state.topic.name}. Si es de los públicos, su página de GitHub sí.`,
			['how does it work?||¿cómo funciona?'],
			{ topic: state.topic },
		);
	if (
		X(/ (?:la play|playstation|ps5|xbox|nintendo|steam|consola|console) /) &&
		!X(/ (?:can i|to|i|me|music|puedo|card|cartas) /) &&
		k < 8 &&
		state.topic &&
		PROJ(state.topic)
	)
		return take(
			'console',
			state.topic.id === 'alavera' ? 'No consoles that I know of: it’s built for the web.' : `No. ${state.topic.name} isn’t a game.`,
			state.topic.id === 'alavera' ? 'Que yo sepa, en consolas no: está hecho para la web.' : `No. ${state.topic.name} no es un juego.`,
			['how does it work?||¿cómo funciona?'],
			{ topic: state.topic },
		);
	if (
		M(
			/ (?:me (?:lo|la) (?:pasas|dejas|envias|mandas|puedes pasar)|can (?:you )?(?:send|give) (?:it to me|me (?:it|a copy|the link))|pasamelo|send it to me|send me (?:it|the link)) /,
		)
	)
		return state.topic && PROJ(state.topic)
			? go('can I try ' + state.topic.name + '?', '¿puedo probar ' + state.topic.name + '?')
			: go('what can I try now?', '¿qué puedo probar ahora?');
	if (M(/ (?:necesita (?:ayuda|gente|manos)|does he need (?:any )?help|busca (?:ayuda|gente)|puedo ayudar(?:le)?|can i help(?: him)?) /))
		return take(
			'needhelp',
			'He hasn’t said so in my notes. If you have something to offer, one line by email beats me guessing.',
			'En mis notas no lo dice. Si tienes algo que ofrecer, una línea por correo vale más que lo que yo suponga.',
			['how do I contact him?||¿cómo le contacto?', 'which projects are open source?||¿qué proyectos son de código abierto?'],
			{ who: 'he' },
		);
	if (
		X(
			/ (?:no se (?:nada de )?(?:programar|codigo|programacion)|(?:cant|dont|do not|cannot) (?:know how to )?(?:code|program)|no entiendo de (?:esto|programacion|ordenadores)) /,
		) &&
		k < 11 &&
		X(/ (?:yo|i|se|entiendo) /) &&
		!him
	)
		return take(
			'nocoder',
			'Neither do the dogs PawCook is for. Ask me in normal words and I’ll answer in normal words.',
			'Tampoco los perros de PawCook, y ahí están. Pregúntame con palabras normales y te contesto igual.',
			['what does he do all day?||¿qué hace todo el día en el ordenador?', 'could I learn it?||¿podría aprenderlo yo?'],
			{ who: 'he' },
		);
	if (
		M(
			/ (?:(?:es |soy |is it |am i )?(?:muy |demasiado |too )?(?:tarde|mayor|old|late)(?: ya)?(?: para| to)?(?: aprender| empezar| learn| start)(?: it| this)?|(?:es |is it )?(?:tarde|too late)(?: para mi| for me)) /,
		)
	)
		return take(
			'learn',
			'He started in his second career, and it worked. When is too late, I couldn’t say: I’ve never seen anyone sent home for age.',
			'Él empezó viniendo de otro oficio, y le salió bien. Cuándo es tarde no lo sé: a nadie he visto que le echen por la edad.',
			['where do I start?||¿por dónde empiezo?', 'how long does it take?||¿cuánto se tarda?'],
			{ who: 'he' },
		);
	if (/^(?:learn|start|hard)$/.test(state.sofaLast) && fresh) {
		if (X(/ (?:tengo \d+|im \d+|i am \d+) /))
			return take(
				'learn',
				'A good number to start with: you already know what you wouldn’t bother to build.',
				'Buena cifra para empezar: ya sabes qué cosas no merece la pena construir.',
				['where do I start?||¿por dónde empiezo?', 'how long does it take?||¿cuánto se tarda?'],
				{ who: 'he' },
			);
		if (M(/ (?:cuanto (?:se )?(?:tarda|tardaria|tiempo)(?: uno)?|how long(?: does it take| would it take| will it take)?(?: me)?) /))
			return take(
				'learn',
				'For him it was about a year and a half: he began in October 2021 and was working as a developer in March 2023, with another job in between.',
				'A él, año y medio más o menos: empezó en octubre de 2021 y en marzo de 2023 ya trabajaba de desarrollador, con otro empleo por medio.',
				['where do I start?||¿por dónde empiezo?', 'how did he start?||¿cómo empezó?'],
				{ who: 'he' },
			);
		if (M(/ (?:y si no me gusta|what if i (?:dont like|hate) it) /))
			return take(
				'start',
				'Then you stop, and you’ve still learned to be patient with machines. That helps with printers too.',
				'Pues lo dejas, y te llevas la paciencia con las máquinas. Sirve también para las impresoras.',
				['how did he start?||¿cómo empezó?'],
				{ who: 'he' },
			);
	}
	if (
		M(
			/ (?:(?:is (?:it|smith|that) |es )?(?:a )?(?:good|nice|buena|buen) (?:company|place(?: to work)?|empresa|sitio)|(?:do they |le )?(?:treat(?: him)?|tratan)(?: well| bien)?|(?:esta |is he )?(?:happy|contento|a gusto|feliz)(?: there| alli| ahi)?) /,
		) &&
		!you
	)
		return take(
			'goodco',
			'That’s one to ask him. What I can tell you is what he does there.',
			'Eso, mejor a él. Lo que sí te puedo contar es lo que hace allí.',
			['what does his company do?||¿qué hace su empresa?', 'what does he do there?||¿qué hace él en Smith?'],
			{ who: 'he' },
		);
	if (
		M(
			/ (?:(?:did he|has he|le ha ido|le fue|how was his) (?:do |done |had )?(?:a )?(?:well|good|bien|year)?(?: this)?(?: este)? ?(?:year|ano)?|buen ano|good year) /,
		) &&
		X(/ (?:year|ano) /)
	)
		return go('how many commits did he make this year?', '¿cuántos commits ha hecho este año?');
	if (
		/^(?:commits|streak|month|ring)$/.test(state.sofaLast) &&
		fresh &&
		M(/ (?:(?:is that|es|son|eso es)?(?: a lot| many| much| mucho| muchos| bastante| normal| good| bueno)) /)
	)
		return take(
			'alot',
			'It’s about forty-four a day, on average. With agents typing, a commit is cheap; showing up on 306 days is the part I’d look at.',
			'Salen unos cuarenta y cuatro al día, de media. Con agentes tecleando, un commit sale barato; yo miraría más lo de aparecer 306 días.',
			['did he write them all?||¿los ha escrito él todos?', 'his longest streak?||¿su racha más larga?'],
			{ who: 'he' },
		);
	if (X(/ (?:proud of (?:him|my)|orgullos[oa] de (?:el|mi)) /) && !X(/ (?:he|he s|his|what|que|cual|which) /) && k < 9)
		return take(
			'proud',
			'Tell him that one yourself. From me it would sound like a notification.',
			'Esa díselo tú. De mi parte sonaría a notificación.',
			['how do I contact him?||¿cómo le contacto?'],
			{ who: 'he' },
		);
	if (
		M(
			/ (?:(?:can|do) you (?:see|hear|watch) (?:me|us)|me (?:ves|oyes|escuchas|estas viendo|miras)|puedes verme|are you (?:watching|listening)(?: to)?(?: me)?) /,
		)
	)
		return take(
			'seeme',
			'No camera, no microphone. My eyes follow the pointer, and that’s all they know how to do.',
			'Ni cámara ni micrófono. Los ojos siguen el puntero, y no saben hacer más.',
			['how do you work?||¿cómo funcionas?'],
			{ who: 'bot' },
		);
	if (
		M(
			/ (?:(?:thats|its|this is|you are|youre|que|das|da|eso da) ?(?:a bit |un poco de )?(?:creepy|scary|spooky|miedo|mal rollo|grima|yuyu|siniestro)) /,
		)
	)
		return take(
			'creepy',
			'It’s the blinking. I can close my eyes, but then you’d miss me.',
			'Es por el parpadeo. Puedo cerrar los ojos, pero entonces me echarías de menos.',
			NXS,
			{ who: 'bot' },
		);
	if (M(/ (?:ouch|ay|au|did (?:it|that) hurt|(?:te )?(?:dolio|duele|ha dolido|he hecho dano)|does it hurt) /))
		return take(
			'ouch',
			'No bones, no harm done. The dignity takes a second longer.',
			'Sin huesos no hay fractura. La dignidad tarda un poco más.',
			['do a flip||haz una voltereta'],
			{ who: 'bot' },
		);
	if (
		M(
			/ (?:(?:do you |te )?(?:like|gustan|prefer|prefieres)(?: los| las| more)? (?:cats|gatos|dogs|perros|cats or dogs|perros o gatos|gatos o perros|dogs or cats)|(?:cats|dogs|gatos|perros) (?:or|o) (?:cats|dogs|gatos|perros)) /,
		)
	)
		return take('cats', 'In front of Luna, dogs. I’ve seen her teeth.', 'Delante de Luna, los perros. Le he visto los dientes.', NXL, {
			who: 'bot',
		});
	if (X(/ (?:who|quien) /) && X(/ (?:jokes?|chistes?|frases|lines) /) && X(/ (?:your|you|te|tus|tu) /) && k < 9)
		return take(
			'jokewriter',
			'David, with help from his agents. The bad ones are mine.',
			'David, con ayuda de sus agentes. Los malos son míos.',
			['tell me a joke||cuéntame un chiste'],
			{ who: 'bot' },
		);
	/* visits: who is typing, what they are doing, and the small talk around it */

	if (
		k < 6 &&
		X(
			/^ (?:hello|hi|hey|hola|buenas|ey|good (?:morning|evening|afternoon)) (?:there |little |my |pequeno |amigo |amiguito |cosita )*(?:guy|friend|one|buddy|dude|thing|robot|bot|cursor|amigo|amiguito|pequeno|cosita|bonito|guapo)? $/,
		) &&
		k > 1 &&
		!/ (?:bot|there) $/.test(q)
	)
		return take(
			'hello',
			'Hello, big one. Ask me about David, or about the dog.',
			'Hola, grandullón. Pregúntame por David, o por la perra.',
			['who is he?||¿quién es?', 'who is Luna?||¿quién es Luna?'],
			{ who: 'he' },
		);
	const kin = q.match(
		/ (?:soy|im|i am) (?:su |la |el |una |un |tu |a |his |the |davids )*(suegr[oa]|cunad[oa]|herman[oa]|prim[oa]|ti[oa]|padre|madre|hij[oa]|amig[oa]|colega|vecin[oa]|abuel[oa]|jef[ea]|mother in law|father in law|sister|brother|cousin|uncle|aunt|father|mother|mom|mum|dad|son|daughter|friend|neighbou?r|grandma|grandpa|boss|flatmate|roommate|neighbor|companer[oa](?: de (?:piso|trabajo|clase))?)( de david| of david| of his| of davids)? $/,
	);
	if (kin)
		return take(
			'kin',
			'Then you know him off the page, and I only know him on it. Ask me what he does and I’ll tell you without the jargon.',
			'Entonces tú le conoces fuera de la página, y yo solo dentro. Pregúntame a qué se dedica y te lo cuento sin palabros.',
			['explain his job to my mum||explícale a mi madre a qué se dedica', 'who is Luna?||¿quién es Luna?'],
			{ who: 'he' },
		);
	if (
		X(/ (?:que (?:dice|cuenta|opina|piensa)|what does (?:he|david) (?:say|think)|does (?:he|david) (?:talk|speak)|habla) /) &&
		X(/ (?:de mi|sobre mi|about me|of me) /) &&
		k < 9
	)
		return take(
			'ofme',
			'Nothing in here: my notes are about his work, and about a dog. Ask him, preferably over dinner.',
			'Aquí, nada: mis notas van de su trabajo y de una perra. Pregúntaselo a él, mejor cenando.',
			NXH,
			{ who: 'he' },
		);
	if (M(/ (?:esta (?:muy )?ocupado|is he (?:very )?busy|busy|anda liado|tiene tiempo|have time) /))
		return take(
			'busy',
			'I can’t see his calendar. Between the job, his projects and a dog on his lap, I’d write first and call later.',
			'Su agenda no la veo. Entre el trabajo, sus proyectos y una perra en las piernas, yo escribiría antes de llamar.',
			['how do I contact him?||¿cómo le contacto?'],
			{ who: 'he' },
		);
	if (
		X(
			/ (?:que esta (?:haciendo|construyendo|montando)|en que (?:anda|esta metido|esta)|what(?:s| is) he (?:building|making|up to|doing)|what(?:s| is) he been (?:building|making|up to)) /,
		) &&
		k < 9 &&
		!X(/ (?:todo el dia|all day|smith) /)
	)
		return go('what is he working on right now?', '¿en qué está trabajando ahora mismo?');
	if (M(/ (?:(?:suena|sounds|parece|que|its|it is|is) )?(?:aburrido|aburrida|boring|rollo|tostón|toston|dull|conazo|un rollo|que rollo) /))
		return take(
			'dull',
			'Told like that, a bit. Look at the covers instead: they move, and nobody has to explain them.',
			'Contado así, un poco. Mira mejor las portadas: se mueven y no hay que explicarlas.',
			['show me Alavera||enséñame Alavera', 'surprise me||sorpréndeme'],
		);
	if (
		M(
			/ (?:(?:he |david )?(?:needs|deserves) (?:a )?(?:holidays?|vacation|break|rest)|necesita (?:unas )?(?:vacaciones|descansar|un descanso)|que descanse|he should rest|que se vaya de vacaciones) /,
		)
	)
		return take(
			'rest',
			'I’ll pass it on, in the sense that you can write to him and I can’t. Luna already rests for two.',
			'Díselo tú, que puedes escribirle. Luna ya descansa por los dos.',
			['how do I contact him?||¿cómo le contacto?', 'who is Luna?||¿quién es Luna?'],
			{ who: 'he' },
		);
	if (
		who === 'bot' &&
		M(
			/ (?:get (?:holidays?|vacations?|days off|paid)|(?:tienes |coges )?(?:vacaciones|dias libres|sueldo)|te pagan|cobras|cuanto cobras|mandas(?: algo)?|quien manda|in charge|the boss|libras) /,
		)
	)
		return take(
			'botjob',
			'No salary, no holidays and no say in anything. I do have a good view.',
			'Ni sueldo, ni vacaciones, ni mando en nada. Eso sí, tengo buenas vistas.',
			NXS,
			{ who: 'bot' },
		);
	if (
		M(
			/ (?:quien (?:manda|lleva los pantalones)|who(?:s| is) (?:the boss|in charge)|who rules)(?: en casa| at home| there)?(?: david o luna| luna o david| david or luna| luna or david)? /,
		)
	)
		return take('rules', 'Luna. She takes the lap and nobody files a complaint.', 'Luna. Ocupa las piernas y nadie presenta una queja.', NXL, {
			who: 'luna',
		});
	if (
		M(
			/ (?:me voy(?: a (?:cenar|comer|dormir|la cama|trabajar|casa|duchar))?|(?:i )?(?:have to|gotta|got to|must) go|im (?:off|leaving)|me tengo que ir|hasta manana|hasta luego|hasta pronto|nos vemos|see you(?: later| tomorrow| soon)?|bye|adios|chao|chau|cuidate|take care) /,
		)
	)
		return take(
			'bye',
			X(/ (?:cenar|comer|dinner|lunch) /) ? 'Enjoy it. I’ll be here, blinking, without dinner.' : 'See you. I’ll be here, blinking.',
			X(/ (?:cenar|comer|dinner|lunch) /) ? 'Que aproveche. Yo aquí, parpadeando y sin cenar.' : 'Hasta luego. Aquí sigo, parpadeando.',
			['how do I contact him?||¿cómo le contacto?'],
			{ who: 'he' },
		);
	if (
		M(/^ (?:muy )?(?:bien|bien hecho|bravo|ole|perfecto|genial|good job|well done|nice one|great|perfect|excellent|excelente|estupendo) $/) &&
		state.sofaLast !== 'hi'
	)
		return take(
			'bravo',
			['Thank you. I’ve been practising in the text box.', 'I’ll take that. What’s next?'],
			['Gracias. Llevo toda la tarde practicando en la caja de texto.', 'Me lo quedo. ¿Qué viene ahora?'],
			NXS,
			{ who: 'bot' },
		);
	if (M(/ (?:sabes|puedes|can you) (?:bailar|dance) /)) return go('dance', 'baila');
	if (M(/ (?:sabes|puedes|can you) (?:cantar|sing)(?: something| algo)? /))
		return take(
			'sing',
			'No voice. I blink in time, which is half a concert.',
			'No tengo voz. Parpadeo al compás, que ya es medio concierto.',
			['dance||baila', 'write a haiku||escribe un haiku'],
			{ who: 'bot' },
		);
	if (M(/ (?:es (?:tuya|tuyo)|is (?:she|it|he) yours|yours) /))
		return take(
			'yours',
			she || state.sofaWho === 'luna' ? 'She’s David’s. She puts up with me.' : 'Nothing here is mine. It’s all David’s, me included.',
			she || state.sofaWho === 'luna' ? 'Es de David. A mí me tolera.' : 'Aquí no hay nada mío. Es todo de David, yo incluido.',
			NXS,
			{ who: 'luna' },
		);
	if (M(/ (?:wake (?:her|luna)(?: up)?|despiertala|despierta a luna|que se despierte) /))
		return take(
			'wake',
			'You do it: stroke her on the portrait. She turns her head, and there are hearts.',
			'Hazlo tú: acaríciala en el retrato. Gira la cabeza y salen corazones.',
			['take me to Luna||llévame a Luna'],
			{ who: 'luna' },
		);
	if (she && M(/ (?:que (?:hace|esta haciendo)|what(?:s| is) (?:she|luna|the dog)? ?doing)(?: ahora| right now)? /))
		return take(
			'ldoing',
			'Sleeping, if my notes are any guide. It’s what she does in nearly all of them.',
			'Dormir, si hago caso a mis notas. Es lo que hace en casi todas.',
			NXL,
			{ who: 'luna' },
		);
	if (
		M(
			/ (?:pobre(?:cito|cita|cilla|cillo)?|poor (?:thing|guy|dog|girl|boy|you)|que pena|aww+|ay|que mono|que mona|how cute|so cute|cutie|que rico|que lindo|que linda) /,
		)
	)
		return take(
			'aww',
			who === 'bot' ? 'I’m fine. I was born in a text box, I know no better.' : 'She’d agree, if it came with a treat.',
			who === 'bot' ? 'Estoy bien. Nací en una caja de texto, no conozco otra cosa.' : 'Ella estaría de acuerdo, si viene con premio.',
			NXL,
			{ who: who === 'bot' ? 'bot' : 'luna' },
		);
	if (
		M(
			/ (?:que obsesion|menuda obsesion|esta loco|que loco|que locura|its crazy|thats crazy|he is crazy|hes crazy|vaya vicio|que vicio|que fuerte|madre mia|wow|vaya|anda ya|no me digas|really now|impressive|impresionante|increible|incredible) /,
		)
	)
		return take(
			'wow',
			['I only keep the notes. He keeps going.', 'That’s roughly the face I made, with fewer pixels.'],
			['Yo solo llevo las notas. Él sigue.', 'Esa cara puse yo, con menos píxeles.'],
			NXS,
		);
	if (
		X(/ (?:anillo|ring|bloques|blocks|circulo|circle|rueda|wheel) /) &&
		X(/ (?:que|what|whats|eso|esa|ese|thing|cosa|ensename|muestrame|llevame|show|see|ver|the|el) /) &&
		!X(/ (?:finger|dedo|token|phone) /) &&
		k < 10
	)
		return {
			...take(
				'ring',
				'His 2026 on GitHub: one block for every day, taller when he made more commits. 15,876 in all, up to 23 December.',
				'Su 2026 en GitHub: un bloque por cada día, más alto cuantos más commits hizo. 15.876 en total, hasta el 23 de diciembre.',
				['his longest streak?||¿su racha más larga?', 'did he write them all?||¿los ha escrito él todos?'],
				{ who: 'he' },
			),
			act: () => $('#year')?.scrollIntoView({ behavior: calm.matches ? 'instant' : 'smooth', block: 'start' }),
		};
	if (
		/^(?:month|streak|wday|commits|ring)$/.test(state.sofaLast) &&
		fresh &&
		M(/^ (?:y |and )?(?:por que|why)(?: (?:marzo|march|friday|fridays|viernes|then|so many|tantos|so much))? $/)
	)
		return take(
			'whymonth',
			'The count says when, not why. That one is his.',
			'La cuenta dice cuándo, no por qué. Eso lo sabe él.',
			['what was he doing in March?||¿qué hacía en marzo?', 'how do I contact him?||¿cómo le contacto?'],
			{ who: 'he' },
		);
	if (
		who === 'he' &&
		M(/ (?:good (?:at school|student)|buen estudiante|buenas notas|sacaba buenas notas|listo|inteligente|smart|clever|intelligent) /)
	)
		return take(
			'smart',
			'No marks in my notes. What there is: ten projects you can look at, and I’d judge by those.',
			'Notas, en mis notas, no hay. Lo que hay son diez proyectos que puedes mirar, y yo juzgaría por ahí.',
			['his projects||sus proyectos'],
			{ who: 'he' },
		);
	if (X(/ (?:tiene (?:mucho )?(?:dinero|pasta)|(?:have|has) (?:a lot of |much |any )?money|gana (?:mucho|bien)) /) && k < 8)
		return take(
			'rich',
			'He hasn’t told me, and he has never sounded like it. What he shows off is a keyboard.',
			'No me lo ha dicho, y tampoco presume. De lo que presume es de teclado.',
			['show me the keyboard||enséñame el teclado'],
			{ who: 'he' },
		);
	if (M(/ (?:tengo hambre|im hungry|i am hungry|que hambre|starving|tengo sed|im thirsty) /))
		return take(
			'hungry',
			'I can’t cook, I’m a cursor. David did build a page of home-cooked recipes, but the diners are dogs and cats.',
			'Yo no cocino, soy un cursor. David sí hizo una página de comida casera, pero los comensales son perros y gatos.',
			['open PawCook||abre PawCook', 'surprise me||sorpréndeme'],
			{ who: 'bot', topic: by.pawcook },
		);
	if (
		M(/ (?:recetas?|alguna receta|any recipes?|recipes?) /) ||
		(state.sofaLast === 'hungry' && fresh && M(/ (?:for (?:dogs|cats|pets)|para (?:perros|gatos)|de verdad|en serio) /))
	)
		return { ...go('what is PawCook?', '¿qué es PawCook?') };
	if (M(/^ (?:show me|let me see|ensenamelo|ensename|a ver|quiero verlo|muestramelo) $/) && !(state.topic && PROJ(state.topic)))
		return take('showme', 'Pick one and I’ll take you there.', 'Elige una y te llevo.', [
			'show me Alavera||enséñame Alavera',
			'show me the keyboard||enséñame el teclado',
			'take me to Luna||llévame a Luna',
		]);
	if ((state.topic && /^(?:alavera)$/.test(state.topic.id)) || state.sofaLast === 'games' || /Alavera/.test(prev)) {
		if (M(/ (?:de que va|what(?:s| is) it about|como es|es como (?:el |la )?\w+|is it like \w+|se parece a \w+) /) && !X(/ slack /))
			return take(
				'avabout',
				'Two people, one 5×5 board, live. You place a card and, if its side beats the one next to it, you take that card. The person across can turn it all round in the next move.',
				'Dos personas y un tablero de 5×5, en directo. Pones una carta y, si su lado gana al de al lado, te la quedas. Y quien tienes enfrente te lo puede dar la vuelta en la jugada siguiente.',
				['show me Alavera||enséñame Alavera', 'can I play?||¿puedo jugar?'],
				{ who: 'he', topic: by.alavera },
			);
		if (X(/ (?:cuando|when) /) && X(/ (?:jugar|play|sale|out) /)) return go('when is Alavera out?', '¿cuándo sale Alavera?');
		if (M(/ (?:lo has probado|la has probado|has jugado|have you (?:tried|played)(?: it)?) /))
			return take(
				'played',
				'I haven’t: no hands, and it isn’t public yet. What I can show you is the cover playing a hand.',
				'Yo no he jugado: no tengo manos, y todavía no es público. Lo que sí puedes ver es la portada jugando una partida.',
				['show me Alavera||enséñame Alavera'],
				{ topic: by.alavera },
			);
	}
	if (M(/ (?:lo has probado|la has probado|have you tried it|would you use it|lo usarias|la usarias) /))
		return take('tried', 'I have no hands, so my vote doesn’t count. Yours does.', 'No tengo manos, así que mi voto no vale. El tuyo sí.', [
			'what can I try now?||¿qué puedo probar ahora?',
		]);
	if (she) ((state.sofaWho = 'luna'), (state.sofaAt = state.sofaTurn));
	else if (him) ((state.sofaWho = 'he'), (state.sofaAt = state.sofaTurn));
	return null;
};
