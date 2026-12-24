import { PATH, duty, more } from './knowledge/duties.js';
import { OFFER, evidence } from './knowledge/evidence.js';
import { KB, by, near, norm, projects, syn } from './knowledge/projects.js';
import { STOP, index, known, search, vocab } from './knowledge/search.js';
import { KNOWN } from './language/known-words.js';
import { L, lang, list, say, span } from './language/language.js';
import { embed, lex } from './meaning/vectors.js';
import { follow, tick1, vary } from './memory.js';
import { OFF } from './offer.js';
import { begin, close, open, touch } from './pane/answer.js';
import { clear, fly, point } from './pane/pointer.js';
import { dim, light, pane, q, stat, stop, wait } from './pane/session.js';
import { busy, tuck, wake } from './pane/thinking.js';
import { read1 } from './plans/decide.js';
import { ABSURD } from './talk/anything-else.js';
import { GEN, multi } from './talk/context.js';
import { DRAFT } from './talk/drafts.js';
import { THANKS } from './talk/job-specs.js';
import { PAGE_LANGUAGE } from './talk/page-language.js';
import { VISIT, visitChips } from './talk/guided-visit.js';
import { REQUEST } from './talk/requests.js';
import { HALF, WHOLE } from './talk/pairs.js';
import { plainSense } from './talk/plain-sense.js';
import { DEJA, HOPS, hop } from './talk/repeats.js';
import { SHORT } from './talk/short-replies.js';
import { SMALL_TALK } from './talk/small-talk.js';
import { SOFA } from './talk/sofa.js';
import { UNIQ, splitQuestions, think } from './think.js';
import { late } from './late.js';
import { BOT } from '../mascot/mascot.js';
import { $, $$, calm } from '../page/dom.js';
import { state } from './state.js';

export async function ask(text, shown) {
	if (!shown && /^\s*(?:use the example|usa el ejemplo)\W*$/i.test(text)) {
		lang(text);
		OFF.wait(true);
		return ask(OFFER);
	}
	if (!shown) HOPS.clear();
	HOPS.add(hop(text));
	pane.classList.remove('tour', 'visit');
	text = text.trim();
	if (!text) return;
	const fresh = shown == null,
		wasAt = scrollY;
	const id = ++state.run,
		t0 = performance.now(),
		offer = OFF.is(text) || OFF.force;
	OFF.force = false;
	if (!(offer && OFF.on)) lang(text);
	OFF.wait(false);
	BOT.hint('');
	if (offer) shown ||= OFF.label(text);
	open();
	dim();
	BOT.free();
	state.driving = false;
	stop.hidden = false;
	busy(true);
	stat.textContent = '';
	const R = begin(shown || (text.length > 150 ? text.slice(0, 140) + '…' : text)),
		S = (v, a, w) => R.step(id, v, a, w);
	for (const k of ['tell', 'points', 'rows', 'chips', 'pic', 'acts', 'copy', 'gate', 'link']) {
		const f = R[k];
		R[k] = (...x) => {
			wake();
			return f(...x);
		};
	}
	let onVisit = false;
	const fin = (...n) => {
		busy(false);
		state.driving = false;
		stop.hidden = true;
		if (typeof onVisit === 'string' || stat.textContent !== L('waiting for you', 'esperándote')) {
			const s = (performance.now() - t0) / 1000;
			stat.textContent = typeof onVisit === 'string' ? onVisit : s < 0.1 ? L('done', 'hecho') : L('done in ', 'hecho en ') + s.toFixed(1) + ' s';
		}
		open();
		{
			const nq = x =>
					norm(x)
						.replace(/[^a-z0-9ñ ]/g, '')
						.trim(),
				me = nq(text);
			n = visitChips(onVisit, n).filter(x => x && (onVisit || nq(x) !== me) && !/is he available|está disponible/.test(x));
		}
		n = [...new Set(n.filter(Boolean))].slice(0, 3);
		state.lastNext = n;
		if (Math.abs(scrollY - wasAt) > 200) state.cameFrom = wasAt;
		R.end(n);
		clear();
		setTimeout(() => id === state.run && BOT.free(), 1200);
	};
	const visit = async (ds, terms) => {
		light(ds.map(d => d.id));
		for (const d of ds) {
			if (innerWidth < 1000) tuck();
			await S(L('read', 'leer'), d.name, async () => {
				if (d.type === 'project') await fly(d.id);
				if (id === state.run) await point(d, id, terms);
			});
		}
	};
	try {
		if (offer) {
			state.lastQ = text;
			state.offerAge = 0;
			state.topic = null;
			await OFF.run(text, { S, visit, R, fin });
			return;
		}
		{
			const p = WORDS();
			if (p) {
				stat.textContent = L('reading the notes…', 'leyendo las notas…');
				await p;
				if (id !== state.run) throw 0;
				stat.textContent = '';
			}
		}
		if (fresh && !calm.matches) {
			await wait(560);
			if (id !== state.run) throw 0;
		}
		let rest = [],
			c = read1(text);
		const long = c.w.length > 22 && c.tech.length > 2;
		const render = async p => {
			if (p.step) await S(p.step[0], p.step[1], () => p.step[2]);
			if (p.trick) BOT.trick(p.trick);
			if (p.go?.length) await visit(p.go.slice(0, innerWidth < 861 && !p.both ? 1 : 2), p.terms);
			if (p.layer != null) dispatchEvent(new CustomEvent('set-layer', { detail: p.layer }));
			const say1 = UNIQ([p.tell || []].flat().filter(Boolean));
			if (say1[0] && say1[0] === state.lastSay && say1[0].length > 150 && !/ (?:again|repeat|repite|repit\w+|otra vez) /.test(c.n)) {
				say1.splice(
					0,
					say1.length,
					L('Same answer as a moment ago: ', 'Lo mismo que hace un momento: ') +
						(x =>
							x[0].toLowerCase() === x[0] || /^(?:[A-Z][a-z]+\.ai|David|TRIGO|OXYGEN|Django|Smith|Python|GitHub|Kotlin|I\b)/.test(x)
								? x
								: x[0].toLowerCase() + x.slice(1))((q => (q[0].length < 45 && q[1] ? q[0] + ' ' + q[1] : q[0]))(say1[0].split(/(?<=[.!?]) /))),
				);
				p.rows = p.points = p.end = null;
			}
			say1.forEach(R.tell);
			if (say1[0]) state.lastSay = say1[0];
			if (p.points) R.points(p.points);
			if (p.rows) R.rows(p.rows);
			if (p.end) R.tell(p.end);
			if (p.chips) {
				R.chips(p.chips);
				state.list = { of: p.chips, at: -1, run: state.run };
				light(p.chips.map(d => d.id));
			}
			if (p.act) await p.act(R);
			if (p.copy) R.copy(p.copy);
			if (p.gate) R.gate(...p.gate);
			if (p.topic !== undefined) state.topic = p.topic;
			state.lastSrc = p.src || 'cv';
		};
		const quickTour = async () => {
			const T = [
				[by.smith, L('His job: full-stack at Smith.ai', 'Su trabajo: full-stack en Smith.ai')],
				[by.agentglass, L('His tool: every agent, one window', 'Su herramienta: todos los agentes juntos')],
				[by.alavera, L('His game, played live', 'Su juego, en directo')],
				[by.about, L("That's David, with Luna", 'Ese es David, con Luna')],
			];
			wake();
			close();
			for (const [k, [d, t]] of T.entries()) {
				$$('.lit').forEach(e => e.classList.remove('lit'));
				light([d.id]);
				if (d.type === 'project') await fly(d.id);
				if (id !== state.run) throw 0;
				await point(d, id);
				if (id !== state.run) throw 0;
				pane.classList.add('tour');
				if (d === by.about) {
					BOT.hold($('#about figure'));
					setTimeout(() => BOT.react('luna', 1), calm.matches ? 0 : 760);
				} else if (d.type === 'project') setTimeout(() => BOT.react(d.id, 1), 200);
				stat.textContent = `${k + 1}/${T.length}  ${t}`;
				await wait(calm.matches ? 2200 : 3200);
				if (id !== state.run) throw 0;
			}
			pane.classList.remove('tour');
			R.tell(L('Those are the four places to start:', 'Esos son los cuatro sitios por donde empezar:'));
			R.chips(T.map(x => x[0]));
			return fin(
				L('why should I hire him?', '¿por qué contratarle?'),
				L('match a job offer', 'analiza una oferta'),
				L('how do I contact him?', '¿cómo le contacto?'),
			);
		};
		if (!long) {
			const bare = text
				.replace(/\?\s+(?:we'?re|we are|we)\s+(?:on|using|use|running on)\s+/i, ' and ')
				.replace(
					/^[¡¿\s]*((?:ok |okay |vale |bueno |oye |pues )*(?:pues|bueno|oye|mira|anda|venga|sorry|perdona|perdon|lo siento|thanks|gracias|nice|cool|great|genial|hmm+|haha|lol)|hi|hola|hello|hey|buenas|ok|okay|vale|so|well|bueno|entonces|oye|please|por favor)[\s,!.]+(there|agent|agente|bot)?[\s,!.]*(?=\S+\s+\S)/i,
					'',
				)
				.replace(
					/^[¿\s]*(can|could) you (please )?(tell|explain to) me (?=\S+ \S)|^[¿\s]*(me )?(puedes|podr[ií]as) (decirme|contarme|explicarme) (?=\S+ \S)|^(i want|i'd like|i would like|quiero|quisiera|me gustar[ií]a) (to know|saber) (?=\S+ \S)|^do you know (?=(if|what|why|where|how|when|who)\b)|^[¿\s]*sabes (?=(si|qu[eé]|d[oó]nde|c[oó]mo|cu[aá]ndo)\b)/i,
					'',
				);
			if (bare !== text) c = read1(bare);
			const ASKS =
					/^(?:and |but |so |ok |y |pero |entonces |also )?(?:what|why|how|where|when|who|which|is|are|was|does|do|did|can|could|would|will|should|has|have|any|tell|show|open|compare|qu[eé]|por qu[eé]|c[oó]mo|d[oó]nde|cu[aá]\w+|qui[eé]n\w*|es|est[aá]|tiene|sabe|ha|puede|habla|trabaja|dime|abre|ens[eé]\w+|cu[eé]ntame|h[aá]blame|compara)\b/i,
				parts = (p0 => {
					const p = p0.flatMap(s => {
						const u = s.split(/,\s+(?:and |y |e |also )?/).map(x => x.trim());
						return u.length > 1 && u.length < 5 && u.every(x => ASKS.test(x) && x.split(' ').length > 1) ? u : [s];
					});
					if (p.length === 2 && /(?:gana|cobra|sueldo|salario|salary|earn|paid)/i.test(p[1])) return p;
					if (p.length < 2 || multi(read1(bare))) return [bare];
					const q = p.filter(s => ASKS.test(s));
					if (q.length > 1) return q;
					const rest = p
						.filter(s => !q.includes(s))
						.join(' ')
						.split(' ').length;
					return q.length &&
						(rest < 5 ||
							(bare.includes('?') &&
								/^[^?]*\?\s+\S/.test(bare) &&
								ASKS.test(bare.replace(/^[¿¡\s]+/, '')) &&
								/\?\s+(?:necesit|busc|we need|i need|we are|we re|es para|it s for|its for|somos|estamos)/i.test(bare.replace(/'/g, ' '))))
						? q
						: [bare];
				})(splitQuestions(bare)).slice(0, 4),
				keep = state.topic;
			let plans = [];
			{
				const p0 = VISIT(c, text) || REQUEST(c, text),
					p1 = p0 || DRAFT(c, text) || PAGE_LANGUAGE(text) || SMALL_TALK(c, text) || SOFA(c, text),
					p = p1 || SHORT(c, text) || WHOLE(c) || THANKS(text);
				if (p0?.quick) {
					state.visit = null;
					return quickTour();
				}
				if (p0) plans = [p0];
				else if (p) plans = plainSense(c, text, [p], p1 ? 'sure' : 'rule');
			}
			if (!plans.length && parts.length > 1 && !(c.named.length > 1 && / (compare|compara|vs|versus) /.test(c.n))) {
				for (const p of parts) {
					let x = think(read1(p));
					for (let h = 0; h < 4 && x?.again && x.force == null; h++) x = think(read1(x.again));
					if (!x || x.again) x = HALF(read1(p)) || x;
					plans.push(x);
					state.lastQ = p;
					if (x?.topic !== undefined) state.topic = x.topic;
				}
				if (plans.filter(p => p && !p.again).length && plans.some(p => !p)) {
					rest = parts.filter((_, i) => !plans[i]).map(s => (state.es && !/^¿/.test(s) ? '¿' + s + '?' : s + '?'));
					plans = plans.filter(Boolean);
				}
				if (plans.some(p => !p || p.again)) {
					state.topic = keep;
					rest = parts.slice(1).map(s => (state.es && !/^¿/.test(s) ? '¿' + s + '?' : s + '?'));
					plans = [];
					c = read1(parts[0]);
				}
			}
			if (parts.length === 1 && parts[0] !== bare && !plans.length) c = read1(parts[0]);
			if (!plans.length) {
				const p = think(c);
				plans = plainSense(c, text, p ? [p] : [], 'think');
			}
			if (plans[0]?.offer) {
				R.r.remove();
				state.run--;
				OFF.wait(true);
				OFF.force = true;
				return ask(plans[0].offer, shown || text);
			}
			if (plans[0]?.again) {
				const p = plans[0];
				state.run--;
				R.r.remove();
				if (p.force != null) state.forced = p.force;
				await ask(p.again, shown || text);
				return;
			}
			{
				const seen = new Set();
				plans = plans.filter(p => {
					const k = [p.k && !/^(name|multi)/.test(p.k) ? p.k + (p.topic?.id || '') : '', [p.tell || ''].flat()[0]].join('|');
					const g = p.gate && p.gate[1],
						tt = 't:' + [p.tell || ''].flat().join(' ');
					if (tt.length > 30) {
						if (seen.has(tt)) return false;
						seen.add(tt);
					}
					if (
						plans.length > 1 &&
						/^(?:My notes don['’]t say, and I won['’]t guess|Mis notas no lo dicen y no voy a adivinar)/.test([p.tell || ''].flat()[0])
					)
						return false;
					if (seen.has(k) || (g && seen.has(g))) return false;
					seen.add(k);
					g && seen.add(g);
					return true;
				});
			}
			if (plans.length) {
				plans = DEJA(plans, text);
				state.lastQ = text;
				if (c.changed.length) await S(L('correct', 'corregir'), c.changed.map(x => x.join(' → ')).join(', '));
				pane.classList.toggle('visit', !!plans[0].compact);
				for (const p of plans) await render(p);
				onVisit = plans.at(-1).visit;
				fin(...rest, ...(plans.at(-1).next?.() || []));
				{
					const p = plans[0],
						s = [p.tell || ''].flat().join(' ');
					if (innerWidth > 860 && plans.length === 1 && p.go?.length && s.length < 64 && !p.rows && !p.points && !p.gate && !p.chips)
						setTimeout(() => id === state.run && close(), calm.matches ? 0 : 1900);
				}
				if (plans[0].close) setTimeout(close, calm.matches ? 0 : 900);
				return;
			}
			state.lastQ = text;
		}
		const raw = c.raw,
			fixed = c.w,
			n = c.n,
			ws = [...new Set(fixed.map(w => syn.get(w) || w).filter(w => !STOP.has(w) && (!KNOWN.has(w) || vocab.has(w) || index.some(m => m.has(w)))))],
			changed = c.changed,
			tech = c.tech,
			named = c.named,
			refers = c.refers;
		state.lastSrc = 'cv';
		if (rest.length) {
			const f0 = R.end;
			R.end = x => f0([...rest, ...x].slice(0, 3));
		}
		if (changed.length) await S(L('correct', 'corregir'), changed.map(x => x.join(' → ')).join(', '));

		if (
			/ (are you|eres|llm|gpt|chatgpt|como funcionas|how do you work) /.test(n) &&
			!/ he /.test(n) &&
			/ (you|eres|funcionas|llm|gpt|chatgpt) /.test(n)
		) {
			await S(L('inspect', 'inspeccionar'), 'self', () => `${KB.length} docs`);
			R.tell(
				L(
					`There's no language model behind me. I'm a search index over ${KB.length} notes about David, plus rules, running in your browser. That's why I'm quick, and why I say so when I don't know.`,
					`No hay ningún modelo de lenguaje detrás. Soy un buscador sobre ${KB.length} notas de David, más unas reglas, dentro de tu navegador. Por eso voy rápido, y por eso te digo cuando no sé algo.`,
				),
			);
			return fin(L('give me the tour', 'hazme un tour'), L('match a job offer', 'analiza una oferta'));
		}
		if (/ (check|analiza|comprueba|match|encaja|fit) .*(offer|oferta|job|puesto|description) /.test(n) && raw.length < 14) {
			R.tell(
				L(
					"Paste the text of the offer below and I'll go through what it asks for. Here's an example to try.",
					'Pega abajo el texto de la oferta y repaso lo que pide. Prueba con un ejemplo.',
				),
			);
			OFF.wait(true);
			BOT.hint(L('paste the offer here', 'pega aquí la oferta'));
			fin(L('use the example', 'usa el ejemplo'));
			if (!touch.matches) q.focus({ preventScroll: true });
			return;
		}
		if (/ (use the example|usa el ejemplo) /.test(n)) {
			state.run--;
			R.r.remove();
			const keep = state.es;
			await ask(OFFER);
			state.es = keep;
			return;
		}
		if (/ (cv|resume|curriculum) /.test(n)) {
			await S(L('open', 'abrir'), 'cv.pdf');
			R.tell(
				L(
					'Two pages, as a PDF. I opened it for you: save it from there, with light pages for printing or dark ones for the screen.',
					'Dos páginas, en PDF. Te lo he abierto: guárdalo desde ahí, con páginas claras para imprimir u oscuras para pantalla.',
				),
			);
			setTimeout(() => window.CVV?.open(), calm.matches ? 0 : 900);
			return fin(L('his job at Smith', 'su trabajo en Smith'), L('how do I contact him?', '¿cómo le contacto?'));
		}
		if (
			/ (contact|contacto|contactar|email|mail|correo|hire|hiring|contratar|contratarle|reach|available|disponible|linkedin) /.test(n) ||
			/contacto/.test(n)
		) {
			await visit([{ name: L('contact', 'contacto'), sel: '#hola', type: 'fact', id: '' }]);
			R.tell(L('Email is best. I can open a draft for you.', 'Lo mejor es el correo. Puedo abrirte un borrador.'));
			R.gate(
				'david.pr.developer@gmail.com',
				'mailto:david.pr.developer@gmail.com?subject=' + encodeURIComponent(L('Hello from your portfolio', 'Hola desde tu portfolio')),
			);
			return fin(L('open the cv', 'abre el cv'));
		}
		if (/ (salary|sueldo|salario|cobra|age|edad|married|casado|address|direccion) /.test(n)) {
			await S(L('search', 'buscar'), L('his notes', 'sus notas'), () => '0');
			R.tell(
				L(
					"That's not in my notes, so I won't guess. Best to ask him.",
					'Eso no está en mis notas y no me lo voy a inventar. Mejor pregúntaselo a él.',
				),
			);
			return fin(L('how do I contact him?', '¿cómo le contacto?'));
		}
		if (named.length > 1 && / (vs|versus|compare|compara|comparar|comparame|against|contra|difference|diferencia|between|entre|or|o) /.test(n)) {
			const [a, b] = named,
				both = a.stack.filter(t => b.stack.includes(t));
			await visit([a, b], both);
			R.rows([
				[1, a.name, say(a)],
				[1, b.name, say(b)],
			]);
			R.tell(
				both.length === 1 && /^(?:Linux|Git)$/.test(both[0])
					? L(`Little in common beyond ${both[0]}.`, `Poco en común, más allá de ${both[0]}.`)
					: both.length
						? L(`They share ${list(both)}.`, `Comparten ${list(both)}.`)
						: L('No stack in common.', 'No comparten tecnología.'),
			);
			state.topic = a;
			return fin(
				...(a.type === 'job'
					? [L('longest job?', '¿el trabajo más largo?'), L('any gaps?', '¿hay parones?')]
					: [L(`why did he build ${a.name}?`, `¿por qué hizo ${a.name}?`), L(`how does ${b.name} work?`, `¿cómo funciona ${b.name}?`)]),
			);
		}
		if (state.topic && PATH.includes(state.topic.id) && !named.length && / (before|antes|after|despues|previous|anterior) /.test(n)) {
			const i = PATH.indexOf(state.topic.id) + (/ (after|despues) /.test(n) ? -1 : 1),
				d = by[PATH[i]];
			if (d) {
				state.topic = d;
				await visit([d]);
				duty(R, d);
				return fin(...more(d));
			}
			R.tell(
				i < 0
					? L('Smith.ai is where he is now.', 'Smith.ai es donde está ahora.')
					: L('That is as far back as my notes go.', 'Mis notas no llegan más atrás.'),
			);
			return fin(L('his job now', 'su trabajo actual'));
		}
		const yr = n.match(/ (20[12]\d) /);
		if (yr) {
			const y = +yr[1],
				now = new Date().getFullYear(),
				js = KB.filter(d => d.from && d.from[0] <= y && (d.to ? d.to[0] : now) >= y);
			await S(L('filter', 'filtrar'), L('timeline', 'cronología') + ' ' + y, () => `${js.length}`);
			if (!js.length || y > now) {
				R.tell(L(`I have nothing for ${y}. The timeline starts in 2021.`, `No tengo nada de ${y}. La cronología empieza en 2021.`));
				return fin(L('his job now', 'su trabajo actual'));
			}
			await visit(js.slice(0, 3));
			js.forEach(d => R.tell(say(d)));
			return fin(L(`and in ${y === now ? y - 1 : y + 1}?`, `¿y en ${y === now ? y - 1 : y + 1}?`));
		}
		if (/ (how long|cuanto tiempo|cuanto lleva|cuanto en|years of|anos de|how many years|cuantos anos) /.test(n)) {
			const j =
				named.find(d => d.from) ||
				(state.topic?.from && / (there|alli|ahi) /.test(n) ? state.topic : null) ||
				((/ (job|trabajo|trabajando) /.test(n) && !/ (experience|experiencia) /.test(n)) || / smith /.test(n) ? by.smith : null);
			if (j) {
				await S(L('calculate', 'calcular'), j.name, () => span(j));
				await visit([j]);
				R.tell(
					L(`${span(j)} at ${j.name}${j.to ? '' : ', and counting'}.`, `${span(j)} en ${j.name}${j.to ? '' : ', y sumando'}.`) +
						(j.from[1] ? '' : L(' Give or take: I only have the years.', ' Más o menos: solo tengo los años.')),
				);
				state.topic = j;
			} else {
				const c = new Date().getFullYear() - 2021;
				await S(L('calculate', 'calcular'), '2021 → ' + new Date().getFullYear());
				await visit([by.smith]);
				R.tell(
					L(
						`He has been coding since 2021, about ${c} years, and in developer jobs since 2023.`,
						`Programa desde 2021, unos ${c} años, y trabaja como desarrollador desde 2023.`,
					),
				);
			}
			return fin(L('what was he doing in 2023?', '¿qué hacía en 2023?'));
		}
		if (
			/ (how many|cuantos|cuantas) /.test(n) &&
			/ (projects?|proyectos?|apps?|tools?|herramientas?|plugins?|things?|cosas|repos?|repositories|sites?|webs?) /.test(n)
		) {
			await S(L('count', 'contar'), 'work/*', () => `${projects.length}`);
			light(projects.map(d => d.id));
			R.tell(
				L(
					`${projects.length} main projects in the row under the logo. Below them: smaller tools, two client sites and, kept apart, his class projects.`,
					`${projects.length} proyectos principales en la fila bajo el logo. Debajo: herramientas pequeñas, dos webs de clientes y, aparte, sus proyectos de clase.`,
				),
			);
			return fin(L('which one is best?', '¿cuál es el mejor?'), L('surprise me', 'sorpréndeme'));
		}
		let subject = named[0] || (refers ? state.topic : null);
		if (subject && / (open|abre|abrir|demo|code|codigo|source|repo|github|link|enlace) /.test(n)) {
			state.topic = subject;
			const wantCode = / (code|codigo|source|repo|github) /.test(n),
				u = wantCode ? subject.code : subject.demo || subject.code;
			await visit([subject]);
			if (!u)
				R.tell(
					subject.priv
						? L(`${subject.name} is private for now, so there is no link to open.`, `${subject.name} es privado por ahora, no hay enlace que abrir.`)
						: L("I don't have a link for that one.", 'No tengo enlace de ese.'),
				);
			else R.gate(L('open ', 'abrir ') + u.replace('https://', ''), u);
			return fin(L('and its stack?', '¿y su stack?'), L('something similar', 'algo parecido'));
		}
		if (named.length && named[0].type !== 'job' && / (something like|algo como|parecido a|similar to) /.test(n)) state.topic = named[0];
		if (state.topic && / (something like|algo como|similar|parecido|parecida|like it|related) /.test(n)) {
			const o = KB.filter(d => d !== state.topic && (d.type === 'project' || d.type === 'tool'))
					.map(d => ({
						d,
						s:
							d.stack.filter(t => state.topic.stack.includes(t)).length +
							d.words.split(' ').filter(w => state.topic.words.split(' ').includes(w)).length,
					}))
					.sort((a, b) => b.s - a.s)[0].d,
				old = state.topic;
			await S(L('rank', 'ordenar'), L('closest to ', 'cercanos a ') + old.name, () => o.name);
			await visit([o]);
			R.tell(say(o));
			state.topic = o;
			return fin(L(`compare ${old.name} and ${o.name}`, `compara ${old.name} y ${o.name}`));
		}
		if (
			(subject &&
				/ (stack|tech|technology|technologies|tecnologia|tecnologias|used|use|usaba|usa|usan|uses|made with|hecho con|lenguaje|language) /.test(n)) ||
			(state.topic && / stack /.test(n) && !named.length && /^(y |and |its |su )/.test(norm(text).replace(/[¿?]/g, '') + ' '))
		) {
			subject = subject || state.topic;
			await visit([subject], subject.stack);
			R.tell(
				subject.id === 'smith'
					? L("My notes don't list the stack at Smith.ai. Best to ask him.", 'Mis notas no incluyen el stack de Smith.ai. Mejor pregúntaselo a él.')
					: subject.stack.length
						? `${subject.name}: ${list(subject.stack)}.`
						: L('No stack listed for that one.', 'No tengo su stack.'),
			);
			state.topic = subject;
			return fin(
				...(subject.stack[0] ? [L(`where else does he use ${subject.stack[0]}?`, `¿dónde más usa ${subject.stack[0]}?`)] : []),
				L('something similar', 'algo parecido'),
			);
		}
		if (named.length && named[0].type === 'job') {
			const d = named[0];
			state.topic = d;
			await visit([d]);
			duty(R, d);
			return fin(...more(d));
		}
		if (named.length) {
			const d = named[0];
			state.topic = d;
			await S(L('find', 'buscar'), d.name, () => '1');
			await visit([d]);
			R.tell(say(d));
			return fin(
				...(d.code || d.demo ? [L(`open ${d.name}`, `abre ${d.name}`)] : []),
				L('and its stack?', '¿y su stack?'),
				L('something similar', 'algo parecido'),
			);
		}
		if (tech.length) {
			const miss = tech.filter(t => !evidence(t).length),
				t = tech.find(t => evidence(t).length) || tech[0],
				ev = evidence(t);
			await S(L('search', 'buscar'), tech.join(', '), () => `${KB.filter(d => d.type !== 'fact' && tech.some(t => d.stack.includes(t))).length}`);
			if (!ev.length) {
				const a = near[t] && evidence(near[t]);
				if (a?.length) {
					await visit(a.slice(0, 1), [near[t]]);
					R.tell(
						L(
							`I find no ${list(tech)} in his work. The closest is ${near[t]}, in ${list(a.slice(0, 3).map(d => d.name))}.`,
							`No encuentro ${list(tech)} en su trabajo. Lo más cercano es ${near[t]}, en ${list(a.slice(0, 3).map(d => d.name))}.`,
						),
					);
					return fin(L(`where does he use ${near[t]}?`, `¿dónde usa ${near[t]}?`));
				}
				await visit([by.about], [t]);
				R.tell(
					L(
						by.about.stack?.includes(t)
							? `${t} is one of the skills he lists, but I have no project tagged with it.`
							: `I find no ${list(tech)} in his work, and better you hear it now than in the interview.`,
						by.about.stack?.includes(t)
							? `${t} está entre sus habilidades, pero no tengo un proyecto etiquetado con eso.`
							: `No encuentro ${list(tech)} en su trabajo, y mejor que lo sepas ahora que en la entrevista.`,
					),
				);
				return fin(L('his job now', 'su trabajo actual'));
			}
			const found = tech.filter(x => !miss.includes(x)),
				both = ev.filter(d => found.every(x => d.stack.includes(x))),
				use = both.length ? both : ev;
			await visit(use.slice(0, 3), tech);
			light(use.map(d => d.id));
			state.topic = use[0];
			{
				const w = both.length ? found : [t],
					p = w.length > 1;
				const y = /^ (?:where|which|what|donde|que|en que) /.test(n) ? '' : L('Yes. ', 'Sí. '),
					nm = list(use.slice(0, 3).map(d => d.name)),
					k = use.length - 3;
				R.tell(
					y +
						(k > 0
							? L(
									`You'll find ${list(w)}${p ? ' together' : ''} in ${use.length} of his jobs and projects, starting with ${nm}.`,
									`Verás ${list(w)}${p ? ' juntos' : ''} en ${use.length} de sus trabajos y proyectos, empezando por ${nm}.`,
								)
							: L(`He has used ${p ? 'them together' : list(w)} in ${nm}.`, `${p ? 'Los ha usado juntos' : 'Ha usado ' + list(w)} en ${nm}.`)) +
						(miss.length ? L(` I find no ${list(miss)}.`, ` No encuentro ${list(miss)}.`) : ''),
				);
			}
			R.chips(use);
			return fin(
				L(`how long with ${t}?`, `¿cuánto tiempo con ${t}?`),
				...(use.length > 1 ? [L(`compare ${use[0].name} and ${use[1].name}`, `compara ${use[0].name} y ${use[1].name}`)] : []),
				L('match a job offer', 'analiza una oferta'),
			);
		}
		if (/ (best|mejor|impressive|favorite|favorito|recommend|recomiendas|proud|first|empiezo|start) /.test(n)) {
			await S(L('rank', 'ordenar'), L('his own order', 'su propio orden'), () => '2');
			await visit([by.agentglass, by.alavera]);
			R.tell(
				L(
					'He puts two first: agentglass, the tool he builds everything else from, and Alavera, a live trading card game.',
					'Él pone dos por delante: agentglass, la herramienta con la que construye todo lo demás, y Alavera, un juego de cartas en directo.',
				),
			);
			state.topic = by.agentglass;
			return fin(L('compare agentglass and alavera', 'compara agentglass y alavera'), L('open agentglass', 'abre agentglass'));
		}
		if (/ (surprise|sorprendeme|random|sorpresa) /.test(n)) {
			const o = projects.filter(d => d !== state.topic),
				d = o[Math.floor(Math.random() * o.length)];
			state.topic = d;
			await S(L('pick', 'elegir'), d.name);
			await visit([d]);
			R.tell(say(d));
			return fin(L('another surprise', 'otra sorpresa'), L('and its stack?', '¿y su stack?'));
		}
		if (/^(hi|hola|hello|hey|buenas)$/.test(raw[0]) && raw.length < 4) {
			R.tell(
				L(
					"Hi! Ask me anything about David's work, or paste a job offer and I'll check it.",
					'¡Hola! Pregúntame por el trabajo de David, o pega una oferta y la compruebo.',
				),
			);
			return fin(L('give me the tour', 'hazme un tour'), L('his job now', 'su trabajo actual'));
		}
		if (/ (thanks|gracias|genial|cool|mola) /.test(n) && raw.length < 5) {
			R.tell(L('Any time.', 'A mandar.'));
			return fin(L('how do I contact him?', '¿cómo le contacto?'));
		}
		if (/ (help|ayuda|puedes hacer|can you do) /.test(n)) {
			R.tell(
				L(
					'I can find projects by topic or technology, compare them, work out dates, open links and match a job offer. English or Spanish, typos welcome.',
					'Puedo buscar proyectos por tema o tecnología, compararlos, calcular fechas, abrir enlaces y comprobar una oferta. En español o inglés, y con erratas.',
				),
			);
			return fin(L('match a job offer', 'analiza una oferta'), L('has he used redis?', '¿ha usado redis?'));
		}
		if (
			(/^ (que|what) .*(hace|hacer|do|does)/.test(n) && raw.length < 6) ||
			(ws.length === 1 && ws[0] === 'job') ||
			/ (now|ahora|actual|current|currently) /.test(n)
		) {
			await visit([by.smith]);
			state.topic = by.smith;
			duty(R, by.smith);
			return fin(...more(by.smith));
		}
		if (/ (quien|who) /.test(n) && raw.length < 5) {
			await visit([by.about]);
			R.tell(say(by.about));
			return fin(L('give me the tour', 'hazme un tour'), L('his job now', 'su trabajo actual'));
		}
		if (ws.length && ws.every(w => w === 'project' || w === 'app')) {
			light(projects.map(d => d.id));
			await visit([by.agentglass]);
			R.tell(L('Nine main ones. Pick any:', 'Nueve principales. Elige:'));
			R.chips(projects);
			return fin(L('which one is best?', '¿cuál es el mejor?'));
		}
		const ws1 = ws.filter(w => !GEN.has(w)),
			hits = ws1.length && (ws1.length < 3 || ws.length < 6) ? await S(L('search', 'buscar'), ws.join(' '), () => search(ws)) : [],
			cover = hits[0] ? ws.filter(w => index[KB.indexOf(hits[0].d)].has(w)).length / ws.length : 0,
			solid = hits.length > 1 ? hits.filter((h, i) => !i || h.d.type !== 'fact') : hits,
			top = solid.filter((h, i) => i < 4 && h.s > hits[0].s * 0.5).map(h => h.d);
		if (
			top.length &&
			cover >= 0.5 &&
			((ws1.length < 3 && raw.length < 6) || (ws1.length > 1 && cover >= 0.75)) &&
			!/ (?:could|would|should|can|might|podria|deberia|pick|verify|trust) /.test(n)
		) {
			await visit(top.slice(0, 1));
			state.topic = top[0];
			tick1(top[0], 'say');
			R.tell(say(top[0]));
			if (top.length > 1) {
				R.tell(L('Also relevant:', 'También encaja:'));
				R.chips(top.slice(1));
			}
			return fin(...follow(top[0]));
		}
		{
			const z = ABSURD(c, null, 1);
			if (z) {
				await render(z);
				return fin(...z.next());
			}
		}
		state.lastSrc = 'none';
		if (top.length && raw.length < 5) {
			R.tell(
				vary(
					'near',
					L("I'm not sure I follow. The closest I have:", 'No sé si te sigo. Lo más cercano que tengo:'),
					L('Not quite in my notes. These come close:', 'Eso no está tal cual en mis notas. Esto se acerca:'),
				),
			);
			R.chips(top.slice(0, 3));
			return fin(L('what can you do?', '¿qué puedes hacer?'), L('how do I contact him?', '¿cómo le contacto?'));
		}
		{
			const g = state.V && embed(lex(text, state.es)),
				o =
					g && g.w.length
						? (s => {
								const seen = new Set(),
									out = [];
								for (const b of state.V.bank[0]
									.map(b => {
										let c = 0;
										for (let k = 0; k < state.V.d; k++) c += g[k] * b.v[k];
										return [c, b];
									})
									.sort((a, b) => b[0] - a[0])) {
									if (b[0] < 0.5 || out.length > 2) break;
									const t = b[1].t;
									if (typeof t !== 'string' || seen.has(t)) continue;
									seen.add(t);
									const [x, y] = t.split('||');
									out.push(L(x, y));
								}
								return out;
							})()
						: [];
			const put = o.length > 1 && SLIPS.add(text),
				him = / (?:he|him|his|david|el|su|sus|le) /.test(n) || (state.es && !/ (?:pagina|web|esto|aqui) /.test(n));
			if (put && him) {
				R.tell(
					vary(
						'nonote',
						L(
							"That isn't in my notes, so I won't make it up. I've written it on a slip for David: you'll find it at the end of the page. What I can answer:",
							'Eso no está en mis notas y no me lo voy a inventar. Lo he apuntado en un papel para David: lo tienes al final de la página. Lo que sí sé responder:',
						),
						L(
							"My notes stop short of that one. It's on a slip for David now, at the end of the page. Closest I can get:",
							'Mis notas no llegan hasta ahí. Queda apuntado en un papel para David, al final de la página. Lo más cerca que llego:',
						),
						L(
							"Good question, no answer. I've kept it for David, at the end of the page. Meanwhile:",
							'Buena pregunta y ninguna respuesta. Se la he guardado a David, al final de la página. Mientras tanto:',
						),
					),
				);
				return fin(...o);
			}
			if (o.length > 1) {
				R.tell(
					vary(
						'maybe',
						L("I'm not sure I got that. Was it one of these?", 'No sé si te he entendido. ¿Era algo de esto?'),
						L('That one slipped past me. The closest I can answer:', 'Esa se me escapa. Lo más parecido que sé responder:'),
						L('Say it another way, or pick the closest:', 'Dímelo de otra forma, o elige lo que más se acerque:'),
					),
				);
				return fin(...o);
			}
		}
		const odd = fixed.filter(w => w.length > 3 && !KNOWN.has(w) && !known(w))[0];
		R.tell(
			odd
				? L(`I have nothing on “${odd}”. I'd rather say so than make it up.`, `No tengo nada sobre «${odd}». Prefiero decírtelo a inventármelo.`)
				: vary(
						'lost',
						L("I didn't get that one. Try it shorter, or start here:", 'Esa no la he entendido. Prueba más corto, o empieza por aquí:'),
						L('I read all my notes and none of them answers that. David can.', 'He leído todas mis notas y ninguna responde a eso. David sí puede.'),
					),
		);
		if (SLIPS.add(text))
			R.tell(
				L(
					'I put it on a slip for David. You can send it from the end of the page.',
					'La he apuntado en un papel para David. Puedes mandársela al final de la página.',
				),
			);
		return fin(
			...vary(
				'lostn',
				[L('what can you do?', '¿qué puedes hacer?'), L('who is he?', '¿quién es?')],
				[L('how do I contact him?', '¿cómo le contacto?'), L('surprise me', 'sorpréndeme')],
			),
		);
	} catch (e) {
		if (e === 0) return;
		console.warn(e);
		try {
			SLIPS.add(text);
		} catch {}
		R.tell(
			L(
				'That question tripped me up. My fault, not yours. Try it another way, or start here:',
				'Con esa me he tropezado. Culpa mía, no tuya. Dímela de otra forma, o empieza por aquí:',
			),
		);
		fin(L('who is he?', '¿quién es?'), L('how do I contact him?', '¿cómo le contacto?'));
	}
}

Object.assign(late, { ask });
