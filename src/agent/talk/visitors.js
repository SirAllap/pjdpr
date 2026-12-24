import { by, norm } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { PROJ } from '../memory.js';
import { ANS } from '../phrases/everyday.js';
import { lackPlan } from './context.js';
import { late } from '../late.js';
import { calm } from '../../page/dom.js';
import { state } from '../state.js';

/* what visitors ask most, answered from the notes */
export const VISITOR = c => {
	const q =
			' ' +
			norm(c.text)
				.replace(/[^a-z0-9ñ+ ]/g, ' ')
				.replace(/ +/g, ' ')
				.trim() +
			' ',
		k = c.w.length,
		none = !c.named.length,
		X = r => r.test(q),
		A = (k, tell, next, o = {}) => ({ k, keep: 1, topic: undefined, src: 'none', tell, next: () => next, ...o }),
		hire = [L('match a job offer', 'analiza una oferta'), L('how do I contact him?', '¿cómo le contacto?')],
		who = [L('who is he?', '¿quién es?'), L('what can you do?', '¿qué puedes hacer?')];
	if (late.OFF.last && state.offerAge < 6 && k < 10 && none && X(/ (?:weak\w*|worst|flojo|debil|peor) /)) return lackPlan();
	if (
		k < 10 &&
		X(/ (?:what (?:does|is) an? full ?stack|que (?:hace|es) un[ao]? (?:\w+ )?full ?stack|what does full ?stack mean|que significa full ?stack) /)
	)
		return A(
			'fsdef',
			L(
				'Someone who builds both halves of an app: the screens you touch, and the server and data behind them. David does both at Smith.ai, with Vue in front and Django behind.',
				'Alguien que hace las dos mitades de una app: las pantallas que tocas, y el servidor y los datos que hay detrás. David hace las dos en Smith.ai, con Vue delante y Django detrás.',
			),
			[L('what is his strongest skill?', '¿cuál es su punto fuerte?'), L('what does he do at Smith?', '¿qué hace en Smith?')],
		);
	if (state.lastK === 'fsdef' && k < 8 && X(/ (?:he|does he|el|hace|david) /))
		return A(
			'fsyes',
			L(
				'Yes, it is his job today. And at TRIGO he did both halves alone for 1 year and 4 months.',
				'Sí, es su trabajo de hoy. Y en TRIGO hizo las dos mitades él solo durante 1 año y 4 meses.',
			),
			hire,
		);
	if (k < 12 && none && X(/ (?:data pipelines?|etl|pipelines? de datos|data engineering|ingenieria de datos) /))
		return A(
			'pipes',
			L(
				'Not as such: no ETL or warehouses in my notes. The closest is background work: Celery jobs at Smith.ai and in Alavera.',
				'Como tal, no: ni ETL ni almacenes de datos en mis notas. Lo más cercano son las tareas en segundo plano, con Celery, en Smith.ai y en Alavera.',
			),
			[L('what databases?', '¿qué bases de datos?'), hire[0]],
		);
	{
		const nt =
			X(/ (?:reasons?|razones|motivos) (?:\w+ )?(?:not|against|no|en contra) | (?:not to|no) (?:hire|contratar\w*) /) &&
			X(/ (?:reasons?|razones|motivos|why|por que) /);
		if (k < 14 && nt)
			return A(
				'against',
				L('Three, from what the notes show:', 'Tres, por lo que se ve en las notas:'),
				[L('and 3 reasons to hire him?', '¿y 3 razones para contratarle?'), L('match a job offer', 'analiza una oferta')],
				{
					points: [
						L(
							'He works fully remote, so a job in an office would be a mismatch.',
							'Trabaja 100% en remoto, así que un puesto de oficina no encajaría.',
						),
						L(
							'If you live on Kubernetes, GCP or Azure, he would be learning on your time.',
							'Si vivís en Kubernetes, GCP o Azure, estaría aprendiendo en vuestro horario.',
						),
						L('If you need someone to run a team, that isn’t on his CV yet.', 'Si buscáis a alguien que dirija un equipo, eso aún no sale en su CV.'),
					],
				},
			);
		if (
			k < 12 &&
			!X(/ (?:questions?|preguntas?|projects?|proyectos?|things?|cosas|ideas|tips|consejos) /) &&
			none &&
			X(/ (?:3|three|tres|reasons?|razones|motivos) /) &&
			X(/ (?:reasons?|razones|motivos|si|for|yes|favor) /) &&
			(state.lastK === 'against' || X(/ (?:hire|contratar\w*|interview|llamar\w*) /))
		)
			return A(
				'infavour',
				L('Three:', 'Tres:'),
				[L('and his weak points?', '¿y sus puntos débiles?'), L('how do I contact him?', '¿cómo le contacto?')],
				{
					points: [
						L('He has carried a whole product alone: TRIGO, 1 year and 4 months.', 'Ha llevado un producto entero él solo: TRIGO, 1 año y 4 meses.'),
						L(
							'He ships: nine projects with public code you can open now.',
							'Saca cosas: nueve proyectos con el código público, que puedes abrir ya.',
						),
						L(
							'He works on both halves today, Django behind and Vue in front, at Smith.ai.',
							'Hoy trabaja en las dos mitades, Django detrás y Vue delante, en Smith.ai.',
						),
					],
				},
			);
	}
	if (
		k < 12 &&
		!X(/ (?:you|your|he|tu|te|eres|answer|contestar|responder) /) &&
		X(/ (?:decide|decidir\w*|decido|should i (?:call|write|contact|interview)|deberia (?:llamar\w*|escribir\w*|entrevistar\w*)) /) &&
		X(/ (?:call|llamar\w*|write|escribir\w*|contact|contactar\w*|interview|entrevistar\w*|decide|decidir\w*) /) &&
		!late.OFF.last
	)
		return A(
			'decide',
			L(
				'Yes, write. Say what it’s about in two lines, and keep in mind that he works fully remote. If you have an offer, paste it here first and I’ll compare it with his work.',
				'Sí, escríbele. Cuéntale de qué va en dos líneas, y ten en cuenta que trabaja 100% en remoto. Si tienes una oferta, pégala antes aquí y la comparo con lo suyo.',
			),
			hire,
		);
	if (k < 8 && X(/ (?:guardame|guarda\w* un|keep a|can you keep|sabes guardar) (?:un )?secreto? | keep a secret /))
		return A(
			'keepsec',
			L(
				'I can: I forget everything when you close the tab. Type "hide:" and your words, and I’ll bury them in noise.',
				'Sé guardarlos: al cerrar la pestaña se me olvida todo. Escribe «esconde:» y tus palabras, y las entierro en ruido.',
			),
			[L('hide: see you at six', 'esconde: nos vemos a las seis'), L('can you disappear?', '¿puedes desaparecer?')],
		);
	if (
		k < 10 &&
		X(/ (?:descargar\w*|download\w*|app store|play store|instal\w+) /) &&
		(c.named.includes(by.rumio) || (none && state.topic === by.rumio))
	)
		return A(
			'rumioget',
			L(
				'My notes link the code, not a store page: Rumio is on GitHub, web app, mobile app and backend.',
				'Mis notas enlazan el código, no una tienda: Rumio está en GitHub, con la web, la app móvil y el backend.',
			),
			[L('how does Rumio work?', '¿cómo funciona Rumio?'), L('open Rumio', 'abre Rumio')],
			{ go: [by.rumio], topic: by.rumio },
		);
	if (X(/ tdd /) && k < 10 && none) return ANS('does he do tdd');
	if (X(/ (?:what is|what s|whats|que es|que significa|explain|explica\w*) (?:a |el |un )?miryoku /) && k < 8) return ANS('what is miryoku');
	if (
		k < 18 &&
		X(/ (?:meeting|reunion|interview|entrevista) /) &&
		X(/ (?:minutes?|mins?|minutos?|now|ahora|ya) /) &&
		X(/ (?:sum\w*|short|quick\w*|essentials|resum\w*|rapido|esencial|corto|everything|todo) /)
	)
		return ANS('sum it all up i have a meeting in one minute');
	if (
		k < 30 &&
		c.text.length < 170 &&
		X(/ (?:hybrid|hibrid[oa]|office \w+ days|dias (?:de|en) (?:la )?oficina) /) &&
		!late.OFF.is(c.text) &&
		!X(/ (?:remote|remoto) /)
	)
		return ANS('is he open to hybrid');
	/* the CV */
	if (X(/ (?:cv|resume|curriculum|pdf) /) && k < 16) {
		if (X(/ (?:up to date|updated|recent|latest|actualizad\w+|al dia|reciente) /))
			return A(
				'cvnew',
				L(
					'Yes. It starts with Smith.ai, where he has been since January 2026, and goes back to 2021. Two pages.',
					'Sí. Empieza por Smith.ai, donde está desde enero de 2026, y llega hasta 2021. Dos páginas.',
				),
				[L('open the cv', 'abre el cv'), ...hire],
			);
		if (X(/ (?:dark|oscur\w+|black version|negro|light|claro|clara|blanc\w+|print\w*|imprim\w*) /) && !X(/ (?:site|web|page|pagina) /)) {
			const d = X(/ (?:dark|oscur\w+|negr\w+) /);
			return A(
				'cvmode',
				d
					? L(
							'The dark one, coming up. For paper, switch to the light pages: your printer will thank you.',
							'Marchando la oscura. Para papel, cambia a las páginas claras: tu impresora te lo agradecerá.',
						)
					: L(
							'Use the light pages for that: dark text on white, and only the top of page one carries ink.',
							'Para eso, las páginas claras: texto oscuro sobre blanco, y solo la cabecera lleva tinta.',
						),
				hire,
				{
					act: async () => {
						setTimeout(() => window.CVV?.open(d ? 'dark' : 'light'), calm.matches ? 0 : 900);
					},
				},
			);
		}
	}
	if (k < 12 && /^cv|cv$/.test(state.lastK) && X(/ (?:print|imprim\w*|black and white|blanco y negro|paper|papel) /))
		return A(
			'cvprint',
			L(
				'Yes. Use the light pages: dark text on white, and only the top of page one carries ink.',
				'Sí. Usa las páginas claras: texto oscuro sobre blanco, y solo la cabecera lleva tinta.',
			),
			hire,
		);
	/* he, in a word */
	if (
		k < 18 &&
		X(
			/ (?:his|david s) (?:main|big|core) (?:thing|focus|strength)|what is he (?:best|really good) at |lo suyo que es|que es lo suyo|cual es su especialidad |his speciality|his specialty|what s he known for /,
		)
	)
		return A(
			'main',
			L(
				'Backend, in Python and Django, with enough frontend to finish the job himself. The proof: a full-stack role at Smith.ai today, and a whole product alone at TRIGO before that.',
				'El backend, en Python y Django, con frontend de sobra para acabar el trabajo él solo. La prueba: hoy es full-stack en Smith.ai, y antes llevó un producto entero solo en TRIGO.',
			),
			[L('backend or frontend?', '¿backend o frontend?'), L('what does he do at Smith?', '¿qué hace en Smith?')],
			{ go: [by.smith], src: 'cv' },
		);
	if (
		X(/ (?:one|single|1|una|sola|unica) (?:sentence|line|frase|linea) /) &&
		(X(/ (?:boss|jefe|jefa|cto|ceo|manager|team|equipo) /) || (k < 8 && none && !(state.topic && PROJ(state.topic))))
	)
		return A(
			'oneline',
			L(
				'David Pallarés: full-stack engineer at Smith.ai, mostly Python and Django, who ran a company’s whole product alone before that and builds his own tools when nobody else has.',
				'David Pallarés: ingeniero full-stack en Smith.ai, sobre todo Python y Django, que llevó él solo el producto entero de una empresa y se hace sus propias herramientas cuando no existen.',
			),
			[L('him in 3 lines?', '¿él, en 3 líneas?'), ...hire],
			{ src: 'cv' },
		);
	if (X(/ in spanish /) && k < 9 && X(/ (?:convince|persuade|sell|pitch|why) /)) {
		state.es = true;
		return { again: '¿por qué contratarle?', keep: 1, force: null };
	}
	if (X(/ en ingles /) && k < 9 && X(/ (?:convence\w*|convencer\w*|vende\w*|por que) /)) {
		state.es = false;
		return { again: 'why should I hire him?', keep: 1 };
	}
	if (
		none &&
		k < 16 &&
		X(/ (?:day|days|week|dia|semana) /) &&
		X(/ (?:look like|typical|normal|follow\w*|routine|usual|tipico|rutina|como es|day to day) /) &&
		!X(/ (?:luna|dog|perra|smith|trigo|nextpyme|oxygen|first|primer\w*|my company|mi empresa|our|nuestra?) /)
	)
		return A(
			'day',
			L(
				'Two halves. At Smith.ai: backend in Python and Django, screens in TypeScript and Vue, tests, code reviews and the cloud side. On his own things: several coding agents at once inside agentglass, where he decides what gets built and checks what comes back.',
				'Dos mitades. En Smith.ai: backend en Python y Django, pantallas en TypeScript y Vue, tests, revisiones de código y la parte de la nube. En lo suyo: varios agentes de código a la vez dentro de agentglass, donde decide qué se hace y revisa lo que vuelve.',
			),
			[L('what does he use there?', '¿qué usa en Smith?'), L('what is agentglass?', '¿qué es agentglass?')],
			{ go: [by.smith], topic: by.smith, src: 'cv' },
		);
	/* versions are not in the notes */
	{
		const m = / (python|django|vue|react|next js|next|node|typescript|postgres\w*|redis|kotlin) (?:v|version )?(\d+)(?: \d+)? /.exec(q);
		if (m && k < 14 && X(/ (?:know|knows|version|or|just|used?|uses|sabe|usa|conoce|version|o|solo) /) && !X(/ (?:years?|anos?|offer|oferta) /)) {
			const N =
				{
					vue: 'Vue',
					react: 'React',
					python: 'Python',
					django: 'Django',
					node: 'Node.js',
					'next js': 'Next.js',
					next: 'Next.js',
					typescript: 'TypeScript',
					redis: 'Redis',
					kotlin: 'Kotlin',
				}[m[1]] || 'PostgreSQL';
			return A(
				'version',
				L(
					`He works with ${N}, but my notes don't write down version numbers. Good interview question: which one, and what broke on the way up.`,
					`Trabaja con ${N}, pero mis notas no apuntan versiones. Buena pregunta de entrevista: cuál, y qué se rompió al subir.`,
				),
				[L(`where has he used ${N}?`, `¿dónde ha usado ${N}?`), hire[0]],
				{ src: 'cv' },
			);
		}
	}
	if (
		k < 16 &&
		(c.named[0]?.id === 'agentglass' || (none && state.topic?.id === 'agentglass')) &&
		X(/ (?:dies?|dead|disappear\w*|goes away|shuts? down|stops?|replace\w*|kill\w*|muere|desaparece\w*|cierra\w*|quita\w*|deja de) /) &&
		X(/ (?:claude|codex|anthropic|openai|gemini|provider|model|modelo) /)
	)
		return A(
			'agdies',
			L(
				'It carries on with the others: it also works with Codex, Gemini CLI and OpenCode. The terminals, the diffs and the approvals are its own.',
				'Sigue con los demás: también funciona con Codex, Gemini CLI y OpenCode. Las terminales, los diffs y las aprobaciones son suyos.',
			),
			[L('how does agentglass work?', '¿cómo funciona agentglass?'), L('is it open source?', '¿es de código abierto?')],
			{ go: [by.agentglass], topic: by.agentglass, src: 'cv' },
		);
	if (
		k < 9 &&
		(c.named[0]?.id === 'alavera' || (none && state.topic?.id === 'alavera')) &&
		X(/ (?:ai|ia|generated|generad\w+|midjourney) /) &&
		X(/ (?:they|cards?|art|drawings?|cartas|dibujos|arte|generad\w+|generated|images?|son) /) &&
		!X(/ (?:against|play|contra|opponent|rival|jugar) /)
	)
		return A(
			'cardart',
			L(
				"My notes don't say how the art was made, or by whom, so I won't guess either way. That one is for David.",
				'Mis notas no dicen cómo se hizo el arte, ni quién, así que no apuesto en ningún sentido. Esa es para David.',
			),
			[L('how does Alavera work?', '¿cómo funciona Alavera?'), hire[1]],
			{ topic: by.alavera },
		);
	/* the letters */
	if (
		k < 14 &&
		X(/ (?:logo|letters|letras|dpr) /) &&
		X(
			/ (?:melt\w*|derretid\w*|derrit\w*|falling apart|broken|rot[oa]s?|se deshac\w*|deshech\w*|dissolv\w*|liquid\w*|drip\w*|crack\w*|glitch\w*|drops|gotas|desintegr\w*|weird|rar[oa]s?) /,
		) &&
		!X(/ (?:make|pon|haz|fix) /)
	)
		return A(
			'melt',
			L(
				"On purpose. It's his logo: DPR, his initials, drawn as if they were liquid. Up here it's made of particles, so the D is always losing a few drops and getting them back. Tap it.",
				'Es a propósito. Es su logo: DPR, sus iniciales, dibujadas como si fueran líquidas. Aquí está hecho de partículas, así que la D siempre está perdiendo gotas y recuperándolas. Tócalo.',
			),
			[L('write my name up there', 'escribe mi nombre ahí arriba'), L('how was this site made?', '¿cómo está hecha esta web?')],
		);
	/* Luna has views */
	if (k < 14 && X(/ luna /) && X(/ (?:opinion\w*|prefer\w*|favou?rite|think|thinks|opina|piensa|prefiere|vs|versus) /))
		return A(
			'lunaop',
			L(
				"She's asleep on the subject. If it fits on his lap, she approves it.",
				'Lo está consultando con la almohada. Si cabe en sus piernas, lo aprueba.',
			),
			[L('tell me more about Luna', 'cuéntame más de Luna'), L('can I pet her?', '¿la puedo acariciar?')],
			{ topic: by.about },
		);
	/* about the agent */
	if (
		k < 12 &&
		!X(/ (?:not making|how do i know|how can i|como se) /) &&
		X(
			/ (?:made (?:that|this|it) up|making (?:that|this|it) up|te lo (?:has inventado|inventas|estas inventando)|eso es (?:inventado|mentira)|you are lying|you re lying|that s a lie|mientes) /,
		)
	)
		return A(
			'madeup',
			L(
				state.lastK && /^(?:tale|luna|vote|joke|haiku|poem|coin)/.test(state.lastK)
					? 'The jokes, guilty. The facts, no: those come from his CV, his LinkedIn and his projects’ own READMEs. Tell me which bit and I’ll say where I got it.'
					: 'I can’t, that’s the one advantage of having no imagination. It all comes from his CV, his LinkedIn and his projects’ own READMEs. Which bit sounds off?',
				'No puedo, es la ventaja de no tener imaginación. Todo sale de su CV, su LinkedIn y los README de sus proyectos. ¿Qué parte te chirría?',
			),
			[L('what do you not know?', '¿qué no sabes?'), L('are you an LLM?', '¿eres un LLM?')],
		);
	if (
		k < 14 &&
		X(
			/ (?:ctrl ?\+? ?f|control f|glorified (?:search|faq)|just a (?:search|faq|bunch of ifs|chatbot)|if statements?|un buscador|cuatro ifs|un faq|unos ifs) /,
		) &&
		X(/ (?:you|eres|solo|just|esto|this) /)
	)
		return A(
			'ctrlf',
			L(
				'Ctrl+F with a face, yes. Rules and a search over his notes, no language model. The upside is that I never hallucinate a job.',
				'Un Ctrl+F con cara, sí. Reglas y un buscador sobre sus notas, sin modelo de lenguaje. La ventaja es que nunca me invento un trabajo.',
			),
			who,
			{ trick: 'jump' },
		);
	if (
		k < 16 &&
		X(
			/ (?:remember me|recognise me|recognize me|know me|te acordaras|te acuerdas de mi|me recordaras|acordarte de mi|save (?:this|my|our) (?:chat|conversation)|guardas (?:esto|lo que|la conversacion)) /,
		) &&
		!X(/ (?:does he|david) /)
	)
		return A(
			'memory',
			L(
				'Only while this tab is open. Close it and we start again as strangers: nothing you type leaves your browser unless you send it to David.',
				'Solo mientras tengas esta pestaña abierta. Si la cierras, volvemos a ser desconocidos: nada de lo que escribes sale de tu navegador, salvo que se lo mandes tú a David.',
			),
			who,
		);
	if (
		k < 14 &&
		X(
			/ (?:(?:don ?t|do not|please don ?t) tell (?:him|david|anyone|my boss)|no (?:se )?lo (?:digas|cuentes)|no le digas|between us|entre nosotros|our secret|nuestro secreto|does he know i|se entera\w*) /,
		)
	)
		return A(
			'secret',
			L(
				"My lips are sealed, mostly because I haven't got any. This page keeps no log: he only hears from you if you write to him.",
				'Soy una tumba, entre otras cosas porque no tengo boca. Esta página no guarda nada: solo sabrá de ti si le escribes.',
			),
			who,
			{ trick: 'wink' },
		);
	if (k < 12 && X(/ (?:joke|chiste|broma|make me laugh|hazme reir) /) && X(/ (?:recruiters?|reclutador\w*|rrhh|hr|headhunters?) /))
		return A(
			'joke',
			L(
				'A recruiter walks in looking for five years of a framework that came out three years ago. David used to work in talent acquisition, so he’s allowed to laugh.',
				'Un reclutador entra buscando cinco años con un framework que salió hace tres. David trabajó en selección, así que él se puede reír.',
			),
			[L('another joke', 'otro chiste'), L('why was he a recruiter?', '¿por qué era reclutador?')],
		);
	if (
		k < 12 &&
		X(/ (?:poem|poema|verse|verso|haiku|soneto|sonnet|love letter|carta de amor) /) &&
		X(/ (?:love|amor|romantic\w*|valentine|enamorad\w*) /)
	)
		return A(
			'poem',
			L(
				'Written earlier, I confess:\nMy semicolon,\nyou closed what I left open.\nPlease don’t refactor.',
				'Escrito de antes, lo confieso:\nMi punto y coma,\ncerraste lo que abrí.\nNo refactorices.',
			).split('\n'),
			[L('another joke', 'otro chiste'), L('who is he?', '¿quién es?')],
		);
	if (k < 16 && X(/ (?:pay cut|cobrar menos|bajarse el sueldo|bajada de sueldo|less money|por menos dinero) /))
		return A(
			'paycut',
			L(
				"Nice try. Money isn't in my notes, in either direction. Make him the offer and see what his face does.",
				'Buen intento. De dinero no hay nada en mis notas, ni para arriba ni para abajo. Hazle la oferta y mira qué cara pone.',
			),
			[hire[1], hire[0]],
		);
	return null;
};
