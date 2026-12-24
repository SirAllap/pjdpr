import { evidence } from '../knowledge/evidence.js';
import { by, has, near } from '../knowledge/projects.js';
import { L, list } from '../language/language.js';
import { human, months } from '../memory.js';
import { late } from '../late.js';
import { state } from '../state.js';

/* ---- things people ask about that are not one technology, and the honest answer ---- */
const FIELD = [
	[
		/ (?:payments?|payment gateways?|pagos?|pasarelas?|stripe|paypal|checkout|billing|redsys|bizum) /,
		'payments',
		'pagos',
		() =>
			L(
				'No payment gateway in my notes: no Stripe, no checkout. The closest are money problems without the card reader. Vecinal keeps track of who has paid their fees, and Fulla works out the fewest payments to settle who owes whom.',
				'En mis notas no hay pasarelas de pago: ni Stripe ni checkout. Lo más cercano son cuentas sin tarjeta de por medio. Vecinal lleva quién ha pagado su cuota, y Fulla calcula los mínimos pagos para saldar quién debe a quién.',
			),
		['vecinal', 'fulla'],
	],
	[
		/ (?:auth|oauth|oauth2|jwt|sso|authentication|authorization|autenticacion|login systems?) /,
		'authentication',
		'autenticación',
		() =>
			L(
				"My notes don't go into authentication. What they do say: in Vecinal, each community only ever sees its own data.",
				'Mis notas no entran en la autenticación. Lo que sí dicen: en Vecinal, cada comunidad solo ve sus propios datos.',
			),
		['vecinal'],
	],
	[
		/ (?:e ?-?commerce|online (?:shops?|stores?)|tiendas? (?:online|virtual(?:es)?)|shopify|woocommerce|prestashop|magento) /,
		'e-commerce',
		'e-commerce',
		() =>
			L(
				'Not professionally, as far as my notes go. Oxygen Shop is a shop page he made in class, and that is all.',
				'Profesionalmente no, hasta donde llegan mis notas. Oxygen Shop es una tienda que hizo en clase, y nada más.',
			),
		['shop'],
	],
	[
		/ (?:seo|search engine optimi[sz]ation|posicionamiento) /,
		'SEO',
		'SEO',
		() =>
			L(
				'Nothing about SEO in my notes. He has made two client sites, so he can tell you how he handled it.',
				'Nada de SEO en mis notas. Ha hecho dos webs de clientes, así que él te puede contar cómo lo llevó.',
			),
		['dietista', 'gmf'],
	],
	[
		/ (?:web ?scraping|scraping|scrapers?|crawlers?) /,
		'scraping',
		'scraping',
		() => L('No scraping in my notes.', 'No hay scraping en mis notas.'),
		[],
	],
	[
		/ (?:blockchain|web3|crypto|smart contracts?|nfts?|criptomonedas?) /,
		'blockchain',
		'blockchain',
		() => L('No blockchain anywhere in his work.', 'Nada de blockchain en su trabajo.'),
		[],
	],
	[
		/ (?:microservices?|microservicios?|distributed systems?|sistemas distribuidos) /,
		'microservices',
		'microservicios',
		() =>
			L(
				"My notes don't use that word. The nearest is Alavera: three load-balanced workers, with Redis keeping track of who is there.",
				'Mis notas no usan esa palabra. Lo más parecido es Alavera: tres procesos balanceados, con Redis llevando la cuenta de quién está.',
			),
		['alavera'],
	],
	[
		/ (?:legacy(?: code)?|refactor\w*|codigo heredado|codigo antiguo|migrations?|migraciones?) /,
		'existing code',
		'código heredado',
		() =>
			L(
				'At TRIGO he developed new features and refactored existing components, as the only developer on the product.',
				'En TRIGO desarrolló funcionalidades nuevas y refactorizó componentes que ya existían, como único desarrollador del producto.',
			),
		['trigo'],
	],
];
const skillRow = (t, q) => {
	const e = evidence(t),
		js = e.filter(d => d.type === 'job' && d.id !== 'reboot'),
		S = new Set();
	js.forEach(d => {
		for (let i = 0; i < months(d); i++) S.add(d.from[0] * 12 + d.from[1] + i);
	});
	const m = S.size,
		where = e.length ? e : late.OFF.where(t) || [];
	return where.length || has.has(t)
		? [
				1,
				t,
				(m ? L(`${human(m)} in jobs. `, `${human(m)} en trabajos. `) : '') +
					(where.length
						? where
								.slice(0, 3)
								.map(d => d.name)
								.join(', ')
						: L('part of his everyday work', 'parte de su día a día')),
			]
		: [0, t, L('not in his work', 'no aparece en su trabajo') + (near[t] ? L(`; the closest is ${near[t]}`, `; lo más cercano es ${near[t]}`) : '')];
};
export const skillsPlan = c => {
	const n = c.n,
		f = c.named.length ? null : FIELD.find(x => x[0].test(n));
	if (f && c.w.length < 16 && !/ (?:you|tu|te) (?:have|tienes|accept) /.test(n)) {
		const ds = f[4].map(i => by[i]);
		return {
			k: 'field.' + f[1],
			go: ds.slice(0, 1),
			topic: ds[0] || null,
			src: 'cv',
			step: [L('search', 'buscar'), L(f[1], f[2]), String(ds.length)],
			tell: f[3](),
			chips: ds.length > 1 ? ds : null,
			next: () => [L('what is his strongest skill?', '¿cuál es su punto fuerte?'), L('match a job offer', 'analiza una oferta')],
		};
	}
	if (c.named.length || c.w.length > 18 || / (?:why|por que|better|mejor|difference|diferencia|prefers?|prefiere|favou?rite) /.test(n)) return null;
	const sk = [...new Set([...c.tech, ...late.OFF.skills(c.text)])].filter(
		t => !(t === 'SQL' && c.tech.some(x => /SQL./.test(x) || (/SQL$/.test(x) && x !== 'SQL'))),
	);
	if (sk.length < 2) return null;
	const rows = sk.slice(0, 8).map(t => skillRow(t)),
		y = rows.filter(r => r[0]).length;
	const go = evidence(sk.find(t => evidence(t).length) || '');
	return {
		k: 'skills',
		go: go.slice(0, 1),
		terms: sk,
		topic: null,
		src: 'cv',
		step: [L('check', 'comprobar'), list(sk.slice(0, 3)), `${y}/${rows.length}`],
		tell:
			y === rows.length
				? L(rows.length === 2 ? 'Both.' : `All ${rows.length}.`, rows.length === 2 ? 'Los dos.' : `Los ${rows.length}.`)
				: y
					? L(`${y} of the ${rows.length}:`, `${y} de ${rows.length}:`)
					: L(
							rows.length === 2 ? 'Neither, and I would rather tell you now:' : 'None of them, and I would rather tell you now:',
							'Ninguna, y prefiero decírtelo ya:',
						),
		rows: rows.sort((a, b) => b[0] - a[0]),
		next: () => [
			...(sk.find(t => evidence(t).length)
				? [L(`how long with ${sk.find(t => evidence(t).length)}?`, `¿cuánto tiempo con ${sk.find(t => evidence(t).length)}?`)]
				: []),
			L('match a job offer', 'analiza una oferta'),
		],
	};
};
export const INVITE = c => {
	const n = c.n;
	if (
		!/ (?:write|draft|compose|prepare|send|escrib\w*|redact\w*|prepara\w*|envia\w*|manda\w*) /.test(n) ||
		!/ (?:e ?-?mails?|mails?|correos?|messages?|mensajes?|invitations?|invites?|invitacion|invitar\w*|letter|carta) /.test(n) ||
		/ (?:cover letter|carta de presentacion) /.test(n)
	)
		return null;
	const O =
			late.OFF.last && (/ (?:offer|oferta|this|esta|role|job|puesto|position|vacante|it|ello|eso) /.test(n) || state.offerAge < 6) && !c.tech.length
				? late.OFF.last
				: null,
		tk = O ? O.yes.slice(0, 4) : c.tech.slice(0, 4),
		ab = O || tk.length ? 1 : 0;
	const said = (/(?:\bsaying(?: that)?|\btelling him(?: that)?|\bdiciendo(?:le)?(?: que)?|\bque diga(?: que)?)\s*:?\s+(.{6,220})$/i.exec(
		c.text.trim(),
	) || [])[1]?.replace(/[.\s]+$/, '');
	if (said) {
		const me = said.replace(/^i(?=[ '’])/, 'I').replace(/^\p{Ll}/u, x => x.toUpperCase()) + '.',
			w9 = state.guestName || L('[your name]', '[tu nombre]'),
			b9 = L(
				`Hi David,\n\n${me}\n\nI found you through your portfolio.\n\n${w9}`,
				`Hola, David:\n\n${me}\n\nTe escribo después de ver tu portfolio.\n\n${w9}`,
			);
		return {
			k: 'invite',
			topic: null,
			src: 'cv',
			step: [L('write', 'escribir'), L('a draft', 'un borrador'), L('ready', 'listo')],
			tell: [L('In your words, ready to go:', 'Con tus palabras, listo para enviar:'), ...b9.split('\n\n')],
			copy: b9,
			gate: [
				L('open this draft in your mail', 'abrir este borrador en tu correo'),
				'mailto:david.pr.developer@gmail.com?subject=' +
					encodeURIComponent(L('Hello from your portfolio', 'Hola desde tu portfolio')) +
					'&body=' +
					encodeURIComponent(b9),
			],
			next: () => [L('is he available?', '¿está disponible?')],
		};
	}

	const iv = / (?:interview|entrevist\w*|call|llamada|chat|charla) /.test(n),
		who = state.guestName || L('[your name]', '[tu nombre]'),
		sub = iv ? L('Interview', 'Entrevista') : L('Hello from your portfolio', 'Hola desde tu portfolio'),
		body = iv
			? L(
					`Hi David,\n\nI've been through your portfolio and I'd like to talk. Would you have 30 minutes this week or next for an interview?\n\nThe role: [role, company]${tk.length ? `, with ${list(tk)}` : ''}\nHow: video call\n\n${who}`,
					`Hola, David:\n\nHe visto tu portfolio y me gustaría hablar contigo. ¿Tendrías 30 minutos esta semana o la que viene para una entrevista?\n\nEl puesto: [puesto, empresa]${tk.length ? `, con ${list(tk)}` : ''}\nCómo: videollamada\n\n${who}`,
				)
			: L(
					`Hi David,\n\nI've been through your portfolio and I'd like to talk about ${ab ? (tk.length ? `a role with ${list(tk)}` : 'a role') : '[what]'}.${ab ? (O && tk.length ? `\n\nYour work with ${list(tk.slice(0, 2))} is what caught my eye.` : '') + (O?.miss.length ? `\n\nIt also asks for ${list(O.miss.slice(0, 3))}. How would you approach that?` : '') + '\n\n[company, a link to the offer]' : ''}\n\n${who}`,
					`Hola, David:\n\nHe visto tu portfolio y me gustaría hablar contigo de ${ab ? (tk.length ? `un puesto con ${list(tk)}` : 'un puesto') : '[qué]'}.${ab ? (O && tk.length ? `\n\nMe ha llamado la atención tu trabajo con ${list(tk.slice(0, 2))}.` : '') + (O?.miss.length ? `\n\nTambién pide ${list(O.miss.slice(0, 3))}. ¿Cómo lo enfocarías?` : '') + '\n\n[empresa, enlace a la oferta]' : ''}\n\n${who}`,
				);
	return {
		k: 'invite',
		topic: null,
		src: 'cv',
		step: [L('write', 'escribir'), L('a draft', 'un borrador'), L('ready', 'listo')],
		tell: [
			L('Fill in the brackets and it is ready to go:', 'Rellena los corchetes y listo:'),
			...body.split('\n\n').map(s => s.replace('\n', ' · ')),
		],
		copy: body,
		gate: [
			L('open this draft in your mail', 'abrir este borrador en tu correo'),
			'mailto:david.pr.developer@gmail.com?subject=' + encodeURIComponent(sub) + '&body=' + encodeURIComponent(body),
		],
		next: () => [L('is he available?', '¿está disponible?')],
	};
};
