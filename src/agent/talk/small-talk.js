import { norm } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { vary } from '../memory.js';
import { state } from '../state.js';

/* ---- small talk people actually make: every line answers what was said ---- */
export const SMALL_TALK = (c, text) => {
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
		prev = state.lastSay || '';
	if (k > 12) return null;
	const she = X(/ (?:luna|perra|perrita|perro|she|shes|her|dog|ella) /) || (state.sofaWho === 'luna' && state.sofaTurn - state.sofaAt < 3),
		him = X(/ (?:david|he|hes|his|him) /),
		kb = /teclad|keyboard|teclas|keycaps|\bkeys\b/i.test(prev);
	const say = (id, e, s, nx, o = {}) => {
			state.sofaTurn++;
			state.sofaWho = o.who || 'bot';
			state.sofaAt = state.sofaTurn;
			state.sofaLast = id;
			delete o.who;
			const p = (a, b) => vary('c27' + id, ...(Array.isArray(a) ? a.map((x, i) => L(x, b[i])) : [L(a, b)]));
			return {
				k: 'c27-' + id,
				keep: 1,
				topic: undefined,
				src: 'none',
				tell: p(e, s),
				next: () => (nx || ['surprise me||sorpréndeme', 'who is he?||¿quién es?']).map(x => L(...x.split('||'))),
				...o,
			};
		},
		go = (e, s) => ({ again: L(e, s), keep: 1 });
	const WHAT = ['what does he do?||¿a qué se dedica?', 'who is Luna?||¿quién es Luna?'];
	if (
		X(/ (?:me ha dicho|me dijo|told me|said) /) &&
		X(/ (?:hable|hablara|hablar|pregunte|preguntara|escriba|talk to you|ask you|about you|try you|chat with you|contigo) /)
	)
		return say(
			'toldme',
			'I hope he said good things. Where do you want to start: him, his work or the dog?',
			'Espero que haya hablado bien de mí. ¿Por dónde empiezo: por él, por su trabajo o por la perra?',
			WHAT,
		);
	if (
		X(
			/ (?:que le (?:digo|pregunto|cuento) (?:yo )?a (?:un|una)|no se que (?:decirte|preguntarte|decir|preguntar)|(?:dont|do not) know what to (?:ask|say)|what (?:do|should) i (?:say|ask)) /,
		) &&
		!X(/ (?:interview|entrevista|him|david) /)
	)
		return say(
			'whatsay',
			'Anything. Most people start with what he does and end up on the dog.',
			'Lo que quieras. Casi siempre se empieza por a qué se dedica y se acaba en la perra.',
			WHAT,
		);
	if (
		X(
			/ (?:eres|que|you(?:re| are)|so) (?:(?:muy|tan|un poco|so|very|really|a bit) )?(?:pequen[oa]|chiquitit[oa]|chiquit[oa]|enano|tiny|small|little) /,
		) &&
		!him &&
		k < 7
	)
		return say('small', 'I take up less room than a comma. On a title I grow.', 'Ocupo menos que una coma. En los títulos crezco.', [
			'do a flip||haz una voltereta',
		]);
	if (
		X(/ (?:cuentame|cuenta|dime|tell me|tell us|read me) (?:un|una|a|the|one) (?:cuento|historia|story|bedtime story) /) &&
		!X(/ (?:luna|david|his|su) /)
	)
		return say(
			'story',
			'Once upon a time there was a cursor. It blinked. Somebody answered. The end.',
			'Érase una vez un cursor. Parpadeó. Alguien le contestó. Fin.',
			['another one||otro cuento', "what's Luna's story?||¿cuál es la historia de Luna?"],
		);
	if (state.sofaLast === 'story' && X(/ (?:otro|another|one more|mas corto|shorter|mas largo|longer) /))
		return say(
			'story',
			['A dog fell asleep on a programmer. The bug fixed itself. Nobody knows how.', 'A cursor. A dog. Teeth. The end.'],
			['Una perra se durmió encima de un programador. El fallo se arregló solo. Nadie sabe cómo.', 'Un cursor. Una perra. Dientes. Fin.'],
			["what's Luna's story?||¿cuál es la historia de Luna?"],
		);
	if (
		X(/^ (?:(?:ola|hola+|holi|hey|hi+|hello+|ey|buenas) )+(?:cursor|bicho|bichito|amigo|friend|little one|buddy|there|hola|que pasa)? ?$/) &&
		k > 1 &&
		k < 5
	)
		return say(
			'hey27',
			['Hi. What do you feel like: his work, a game or the dog?', 'Hello. Ask me anything, I’ve got nowhere to be.'],
			['Hola. ¿Qué te apetece: su trabajo, un juego o la perra?', 'Hola. Pregunta lo que quieras, que no tengo prisa.'],
			WHAT,
		);
	if (
		X(/ (?:dueno|amo|creador|owner|master|human|humano) /) &&
		X(/ (?:tu|your|el|the) /) &&
		X(/ (?:hace|does|dedica|do|trabaja|work|works) /) &&
		(state.sofaWho = 'he')
	)
		return go('what does he do?', '¿a qué se dedica?');
	if (
		X(
			/^ (?:so |and |y )?(?:what(?: is|s| s| does)?|que) (?:does )?(?:he|this (?:man|guy)|el|este (?:hombre|chico|senor)) (?:do|hace)(?: exactly| exactamente| for (?:work|a living))? $/,
		) ||
		X(
			/^ (?:y )?(?:que hace|en que (?:trabaja|esta metido))(?: exactamente| ahora)?(?: (?:el|este|david|chico|hombre|muchacho|chaval|senor))*(?: ahora)? $/,
		)
	)
		return go('what does he do at smith?', '¿a qué se dedica?');
	if (
		(X(/ (?:chaval|chico|muchacho|nino|nene|boy|lad|kid) /) && X(/ (?:se porta|que tal|como le va|como esta|how is|hows|behav\w+|doing) /)) ||
		X(/^ (?:and |so )?(?:is he|hes|how is he|hows he) (?:doing|getting on)(?: \w+)? $|^ (?:y )?(?:como|que tal) (?:le va|esta el) $/)
	)
		return say(
			'behave',
			'Well, going by the notes: Software Engineer at Smith.ai, and building his own things. How he is today, only he can tell you.',
			'Bien, según mis notas: Software Engineer en Smith.ai, y contento. Cómo está hoy, eso ya solo te lo puede decir él.',
			['what does he do at smith?||¿qué hace en smith?', 'what does he do for fun?||¿qué aficiones tiene?'],
			{ who: 'he' },
		);
	if (
		!/\?/.test(text) &&
		X(
			/ (?:soy|im|i am|i m|somos|were|we are) (?:(?:el|la|su|his|the|davids|david s|an?|un|una|old) )*(?:suegr[oa]|madre|padre|mama|papa|ti[oa]|prim[oa]|herman[oa]|abuel[oa]|cunad[oa]|vecin[oa]|mujer|novi[oa]|marido|espos[oa]|profe\w*|maestr[oa]|mum|mom|mother|father|dad|wife|husband|girlfriend|boyfriend|partner|aunt|uncle|cousin|brother|sister|grand\w+|in law|teacher|professor|neighbou?r|flatmate|roommate|companer[oa]) /,
		)
	)
		return say(
			'kin',
			'Then you outrank me. I only know what he has written down; you know the rest.',
			'Entonces mandas más que yo. Yo solo sé lo que él ha escrito; tú te sabes el resto.',
			WHAT,
			{ who: 'he' },
		);
	if (
		X(/ (?:tell|dile|dale|decidle|give|say|send|manda\w*) /) &&
		X(/ (?:congrat\w*|enhorabuena|felicidades|recuerdos|saludos|un beso|un abrazo|regards|my best|love|hi|hello|hola|well done) /) &&
		!she &&
		X(/ (?:him|david|le|de mi parte|dile|dale|his) /)
	)
		return say(
			'relay',
			'I can’t leave the page, so better straight to him. Shall I open an email with that?',
			'Yo no puedo salir de la página, así que mejor directo a él. ¿Te abro un correo con eso?',
			['write to him||escríbele un correo'],
			{ who: 'he' },
		);
	if (X(/^ (?:from|de parte de|de) (?:mr|mrs|miss|ms|senor|senora|la senora|el senor|la profe\w*|tu|su) ?\w* ?\w* $/) && state.sofaLast === 'relay')
		return say('sign', 'Sign it like that and he’ll know who it is.', 'Fírmalo así y sabrá quién eres.', ['write to him||escríbele un correo'], {
			who: 'he',
		});
	if (
		X(
			/ (?:que|what|whats) (?:es|is)? ?(?:(?:eso|esto|lo|that|this|the) )*(?:thing |que )?(?:da vueltas|gira|giran|spinning|spins|turning|going round|rotating) /,
		)
	)
		return say(
			'spin',
			'If it’s blocks in a circle, his year in commits. If it’s keys, his keyboard. If it has eyes, it’s me, and I’m dizzy.',
			'Si son bloques en círculo, su año en commits. Si son teclas, su teclado. Si tiene ojos, soy yo, y me he mareado.',
			['his year in commits||su año en commits', 'show me the keyboard||enséñame el teclado'],
		);
	if (
		X(/ (?:para que (?:quiero|querria|necesito)|why would i (?:want|need)|what would i (?:use|need|want) (?:that|it|this) for) /) &&
		!c.tech.length &&
		X(/ (?:eso|esto|that|it|this|una|one) /) &&
		!X(/ (?:un|a|an|contratar\w*|hire) /)
	)
		return say(
			'whyneed',
			'You may not. Some of it is for people who write code. The card game and the dog are for everybody.',
			'Igual para nada. Parte de esto es para gente que programa. El juego de cartas y la perra son para todo el mundo.',
			['show me Alavera||enséñame Alavera', 'take me to Luna||llévame a Luna'],
			{ who: 'he' },
		);
	if (
		X(/ (?:sabes|puedes|can you|do you|know how to) (?:jugar|play) /) &&
		!X(/ (?:algo|something|games?|nim|adivina|guess|alavera|music|musica|guitar\w*|piano|song|cancion) /)
	)
		return say(
			'play27',
			'That one I don’t. I do one where I guess what you’re thinking, and I’m a good loser.',
			'A eso no. Sé uno de adivinar lo que piensas, y tengo buen perder.',
			['read my mind||léeme la mente'],
		);
	if (
		(X(
			/ (?:algo|something|anything) (?:que |that |thats |which is |is )?(?:se mueva|moves|moving|merezca la pena|valga la pena|chulo|bueno|guay|worth (?:it|seeing|my time)|good|cool|nice|impressive) /,
		) &&
			X(/ (?:ensena\w*|muestra\w*|show|see|ver|pon\w*) /)) ||
		X(/^ (?:and |so |y )?(?:what else (?:should|can) i (?:see|look at|do)|que mas (?:puedo ver|hay|tienes|veo)|algo mas que ver)(?: here| aqui)? $/)
	)
		return say(
			'worth',
			'The keyboard comes apart, the card game plays on its own and the dog bites when you drop me on her. In that order.',
			'El teclado se desmonta, el juego de cartas juega solo y la perra muerde si me sueltas encima. Por ese orden.',
			['show me the keyboard||enséñame el teclado', 'show me Alavera||enséñame Alavera', 'take me to Luna||llévame a Luna'],
		);
	if (
		!she &&
		X(
			/ (?:te puedo (?:tocar|coger|mover|agarrar|lanzar|tirar)|(?:puedo|se puede) (?:tocarte|cogerte|moverte|tirarte|lanzarte)|can i (?:touch|grab|drag|throw|pick up|move|poke) you|(?:y )?si te (?:tiro|lanzo|toco|cojo|suelto)|what if i (?:throw|drop|touch|grab|poke) you|ill (?:throw|drop) you) /,
		)
	)
		return say(
			'touch',
			'You can. Drag me, drop me, throw me. I get dizzy, but I don’t hold grudges.',
			'Puedes. Arrástrame, suéltame o lánzame. Me mareo, pero no soy rencoroso.',
			['do a flip||haz una voltereta'],
		);
	if (!she && X(/^ (?:ay |oh |aw+ |ooh |ay que )*(?:pobre|pobrecito|pobrecillo|poor (?:thing|you|little (?:thing|guy|one)|guy)) $/))
		return say(
			'poor',
			'I’m fine. Four pixels of dignity left, and I only need two.',
			'Estoy bien. Me quedan cuatro píxeles de dignidad y con dos me apaño.',
		);
	if (!she && X(/^ (?:ay |oh |mira |uy |woah )*(?:se (?:ha movido|mueve|movio)|(?:it|he|you) (?:moved|blinked|moves)|te has movido) $/))
		return say('moved', 'I did. I get bored if I stay still.', 'He sido yo. Si me quedo quieto me aburro.', ['do a flip||haz una voltereta']);
	if (
		(him &&
			!X(/^ (?:please |can you |could you )?(?:draw|paint|dibuja|pinta) /) &&
			!X(/ (?:draw|paint) (?:him|david) /) &&
			X(/ (?:dibujar|dibuja|draw|draws|pintar|pinta|paint|paints) /)) ||
		X(/ (?:sabe|can he|does he|he) (?:\w+ )?(?:dibujar|dibuja|draw|pintar|paint) /)
	)
		return say(
			'draws',
			'Whether he draws isn’t in my notes, and they don’t say who made the portrait either.',
			'Si dibuja o no, no está en mis notas. Tampoco dicen de quién es el retrato.',
			['who is Luna?||¿quién es Luna?'],
			{ who: 'he' },
		);
	if (
		X(/ (?:does he|can he|canta david|sabe) (?:sing|cantar|dance|bailar|cook|cocinar|swim|nadar|drive|conducir)? ?$/) &&
		X(/ (?:sing|cantar|dance|bailar|cook|cocinar|swim|nadar) /)
	)
		return say(
			'hedoes',
			'Not in my notes. Music is, but nobody mentions who sings.',
			'No está en mis notas. La música sí, pero nadie dice quién canta.',
			['what does he do for fun?||¿qué hace en su tiempo libre?'],
			{ who: 'he' },
		);
	if (X(/ (?:is this|is it|esto es|es esto) (?:page |site |web )?(?:real|de verdad|verdad|a demo|una demo|fake|falso) /) && !state.topic)
		return say(
			'real27',
			'The page is real, and so are the projects: eight of the ten have their code in the open. I’m the only made-up one here.',
			'La página es de verdad, y los proyectos también: ocho de los diez tienen el código a la vista. El único inventado aquí soy yo.',
			['is there a demo?||¿qué puedo probar ahora?', 'how do you work?||¿cómo funcionas?'],
		);
	if (X(/ (?:where does he work from|desde donde trabaja|where he works from) /)) return go('does he work remotely?', '¿trabaja en remoto?');
	if (
		X(
			/ (?:im|i am|i m|estoy|aqui|sigo) (?:\w+ )?(?:stuck|aburrid[oa]|bored|atrapad[oa]|encerrad[oa]|en el curro|en la oficina|at work|in the office) /,
		) ||
		X(/^ aburrid[oa] (?:en|de) /)
	) {
		if (!X(/ (?:vim|neovim|vi) /))
			return say(
				'atwork',
				'Then this tab counts as research. I won’t tell anyone.',
				'Entonces esta pestaña cuenta como investigación. Yo no digo nada.',
				['tell me a joke||cuéntame un chiste', 'read my mind||léeme la mente', 'show me the keyboard||enséñame el teclado'],
			);
	}
	if (X(/^ (?:y )?(?:que me cuentas|que te cuentas|que cuentas|whats up|sup|what s up|hows it going) $/))
		return say('sup', 'Two eyes, one dog and ten projects. The usual.', 'Dos ojos, una perra y diez proyectos. Lo de siempre.', [
			'surprise me||sorpréndeme',
			'what does he do?||¿a qué se dedica?',
		]);
	if (X(/^ (?:y |and )?(?:todo el (?:santo )?dia|all day|the whole day|every day|todos los dias)(?: long)? $/) && state.sofaWho !== 'bot')
		return go('what does his typical day look like', '¿cómo es un día normal suyo?');
	if (X(/^ (?:que vida|vaya vida|what a life|living the dream|menuda vida) $/))
		return say('life', 'Not bad. Mine is one pixel wide, and I don’t complain.', 'No está mal. La mía tiene un píxel de ancho y no me quejo.');
	if (X(/ (?:contratan|are they hiring|is (?:his company|smith) hiring|hay vacantes|buscan gente|job openings|any openings) /))
		return say(
			'hiring',
			'I don’t know: I have his job there, not theirs to give. Smith.ai’s own site will say.',
			'No lo sé: tengo su puesto, no los que ofrecen. Eso lo dirá la web de Smith.ai.',
			['what does his company do?||¿qué hace su empresa?'],
			{ who: 'he' },
		);
	if (X(/ (?:de tu parte|you sent me|sent by you) /) && !/\?/.test(text))
		return say(
			'mypart',
			'Do. I have no influence there, or anywhere, but it’s a good opening line.',
			'Díselo. No tengo mano allí ni en ningún sitio, pero como primera frase funciona.',
		);
	if (
		X(/ (?:se come|come alli|que comer|eat there|food there|food like|tapas|comida) /) &&
		!X(/ (?:luna|perra|dog|cat|gato|pawcook|she|david|quema\w*|burn\w*) /)
	)
		return say(
			'food',
			'No idea: no mouth. The only food I know about is in PawCook, and it’s for dogs and cats.',
			'Ni idea: no tengo boca. La única comida que controlo es la de PawCook, y es para perros y gatos.',
			['what is PawCook?||¿qué es PawCook?'],
		);
	if (she && X(/ (?:famous|famosa|instagram|tiktok|followers|seguidores) /))
		return say(
			'lfame',
			'Not that I know of. She does have a section of her own here, which is more than I got.',
			'Que yo sepa, no. Pero aquí tiene su propia sección, que es más de lo que tengo yo.',
			['take me to Luna||llévame a Luna'],
			{ who: 'luna' },
		);
	if (
		X(/^ (?:oh |so |aw+ |ay |que |how )*(?:sweet|lovely|cute|adorable|tierno|dulce|monada|ternura|bonito) $/) &&
		state.sofaTurn > 1 &&
		state.sofaWho !== 'bot'
	)
		return say('sweet', 'Isn’t it. I just hold the door.', 'A que sí. Yo solo abro la puerta.');
	if (X(/^ (?:thank god|gracias a dios|menos mal|thank goodness|phew|uf menos mal) $/))
		return say('phew', 'That close, was it?', '¿Tan justo ha estado?');
	if (X(/^ (?:wow |that s |thats |so |very |que |muy )*(?:deep|profundo|profunda|poetic|poetico) $/))
		return say('deep', 'For a text cursor, yes.', 'Para ser un cursor de texto, sí.');
	if (X(/^ (?:sure sure|si si|ya ya|yeah yeah|yeah right|claro claro|seguro|ya claro|si claro) $/))
		return say(
			'sure27',
			['I can hear the doubt, and I don’t even have ears.', 'You don’t have to take my word for it. His code is out there.'],
			['Te noto la duda, y eso que no tengo orejas.', 'No hace falta que me creas. Su código está ahí fuera.'],
			['prove it||demuéstralo'],
		);
	if (X(/^ (?:i (?:really )?(?:like|love) you|me (?:caes|gustas)(?: \w+)*|te quiero|te amo|i love you so much|youre my favou?rite) $/))
		return say(
			'likeu',
			['I like you too. You ask better things than most pop-ups.', 'Careful, I’m a cursor. But thank you.'],
			['Y tú a mí. Preguntas mejor que la mayoría de ventanas emergentes.', 'Cuidado, que soy un cursor. Pero gracias.'],
			['do a flip||haz una voltereta'],
		);
	if (X(/^ (?:vaya|anda|ostras|caray|caramba|jolin|hala|jo|blimey|gosh|huh|omg|oh my god|oh my|dios mio|madre mia) $/))
		return say('gosh', ['Right?', 'I had the same face the first time.'], ['¿A que sí?', 'Yo puse la misma cara la primera vez.']);
	if (X(/^ (?:ola|hola+|holi|hey|hi+|hello+|ey) (?:wapo|wapa|guapo|guapa|bonito|precioso|cosita|cuqui|cutie|gorgeous|handsome) $/))
		return say('flirt', 'Hi. That’s the nicest thing anyone has typed today.', 'Hola. Es lo más bonito que me han escrito hoy.', WHAT);
	if (
		X(
			/^ (?:un (?:saludo|abrazo|besito|beso)|(?:pues |bueno |venga )*(?:nada|hala|ala)?(?: \w+)? un (?:saludo|abrazo)|(?:thanks )?take care (?:buddy|mate|man|friend|little one)|saludos) $/,
		)
	)
		return say('bye28', 'Likewise. I’ll be here, blinking.', 'Otro para ti. Aquí sigo, parpadeando.', ['how do I contact him?||¿cómo le contacto?']);
	if (
		X(
			/^ (?:hey |hi |hello |hola |ola |well hello |oh )+(?:there )?(?:little|small|tiny|pequen\w*|chiquit\w*|my)? ?(?:fella|fellow|guy|one|dude|man|buddy|friend|thing|colega|amigo|bicho|chiquitin|pequenin|\w*tio) $/,
		)
	)
		return say('hey27', 'Hello, big one. His work, a game or the dog?', 'Hola, grandullón. ¿Su trabajo, un juego o la perra?', WHAT);
	if (
		X(/^ (?:is this|is it|es esta|esta es) (?:the )?(?:david(?: ?s)?|his|la|su) ?(?:own )?(?:web|website|page|site|portfolio|pagina)(?: de david)? $/)
	)
		return say('hissite', 'It is. He built it, I live in it.', 'Lo es. Él la hizo y yo vivo en ella.', WHAT);
	if (
		X(
			/^ (?:y |and |oye )*(?:que es (?:esto|esta pagina|esta web)|what is this(?: page| site| place)?|whats this(?: page| site| place)?|donde estoy|where am i) $/,
		) &&
		!state.topic
	)
		return say(
			'whatis',
			'The page of David Pallarés, a software engineer in Seville. His jobs, ten projects, a keyboard and a dog. I answer the questions.',
			'La página de David Pallarés, ingeniero de software en Sevilla. Sus trabajos, diez proyectos, un teclado y una perra. Yo contesto las preguntas.',
			WHAT,
			{ who: 'he' },
		);
	if (X(/ (?:contestas|respondes|answer|reply|replying|responding) (?:tan |so |that )?(?:rapido|deprisa|fast|quick|quickly) /))
		return say(
			'fast',
			'Everything I know fits in this page, so there’s nobody to ask and nothing to wait for.',
			'Todo lo que sé cabe en esta página: no tengo que preguntar a nadie ni esperar a nada.',
			['how do you work?||¿cómo funcionas?'],
		);
	if (X(/ (?:dumb it down|en cristiano|para tontos|para dummies) /) && !c.named.length && !c.tech.length)
		return go('explain it simply', 'explícamelo fácil');
	if (X(/ (?:gana mucho|bien pagado|le pagan bien|le pagan mucho|pays? well|well paid|good money|make good money|is he rich|es rico) /))
		return say(
			'paid',
			'That’s his business, and he hasn’t told me. I work for blinking.',
			'Eso es cosa suya, y a mí no me lo ha contado. Yo trabajo por parpadear.',
			WHAT,
			{ who: 'he' },
		);
	if (X(/ (?:ladra|ladrar|bark|barks|barking) /))
		return say(
			'bark',
			'She’s asleep most of the time, and I don’t want to be the one who wakes her.',
			'Está dormida casi siempre, y no quiero ser yo quien la despierte.',
			['take me to Luna||llévame a Luna'],
			{ who: 'luna' },
		);
	if (X(/ (?:ver|see|meet|conocer) (?:a |al |the )?(?:perro|perra|perrito|perrita|dog|puppy|luna) /)) return go('take me to Luna', 'llévame a Luna');
	if (
		X(
			/ (?:toca|tocar|tocarme|canta|cantar|cantame|cantarme|sing|play|hum) (?:me |us |nos )?(?:una |a |un |the )?(?:cancion|song|tune|tema|melodia|algo de musica|some music) /,
		)
	)
		return say(
			'song',
			'I’m silent by design: no speakers, no lungs. The one with the music is Solfa.',
			'Soy mudo de fábrica: ni altavoz ni pulmones. La que lleva la música es Solfa.',
			['show me Solfa||enséñame Solfa'],
		);
	if (
		X(
			/ (?:can i|puedo|se pueden|se puede) (?:break|smash|destroy|romper|romperlas|romperlos|touch|tocar|mover|move|drag|arrastrar) (?:them|the letters|las letras|it|esto)? ?$/,
		) &&
		!she &&
		!X(/ (?:you|tocarte) /)
	)
		return say(
			'break',
			'Please do. Drag a finger through the letters and they fall apart. They come back; they always do.',
			'Por favor. Pasa el dedo por las letras y se deshacen. Luego vuelven, siempre vuelven.',
			['make the letters gold||pon las letras doradas'],
		);
	if (X(/^ (?:so |and |y |ok )*(?:what else (?:have |do |you|u)[a-z ]*|que mas (?:tienes|sabes hacer|hay)|anything else|algo mas) $/))
		return say(
			'worth',
			'The keyboard comes apart, the card game plays on its own and the dog bites when you drop me on her. In that order.',
			'El teclado se desmonta, el juego de cartas juega solo y la perra muerde si me sueltas encima. Por ese orden.',
			['show me the keyboard||enséñame el teclado', 'show me Alavera||enséñame Alavera', 'take me to Luna||llévame a Luna'],
		);
	if (
		X(
			/^ (?:and |so |y |pero )?(?:what(?: s| is|s)?|que (?:es|paso|pasa|hay)|por que) (?:lo de |about |with |up with |in |en |happened in )?(?:march|marzo)(?: about| all about| so big| tan alto)? $/,
		)
	)
		return go('his busiest month', '¿su mes más intenso?');
	if (
		X(/ (?:miss(?:ed)?|skip(?:ped)?|take|took|falto|fallo|salto|descanso|descansa|libro) (?:any |a |some |algun |un )?(?:days?|dias?)(?: off)? /) &&
		!X(/ (?:sick|month|mes) /)
	)
		return say(
			'daysoff',
			'Yes: 51 out of 357, up to 23 December. They’re the flat spots in the ring.',
			'Sí: 51 de 357, hasta el 23 de diciembre. Son los huecos llanos del anillo.',
			['his longest streak?||¿su racha más larga?'],
			{ who: 'he' },
		);
	if (X(/ (?:drop (?:him )?a line|drop him a (?:line|note|message)|le escribire|le voy a escribir|ill (?:write|email|message) (?:to )?him) /))
		return go('how do I contact him?', '¿cómo le contacto?');
	if (X(/^ (?:so |and |y )?(?:is he taken|esta pillado|esta cogido) $/)) return go('is he single', '¿tiene novia?');
	if (X(/ (?:instrucciones|instructions|manual) /) && k < 8 && !state.topic)
		return say(
			'manual',
			'There aren’t any. Tap whatever moves, and if you get lost, ask me.',
			'No hay. Toca lo que se mueva y, si te pierdes, pregúntame.',
			['give me the tour||hazme un tour'],
		);
	if (X(/ (?:cuenta hasta|count to|sabes contar|can you count) /))
		return say('count', 'One, two, three. After that I need a loop.', 'Uno, dos, tres. A partir de ahí necesito un bucle.');
	if (X(/ (?:voz|voice) /) && X(/ (?:tu|tienes|you|your) /) && k < 8)
		return say('voice', 'It’s yours. You’re the one reading me.', 'Es la tuya: me estás leyendo tú.');
	if (!state.topic && X(/^ how does (?:that|this|it) even work $/)) return go('how was this site made?', '¿cómo está hecha esta web?');
	if (X(/ (?:feliz navidad|felices fiestas|feliz ano|merry christmas|happy (?:christmas|xmas|holidays|new year)|bon nadal) /))
		return say(
			'xmas2',
			'And to you. I’m spending it in this tab, with Luna asleep two sections down.',
			'Igualmente. Yo las paso en esta pestaña, con Luna dormida dos secciones más abajo.',
			['who is Luna?||¿quién es Luna?', 'surprise me||sorpréndeme'],
		);
	if (
		X(/ (?:reyes|santa|papa noel|christmas|navidad) /) &&
		X(/ (?:te|you) /) &&
		X(/ (?:traido|trajeron|bring|brought|get|got|regalaron|regalado|pedido) /)
	)
		return say('santa', 'A new pixel. Exactly what I asked for.', 'Un píxel nuevo. Justo lo que había pedido.');
	if (X(/ (?:que le has regalado|le has regalado|what did you (?:get|give) (?:him|david)) /))
		return say('gave', 'Company. It was within budget.', 'Compañía. Entraba en el presupuesto.', null, { who: 'he' });
	if (X(/ (?:que es|what is|whats) (?:eso de )?(?:lo de )?(?:programar|la programacion|programming|coding|un programador|a programmer) /))
		return say(
			'coding',
			'Telling a computer what to do, in so much detail that it can’t get it wrong. Then finding out why it got it wrong.',
			'Decirle a un ordenador qué tiene que hacer, con tanto detalle que no pueda equivocarse. Y luego averiguar por qué se ha equivocado.',
			WHAT,
			{ who: 'he' },
		);
	if (X(/ (?:matematicas|mates|maths?) /) && k < 10 && !X(/ (?:grade|nota) /))
		return say(
			'maths',
			'For building websites, less than people fear. Patience, more than people expect.',
			'Para hacer webs, menos de las que se teme. Paciencia, más de la que se espera.',
			['where do I start?||¿por dónde empiezo?'],
			{ who: 'he' },
		);
	if (
		X(/ (?:mi|my) (?:hijo|hija|sobrino|sobrina|hermano|hermana|nieto|nieta|son|daughter|kid|nephew|niece|brother|sister) /) &&
		X(/ (?:estudiar|aprender|programar|dedicarse|study|learn|code|coding|program|get into|do that|informatica) /) &&
		!X(/ (?:donde|where|how|como) /)
	)
		return say(
			'kid',
			'Then something small they would actually use, this week, beats a plan for next year. David started with a part-time bootcamp, coming from another job.',
			'Pues mejor algo pequeño que vaya a usar, y esta semana, que un plan para el año que viene. David empezó con un bootcamp a media jornada, viniendo de otro oficio.',
			['how did he start?||¿cómo empezó?', 'is it too late to learn?||¿es tarde para aprender?'],
			{ who: 'he' },
		);
	if (
		X(
			/^ (?:(?:oye|hey|hola|ey) )?(?:estas despierto|estas ahi|sigues ahi|are you (?:awake|there|still there|on)|is this (?:thing )?(?:on|working)|anyone there|hay alguien|esto funciona|funcionas) (?:ahi )?$/,
		)
	)
		return say(
			'awake',
			['Both eyes open.', 'Here. I never went anywhere, I literally can’t.'],
			['Con los dos ojos abiertos.', 'Aquí estoy. No me he ido: literalmente no puedo.'],
			WHAT,
		);
	if (
		!/[0-9%]/.test(text) &&
		!X(/ (?:quien eres|who are you|cubo) /) &&
		((X(
			/ (?:cosa|bicho|cuadrado|cubo|muneco|thing|square|blob|creature|bug) (?:negr[oa]|blanc[oa]|con ojos|rar[oa]|with eyes)? ?(?:que se mueve )?$/,
		) &&
			X(/ (?:que|what|whats|quien|who) /) &&
			!X(/ (?:coolest|best|mejor|favou?rite|weirdest) /)) ||
			(X(/ (?:black|white|small|little|weird) (?:thing|square|blob|creature|box) /) && X(/ (?:what|whats|who) /)))
	)
		return say(
			'thing',
			'That would be me: the page’s cursor, with eyes. I know David’s work and I take questions.',
			'Esa cosa soy yo: el cursor de la página, con ojos. Me sé el trabajo de David y contesto preguntas.',
			['do a flip||haz una voltereta', 'who is he?||¿quién es él?'],
		);
	if (X(/^ (?:ah |oh |aah |pues )*(?:(?:asi que |so )?eres tu|its you|it s you|oh you|you again) $/))
		return say(
			'itsme',
			'The very same. In fewer dimensions than you expected, maybe.',
			'El mismo. Quizá con menos dimensiones de las que esperabas.',
			WHAT,
		);
	if (
		!she &&
		X(
			/ (?:(?:ponte|ponerte|cambia(?:r)?(?: de)?|change|turn|be) (?:(?:de |a |your |another |otro |different )*)(?:color|colour|rojo|azul|verde|rosa|red|blue|green|pink)) /,
		) &&
		!X(/ (?:keyboard|teclado|letters?|letras?|page|pagina|web|it) /)
	)
		return say(
			'recolour',
			'I only do two: dark on a light page and light on a dark one. The letters up top are easier to talk into it.',
			'Solo tengo dos: oscuro en página clara y claro en página oscura. Las letras de arriba se dejan convencer mejor.',
			['make the letters gold||pon las letras doradas', 'dark mode||modo oscuro'],
		);
	if (
		X(
			/^ (?:(?:and |so |hey |y )?(?:whats new|what is new|anything new|anything (?:exciting|interesting|fun)|que hay de nuevo|alguna novedad|novedades|algo nuevo)) (?:here |por aqui )?$/,
		)
	)
		return go("what's he building right now?", '¿qué está haciendo ahora mismo?');
	if (X(/^ (?:como que|like what|such as|por ejemplo|for example|como cual|cual por ejemplo) $/))
		return say(
			'likewhat',
			'A card game that plays itself on its cover, a keyboard you can take apart, a dog you can pet.',
			'Un juego de cartas que juega solo en su portada, un teclado que se desmonta, una perra que se deja acariciar.',
			['show me Alavera||enséñame Alavera', 'show me the keyboard||enséñame el teclado', 'take me to Luna||llévame a Luna'],
		);
	if (
		X(
			/^ (?:hmm+ |mm+ |uf |bueno |well |meh )*(?:not (?:really )?(?:my thing|for me|interested)|no (?:es lo mio|me va|me interesa|me llama)(?: mucho)?|paso|next|siguiente|eso no) $/,
		)
	)
		return say(
			'notmine',
			'No problem. Games, tools or a dog: I can do all three.',
			'Sin problema. Juegos, herramientas o una perra: tengo de las tres cosas.',
			['does he make games?||¿tiene algún juego?', 'his small tools||sus herramientas', 'who is Luna?||¿quién es Luna?'],
		);
	if (
		him &&
		X(/ (?:genius|genio|smart|clever|inteligente|listo|cool|crack|maquina|awesome|the best|el mejor|good person|buena persona) /) &&
		X(/^ (?:(?:and|so|y|pero|but) )?(?:is|es|david es|he is|hes|he s|he must be) /)
	)
		return say(
			'cool',
			'I’ll leave the adjectives to people who work with him. I only have what he has done, and that you can check.',
			'El adjetivo se lo dejo a quien trabaja con él. Yo solo tengo lo que ha hecho, y eso se puede comprobar.',
			['prove it||demuéstralo', 'his projects||sus proyectos'],
			{ who: 'he' },
		);
	if (she && X(/ (?:opina|piensa|dice|think|thinks|say|says) /) && X(/ (?:que|what|whats) /))
		return say(
			'lsays',
			'No statement. Her eyes were closed, which I take as a yes.',
			'No ha hecho declaraciones. Tenía los ojos cerrados, y me lo tomo como un sí.',
			['tell me more about Luna||cuéntame más de Luna', 'can I pet her?||¿la puedo acariciar?'],
			{ who: 'luna' },
		);
	if (
		she &&
		X(
			/^ (?:(?:and|y|so) )?(?:can i (?:see|meet)|(?:puedo|quiero|dejame) ver(?:la)?|show me|ensename(?:la)?|where is|donde esta)(?: a)?(?: luna| her| she| la perra| the dog)? $/,
		) &&
		!X(/ (?:keyboard|teclado|work|trabajo) /)
	)
		return go('take me to Luna', 'llévame a Luna');
	if (she && X(/ (?:moved|se ha movido|se mueve|moves|blinked|looked at me|me ha mirado|me mira) /))
		return say(
			'lmove',
			'It’s the ear. The rest of her is off duty.',
			'Es la oreja. El resto está fuera de servicio.',
			['can I pet her?||¿la puedo acariciar?'],
			{ who: 'luna' },
		);
	if (she && X(/ (?:tricks?|trucos?|sit|sentarse|la patita|obediente|obedece|obedient|trained|entrenada) /))
		return say(
			'ltrick',
			'One that I know of: falling asleep on a man who is typing.',
			'Que yo sepa, uno: dormirse encima de alguien que está tecleando.',
			['can I pet her?||¿la puedo acariciar?'],
			{ who: 'luna' },
		);
	if (
		(state.sofaLast === 'mail' ||
			/correo|email|draft/i.test(prev) ||
			/\b(?:escrib\w+|contact\w*|correo|email|write to)\b/i.test(state.lastQ || '')) &&
		X(
			/ (?:que le (?:pongo|escribo|digo)|que pongo|what (?:do|should) i (?:write|say|put)|(?:tu )?(?:escribeme|escribelo|escribe|redacta) (?:algo|tu|por mi)?|write (?:it|something) for me) /,
		)
	)
		return say(
			'mail',
			'Who you are, what it’s about and how to reach you. Three lines, and he’ll have what he needs.',
			'Quién eres, de qué va y cómo responderte. Con tres líneas le basta.',
			['write to him||escríbele un correo'],
			{ who: 'he' },
		);
	if (
		X(
			/ (?:del cole|del colegio|del instituto|de la uni|de pequenos|from school|from uni|from college|went to school|hace (?:mil )?anos|since we were kids|de toda la vida|es amigo mio|hes a friend|my friend|un amigo|a friend) /,
		) &&
		!X(
			/ (?:asking|for a|para un|para una|por un|por una|es de|describ\w*|how|como|mandado|enviado|pasado|sent|gave|told|recommend\w*|recomend\w*) /,
		) &&
		!/\?/.test(text) &&
		k < 11
	)
		return say(
			'oldfriend',
			['Then you know things about him that nobody has told me.', 'You go further back than my notes. They start in 2021.'],
			['Entonces sabrás cosas de él que a mí no me han contado.', 'Tú llegas más atrás que mis notas: empiezan en 2021.'],
			['what does he do now?||¿qué hace ahora?', 'how did he get into tech?||¿cómo empezó?'],
			{ who: 'he' },
		);
	if (X(/ (?:pregunta (?:tonta|estupida|rara)|(?:dumb|stupid|silly|weird) question) /) && k < 9)
		return say('dumb', 'Those are my favourites. Go ahead.', 'Esas son mis favoritas. Dispara.');
	if (
		X(
			/^ (?:oye |hey |perdona |bueno )*(?:tengo una (?:duda|pregunta)|una (?:duda|pregunta|cosa|cosita)|i have a question|quick question|can i ask (?:you )?(?:something|a question)|te puedo (?:hacer una pregunta|preguntar algo)|puedo preguntarte algo) $/,
		)
	)
		return say('askme', 'Go ahead.', 'Dime.');
	if (
		X(/ (?:quitan?|quitar\w*|take|taking|steal) /) &&
		X(/ (?:trabajo|job|curro|him|le) /) &&
		(X(/ (?:ia|ai|agentes?|agents?|robots?|they|no le) /) || /agent/i.test(prev)) &&
		k < 11
	)
		return say(
			'aijob',
			'He doesn’t seem to see it that way: he decides what gets built and checks what comes back. The typing, he shares.',
			'No parece que él lo vea así: decide qué se construye y revisa lo que vuelve. Teclear, eso sí, lo reparte.',
			['does he use AI every day?||¿qué es agentglass?'],
			{ who: 'he' },
		);
	if (
		(/agent/i.test(prev) || X(/ (?:agentes|agents|ia|ai) /)) &&
		X(/ (?:revisa|repasa|comprueba|mira|check|checks|review|reviews|read|reads) /) &&
		X(/ (?:todo|everything|it all|all of it|lo que hacen|their work) /) &&
		!X(/ (?:pull|prs?|local) /)
	)
		return say(
			'checks',
			'That’s how he tells it: he decides what gets built, and he checks what comes back.',
			'Así lo cuenta él: decide qué se construye y revisa lo que vuelve.',
			['what is agentglass?||¿qué es agentglass?'],
			{ who: 'he' },
		);
	if (/agent/i.test(prev) && X(/ (?:se lian|se pisan|se confunden|se equivocan|get (?:mixed up|confused|lost)|make mistakes|get it wrong) /))
		return say(
			'mixup',
			'They do. Seeing them all in one window is what he made agentglass for, and nothing goes through until he approves it.',
			'Sí que pasa. Para verlos a todos en una ventana hizo agentglass, y lo que piden no sigue hasta que él lo aprueba.',
			['what is agentglass?||¿qué es agentglass?'],
			{ who: 'he' },
		);
	if (/agent/i.test(prev) && X(/ (?:la culpa|whose fault|to blame|responsable|responsible) /))
		return say(
			'fault',
			'His. An agent types; the name on the commit is David’s.',
			'Suya. El agente teclea; el nombre del commit es el de David.',
			['what is agentglass?||¿qué es agentglass?'],
			{ who: 'he' },
		);
	if (
		X(/ (?:miedo|scared|scares|afraid|worried|preocupa|preocupada|preocupado|asusta) /) &&
		X(/ (?:ia|ai|robots?|inteligencia artificial|artificial intelligence) /)
	)
		return say(
			'aifear',
			'That’s fair. If it helps, I’m not one: I’m a list of rules with eyes.',
			'Es normal. Si te sirve, yo no lo soy: soy una lista de reglas con ojos.',
			['how do you work?||¿cómo funcionas?'],
		);
	if (X(/ (?:chatgpt|gpt) /) && !him && X(/ (?:gana|wins?|ganaria|would win) /))
		return say('vsgpt', 'ChatGPT, by a mile. But it has never met Luna.', 'ChatGPT, de calle. Pero no conoce a Luna.', [
			'how do you work?||¿cómo funcionas?',
			'who is Luna?||¿quién es Luna?',
		]);
	if (she && X(/ (?:que color|what colou?r) /))
		return say(
			'lcol',
			'Black and white, like a good terminal.',
			'Blanca y negra, como una buena terminal.',
			['can I pet her?||¿la puedo acariciar?'],
			{ who: 'luna' },
		);
	if (
		!X(/ (?:you|tu|juegas|alavera) /) &&
		X(/ (?:juega|jugaba|he play|he plays|he played|gamer) /) &&
		X(/ (?:ordenador|computer|pc|consola|console|videojuegos|video ?games|games|juegos) /) &&
		!X(/ (?:instrument|guitar|music|luna) /)
	)
		return go('what does he do for fun?', '¿qué hace en su tiempo libre?');
	if (X(/ (?:teclado|keyboard) /) && X(/ (?:que color|what colou?r|colou?r is) /))
		return go('does the keyboard have lights?', '¿el teclado tiene luces?');
	if (
		(kb || X(/ (?:teclado|keyboard) /)) &&
		X(/ (?:me lo (?:regalas|das|quedo)|can i have (?:it|one)|give it to me|would love (?:it|that|one|this)|lo quiero|i want (?:it|one)|quiero uno) /)
	)
		return say(
			'wantkb',
			'He types on it every day, so that one stays put. The keycap models are free, and the link is under the board.',
			'Escribe en él a diario, así que ese no se mueve. Los modelos de las teclas son libres, y el enlace está debajo del teclado.',
			['what keycaps are those?||¿qué teclas son esas?'],
			{ who: 'he' },
		);
	if (
		X(/^ (?:hi |hello |hola |well |bueno |yo )*(?:im an?|i am an?|soy|yo soy|trabajo de|i work as an?) (?:\w+ )?\w+ $/) &&
		!X(
			/ (?:recruit\w*|reclut\w*|hr|rrhh|recursos|manager|ceo|cto|founder|developer|dev|engineer|programador\w*|desarrollador\w*|ingenier\w*|agente|agent|robot|bot|senior|junior|bored|tired|david|luna|not|no|from|de|tu|su|mi|human|humano|humana|lost|confused|sad|hungry|sorry|blind) /,
		)
	)
		return say(
			'iam',
			['Nice to meet you. I’m a cursor: shorter hours, worse view.', 'Good. Then I’ll keep the jargon down unless you ask for it.'],
			['Un placer. Yo soy un cursor: menos horas y peores vistas.', 'Bien. Entonces me guardo los palabros, salvo que me los pidas.'],
			WHAT,
		);
	if (
		X(
			/^ (?:peace|peace out|a dormir|me voy a dormir|me voy a la cama|(?:ala|hala|venga|bueno|pues)(?: \w+)? a dormir|off to bed|im off|time for bed|good night little \w+|que descanses|descansa|hasta (?:manana|luego|pronto|otra|la proxima)|catch you later|take care|cuidate|laters?) $/,
		)
	)
		return say('bye27', 'Good night, or good whatever it is there. I’ll be here, blinking.', 'Que descanses. Yo sigo aquí, parpadeando.', [
			'how do I contact him?||¿cómo le contacto?',
		]);
	if (X(/^ (?:ok |okay |vale |bueno )?(?:will do|lo hare|eso hare|i will|ill do that|hecho|done|on it|voy) $/))
		return say('willdo', 'Good. I’ll be around.', 'Perfecto. Por aquí ando.');
	if (X(/^ (?:gracias|thanks|thank you|thx|cheers|merci) (?:\w+ ){0,3}$/) && !/\?/.test(text) && !X(/ (?:but|pero|no|and|y) /))
		return say('thx27', 'You’re welcome. Luna says nothing, but she means it too.', 'De nada. Luna no dice nada, pero lo piensa.', [
			'how do I contact him?||¿cómo le contacto?',
			'surprise me||sorpréndeme',
		]);
	if (
		X(/ (?:te ha quedado|te quedo|has quedado|you did|you ve done|well done|bien hecho|good job|buen trabajo|nice work|great job) /) &&
		!him &&
		k < 9
	)
		return say('welldone', 'Thank you. I’ll pass it on to the one who did the work.', 'Gracias. Se lo paso a quien hizo el trabajo.', [
			'how was this site made?||¿cómo está hecha esta web?',
		]);
	if (X(/^ (?:too long|demasiado largo|muy largo|que largo|mucho texto|too much text|tl dr) $/) && prev.length > 150 && state.sofaTurn > 1)
		return go('shorter', 'más corto');
	if (X(/ (?:how(?:d| did) he (?:do|make) (?:that|this|it)|como (?:lo )?(?:ha hecho|hizo) (?:eso|esto|david)?) /) && !state.topic && k < 8)
		return go('how was this site made?', '¿cómo está hecha esta web?');
	if (
		X(/ (?:make|build|do|hacer|haria|hace|haga|hacerme) (?:one|una|uno|me one)? ?(?:for|para) (?:my|mi|our|nuestra|nuestro) \w+ /) ||
		X(/ (?:haria|hace|makes?) (?:una )?(?:webs?|paginas?|sites?|apps?) (?:for|para) (?:other|otra|people|gente|mi|my) /)
	)
		return go('does he take freelance work?', '¿acepta encargos?');
	if (X(/ (?:eso|esto|that|it) (?:que es|is what) $/) || X(/^ (?:y )?(?:eso|esto) que es $/)) {
		if (state.topic?.id === 'smith') return go('what does his company do?', '¿qué hace su empresa?');
		if (state.topic && state.topic.id !== 'about' && state.topic.name)
			return go('what is ' + state.topic.name + '?', '¿qué es ' + state.topic.name + '?');
	}
	if (
		state.topic &&
		state.topic.name &&
		state.topic.type === 'project' &&
		X(
			/^ (?:y )?(?:(?:eso|esto) )?(?:para que (?:sirve|vale|es)|and what is (?:it|that) for|whats (?:it|that) for|what is (?:it|that) for)(?: eso| esto)? $|^ (?:explicate|explain yourself|explain|explicalo|como que) $/,
		)
	)
		return go('what is ' + state.topic.name + ' for?', '¿para qué sirve ' + state.topic.name + '?');
	if (X(/ (?:bloques?|blocks?|anillo|ring) /) && X(/ (?:marzo|march) /)) return go('his busiest month', '¿su mes más intenso?');
	if (she && X(/ (?:tell me more|more about|something else about|cuentame mas|dime mas|algo mas de|mas sobre|mas de) /) && k < 8)
		return say(
			'lmore',
			[
				'He says she dreams about Claude projects, right next to him. On this page she has one job: moving an ear. And biting cursors.',
				'She has been through the coding and through the agents hammering his head, mostly from his lap. She has never opened a ticket.',
			],
			[
				'Él dice que sueña con proyectos de Claude, justo a su lado. En esta página tiene un solo trabajo: mover una oreja. Y morder cursores.',
				'Ha vivido el código y a los agentes taladrándole la cabeza a él, casi siempre desde sus piernas. No ha abierto un ticket en su vida.',
			],
			['can I pet her?||¿la puedo acariciar?', 'take me to Luna||llévame a Luna'],
			{ who: 'luna' },
		);
	if (
		X(
			/ (?:tell (?:her|luna)|dile a (?:luna|la perra)|say (?:hi|hello) to (?:her|luna)|saluda a (?:luna|la perra)|dale (?:un beso|recuerdos|una caricia) a (?:luna|la perra)) /,
		)
	)
		return say(
			'ltell',
			'Said. She opened one eye.',
			'Dicho. Ha abierto un ojo.',
			['can I pet her?||¿la puedo acariciar?', 'who is Luna?||¿quién es Luna?'],
			{ who: 'luna' },
		);
	if (X(/^ (?:hey |oh |hi )?(?:morning|evening|afternoon|mornin|gm) $/))
		return say('morning', 'Morning, or whatever it is there. What can I tell you?', 'Buenas. ¿Qué te cuento?', WHAT);
	if (X(/^ (?:que (?:recuerdos|tiempos)|good (?:old )?times|memories|those were the days) $/))
		return say(
			'memories',
			'I only go back to 2021. Before that, it’s all yours.',
			'Yo solo llego hasta 2021. Lo de antes es todo tuyo.',
			['how did he get into tech?||¿cómo empezó?'],
			{ who: 'he' },
		);
	if (
		X(
			/^ (?:me (?:fio|creo)|i trust (?:him|you|it)|te creo|i believe you|fair point|buen punto|tienes razon|youre right|you are right|es verdad|cierto|true|totally|totalmente|exacto|exactly|eso es|ese es|thats (?:right|him|it|the one)|that is him) $/,
		)
	)
		return say(
			'agree',
			['Then we agree. That was easy.', 'Good. Go on, then.'],
			['Pues estamos de acuerdo. Ha sido fácil.', 'Eso es. Venga, sigue.'],
		);
	if (state.sofaLast === 'toldme' && X(/ (?:good things?|cosas buenas|bien|algo bueno|nothing bad) /) && k < 6)
		return say('goodthings', 'That depends on who told you.', 'Depende de quién te lo haya contado.');
	return null;
};
