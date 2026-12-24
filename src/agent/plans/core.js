import { F } from '../knowledge/notes.js';
import { norm } from '../knowledge/projects.js';
import { STOP } from '../knowledge/search.js';
import { L } from '../language/language.js';
import { PROJ } from '../memory.js';
import { state } from '../state.js';

/* the ten questions everyone asks: read by shape, before anything that guesses */
export const CORE = c => {
	const q = c.n,
		k = c.w.length;
	const go = (a, b) => ({ again: L(a, b), keep: 1 }),
		X9 = r => r.test(q);
	/* how does X handle Y: only if the notes say something about Y */
	if (
		k < 10 &&
		/ (?:translate|traduce\w*|in english|in spanish|en ingles|en espanol|en castellano) /.test(q) &&
		/ (?:your|last|that|this|it|tu|ultima|eso|esto|traducelo|traducemelo|answer|respuesta|say|dilo|dimelo|repite\w*|repeat|now|ahora) /.test(q) &&
		!/ (?:site|page|web|pagina|he|speak|habla|cv) /.test(q) &&
		state.lastQ &&
		!/ (?:translate|traduce) /.test(norm(state.lastQ))
	)
		return {
			again: state.lastQ,
			force: / (?:spanish|espanol|castellano) /.test(q) ? true : / (?:english|ingles) /.test(q) ? false : !state.es,
			keep: 1,
		};
	if (
		k < 9 &&
		!state.lastSay &&
		/ (?:before|earlier|last answer|just say|just said|antes|repeat|repite|again|otra vez) /.test(q) &&
		/ (?:you|your|dijiste|dicho|respuesta|repeat|repite) /.test(q) &&
		/ (?:say|said|answer|told|dijiste|dicho|respuesta|repeat|repite) /.test(q)
	)
		return {
			k: 'said0',
			keep: 1,
			tell: L(
				"Nothing yet, you're early. Ask me something and I'll have a past.",
				'Nada todavía, llegas pronto. Pregúntame algo y ya tendré pasado.',
			),
			next: () => [L('who is he?', '¿quién es?'), L('what can you do?', '¿qué puedes hacer?')],
		};
	if (
		k < 16 &&
		!c.named.length &&
		/ (?:first (?:week|day|month|days|weeks)|primer(?:a|os)? (?:semana|dia|dias|mes)) /.test(q) &&
		/ (?:would|look|company|team|here|us|seria|empresa|equipo|aqui|nosotros) /.test(q) &&
		!/ (?:he do at|smith|bootcamp|job) /.test(q)
	)
		return {
			k: 'week1',
			keep: 1,
			tell: L(
				"I'd only be guessing. Paste the offer and I can tell you what he already uses and what he'd have to pick up.",
				'Sería inventármelo. Pega la oferta y te digo qué usa ya y qué tendría que aprender.',
			),
			next: () => [L('match a job offer', 'analiza una oferta'), L('has he worked alone?', '¿ha trabajado solo?')],
		};
	if (
		k < 14 &&
		!c.named.length &&
		/ (?:opina|opinion|piensa|think|thinks|thoughts|views?|parece) /.test(q) &&
		/ (?:ia|ai|inteligencia artificial|artificial intelligence|llms?|agents|agentes) /.test(q) &&
		!/ (?:you|tu|crees|opinas|piensas) /.test(q)
	)
		return go('what does he think about AI?', '¿qué piensa de la IA?');
	if (
		k < 9 &&
		X9(
			/ (?:how much (?:does|would|will|is|do) (?:he|you|it)(?: be| he)? (?:want|charge|cost|ask|expect|make|earn|to hire)|(?:que|cuanto) (?:sueldo|salario|salary) (?:pide|quiere|busca|espera|tiene)|cuanto (?:pide|querria cobrar)) /,
		) &&
		!c.named.length &&
		!X9(/ (?:you|it) /)
	)
		return go('what are his salary expectations?', '¿cuánto quiere cobrar?');
	if (k < 6 && X9(/^ (?:and |y )?(?:how many |cuantos |total )?(?:years|anos) (?:of|de) (?:experience|experiencia) $/))
		return go('how many years of experience does he have?', '¿cuántos años de experiencia tiene?');
	if (
		k < 10 &&
		!c.named.length &&
		X9(/ (?:moviles|movil|mobile|smartphones?) /) &&
		X9(/ (?:sabe|know|knows|experience|experiencia|done|hecho|build|built|apps?|algo|anything) /) &&
		!X9(/ (?:mi|my|your|page|pagina|web|site|version) /)
	)
		return go('has he built mobile apps?', '¿ha hecho apps móviles?');
	if (k < 8 && c.tech.length === 1 && / (?:favou?rite|favorit[oa]|preferid[oa]) /.test(q) && !/ (?:why|por que) /.test(q))
		return go('what is his favourite technology?', '¿cuál es su tecnología favorita?');
	if (
		k < 12 &&
		/ (?:favou?rite|favorit[oa]|preferid[oa]) /.test(q) &&
		/ (?:why|por que) /.test(q) &&
		/ (?:stack|tech\w*|tecnolog\w*|language|lenguaje) /.test(q)
	)
		return go('why that stack?', '¿por qué ese stack?');
	if (
		k < 12 &&
		(c.named[0]?.id === 'vecinal' || (state.topic?.id === 'vecinal' && !c.named.length)) &&
		/ (?:por que no (?:lo )?(?:puedo|se puede|esta|hay)|why (?:can not|can i not|is there no|is it not)|can not i) .*(?:ver\w*|abrir\w*|probar\w*|enlace|publico|see|open|try|link|public|code) /.test(
			q,
		)
	)
		return { again: L('why is Vecinal private?', '¿por qué es privado Vecinal?'), keep: 1 };
	if (k < 8 && / (?:lights? (?:back )?on|(?:turn|switch|put) (?:the )?lights? (?:back )?on|enciende la luz|luces fuera|da la luz) /.test(q))
		return {
			k: 'lighton',
			keep: 1,
			trick: 'wink',
			tell: L("They're on. Say “lights off” if you want to see who lives here.", 'Está encendida. Di «apaga la luz» si quieres ver quién vive aquí.'),
			next: () => [L('lights off', 'apaga la luz'), L('surprise me', 'sorpréndeme')],
		};
	{
		const P = c.named.find(d => F[d.id]),
			m =
				k < 14 &&
				P &&
				q.match(
					/ (?:handles?|deals? with|copes? with|prevents?|avoids?|maneja|gestiona|evita|trata|impide|(?:happens|pasa|ocurre)(?: .*?)? (?:if|when|si|cuando)) (.+)/,
				);
		if (m) {
			const blob = norm(
					JSON.stringify(F[P.id]) +
						' ' +
						P.en +
						' ' +
						P.es +
						' ' +
						P.words +
						' ' +
						P.stack.join(' ') +
						' cheat cheating cheaters trampas tramposos hack hacking ' +
						(P.id === 'vecinal' ? ' pagos payments cobros recibos morosos vecinos neighbours' : ''),
				),
				no = m[1]
					.trim()
					.split(' ')
					.filter(
						w =>
							w.length > 3 &&
							!STOP.has(w) &&
							!/^(?:alavera|rumio|agentglass|vecinal|fulla|solfa|agents?|agentes?|with|that|the|los|las|when|data|datos|there|game|juego|match|partida)$/.test(
								w,
							) &&
							!norm(P.name).includes(w),
					);
			if (no.length && !no.some(w => blob.includes(w.slice(0, Math.max(4, w.length - 2))))) {
				const h = F[P.id].how || F[P.id].what,
					s = h && L(h[0], h[1]);
				return {
					k: 'nohandle',
					keep: 1,
					topic: P,
					go: [P],
					tell: [
						L(`My notes on ${P.name} don't get to that.`, `Mis notas sobre ${P.name} no llegan hasta ahí.`),
						...(typeof s === 'string' ? [L('What they do say: ', 'Lo que sí dicen: ') + s] : []),
					],
					next: () => [L(`what can ${P.name} do?`, `¿qué hace ${P.name}?`), L('how do I contact him?', '¿cómo le contacto?')],
				};
			}
		}
	}
	if (k > 13 || c.named.some(d => d.id !== 'smith') || c.tech.length) return null;
	if (k < 13 && / (?:current|actual|this|este|ahora|now) /.test(q) && / (?:job|role|position|trabajo|puesto|empleo|empresa|company) /.test(q)) {
		if (X9(/ (?:how long|cuanto (?:tiempo )?lleva|cuanto tiempo|desde cuando|since when) /))
			return go('how long at smith?', '¿cuánto tiempo lleva en smith?');
		if (X9(/ (?:tech|stack|technolog\w*|tecnolog\w*|languages?|lenguajes?|tools?|herramientas) /))
			return go('what is the stack at smith?', '¿qué stack usa en smith?');
	}
	if (
		X9(
			/^ (?:y |and )?(?:que|what)(?: does)? (?:hace|suele hacer|he do) (?:cuando no trabaja|cuando no esta trabajando|fuera del trabajo|cuando sale del trabajo|when he is not (?:working|at work)|outside (?:of )?work|after work) $/,
		)
	)
		return go('what are his hobbies?', '¿qué aficiones tiene?');
	if (
		X9(
			/ (?:quien es su (?:jefe|jefa|manager|responsable)|who is his (?:boss|manager|supervisor)|who does he report to|a quien (?:reporta|responde)) /,
		)
	)
		return {
			k: 'boss',
			keep: 1,
			tell: L(
				"My notes don't name anyone he works with. They name the company, Smith.ai, and what he does there.",
				'Mis notas no nombran a nadie con quien trabaje. Sí dicen la empresa, Smith.ai, y lo que hace allí.',
			),
			next: () => [L('what does he do at smith?', '¿qué hace en smith?'), L('how do I contact him?', '¿cómo le contacto?')],
		};
	if (k < 5 && X9(/ (?:previous|past|former) (?:employers|jobs|companies|roles) /)) return go('list his jobs', 'lista sus trabajos');
	if (k < 6 && X9(/^ is he (?:free|available)(?: now| right now| at the moment| these days)? $/)) return go('is he available?', '¿está disponible?');
	if (
		k < 10 &&
		((!X9(
			/ (?:open source|public|publicos?|private|privados?|front ?end|back ?end|mobile|movil|android|ios|full ?stack|ai|ia|python|react|django|devops|for a|para un|para una) /,
		) &&
			X9(
				/ (?:which|what|que|cual|recommend|recomiendas|top|best|mejor) (?:is |es |de )*(?:his |sus |su |el |the )?(?:top |best |mejor )?(?:project|proyecto)s?(?: should| deberia| me| tendria| would| is the best| es el mejor)? .*(?:look|see|check|start|first|ver|mirar|empezar|primero|recomiendas|recommend) /,
			)) ||
			X9(/^ (?:his |su |the |el )?(?:top|best|mejor) (?:project|proyecto) $/))
	)
		return go('which project is best?', '¿cuál es el mejor proyecto?');
	if (
		k < 12 &&
		X9(
			/ (?:consultora|consultoria|consulting|consultancy|startup|start up|multinacional|corporate|corporation|agency|agencia|big company|empresa grande|empresa pequena|small company|producto propio) /,
		) &&
		X9(/ (?:trabajaria|would|encajaria|le gustaria|aceptaria|se veria|quiere|prefiere|prefers?|want|fit|iria) /)
	)
		return {
			k: 'kind',
			keep: 1,
			tell: L(
				"He hasn't said what kind of company he wants, so I won't guess. What his jobs show: he has been in very different places, and now in an AI company.",
				'No ha dicho qué tipo de empresa busca, así que no me lo invento. Lo que sí se ve en sus trabajos: ha estado en sitios muy distintos, y ahora en una empresa de IA.',
			),
			next: () => [L('list his jobs', 'lista sus trabajos'), L('what does he care about?', '¿qué le importa?')],
		};
	if (
		k < 12 &&
		X9(
			/ (?:pag[oa]|pagamos|pague|pagase|pagaran|ofrezco|ofrecemos|pay|paid|paying|offer) (?:muy |very |him |le |really )?(?:bien|well|mas|more|good money|mucho|a lot) /,
		) &&
		X9(/^ (?:y |and |pero |but )?(?:si|if|what if|que tal si) /)
	)
		return {
			k: 'payswell',
			keep: 1,
			tell: L(
				"Then say so in the first line. He'll answer that better than I can.",
				'Pues ponlo en la primera línea. Eso te lo contesta él mejor que yo.',
			),
			gate: ['david.pr.developer@gmail.com', 'mailto:david.pr.developer@gmail.com?subject=' + encodeURIComponent(L('An offer', 'Una oferta'))],
			next: () => [L('is he available?', '¿está disponible?'), L('match a job offer', 'analiza una oferta')],
		};
	if (
		k < 12 &&
		X9(/ (?:call|ring|phone|llama\w*|telefonea\w*) (?:me|us) |^ (?:me llamas|llamame|llamadme|me llamais) /) &&
		!X9(/ (?:what|who|que|quien|como) /)
	)
		return {
			k: 'callme',
			keep: 1,
			tell: L(
				"I can't dial. Leave him your number and a good hour by email, and he can call you.",
				'Yo no puedo marcar. Déjale tu número y una buena hora por correo, y que te llame él.',
			),
			gate: ['david.pr.developer@gmail.com', 'mailto:david.pr.developer@gmail.com?subject=' + encodeURIComponent(L('Call me', 'Llámame'))],
			next: () => [L('what time is it there?', '¿qué hora es allí?')],
		};
	if (
		k < 12 &&
		/ (?:a|an|un|his|su|typical|tipico) (?:normal |typical |regular )?(?:day|dia)(?: tipico| normal)?(?: in his life| at work| de trabajo| en su vida| de david| look| is like)? /.test(
			q,
		) &&
		X9(/ (?:life|work|trabajo|vida|typical|tipico|normal|like|look|david) /) &&
		!X9(/ (?:first|primer|rate|off|per|one|start) /)
	)
		return {
			k: 'day',
			keep: 1,
			tell: L(
				"I don't have his timetable. What he does say: several coding agents open at once, he decides what gets built and checks what comes back. At work, code reviews with the team too.",
				'No tengo su horario. Lo que sí cuenta: varios agentes de código abiertos a la vez; él decide qué se construye y revisa lo que vuelve. Y en el trabajo, además, revisiones de código con el equipo.',
			),
			next: () => [L('how does he use AI?', '¿cómo usa la IA?'), L('what are his hobbies?', '¿qué aficiones tiene?')],
		};
	if (
		k < 9 &&
		X9(
			/ (?:where|donde) (?:can|could|puedo|podria|se puede) (?:i |we )?(?:see|find|read|look at|ver|leer|encontrar|mirar)(?:lo)? (?:some|it|any|that|one|algo|alguno|eso|un poco)(?: of it| of that| de eso)? $/,
		) &&
		/ (?:code|codigo|github|clean|limpio|source) /.test(' ' + norm(state.lastQ || '').replace(/[^a-z ]/g, ' ') + ' ')
	)
		return go('can i see his code?', '¿puedo ver su código?');
	if (
		X9(
			/ (?:why|por que|how long|since when|cuanto tiempo|cuanto lleva|if|si|would|happy|content[oa]|feliz|enjoy|likes?|gusta|leav\w+|quit|dejar?|dejaria|cambiar\w*|salir|hours|horas|vim|page|pagina|site|web|you|tu|eres|your|i|me gusta|than|que tu) /,
		) &&
		!X9(/ (?:tell|cuenta\w*|habla\w*) /)
	)
		return null;
	const now =
			/ (?:now|nowadays|today|currently|current|present|at the moment|right now|these days|ahora|ahora mismo|actual|actualmente|hoy|hoy en dia|hoy dia|en este momento|a dia de hoy) /,
		job = / (?:job|role|position|employer|company|employment|occupation|trabajo|puesto|empleo|empresa|cargo|curro|rol|compania|ocupacion) /;
	const past = / (?:before|previous|previously|prior|former|last|past|antes|anterior|anteriores|previo|previa|ultimo|ultima|pasado) /;
	if (
		!X9(past) &&
		!X9(
			/ (?:stack|technolog\w*|tecnolog\w*|languages?|lenguajes?|projects?|proyectos?|best|mejor|better|salary|sueldo|cobra|gana|earn\w*|paid|remot\w*|team|equipo|boss|jefe|learning|aprend\w*|looking|busca\w*|available|disponible|time|hora|living|vive|live|city|ciudad|working on|start|empez\w*|empiez\w*|free|libre) /,
		)
	) {
		if (
			(X9(now) &&
				(X9(job) ||
					X9(/ (?:work|works|working|worked|trabaja|trabajando|curra|currando|dedica|up to|employ\w*|contratad[oa]) /) ||
					X9(/ (?:que|what) (?:esta |is he |does he |he |do )*(?:hace|haciendo|doing|do|does) /))) ||
			X9(
				/^ (?:y |and )?(?:donde|en que|para quien|con quien|en que empresa|en que sitio) (?:trabaja|curra|esta trabajando) $|^ (?:where|who) (?:does|is) (?:he|david) (?:work|working)(?: for| at)? $|^ (?:su|his|the|el) (?:trabajo|puesto|empleo|job|role) $/,
			)
		)
			return X9(/ (?:is he (?:working|employed)|tiene (?:trabajo|empleo|curro)|does he have a job|esta trabajando ahora) /)
				? null
				: go('what does he do at smith?', '¿qué hace en smith?');
	}
	if (
		X9(past) &&
		!X9(
			/ (?:salary|sueldo|cobraba|sales|recruit\w*|ventas|programar|coding|developer|desarrollador|tech|after|despues|bootcamp|project|proyecto) /,
		) &&
		(X9(
			/ (?:previous|previously|prior|former|last|past|anterior|previo|previa|ultimo|ultima) (?:job|role|position|employer|company|trabajo|puesto|empleo|empresa) /,
		) ||
			X9(/ (?:trabajo|puesto|empleo|empresa) (?:anterior|previo|previa) /) ||
			X9(
				/ (?:donde|para quien|en que empresa) (?:trabajaba|trabajo|estaba|curraba|estuvo)(?: el| david)? antes (?:de (?:smith|esto|eso|este|esta) )?$| where (?:did|was) (?:he|david) (?:work|working|be) (?:before|previously)(?: smith| that| this)? $/,
			))
	)
		return go('what did he do before smith?', '¿y antes de smith dónde estaba?');
	if (X9(/ (?:desde cuando|desde que ano|since when) .*(?:desarrollador\w*|programa\w*|developer|coding|dev|codigo|tecnologia) /))
		return go('how many years of experience does he have?', '¿cuántos años de experiencia tiene?');
	if (
		X9(
			/ (?:expectativas?|pretension\w*|banda|rango|aspiracion\w*) (?:salarial\w*|economica\w*|de sueldo|de salario) | (?:que|cuanto) (?:sueldo|salario) (?:pide|quiere|busca|espera|tiene en mente) | cuanto (?:pide|quiere|querria|cobraria)(?: cobrar| ganar)? $/,
		)
	)
		return go('what are his salary expectations?', '¿cuánto quiere cobrar?');
	if (
		!(state.topic && PROJ(state.topic) && /^ (?:y|and) /.test(q)) &&
		X9(
			/ (?:que|cuales|cual) (?:son las |son sus )?(?:tecnologias|herramientas|frameworks|tecnologia) (?:usa|sabe|sabes|domina|conoce|maneja|controla|utiliza|principales|toca)(?: el| david)? $| (?:que|cuales son sus) tecnologias $/,
		)
	)
		return go('what is his main tech?', '¿con qué tecnologías trabaja?');
	if (
		X9(
			/ (?:que|cuales|en que|cuantos) lenguajes(?: de programacion)? (?:domina|sabe|usa|conoce|maneja|controla|programa|toca|utiliza)(?: el| david)? $/,
		)
	)
		return go('what programming languages?', '¿qué lenguajes de programación?');
	if (X9(/ (?:red flags?|banderas? rojas?|alguna pega|pegas|deal ?breakers?|downsides?) /) && k < 9)
		return go('what are his weak points?', '¿cuáles son sus puntos débiles?');
	if (
		X9(
			/^ (?:ok |so |well |please |pues |bueno |a ver )?(?:tell me|talk|cuentame|hablame|dime|cuenta|explicame)(?: me)?(?: a bit| a little| more| something| algo| un poco| mas| cosas)*(?: about| de| sobre| acerca de)? (?:him|david|el|este (?:chico|tio|hombre|chaval)|este|this (?:guy|person|dev|man)|himself)(?: please| por favor)? $/,
		)
	)
		return go('who is he?', '¿quién es?');
	if (
		X9(
			/ (?:management|managerial|managing|manager|supervis\w*|gestion|gestionando|dirigiendo|liderando|liderazgo|leadership) (?:experience|people|a team|teams|de equipos|equipos|personas|gente|skills|experiencia) | experiencia (?:de|en|como) (?:gestion|liderazgo|jefe|lider|manager|gestor)(?: de equipos| de personas)? /,
		) &&
		!X9(/ (?:project|proyectos?|money|dinero|time|tiempo) /)
	)
		return go('has he led a team?', '¿ha liderado equipos?');
	return null;
};
