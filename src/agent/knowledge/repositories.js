import { by, norm } from './projects.js';
import { L } from '../language/language.js';
import { PROJ } from '../memory.js';
import { state } from '../state.js';

/* ---- the public history of his repositories, read on 23 December 2026: [first commit, last, commits, version, releases, licence] ---- */
const REPO = {
		agentglass: ['2026-07-18', '2026-11-18', 3024, 'v1.1.1', 38, 'MIT'],
		fulla: ['2026-09-25', '2026-11-29', 202, 'v0.1.65', 66, 'GPL-3.0'],
		solfa: ['2026-09-25', '2026-11-26', 329, 'v1.2.0', 5, 'MIT'],
		rumio: ['2026-06-25', '2026-12-05', 229, '', 0, ''],
		swapkin: ['2026-09-20', '2026-11-23', 48, '', 0, 'MIT'],
		rigset: ['2026-12-12', '2026-12-12', 0, 'v4.1.0', 1, 'MIT'],
		pawcook: ['2026-05-22', '2026-05-30', 187, '', 0, 'MIT'],
		'context-diet': ['2026-09-20', '2026-10-26', 0, '', 0, 'MIT'],
		'local-review': ['2026-09-20', '2026-10-26', 56, '', 0, 'MIT'],
	},
	MOY = s => new Date(s + 'T12:00:00').toLocaleDateString(state.es ? 'es-ES' : 'en-GB', { month: 'long', year: 'numeric' }),
	NUMF = n => n.toLocaleString(state.es ? 'es-ES' : 'en-GB', { useGrouping: 'always' });
export const GITF = c => {
	const q =
			' ' +
			norm(c.text)
				.replace(/[^a-z0-9ñ ]/g, ' ')
				.replace(/ +/g, ' ')
				.trim() +
			' ',
		k = c.w.length,
		X = r => r.test(q);
	if (k > 16 || c.named.some(d => d.type === 'job')) return null;
	const ds = c.named.filter(d => REPO[d.id]),
		d = ds[0] || (!c.named.length && c.refers && state.topic && REPO[state.topic.id] ? state.topic : null),
		r = d && REPO[d.id],
		you = X(/ (?:page|site|web|website|pagina|portfolio|you|tu|eres) /),
		A = (kk, tell, next, o = {}) => ({ k: kk, keep: 1, topic: d || undefined, tell, next: () => next, ...o }),
		when =
			X(
				/ (?:when|since when|how old|how recent|start date|started|begin|began|first commit|cuando|desde cuando|cuanto hace|empezo|empezaste|antiguo|antigua|primer commit|fecha) /,
			) && !X(/ (?:when does|when do|when is he|when can|cuando puede|cuando esta) /),
		last = X(
			/ (?:last (?:commit|update|touched|change)|updated|maintained|still active|abandoned|alive|dead|ultim[oa] (?:commit|cambio|actualizacion)|actualiza\w*|mantenid[oa]|abandonad[oa]|sigue (?:activo|vivo|activa|viva)|muert[oa]) /,
		),
		cm = X(/ commits? /),
		ver = X(/ (?:version|versions|releases?|versiones|lanzamientos?) /) && !X(/ (?:mobile|web|free|paid|python|movil|gratis) /),
		lic = X(/ (?:licen[cs]e|licencia|gpl|mit) /),
		long = X(/ (?:how long did|how long (?:it )?took|cuanto (?:tiempo )?(?:tardo|le llevo|ha tardado|llevo)) /);
	{
		const e = c.named.length === 1 ? c.named[0] : !c.named.length && state.topic && PROJ(state.topic) && k < 8 ? state.topic : null;
		if (
			e &&
			PROJ(e) &&
			k < 12 &&
			X(/ (?:download\w*|descarg\w*|install\w*|instal\w*) /) &&
			!X(/ (?:windows|mac|iphone|ios|cv|resume|curriculum|how many|cuant\w+) /) &&
			e.id !== 'rumio'
		) {
			const g = e.demo && /github\.io|\.com|\.app/.test(e.demo) ? e.demo : e.code;
			return {
				...A(
					'git.get',
					e.priv
						? L(`Not yet: ${e.name} is private for now.`, `Todavía no: ${e.name} es privado por ahora.`)
						: e.id === 'agentglass'
							? L(
									'Yes. Linux and macOS work today, and there is an Android companion. The Windows build exists, but nobody has confirmed it on a real machine.',
									'Sí. En Linux y macOS funciona hoy, y hay app para Android. La versión de Windows existe, pero nadie la ha confirmado en una máquina de verdad.',
								)
							: e.id === 'fulla'
								? L(
										'Yes, on Android, from GitHub rather than a store. It finds its own updates after that.',
										'Sí, en Android y desde GitHub, no desde una tienda. Después encuentra sola sus actualizaciones.',
									)
								: /^(?:solfa|swapkin|rigset)$/.test(e.id)
									? L(
											`Yes, if your desk runs Omarchy: ${e.name} is a plugin for it, installed from GitHub.`,
											`Sí, si usas Omarchy: ${e.name} es un plugin suyo y se instala desde GitHub.`,
										)
									: e.demo
										? L('Nothing to install: it opens in the browser.', 'No hay nada que instalar: se abre en el navegador.')
										: L('What my notes link is the code, not an installer.', 'Lo que enlazan mis notas es el código, no un instalador.'),
					[L(`how does ${e.name} work?`, `¿cómo funciona ${e.name}?`), L('and its stack?', '¿y su stack?')],
				),
				topic: e,
				go: [e],
				...(g && !e.priv ? { gate: [L('open ', 'abrir ') + g.replace('https://', ''), g] } : {}),
			};
		}
	}
	if (ds.length > 1 && (X(/ (?:older|oldest|newer|newest|first|before|antigu[oa]|viej[oa]|nuev[oa]|reciente|primero|antes) /) || when)) {
		const o = ds.slice().sort((a, b) => (REPO[a.id][0] < REPO[b.id][0] ? -1 : 1));
		return {
			...A(
				'duo.age',
				L(`${o[0].name} came first, going by the first public commits.`, `${o[0].name} fue antes, según los primeros commits públicos.`),
				ds.map(x => L(`how does ${x.name} work?`, `¿cómo funciona ${x.name}?`)),
			),
			rows: o.map(x => [1, x.name, MOY(REPO[x.id][0])]),
			go: o.slice(0, 2),
		};
	}
	if (r && !you) {
		const n = d.name,
			nx = [L(`how does ${n} work?`, `¿cómo funciona ${n}?`), L('which project is the newest?', '¿cuál es el proyecto más nuevo?')];
		if (cm)
			return A(
				'git.n',
				r[2]
					? L(
							`${NUMF(r[2])} in ${n}'s public history, from ${MOY(r[0])} to ${MOY(r[1])}. That counts everyone who has touched it, bots included. A commit can be a week of thought or a missing comma, so read a few before you're impressed.`,
							`${NUMF(r[2])} en el historial público de ${n}, de ${MOY(r[0])} a ${MOY(r[1])}. Cuenta a todo el que lo ha tocado, bots incluidos. Un commit puede ser una semana pensando o una coma que faltaba, así que lee unos cuantos antes de impresionarte.`,
						)
					: L(`Very few in public: ${n} arrived there already finished.`, `Muy pocos en público: ${n} llegó allí ya terminado.`),
				nx,
			);
		if (last)
			return A(
				'git.last',
				L(
					`Last public commit in ${n}: ${MOY(r[1])}. My copy of the history is from December 2026, so GitHub knows better than I do.`,
					`Último commit público de ${n}: ${MOY(r[1])}. Mi copia del historial es de diciembre de 2026, así que GitHub lo sabe mejor que yo.`,
				),
				nx,
			);
		if (ver && k < 12)
			return A(
				'git.ver',
				r[3]
					? L(
							`${r[3]} was the latest when I read its history, in December 2026${r[4] > 1 ? `, after ${r[4]} tagged versions` : ''}. First public commit: ${MOY(r[0])}.`,
							`${r[3]} era la última cuando leí su historial, en diciembre de 2026${r[4] > 1 ? `, después de ${r[4]} versiones etiquetadas` : ''}. Primer commit público: ${MOY(r[0])}.`,
						)
					: L(
							`${n} has no numbered releases in its repository. It moves commit by commit.`,
							`${n} no tiene versiones numeradas en su repositorio. Avanza commit a commit.`,
						),
				nx,
			);
		if (lic)
			return A(
				'git.lic',
				r[5]
					? r[5] === 'GPL-3.0'
						? L(
								`GPL 3.0 or later. Use it, read it, change it, and if you pass your version on, it has to stay open too.`,
								`GPL 3.0 o posterior. Úsalo, léelo, cámbialo, y si repartes tu versión, tiene que seguir siendo abierta.`,
							)
						: L(
								`MIT: do what you like with ${n}, keep the notice, and don't sue.`,
								`MIT: haz lo que quieras con ${n}, conserva el aviso y no demandes a nadie.`,
							)
					: L(
							`I see no licence file in ${n}'s repository. You can read the code; for anything else, ask him.`,
							`No veo ninguna licencia en el repositorio de ${n}. El código se puede leer; para lo demás, pregúntale a él.`,
						),
				nx,
			);
		if (long)
			return A(
				'git.long',
				L(
					`I can only date the public part: the first commit in ${n} is from ${MOY(r[0])} and the last I have is from ${MOY(r[1])}. What came before that, he knows.`,
					`Solo puedo fechar la parte pública: el primer commit de ${n} es de ${MOY(r[0])} y el último que tengo, de ${MOY(r[1])}. Lo que hubo antes lo sabe él.`,
				),
				nx,
			);
		if (when && !X(/ (?:he learn|smith|trabaj\w*|work there) /))
			return A(
				'git.when',
				L(
					`The first public commit of ${n} is from ${MOY(r[0])}. The idea may be older: ideas don't leave a history.`,
					`El primer commit público de ${n} es de ${MOY(r[0])}. La idea puede ser anterior: las ideas no dejan historial.`,
				),
				nx,
			);
	}
	if (c.named.length || you || (c.refers && !cm) || X(/ (?:mean|means|what is|que es|significa) /)) return null;
	if (
		X(/ (?:newest|latest|most recent|most recently|recently|mas nuevo|mas reciente|recientemente|ultimo) /) &&
		X(/ (?:project|thing|app|tool|repo|built|made|proyecto|cosa|herramienta|hecho) /) &&
		!X(/ (?:job|trabajo|commit) /)
	)
		return {
			...A(
				'git.new',
				L(
					'Rigset, in public: December 2026. Before it came Fulla and Solfa, both in September, and agentglass in July. The private ones don’t leave dates I can quote.',
					'Rigset, en público: diciembre de 2026. Antes llegaron Fulla y Solfa, las dos en septiembre, y agentglass en julio. De los privados no tengo fechas que pueda citar.',
				),
				[L('what does Rigset do?', '¿qué hace Rigset?'), L('which one has the most commits?', '¿cuál tiene más commits?')],
			),
			go: [by.rigset],
			topic: by.rigset,
		};
	if (cm && X(/ (?:most|mas|which|cual|que proyecto) /))
		return {
			...A(
				'git.most',
				L(
					'agentglass, and it isn’t close: 3,024 in the public history since July 2026. Solfa has 329, Rumio 229 and Fulla 202. Commits measure stubbornness, not quality.',
					'agentglass, y con diferencia: 3.024 en el historial público desde julio de 2026. Solfa tiene 329, Rumio 229 y Fulla 202. Los commits miden cabezonería, no calidad.',
				),
				[L('what is agentglass?', '¿qué es agentglass?'), L('which project is the newest?', '¿cuál es el proyecto más nuevo?')],
			),
			go: [by.agentglass],
			topic: by.agentglass,
		};
	if ((cm || (X(/ github /) && X(/ (?:active|activity|activo|actividad|often|mucho) /))) && k < 12)
		return {
			...A(
				'git.act',
				L(
					'In public, plenty: agentglass alone passed 3,000 commits between July and November 2026, and Fulla went through 66 tagged versions in two months. His day job happens where I can’t see it.',
					'En público, bastante: solo agentglass pasó de 3.000 commits entre julio y noviembre de 2026, y Fulla lleva 66 versiones etiquetadas en dos meses. Su trabajo del día a día ocurre donde yo no miro.',
				),
				[L('which one has the most commits?', '¿cuál tiene más commits?'), L('which project is the newest?', '¿cuál es el proyecto más nuevo?')],
			),
			gate: [L('open ', 'abrir ') + 'github.com/SirAllap', 'https://github.com/SirAllap'],
		};
	return null;
};
