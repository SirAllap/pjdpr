import { techIn } from '../knowledge/evidence.js';
import { has, norm } from '../knowledge/projects.js';
import { ESW, L } from '../language/language.js';
import { PROJ } from '../memory.js';
import { read1 } from '../plans/decide.js';
import { calm } from '../../page/dom.js';
import { state } from '../state.js';

/* ---- what recruiters write in one breath ---- */
let lastSpec = null;
export const SPECS = c => {
	const n =
			' ' +
			norm(c.text)
				.replace(/[’']/g, '')
				.replace(/[^a-z0-9ñ+# ]/g, ' ')
				.replace(/ +/g, ' ')
				.trim() +
			' ',
		k = n.split(' ').length - 2,
		t = r => r.test(n),
		P = c.named.find(PROJ),
		was = lastSpec,
		bare = !c.named.length;
	lastSpec = null;
	if (k > 60) return null;
	const say = (id, en, es_, next, o = {}) => {
			lastSpec = id;
			return {
				k: 'r19-' + id,
				keep: 1,
				topic: undefined,
				src: 'cv',
				tell: [].concat(L(en, es_)),
				next: () => next.map(p => L(...p.split('||'))),
				...o,
			};
		},
		H = 'how do I contact him?||¿cómo le contacto?',
		prev = norm(state.lastQ || ''),
		on = /^r19-/.test(state.lastK || '');
	/* somebody pastes a role in one breath: money or place first, his answer after */
	const money = t(/ \d{2,3} ?k /) || t(/ \d{5,6} /) || t(/ (?:euros?|eur|usd|salary|salario|sueldo) /),
		place = t(/ (?:hibrid[oa]|hybrid|presencial|on ?site|oficina|office|remot[oea]) /);
	if (
		k > 8 &&
		bare &&
		money &&
		place &&
		t(/ (?:reclutador\w*|recruiter|buscamos|busco|looking for|perfil|vacante|role|puesto|position|oferta|consultora|cliente final|hiring) /) &&
		c.text.split('\n').length < 4
	) {
		const o = t(/ (?:hibrid[oa]|hybrid|presencial|on ?site|oficina|office) /),
			x = c.tech
				.filter(q => has.has(q))
				.slice(0, 3)
				.join(', ');
		return say(
			'offer',
			[
				`Straight answer: that one is his to give. He works at Smith.ai today.${o ? ' He works fully remote, so ask about the office days first.' : ''}`,
				...(x ? [`On paper you read him well: ${x} is what he works with.`] : []),
			],
			[
				`Respuesta directa: eso lo contesta él. Hoy trabaja en Smith.ai.${o ? ' Trabaja 100% en remoto, así que lo primero es hablar de los días de oficina.' : ''}`,
				...(x ? [`El perfil sí lo has leído bien: ${x} es lo que usa.`] : []),
			],
			['what does he do at Smith.ai?||¿qué hace en Smith.ai?', H],
		);
	}
	if (was === 'offer' && k < 9 && t(/ (?:remot[oea]|remotely|teletrabajo) /))
		return say(
			'offer2',
			'Fully remote is how he works, so that part fits. The rest is his to answer: write to him.',
			'Trabaja 100% en remoto, así que esa parte encaja. Lo demás te lo contesta él: escríbele.',
			[H, 'what does he do at Smith.ai?||¿qué hace en Smith.ai?'],
		);
	if (
		k < 13 &&
		bare &&
		t(/ (?:offer|pay|paid|ofrezco|ofrecemos|pago|pagamos|ofreces|ofreciera|doy) /) &&
		t(/ (?:double|triple|twice|doble|triple|mas dinero|more money|mas pasta) /)
	)
		return say(
			'double',
			'Numbers aren’t mine to discuss. Put it in an email and he’ll answer you himself.',
			'De cifras no hablo yo. Ponlo en un correo y te contesta él.',
			['does he take freelance work?||¿acepta encargos?', H],
		);
	if (
		k < 14 &&
		bare &&
		t(/ (?:boring|dullest|dull|tedious|aburrid[oa]s?|rollo|tedios[oa]) /) &&
		!t(/ (?:you|eres|you re|youre|page|site|pagina|web) /)
	)
		return say(
			'bore',
			'No task gets the title in my notes. What he does say he likes least is a meeting without a clear goal, and that probably covers it.',
			'Ninguna tarea se lleva el título en mis notas. Lo que sí dice que menos le gusta son las reuniones sin un objetivo claro, así que por ahí irán los tiros.',
			['and what does he enjoy most?||¿y qué es lo que más le gusta?', 'what does he do at Smith.ai?||¿qué hace en Smith.ai?'],
		);
	if (
		k < 6 &&
		t(/ (?:are you sure|you sure|seguro|really|de verdad|en serio|promise|lo prometes) /) &&
		/store|save what|guardas|privacy|privacidad|track|cookies|send what|tracking|envias/.test(prev)
	)
		return say(
			'sure',
			'Sure. There is no server behind me: your words never leave this tab. Switch your phone to airplane mode and keep asking; I’ll keep answering.',
			'Seguro. No tengo servidor detrás: lo que escribes no sale de esta pestaña. Pon el móvil en modo avión y sigue preguntando, que yo sigo contestando.',
			['how do you work?||¿cómo funcionas?', 'what can you do?||¿qué puedes hacer?'],
		);
	if (k < 11 && bare && t(/ (?:why|por ?que) /) && t(/ (?:seville|sevilla) /) && !t(/ (?:trigo|company|empresa) /))
		return say(
			'sev',
			'He hasn’t told me why. What I know: he lives there, he worked on site in Seville for Nextpyme and TRIGO, and today he works remotely from the same city.',
			'No me ha contado el motivo. Lo que sé: vive allí, trabajó en Sevilla para Nextpyme y TRIGO, y hoy trabaja en remoto desde la misma ciudad.',
			['what time is it there?||¿qué hora es allí?', 'would he relocate?||¿se mudaría?'],
		);
	if (
		k < 9 &&
		bare &&
		t(/ (?:looks?|seems|parece|se ve) /) &&
		t(/ (?:young|old|joven|mayor|handsome|cute|guapo|nice|friendly|tired|cansado|simpatico|majo) /) &&
		t(/ (?:he|david|el|parece|se) /) &&
		!t(/ (?:site|page|pagina|web|luna|dog|perra) /)
	)
		return say(
			'looks',
			t(/ (?:young|old|joven|mayor) /)
				? 'I’ll let him know. His age isn’t in my notes; what I can date is his work: in tech since April 2022, a developer since March 2023.'
				: 'I’ll pass it on. Luna says she comes out better.',
			t(/ (?:young|old|joven|mayor) /)
				? 'Su edad no está en mis notas. Lo que sí puedo fechar es su trabajo: en tecnología desde abril de 2022 y programando desde marzo de 2023.'
				: 'Se lo digo. Luna dice que ella sale mejor.',
			['who is the dog?||¿quién es la perra?', 'what has he worked on?||¿en qué ha trabajado?'],
		);
	if (
		k < 12 &&
		bare &&
		t(/ (?:idiomas?|lenguajes?|languages?) /) &&
		t(/ (?:programacion|programar|programming|coding|code) /) &&
		t(/ (?:cuantos|cuantas|how many|que|cuales|which|what) /) &&
		t(/ (?:conoce|sabe|usa|domina|does|know|knows|use|uses|he|maneja|controla) /)
	)
		return say(
			'langs',
			'Two he works in every day, Python and TypeScript. JavaScript goes with them. His own projects add Kotlin for Android and QML for the Linux desktop, plus the SQL and shell that come with the job.',
			'Dos a diario: Python y TypeScript, con JavaScript detrás. En sus proyectos aparecen también Kotlin, para Android, y QML, para el escritorio de Linux. Y el SQL y la terminal que vienen con el oficio.',
			['which one is he best at?||¿cuál domina más?', 'where does he use Kotlin?||¿dónde usa Kotlin?'],
		);
	if (
		k < 6 &&
		t(/ (?:open|abre|abrelo|abrela|go|show|llevame|enseñamelo|ensenamelo) /) &&
		t(/ (?:it|that|lo|la|abrelo|abrela|open|ese|eso|there) /) &&
		bare &&
		/minute|minuto|which project|que proyecto|cual miro/.test(prev) &&
		!on
	)
		return { again: L('open agentglass', 'abre agentglass'), keep: 1 };
	if (k < 9 && bare && t(/ (?:management|manager|leadership|gestion|liderazgo|lidera|leading) /) && t(/ (?:style|estilo|how|como|like) /))
		return say(
			'mgmt',
			'He hasn’t managed people, going by my notes, so there is no style to describe. What he has run is a product: at TRIGO he was the only developer, with two-week sprints and a weekly update for IT.',
			'Según mis notas no ha gestionado personas, así que no hay estilo que contar. Lo que sí ha llevado es un producto: en TRIGO era el único desarrollador, con sprints de dos semanas y un informe semanal para el departamento de IT.',
			['how does he work with others?||¿cómo trabaja con otros?', 'what did he do at TRIGO?||¿qué hizo en TRIGO?'],
		);
	if (
		k < 14 &&
		bare &&
		t(/ (?:tech lead|team lead|technical lead|lead role|lead developer|lead engineer|jefe de equipo|lider tecnico|engineering manager|cto) /) &&
		t(/ (?:he|him|david|fit|be|el|seria|valdria|encaja\w*|sirve|puede|podria|ready|vale) /) &&
		!t(/ (?:was|has he|ha sido|been) /)
	)
		return say(
			'lead',
			'For the technical half there is evidence: at TRIGO he answered for a whole product alone, from the server to the sprint. For the people half there isn’t: my notes show nobody reporting to him. So: a lead who builds, possibly; a manager, not proven.',
			'Para la mitad técnica hay pruebas: en TRIGO respondía él solo de un producto entero, del servidor al sprint. Para la mitad de personas, no: en mis notas nadie ha estado a su cargo. Así que como líder que construye, quizá; como jefe de equipo, sin demostrar.',
			['what did he do at TRIGO?||¿qué hizo en TRIGO?', 'is he open to offers?||¿está abierto a ofertas?'],
		);
	/* the real thing on screen */
	if (was === 'shots' && k < 6 && P && t(/^ (?:and|y|what about|now|ahora|que tal) /))
		return { again: L(`screenshots of ${P.name}`, `capturas de ${P.name}`), keep: 1 };
	if (
		k < 13 &&
		!t(/ (?:screen time|big screen|phone screen|screening) /) &&
		t(
			/ (?:screens?|screenshots?|capturas?|pantallas?|pantallazos?|real app|app real|real thing|looks? like|como se ve|como es por dentro|see the app|ver la app|interface|interfaz) /,
		) &&
		(P ||
			(state.topic && PROJ(state.topic) && t(/ (?:it|its|this|that|the|lo|la|se|una|alguna|capturas|screenshots?) /)) ||
			t(/ (?:screenshots?|capturas|pantallazos?) /))
	) {
		const d = P || (state.topic && PROJ(state.topic) ? state.topic : null),
			ok = d && window.SHOTS?.D[d.id];
		if (ok)
			return say(
				'shots',
				`The real ${d.name}, no render. Close it when you’re done and I’ll be here.`,
				`${d.name} de verdad, sin render. Ciérralo cuando acabes, que aquí sigo.`,
				['how does ' + d.name + ' work?||¿cómo funciona ' + d.name + '?', 'another project||otro proyecto'],
				{
					topic: d,
					go: [d],
					act: () => {
						setTimeout(() => window.SHOTS.open(d.id), calm.matches ? 0 : 1300);
					},
				},
			);
		if (d)
			return say(
				'noshots',
				/^(?:vecinal)$/.test(d.id)
					? `${d.name} is private, so there are no public screens. He can show it to you himself.`
					: `I don’t have a real screen of ${d.name} here. The drawing on its cover is an illustration.`,
				/^(?:vecinal)$/.test(d.id)
					? `${d.name} es privado, así que no hay capturas públicas. Te lo puede enseñar él.`
					: `De ${d.name} no tengo una captura real aquí. Lo de su portada es una ilustración.`,
				['screenshots of agentglass||capturas de agentglass', H],
				{ topic: d, go: [d] },
			);
		return say(
			'shots0',
			'I have real screens of seven: agentglass, Alavera, Rigset, Fulla, Solfa, Swapkin and PawCook. Name one and I’ll open it.',
			'Tengo capturas reales de siete: agentglass, Alavera, Rigset, Fulla, Solfa, Swapkin y PawCook. Dime uno y te lo abro.',
			['screenshots of agentglass||capturas de agentglass', 'screenshots of Fulla||capturas de Fulla'],
		);
	}
	if (
		k < 11 &&
		!P &&
		t(/ (?:3d|three ?js|animations?|animaciones|letters|letras|logo|particles|particulas) /) &&
		t(/ (?:how|como|with what|con que) /) &&
		t(/ (?:made|built|done|make|did|hecho|hecha|hiciste|hizo|hicisteis|work|works|funciona) /)
	)
		return say(
			'3d',
			'Two ways. What you can touch, the letters, the keyboard and me, is three.js drawing live on your phone. The short films on the covers were rendered first, frame by frame, in Blender, and play as video so they don’t cost you battery.',
			'De dos maneras. Lo que puedes tocar, las letras, el teclado y yo, es three.js dibujando en directo en tu móvil. Las películas de las portadas están hechas antes, fotograma a fotograma, en Blender, y se ven como vídeo para no gastarte batería.',
			['show me the keyboard||enséñame el teclado', 'take the E||coge la E'],
		);
	if (
		k < 9 &&
		t(/ (?:incomod[oa]|uncomfortable|raro|weird|hard to learn|dificil|slow|lento|crazy|locura|pain) /) &&
		/miryoku|keyboard|teclado|layout|distribucion|layer|capas/.test(prev) &&
		bare
	)
		return say(
			'miry',
			'The first weeks, for most people, yes: your thumbs suddenly have a job. After that nothing is more than one key away, and that is the point. How long it took David, I don’t know.',
			'Las primeras semanas, para casi todo el mundo, sí: de repente tus pulgares tienen trabajo. Después nada queda a más de una tecla, y de eso se trata. Lo que tardó David no lo sé.',
			['why that layout?||¿por qué esa distribución?', 'show me the arrow layer||enseña la capa de flechas'],
		);
	if (
		k < 9 &&
		bare &&
		t(/ (?:design|diseno|art|bellas artes|arte|psychology|psicologia|law|derecho|medicine|business|marketing|physics|fisica|maths?|matematicas) /) &&
		t(/ (?:study|studied|studies|estudio|estudiado|estudiar|degree in|carrera de) /)
	)
		return say(
			'studies',
			'Not according to my notes. What he studied is code, twice: Reboot Academy, October 2021 to May 2022, and OXYGEN Academy, April to June 2023.',
			'En mis notas no aparece. Lo que estudió fue programación, dos veces: Reboot Academy, de octubre de 2021 a mayo de 2022, y OXYGEN Academy, de abril a junio de 2023.',
			['how did he get into coding?||¿cómo empezó a programar?', 'who designed this page?||¿quién diseñó esta página?'],
		);
	if (
		k < 16 &&
		t(/ (?:chat ?gpt|gpt|gemini|llm|claude|siri|alexa) /) &&
		t(/ (?:you|tu|ti|eres|usted) /) &&
		t(/ (?:difference|diferencia|different|diferencias|better than|mejor que|vs|versus|compared|unlike|like|como) /)
	)
		return say(
			'gpt',
			'It can talk about anything and may make it up. I only know David, in a few hundred kilobytes, and when I don’t know I tell you. It has data centres; I have two eyes and your browser.',
			'Él habla de cualquier cosa y puede inventársela. Yo solo sé de David, quepo en unos cientos de kilobytes y, si no sé algo, te lo digo. Él tiene centros de datos; yo, dos ojos y tu navegador.',
			['how do you work?||¿cómo funcionas?', 'what do you not know?||¿qué no sabes?'],
		);
	if (
		k < 8 &&
		t(/ (?:en ingles|in english|al ingles|to english) /) &&
		t(/ (?:ahora|now|y|and|say|di|dilo|repite|repeat|otra vez|again) /) &&
		/spanish|espanol|ingles|english/.test(prev)
	)
		return {
			...say('eng', '', ''.trim(), []),
			tell: ['Of course: David lives in Seville and codes better than I tell jokes. Carry on in whichever language you like; I’ll follow.'],
			next: () => ['who is he?', 'what does he do now?'],
		};
	{
		const m = prev.match(/([a-z.+#]+)\s+(?:or|o|vs|versus|and|y)\s+([a-z.+#]+)/);
		if (
			m &&
			k < 11 &&
			bare &&
			t(/ (?:second|first|segund[oa]|primer[oa]|other|otra|otro|latter|former|both|las dos|los dos) /) &&
			t(/ (?:used|use|uses|knows?|usado|usa|sabe|conoce|tried|worked|trabajado|probado) /)
		) {
			const w = t(/ (?:first|primer[oa]|former) /) ? m[1] : m[2],
				T = techIn(w)[0];
			if (T) return { again: L(`has he used ${T}?`, `¿ha usado ${T}?`), keep: 1 };
		}
	}
	if (
		k < 12 &&
		bare &&
		t(/ (?:learn|learned|learnt|learning|aprendid[oa]|aprende|aprendiendo|aprendio|estudiando) /) &&
		t(/ (?:year|ano|lately|ultimamente|recently|right now|ahora|currently|2026|new|nuevo) /) &&
		!t(/ (?:first|primer) /)
	)
		return say(
			'learn',
			'AI, above all: he uses it every day, builds tools around it, and wants to keep going. This year also left public code in Kotlin and QML. Next on his list is cybersecurity.',
			'Sobre todo IA: la usa a diario, hace herramientas a su alrededor y quiere seguir por ahí. Este año deja también código público en Kotlin y QML. Lo siguiente en su lista es ciberseguridad.',
			['how does he use AI?||¿cómo usa la IA?', 'what does he do at Smith.ai?||¿qué hace en Smith.ai?'],
		);
	if (
		k < 9 &&
		t(/ (?:twitter|instagram|tiktok|mastodon|bluesky|facebook|youtube|threads|discord|x) /) &&
		t(/ (?:he|is|has|does|on|tiene|esta|his|su|david) /) &&
		!P &&
		!t(/ (?:solfa|music) /) &&
		!(t(/ x /) && !t(/ (?:on|en) x /))
	)
		return say(
			'social',
			'Not that he has told me. He links two places, GitHub and LinkedIn, and the code one is far more active.',
			'Que me haya dicho, no. Enlaza dos sitios, GitHub y LinkedIn, y en el del código se mueve mucho más.',
			['his github?||¿su github?', 'his linkedin?||¿su linkedin?'],
		);
	if (k < 7 && t(/ (?:thanks|thank you|gracias) (?:for|por) (?:nothing|nada) /))
		return say(
			'ouch',
			'Ouch. Fair. Tell me what you were after and I’ll try again, or go straight to him: he explains himself better than I do.',
			'Auch. Me lo merezco. Dime qué buscabas y lo intento otra vez, o ve directo a él, que se explica mejor que yo.',
			[H, 'what can you do?||¿qué puedes hacer?'],
		);
	if (
		k < 14 &&
		t(/ (?:thanks|thank you|thx|gracias|cheers|ty) /) &&
		!t(/ (?:but|pero|no thanks|not|useless|for nothing|por nada|de nada|sarcasm) /) &&
		!/\?/.test(c.text) &&
		bare
	)
		return say(
			'thx',
			['You’re welcome. If you leave, Luna and I will keep the light on.', 'Any time. I’m always here; I literally can’t leave the page.'][k % 2],
			['A ti. Si te vas, Luna y yo dejamos la luz encendida.', 'Cuando quieras. Estoy siempre aquí: literalmente no puedo salir de la página.'][
				k % 2
			],
			[H, 'surprise me||sorpréndeme'],
		);
	return null;
};
for (const w of 'requisitos imprescindible capturas pantalla pantallas deberia'.split(' ')) ESW.add(w);
export const THANKS = x =>
	(/\b(?:thanks|thank you|thx|gracias|cheers)\b/i.test(x) &&
		x.split(/\s+/).length < 10 &&
		(/\b(?:for nothing|por nada)\b/i.test(x) ? SPECS(read1(x)) : 0)) ||
	(x.split(/\s+/).length < 10 &&
		!/\?|\bbut\b|\bpero\b/i.test(x) &&
		/\b(?:help\w*|great|useful|kind|nice|ayud\w+|util|útil|majo|maja|amable|been|time|tiempo|todo|everything)\b/i.test(x))
		? SPECS(read1(x))
		: null;
