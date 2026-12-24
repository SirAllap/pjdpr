import { norm } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { vary } from '../memory.js';
import { wait } from '../pane/session.js';
import { BANK } from '../phrases/basics.js';
import { RANDOM_FROM } from '../phrases/random.js';
import { late } from '../late.js';
import { BOT } from '../../mascot/mascot.js';
import { calm } from '../../page/dom.js';
import { state } from '../state.js';

/* ---- questions about anything else: worked out when they can be, made up (and confessed) when they can't ---- */
export const SUMS = c => {
	const t = c.text.trim(),
		q =
			' ' +
			norm(t)
				.replace(/[^a-z0-9ñ+*/%^().,: -]/g, ' ')
				.replace(/ +/g, ' ')
				.trim() +
			' ',
		k = c.w.length,
		X = r => r.test(q);
	if (k > 18 || t.length > 140) return null;
	const A = (tell, next, o = {}) => ({
			k: 'sums',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell,
			next: () => next || [L('how many r in strawberry?', '¿cuántas erres tiene ferrocarril?'), L('who is he?', '¿quién es?')],
			...o,
		}),
		f = n => {
			const r = Math.round(n * 1e6) / 1e6;
			return r.toLocaleString(state.es ? 'es-ES' : 'en-GB', { maximumFractionDigits: 6 });
		};
	let m;
	/* letters in a word: the classic trap */
	if (
		(m =
			/(?:how many|cu[aá]nt[oa]s)\s+(?:letras?\s+|letters?\s+)?["“«']?([a-zñ]|[a-zñ]{1,2}(?:e|es|s)?|erres|eses|jotas|uves)["”»']?'?s?\s+(?:are\s+(?:there\s+)?|does\s+|hay\s+|tiene\s+|lleva\s+)?(?:in|en|has|have|tiene|lleva)?\s*(?:the word|la palabra)?\s*["“«']?([a-záéíóúüñ]{2,30})["”»']?\s*(?:have|has|got)?\s*\??$/i.exec(
				t,
			))
	) {
		let l = norm(m[1]),
			w = norm(m[2]);
		const N = {
			erres: 'r',
			eses: 's',
			jotas: 'j',
			uves: 'v',
			aes: 'a',
			enes: 'n',
			eles: 'l',
			emes: 'm',
			tes: 't',
			ces: 'c',
			des: 'd',
			pes: 'p',
			es: 'e',
			oes: 'o',
		};
		l = N[l] || (l.length > 1 && /s$/.test(l) ? l.replace(/(?:es|s)$/, '') : l);
		if (l.length === 1 && !/^(?:years?|jobs?|projects?|anos|cards?)$/.test(w)) {
			const n = [...w].filter(x => x === l).length;
			return A(
				L(
					`${n}. I count letters one by one, with a loop. No tokens were harmed.`,
					`${n}. Cuento las letras una a una, con un bucle. Ningún token ha sufrido daños.`,
				),
				[L('9.11 or 9.9, which is bigger?', '¿qué es mayor, 9.11 o 9.9?'), L('are you an AI?', '¿eres una IA?')],
			);
		}
	}
	if (
		(m =
			/(?:reverse|spell backwards?|backwards|al rev[eé]s|da(?:le)? la vuelta a)\s*(?:the word|la palabra|a)?\s*[:"“«']*\s*([\wáéíóúüñ ]{2,40})["”»']*\??$/i.exec(
				t,
			) || /^([\wáéíóúüñ]{3,30})\s+(?:backwards|al rev[eé]s|reversed)\??$/i.exec(t))
	)
		if (!/string|cadena|lista|list|function|funci/i.test(m[1]))
			return A(
				`${[...m[1].trim()].reverse().join('')}. ` +
					L(
						'Reversing a string: the interview question that has never once come up at work.',
						'Dar la vuelta a un texto: la pregunta de entrevista que no ha salido nunca en un trabajo.',
					),
			);
	if ((m = /(\d+[.,]\d+)\D{1,14}(\d+[.,]\d+)/.exec(t)))
		if (X(/ (?:bigger|larger|greater|higher|mayor|mas grande|smaller|menor) /)) {
			const p = x => parseFloat(x.replace(',', '.')),
				a = p(m[1]),
				b = p(m[2]),
				big = !X(/ (?:smaller|menor) /),
				r = a > b === big ? m[1] : m[2];
			return A(
				L(
					`As numbers, ${r}. As software versions it may be the other one, and that is how trains of thought get lost.`,
					`Como números, ${r}. Como versiones de software puede que sea el otro, y así se arman los líos.`,
				),
			);
		}
	if ((m = /(\d[\d.,]*)\s*(?:%|percent|por ciento)\s*(?:of|de|del)\s*(\d[\d.,]*)/i.exec(t))) {
		const p = x => parseFloat(x.replace(/,(?=\d{3}\b)/g, '').replace(/,/g, '.')),
			kk = /^\s*(?:k|mil)\b/i.test(t.slice(m.index + m[0].length)) ? 1000 : 1,
			r = (p(m[1]) * p(m[2]) * kk) / 100;
		if (kk > 1)
			return A(
				L(`${f(r)}. I kept the thousands, unlike some spreadsheets.`, `${f(r)}. Con los miles puestos, que hay hojas de cálculo que se los dejan.`),
			);
		return A(
			L(
				`${f(r)}. Same as ${m[2]}% of ${m[1]}, by the way, which is the only party trick percentages have.`,
				`${f(r)}. Lo mismo que el ${m[2]}% de ${m[1]}, por cierto: el único truco de magia que tienen los porcentajes.`,
			),
		);
	}
	if (
		(m =
			/(-?\d+(?:[.,]\d+)?)\s*(miles?|millas?|km|kil[oó]metros?|kilometers?|kilometres?|pounds?|lbs?|libras?|kg|kilos?|inches|inch|pulgadas?|cm|cent[ií]metros?|°?\s?c|celsius|°?\s?f|fahrenheit|feet|foot|ft|pies|m|metros?|meters?|metres?)\b.{0,12}\b(?:to|in|into|a|en)\s+(miles?|millas?|km|kil[oó]metros?|kilometers?|kilometres?|pounds?|lbs?|libras?|kg|kilos?|inches|inch|pulgadas?|cm|cent[ií]metros?|c|celsius|f|fahrenheit|feet|foot|ft|pies|m|metros?|meters?|metres?)\b/i.exec(
				t,
			))
	) {
		const u = x => {
				x = norm(x).replace(/[° ]/g, '');
				return /^mil/.test(x)
					? 'mi'
					: /^k(?:m|ilom)/.test(x)
						? 'km'
						: /^(?:pound|lb|libra)/.test(x)
							? 'lb'
							: /^k(?:g|ilo)/.test(x)
								? 'kg'
								: /^(?:inch|pulg)/.test(x)
									? 'in'
									: /^c(?:m|ent)/.test(x)
										? 'cm'
										: /^c/.test(x)
											? 'C'
											: /^(?:feet|foot|ft|pies)/.test(x)
												? 'ft'
												: /^f/.test(x)
													? 'F'
													: 'm';
			},
			a = u(m[2]),
			b = u(m[3]),
			n = parseFloat(m[1].replace(',', '.')),
			M = { mi: 1609.344, km: 1000, m: 1, cm: 0.01, in: 0.0254, ft: 0.3048 },
			G = { kg: 1, lb: 0.45359237 };
		const r =
			a === 'C' && b === 'F'
				? (n * 9) / 5 + 32
				: a === 'F' && b === 'C'
					? ((n - 32) * 5) / 9
					: M[a] && M[b]
						? (n * M[a]) / M[b]
						: G[a] && G[b]
							? (n * G[a]) / G[b]
							: null;
		if (r != null) {
			const U = { C: '°C', F: '°F' };
			return A(
				L(
					`${f(Math.round(r * 100) / 100)} ${U[b] || b}. A Mars probe was lost in 1999 over a conversion like this one, so I checked it twice.`,
					`${f(Math.round(r * 100) / 100)} ${U[b] || b}. En 1999 se perdió una sonda en Marte por una conversión de estas, así que la he mirado dos veces.`,
				),
			);
		}
	}
	if ((m = /\b(\d{1,9})\b/.exec(t)) && X(/ (?:binary|binario|hex|hexadecimal|octal|roman|romanos?) /) && !X(/ (?:he|his|sabe) /)) {
		const n = +m[1];
		if (X(/ binar/))
			return A(
				L(
					`${n.toString(2)}. There are 10 kinds of people, and you've just been told which one you are.`,
					`${n.toString(2)}. Hay 10 tipos de personas, y ya sabes de cuál eres.`,
				),
			);
		if (X(/ hex/)) return A(`0x${n.toString(16).toUpperCase()}. ` + L('Looks more serious already.', 'Ya parece más serio.'));
		if (X(/ octal /))
			return A(
				n.toString(8) + '. ' + L('Nobody has needed octal since file permissions.', 'Nadie ha necesitado octal desde los permisos de los ficheros.'),
			);
		if (n && n < 4000) {
			let r = '',
				v = n;
			for (const [a, b] of [
				[1000, 'M'],
				[900, 'CM'],
				[500, 'D'],
				[400, 'CD'],
				[100, 'C'],
				[90, 'XC'],
				[50, 'L'],
				[40, 'XL'],
				[10, 'X'],
				[9, 'IX'],
				[5, 'V'],
				[4, 'IV'],
				[1, 'I'],
			])
				while (v >= a) {
					r += b;
					v -= a;
				}
			return A(
				r +
					'. ' +
					L(
						'An empire ran on that, and they had no zero. Explains the outages.',
						'Un imperio funcionó con eso, y no tenían el cero. Así se explican las caídas.',
					),
			);
		}
	}
	if ((m = /\b(\d{1,12})\b/.exec(t)) && X(/ (?:prime|primo) /) && !X(/ (?:cousin|su|his) /)) {
		const n = +m[1];
		let d = 0;
		if (n > 1)
			for (let i = 2; i * i <= n; i++)
				if (n % i === 0) {
					d = i;
					break;
				}
		const p = n > 1 && !d;
		return A(
			p
				? L(
						`${f(n)} is prime. Divisible by one, by itself and by nobody else: the ideal colleague for a merge.`,
						`${f(n)} es primo. Divisible por uno, por sí mismo y por nadie más: el compañero ideal para un merge.`,
					)
				: L(
						n < 2 ? `${n} isn't prime, by decree of the mathematicians.` : `No: ${f(n)} = ${f(d)} × ${f(n / d)}.`,
						n < 2 ? `${n} no es primo, por decreto de los matemáticos.` : `No: ${f(n)} = ${f(d)} × ${f(n / d)}.`,
					),
		);
	}
	if (X(/ (?:random number|numero (?:aleatorio|al azar)|pick a number|dime un numero|elige un numero) /)) {
		const n = (t.match(/\d+/g) || [1, 100]).map(Number),
			a = Math.min(n[0], n[1] ?? 1),
			b = Math.max(n[0], n[1] ?? 1) || 100,
			r = a + (crypto.getRandomValues(new Uint32Array(1))[0] % (b - a + 1));
		return A(
			L(
				`${r}. From the browser's cryptographic generator, which is a lot of ceremony for a number.`,
				`${r}. Sale del generador criptográfico del navegador, que es mucha ceremonia para un número.`,
			),
			[L('another random number', 'otro número al azar')],
		);
	}
	if (X(/ (?:generate|give me|make|genera|dame|crea) (?:me )?(?:a |an |una |un )?(?:strong |secure |segura |random )*(?:password|contrasena) /)) {
		const s = 'abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789-_!',
			w = [...crypto.getRandomValues(new Uint8Array(18))].map(b => s[b % s.length]).join('');
		return A(
			L(
				'Made in your browser just now, and I forget it when you leave. A password you got from a chat still deserves a raised eyebrow.',
				'Hecha ahora mismo en tu navegador, y se me olvida cuando te vas. Aun así, una contraseña que te da un chat merece levantar una ceja.',
			),
			null,
			{
				copy: w,
				act: async R => {
					const p = document.createElement('p');
					p.className = 'doc';
					p.textContent = w;
					R.r.append(p);
				},
			},
		);
	}
	if (X(/ (?:what day is (?:it|today)|what s the date|what is the date|today s date|que dia es|que fecha es|a que dia estamos) /))
		return A(
			new Date()
				.toLocaleDateString(state.es ? 'es-ES' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
				.replace(/^./, x => x.toUpperCase()) +
				'. ' +
				(new Date().getDay() === 5
					? L('A Friday. Nobody deploys today.', 'Viernes. Hoy no se despliega.')
					: L('According to your own clock, so complain to it.', 'Según tu propio reloj, así que las quejas a él.')),
		);
	if (
		X(/ (?:until|till|to|para|hasta|faltan|falta) (?:\w+ )?(?:christmas|navidad|new year|new years|halloween|nochevieja|ano nuevo) /) &&
		X(/ (?:how|days?|long|cuanto|cuantos|dias?|falta\w*) /)
	) {
		const n = new Date(),
			y = n.getFullYear(),
			[mm, dd, N] = X(/ navidad | christmas /)
				? [11, 25, L('Christmas', 'Navidad')]
				: X(/ halloween /)
					? [9, 31, 'Halloween']
					: [0, 1, L('New Year', 'Año Nuevo')];
		let d = new Date(y, mm, dd);
		const z = new Date(y, n.getMonth(), n.getDate());
		if (d < z) d = new Date(y + 1, mm, dd);
		const r = Math.round((d - z) / 864e5);
		return A(
			r
				? L(
						`${r} ${r === 1 ? 'day' : 'days'} until ${N}. Time zones not included.`,
						`${r === 1 ? 'Falta 1 día' : `Faltan ${r} días`} para ${N}. Husos horarios no incluidos.`,
					)
				: L(`It's ${N} today. Close the laptop.`, `Hoy es ${N}. Cierra el portátil.`),
		);
	}
	if ((m = /\b(1[5-9]\d\d|2\d\d\d)\b/.exec(t)) && X(/ (?:leap|bisiesto) /)) {
		const y = +m[1],
			b = y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
		return A(
			L(
				`${b ? 'Yes' : 'No'}. ${y % 100 === 0 ? 'Centuries only count if they divide by 400, which is where the bug always is.' : 'Divisible by 4, not by 100 unless by 400: every calendar library in the world cries over that line.'}`,
				`${b ? 'Sí' : 'No'}. ${y % 100 === 0 ? 'Los siglos solo cuentan si se dividen por 400, y ahí es donde está siempre el bug.' : 'Divisible por 4, no por 100 salvo por 400: por esa línea ha llorado toda librería de fechas.'}`,
			),
		);
	}
	if (
		(m =
			/^(?:.{0,24}?(?:what(?:'s| is)|whats|cu[aá]nto (?:es|son|da)|calculate|calcula|how much is|resuelve|solve)\s+)?((?:[\d.,()\s+\-*/x×÷^]|\bpor\b|\bm[aá]s\b|\bmenos\b|\bentre\b|\btimes\b|\bplus\b|\bminus\b|\bdivided by\b|\bsquared\b|\bal cuadrado\b)+)\s*[=?]*\s*$/i.exec(
				t,
			))
	) {
		let e = m[1]
			.toLowerCase()
			.replace(/más|mas|plus/g, '+')
			.replace(/menos|minus/g, '-')
			.replace(/\bpor\b|times|×|x/g, '*')
			.replace(/entre|divided by|÷/g, '/')
			.replace(/squared|al cuadrado/g, '^2')
			.replace(/,(?=\d{3}\b)/g, '')
			.replace(/,/g, '.')
			.replace(/\s+/g, '');
		if (/\d.*[+\-*/^].*\d/.test(e) && !/^\d{1,4}[-/]\d{1,2}[-/]\d{1,4}$/.test(e) && e.length < 60) {
			let i = 0;
			const pr = () => {
					if (e[i] === '-') {
						i++;
						return -pr();
					}
					if (e[i] === '(') {
						i++;
						const v = ad();
						if (e[i++] !== ')') throw 0;
						return v;
					}
					const n = /^\d*\.?\d+/.exec(e.slice(i));
					if (!n) throw 0;
					i += n[0].length;
					return +n[0];
				},
				po = () => {
					const v = pr();
					if (e[i] === '^') {
						i++;
						return v ** po();
					}
					return v;
				},
				mu = () => {
					let v = po();
					while (e[i] === '*' || e[i] === '/') {
						const o = e[i++],
							w = po();
						v = o === '*' ? v * w : v / w;
					}
					return v;
				},
				ad = () => {
					let v = mu();
					while (e[i] === '+' || e[i] === '-') {
						const o = e[i++],
							w = mu();
						v = o === '+' ? v + w : v - w;
					}
					return v;
				};
			try {
				const v = ad();
				if (i === e.length)
					return A(
						!isFinite(v)
							? L(
									'You divided by zero. JavaScript says Infinity, mathematics says no, and my cursor says ow.',
									'Has dividido entre cero. JavaScript dice Infinity, las matemáticas dicen que no y mi cursor dice ay.',
								)
							: f(v) +
									(e.replace(/\s/g, '') === '0.1+0.2'
										? L(
												'. Ask JavaScript directly and it says 0.30000000000000004. I rounded, out of respect.',
												'. Si se lo preguntas a JavaScript, dice 0.30000000000000004. He redondeado, por respeto.',
											)
										: v === 42
											? L('. Which is also the answer to everything else.', '. Que además es la respuesta a todo lo demás.')
											: '. ' +
												vary(
													'sum',
													L(
														'A very small parser did that. Ask me something harder.',
														'Lo ha resuelto un parser pequeñito. Pregúntame algo más difícil.',
													),
													L('No model, no guess: just arithmetic.', 'Ni modelo ni adivinanzas: aritmética.'),
													L('Carried the one myself.', 'Me he llevado una.'),
												)),
					);
			} catch {}
		}
	}
	/* capitals: small table, big impression */
	if ((m = /(?:capital (?:city )?(?:of|de|del))\s+(?:the |la |el |los )?([a-záéíóúüñ ]{3,24})\??$/i.exec(t))) {
		const C = {
				spain: 'Madrid',
				espana: 'Madrid',
				france: 'Paris|París',
				francia: 'Paris|París',
				germany: 'Berlin|Berlín',
				alemania: 'Berlin|Berlín',
				italy: 'Rome|Roma',
				italia: 'Rome|Roma',
				portugal: 'Lisbon|Lisboa',
				uk: 'London|Londres',
				'united kingdom': 'London|Londres',
				england: 'London|Londres',
				'reino unido': 'London|Londres',
				inglaterra: 'London|Londres',
				ireland: 'Dublin|Dublín',
				irlanda: 'Dublin|Dublín',
				netherlands: 'Amsterdam|Ámsterdam',
				holland: 'Amsterdam|Ámsterdam',
				holanda: 'Amsterdam|Ámsterdam',
				belgium: 'Brussels|Bruselas',
				belgica: 'Brussels|Bruselas',
				switzerland: 'Bern, not Zurich|Berna, no Zúrich',
				suiza: 'Bern, not Zurich|Berna, no Zúrich',
				austria: 'Vienna|Viena',
				poland: 'Warsaw|Varsovia',
				polonia: 'Warsaw|Varsovia',
				sweden: 'Stockholm|Estocolmo',
				suecia: 'Stockholm|Estocolmo',
				norway: 'Oslo',
				noruega: 'Oslo',
				denmark: 'Copenhagen|Copenhague',
				dinamarca: 'Copenhagen|Copenhague',
				finland: 'Helsinki',
				finlandia: 'Helsinki',
				greece: 'Athens|Atenas',
				grecia: 'Athens|Atenas',
				usa: 'Washington, D.C.',
				us: 'Washington, D.C.',
				'united states': 'Washington, D.C.',
				'estados unidos': 'Washington, D.C.',
				canada: 'Ottawa, not Toronto|Ottawa, no Toronto',
				mexico: 'Mexico City|Ciudad de México',
				argentina: 'Buenos Aires',
				chile: 'Santiago',
				peru: 'Lima',
				colombia: 'Bogotá',
				brazil: 'Brasília, not Rio|Brasilia, no Río',
				brasil: 'Brasília, not Rio|Brasilia, no Río',
				uruguay: 'Montevideo',
				japan: 'Tokyo|Tokio',
				japon: 'Tokyo|Tokio',
				china: 'Beijing|Pekín',
				india: 'New Delhi|Nueva Delhi',
				australia: 'Canberra, not Sydney|Canberra, no Sídney',
				turkey: 'Ankara, not Istanbul|Ankara, no Estambul',
				turquia: 'Ankara, not Istanbul|Ankara, no Estambul',
				morocco: 'Rabat',
				marruecos: 'Rabat',
				egypt: 'Cairo|El Cairo',
				egipto: 'Cairo|El Cairo',
				andalusia: 'Seville, where David lives|Sevilla, donde vive David',
				andalucia: 'Seville, where David lives|Sevilla, donde vive David',
			},
			x = C[norm(m[1]).trim()];
		if (x) {
			const [a, b = a] = x.split('|');
			return A(
				L(a, b) + '. ' + L('It was in a small table, between two regular expressions.', 'Estaba en una tablita, entre dos expresiones regulares.'),
			);
		}
	}
	return null;
};

/* the serious ones get a serious answer */
export const GRAVE = c => {
	const q =
		' ' +
		norm(c.text)
			.replace(/[^a-z0-9ñ ]/g, ' ')
			.replace(/ +/g, ' ') +
		' ';
	if (
		/ (?:kill myself|suicid\w*|want to die|end my life|hurt myself|self harm|matarme|quitarme la vida|quiero morir\w*|hacerme dano|no quiero vivir) /.test(
			q,
		)
	)
		return {
			k: 'grave',
			keep: 1,
			topic: null,
			src: 'none',
			tell: L(
				"I'm only a cursor on a portfolio, so please don't stop at me. Talk to someone now: in Spain call 024, any hour, free. Elsewhere, findahelpline.com lists the number for your country. If you're in danger, call 112 or your local emergency number.",
				'Solo soy un cursor en un portfolio, así que no te quedes en mí. Habla con alguien ahora: en España llama al 024, a cualquier hora y gratis. Si estás en otro país, en findahelpline.com está el teléfono del tuyo. Si hay peligro, llama al 112.',
			),
			act: R => R.link('findahelpline.com', 'https://findahelpline.com'),
			next: () => [],
		};
	if (
		/ (?:symptoms?|sintomas?|diagnos\w*|medicine|medicina|medicamento|dosis|dose|pregnan\w*|embaraz\w*|cancer|chest pain|dolor de pecho|lawsuit|sue|demandar|divorc\w*|abogado|lawyer|invest\w* (?:in|my)|invertir|bitcoin|crypto|stocks?|bolsa|hipoteca|mortgage) /.test(
			q,
		) &&
		!c.named.length &&
		!c.tech.length &&
		!/ (?:he|his|david|el|su) /.test(q)
	)
		return {
			k: 'grave',
			keep: 1,
			topic: null,
			src: 'none',
			tell: L(
				"That one deserves a professional, not a cursor with a sense of humour. I'll stick to David, code and nonsense.",
				'Eso merece un profesional, no un cursor con sentido del humor. Yo me quedo con David, el código y las tonterías.',
			),
			next: () => [L('who is he?', '¿quién es?'), L('surprise me', 'sorpréndeme')],
		};
	return null;
};

/* the same words in any order, for the ones the vectors have never seen */
let rk = null;
const RKEY = s =>
		[
			...new Set(
				norm(s)
					.replace(/centre/g, 'center')
					.replace(/[^a-z0-9ñ+=#: ]/g, ' ')
					.split(/\s+/)
					.filter(
						w =>
							w &&
							(w.length > 2 || /[=+]/.test(w)) &&
							!/^(?:the|what|que|how|como|for|los|las|una?|del|por|para|and|con|does|are|you|can|please|do|is|explain|explicame|explica|dime|tell|give|dame|~|esta|este|hay)$/.test(
								w,
							),
					)
					.map(w => w.replace(/s$/, '')),
			),
		]
			.sort()
			.join(' '),
	RND = c => {
		if (c.w.length > 14 || late.aboutHim(c)) return null;
		if (!rk) {
			rk = new Map();
			for (let i = RANDOM_FROM; i < BANK.length; i++)
				for (const s of BANK[i][1].split('|')) {
					const k = RKEY(s);
					if (k && k.length > 4 && !rk.has(k)) rk.set(k, i);
				}
		}
		const i = rk.get(RKEY(c.text));
		return i == null ? null : BANK[i][0]();
	};
/* no answer exists: give it with total confidence, wait, and own up */
const TALL = [
	[
		'Good question. “{x}” runs on two threads: one does the work and the other looks after {y}. Until version 2.3 they shared a lock, which is why it froze on Tuesdays.',
		'Buena pregunta. «{x}» funciona con dos hilos: uno hace el trabajo y el otro se ocupa de {y}. Hasta la versión 2.3 compartían un lock, y por eso se colgaba los martes.',
	],
	[
		'It depends on the scale. Up to forty units, “{x}” is O(n log n). Past that you need an index on {y}, or it starts to smell of hot plastic.',
		'Depende de la escala. Hasta cuarenta unidades, «{x}» es O(n log n). A partir de ahí necesitas un índice sobre {y}, o empieza a oler a plástico caliente.',
	],
	[
		'There was a ticket about “{x}”. Opened in 2014, moved to eleven boards, and closed as “works as intended” by someone who had already left the company. “{y}” was a duplicate.',
		'Hubo un ticket sobre «{x}». Abierto en 2014, pasó por once tableros y lo cerró como «funciona según lo previsto» alguien que ya no estaba en la empresa. Lo de {y} era un duplicado.',
	],
	[
		'The usual setup is three “{x}” behind a load balancer, with a fourth one asleep in case of {y}. In production, always an odd number, so they can vote.',
		'Lo habitual son tres «{x}» detrás de un balanceador, con un cuarto dormido por si pasa algo con {y}. En producción siempre impares, para que puedan votar.',
	],
	[
		'The figures are clear: “{x}” fails seven times out of ten, and the other three it’s DNS. With {y} in the cache it goes down to six.',
		'Las cifras son claras: «{x}» falla siete de cada diez veces, y las otras tres es el DNS. Con {y} en caché baja a seis.',
	],
	[
		'The documentation covers it on page 404: “{x}” must be initialised before {y}, never after, and never with the window open.',
		'La documentación lo explica en la página 404: «{x}» se inicializa antes que {y}, nunca después, y nunca con la ventana abierta.',
	],
	[
		'Yes, but only on 64-bit. “{x}” takes eleven bytes, {y} takes the other five, and nobody at the standards committee will talk about what happened to the last one.',
		'Sí, pero solo en 64 bits. «{x}» ocupa once bytes, {y} los otros cinco, y en el comité del estándar nadie quiere hablar de lo que pasó con el último.',
	],
	[
		'They tried it in a laboratory in 1987. They put “{x}” on one side, {y} on the other, and a very tired student in the middle. The paper was accepted. The student works in marketing.',
		'Lo probaron en un laboratorio en 1987. Pusieron «{x}» a un lado, {y} al otro y un becario muy cansado en medio. El artículo se aceptó. El becario trabaja en marketing.',
	],
];
const OWNUP = [
	[
		'None of that is true. The question made no sense, so for once I was allowed to make it up. About David, never.',
		'Nada de eso es verdad. La pregunta no tenía sentido, así que por una vez podía inventármelo. Sobre David, nunca.',
	],
	[
		'I made it all up. You asked something with no answer, and I had one lying around. With David’s data I don’t do this.',
		'Me lo he inventado entero. Has preguntado algo que no tiene respuesta, y a mí me sobraba una. Con los datos de David no hago esto.',
	],
	[
		'Right, I can’t keep a straight face: invented, from the first word. Nobody could check it, and that is exactly how it starts.',
		'Vale, no aguanto la risa: inventado desde la primera palabra. No lo podía comprobar nadie, y así es exactamente como se empieza.',
	],
	[
		'That was fiction. It sounded good, didn’t it? Now you know why I only quote my notes when it’s about him.',
		'Eso era ficción. ¿A que sonaba bien? Ahora entiendes por qué, cuando va sobre él, solo cito mis notas.',
	],
];
let tallN = (Math.random() * 8) | 0;
export const ABSURD = (c, p, tail) => {
	const t = c.text.trim(),
		q =
			' ' +
			norm(t)
				.replace(/[^a-z0-9ñ ]/g, ' ')
				.replace(/ +/g, ' ')
				.trim() +
			' ',
		k = c.w.length,
		X = r => r.test(q);
	if (k < 7 && /^ (?:and|y|so|but|pero|then|entonces) /.test(q) && !/ (?:fly|dream|sue\w+|vuelan?) /.test(q)) return null;
	if (/^(?:rnd|sums|gloss|grave|git\..*)$/.test(p?.k || '') || k < 3 || k > 20 || c.named.some(d => d.type !== 'fact') || late.OFF.is(t)) return null;
	if (
		X(
			/ (?:ha|han|hecho|hizo|haria|trabaj\w+|anos|experien\w+|carrera|recent\w*|lately|ultim\w+|career|recommend|le|se le|reclutador\w*|recruiters?) /,
		) &&
		!X(/ (?:pinguin\w*|penguins?|pigeons?|palomas?|patatas?|nevera|fridge) /)
	)
		return null;
	if (
		X(
			/ (?:he|him|his|david|smith|trigo|el sabe|contrat\w*|hire|job|trabajo|cv|salary|sueldo|you|your|eres|tu|puedes|sabes|haces|page|site|web|pagina|project|projects|proyectos?|luna) /,
		)
	)
		return null;
	/* a real question about the real world: say so, and point at the shelf */
	const world = X(
			/ (?:king|queen|president|prime minister|world cup|planets?|galaxy|black hole|war|pope|rey|reina|presidente|mundial|planetas?|galaxia|agujero negro|guerra|papa|dinosaurs?|dinosaurios?) /,
		),
		bare0 = (world && !/^(?:rnd|sums|gloss|grave|tall|b9)$/.test(p?.k || '')) || (!p && !!tail) || p?.k === 'offtopic';
	{
		const m =
			/^(?:ok |y |and |so )*(?:what(?:'s| is| are| was)|whats|who(?:'s| is| was| won| invented| wrote)|when (?:was|did|is)|where (?:is|was)|qu[eé] (?:es|son|fue)|qui[eé]n (?:es|fue|gan[oó]|invent[oó]|escribi[oó])|cu[aá]ndo (?:fue|naci[oó]|es)|d[oó]nde (?:est[aá]|queda))\s+(.{2,60}?)\s*\?*$/i.exec(
				t.replace(/^[¿¡\s]+/, ''),
			);
		if (
			m &&
			bare0 &&
			!c.tech.length &&
			!X(
				/ (?:what s with|20[12]\d|happened|users?|popular|part|remote|team|fit|colou?r|color|smell|huele|this|that|it|esto|eso|time|hora|best|mejor|wrong|up) /,
			)
		) {
			const s = t
				.replace(/[¿?]/g, '')
				.replace(
					/^(?:what(?:'s| is| are| was)|whats|who(?:'s| is| was| won| invented| wrote)|when (?:was|did|is)|qu[eé] (?:es|son|fue)|qui[eé]n (?:es|fue|gan[oó]|invent[oó]|escribi[oó])|cu[aá]ndo (?:fue|naci[oó]|es)|where (?:is|was)|d[oó]nde (?:est[aá]|queda))\s+(?:an? |the |el |la |los |las |una? )?/i,
					'',
				)
				.trim();
			return {
				k: 'wiki',
				keep: 1,
				topic: undefined,
				src: 'none',
				tell: vary(
					'wiki',
					L(
						'My index has one person in it, and it isn’t about that. This one has nearly everything else:',
						'En mi índice hay una persona, y no va de eso. En este está casi todo lo demás:',
					),
					L(
						'Out of range: I know one man, his code and his dog. The people who know this are here:',
						'Fuera de rango: yo me sé a un hombre, su código y su perra. Los que saben de esto están aquí:',
					),
					L(
						'404 in my notes. I could invent it, but it’s a real question, so:',
						'404 en mis notas. Podría inventármelo, pero es una pregunta de verdad, así que:',
					),
				),
				act: R =>
					R.link(
						L(`“${s}” on Wikipedia`, `«${s}» en Wikipedia`),
						`https://${state.es ? 'es' : 'en'}.wikipedia.org/w/index.php?search=${encodeURIComponent(s)}`,
					),
				next: () => [L('do pigeons dream in YAML?', '¿las palomas sueñan en YAML?'), L('ok, who is David?', 'vale, ¿quién es David?')],
			};
		}
	}
	const say9 =
		X(/ (?:how many|cuant[oa]s) (?:\w+ ){1,3}(?:fit|caben|hay en|are (?:there )?in|it takes|hacen falta) /) ||
		X(/ (?:what colou?r|de que color|what does \w+ (?:smell|taste|sound)|a que (?:huele|sabe|suena)|what if|que pasaria si|what would happen if) /) ||
		X(
			/ (?:can|could|do|does|would|are|is|why do|why does|why are|why is|how do|how does|pueden?|podrian?|por que|como|son|suenan?|duermen?) (?:an? |the |my |el |la |los |las |un |una )?(?:\w+ )?(?:penguins?|pinguin\w*|pigeons?|palomas?|ducks?|patos?|cats?|gatos?|cows?|vacas?|fish|pez|peces|unicorns?|unicornios?|potato(?:es)?|patatas?|bananas?|platanos?|spoons?|cucharas?|fridges?|neveras?|toasters?|tostadoras?|clouds?|nubes?|shoes?|zapatos?|socks?|calcetines?|chickens?|gallinas?|pollos?|elephants?|elefantes?|dragons?|dragon(?:es)?|ghosts?|fantasmas?|aliens?|zombies?|bees?|abejas?|snails?|caracoles?|squirrels?|ardillas?|goats?|cabras?|croquetas?|tortillas?|chairs?|sillas?|lamps?|lamparas?|mondays?|lunes|tuesdays?|martes) /,
		);
	const bare = bare0,
		mad =
			X(/ (?:how many|cuant[oa]s) (?:\w+ ){1,3}(?:fit|caben|hay en|are (?:there )?in) | colou?r | de que color | smell | huele | suena | taste /) ||
			X(/ (?:yaml|json|linux|wifi|css|git|bluetooth|kernel|docker|python|javascript|usb|excel|dns|api|sql) /);
	if (
		!say9 &&
		(!bare ||
			(tail &&
				(k < 4 ||
					X(
						/ (?:arrows?|buttons?|logo|letters?|particles?|keyboard|screen|scroll|menu|cards?|flechas?|boton\w*|letras?|particulas?|teclado|pantalla|cartas?|tiene|puede|podria|trabaja\w*|sabe|usa|hace|haria|le|part|time|remote|remoto|horario|users?|usuarios?|popular|contact\w*|escrib\w*|call|llam\w*|email|correo|meeting|reunion|start|empezar|empresa|company|team|equipo|developer|code|codigo|bug|test|money|dinero|pay|paga|20[12]\d) /,
					))) ||
			X(/ (?:it|this|that|these|those|they|eso|esto|esta|este|ella|lo) /))
	)
		return null;
	if (
		!say9 &&
		!(X(/ (?:why|how|what|can|could|do|does|is|are|which|would|should|por que|como|que|cual|puede\w*|es|son|hay|cuant\w+) /) || /\?/.test(t))
	)
		return null;
	if (c.tech.length && !say9) return null;
	/* a tall tale only when the question is plainly a game. An ordinary one never gets an invented answer */
	if (
		!say9 ||
		X(
			/ (?:dog|perr[oa]|teclado|keyboard|ojos?|eyes?|pelo|hair|coche|car|casa|house|ropa|shirt|camis\w+|gafas|glasses|logo|cursor|ordenador|computer|barba|beard) /,
		)
	)
		return null;
	const ST = new Set(
			'what which who whom whose when where why how many much can could do does did would should is are was were will the a an of in on at to for from with and or if my me i we it its this that there their they them be been being have has had not no yes so than then about into over under fit fits fits need take takes que cual quien cuando donde por como cuantos cuantas cuanto cuanta puede pueden podria podrian hace hacen seria es son era fue el la los las un una unos unas de del en al a con para y o si mi me yo lo se su sus hay tiene tienen mas muy pero no caben cabe falta hacen happen happens pasaria pasa make makes get like really actually ever run runs dream dreams hate hates love loves like likes eat eats fly swim sleep sleeps want wants know think feel feels work works use uses sing wear wears soñar sueñan suenan sueñan duermen comen vuelan nadan odian aman quieren saben usan llevan cantan hablan does colour color smell taste sound huele sabe suena exactly deja'.split(
				' ',
			),
		),
		w = t
			.replace(/['’](?:s|re|ll|d|t|ve)\b/g, ' ')
			.replace(/[¿?¡!.,;:"“”«»()]/g, ' ')
			.split(/\s+/)
			.filter(x => x && !ST.has(norm(x)) && norm(x).length > 2)
			.sort((a, b) => /(?:ed|ing|ando|iendo)$/.test(b) - /(?:ed|ing|ando|iendo)$/.test(a)),
		x = (w.at(-1) || w[0] || L('that', 'eso')).toLowerCase(),
		y = (w.length > 1 ? w.at(-2) : L('the fridge', 'la nevera')).toLowerCase();
	if (!w.length) return null;
	const s = TALL[tallN++ % TALL.length],
		o = OWNUP[tallN % OWNUP.length],
		put = z =>
			z
				.replaceAll('{x}', x)
				.replaceAll('{y}', y)
				.replaceAll('{Y}', y[0].toUpperCase() + y.slice(1));
	return {
		k: 'tall',
		keep: 1,
		topic: undefined,
		src: 'none',
		tell: put(L(s[0], s[1])),
		act: async R => {
			if (!calm.matches) {
				await wait(2600);
				BOT.wince();
			}
			R.tell(
				say9 && mad
					? L(o[0], o[1])
					: L(
							"I made that up. The real answer isn't in my notes: they cover one person, and this isn't him. Better to say so before you quote me.",
							'Me lo he inventado. La respuesta de verdad no está en mis notas: van sobre una persona, y no es esta. Mejor decírtelo antes de que me cites.',
						),
			);
		},
		next: () => [L('do pigeons dream in YAML?', '¿las palomas sueñan en YAML?'), L('ok, who is David?', 'vale, ¿quién es David?')],
	};
};

export { RND };
