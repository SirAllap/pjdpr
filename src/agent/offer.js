import { evidence, techIn } from './knowledge/evidence.js';
import { KB, by, has, near, norm } from './knowledge/projects.js';
import { L, list } from './language/language.js';
import { human, nowYM, techMonths } from './memory.js';
import { gateMail } from './plans/basics.js';
import { late } from './late.js';

const PLACE =
	/\b(Barcelona|Madrid|Val[eè]ncia|M[aá]laga|Bilbao|Zaragoza|Lisbon|Lisboa|Porto|Berlin|Berl[ií]n|Munich|M[uú]nich|Hamburg|Hamburgo|London|Londres|Manchester|Dublin|Dubl[ií]n|Paris|Par[ií]s|Lyon|Amsterdam|[AÁ]msterdam|Rotterdam|Brussels|Bruselas|Zurich|Z[uú]rich|Geneva|Ginebra|Vienna|Viena|Stockholm|Estocolmo|Copenhagen|Copenhague|Oslo|Helsinki|Warsaw|Varsovia|Prague|Praga|Milan|Mil[aá]n|Rome|Roma|New York|Nueva York|San Francisco|Austin|Boston|Seattle|Toronto|Seville|Sevilla|Granada|Alicante|Murcia|Palma|Vigo|Tenerife|Las Palmas)\b/i;
/* ---- job offers: what is asked, what he has, and what is missing, misses first ---- */
export const OFF = (() => {
	let waiting = false;
	const JOBW =
		/\b(necesitamos|we need|we're hiring|looking for an?|requirements?|responsibilit\w+|qualifications?|must have|nice to have|we are looking|we're looking|you will|you'll|your profile|about the role|about you|the role|years of experience|years' experience|\d+\+? (?:years|yrs|años)|salary|full[- ]time|benefits|stack|hiring|join our|engineer|developer|requisitos|responsabilidades|buscamos|se busca|ofrecemos|imprescindible|se valora|valorable|experiencia|puesto|oferta|jornada|salario|desarrollador\w*|ingenier\w+|funciones|incorporar)\b/gi;
	const EXTRA = {
		RxJS: 'rxjs',
		NgRx: 'ngrx',
		Snowflake: 'snowflake',
		dbt: 'dbt',
		Databricks: 'databricks',
		BigQuery: 'bigquery',
		Redshift: 'redshift',
		Looker: 'looker',
		'Power BI': 'power ?bi',
		NestJS: 'nest\\.?js',
		'Ruby on Rails': 'ruby on rails',
		'.NET': '\\.net',
		Spring: 'spring boot',
		'C++': 'c\\+\\+',
		Scala: 'scala',
		Elixir: 'elixir',
		Perl: 'perl',
		Spark: 'spark',
		Hadoop: 'hadoop',
		Jenkins: 'jenkins',
		Ansible: 'ansible',
		Helm: 'helm',
		gRPC: 'grpc',
		Cypress: 'cypress',
		Playwright: 'playwright',
		Pandas: 'pandas',
		NumPy: 'numpy',
		PyTorch: 'pytorch',
		TensorFlow: 'tensorflow',
		WordPress: 'wordpress',
		Salesforce: 'salesforce',
		Datadog: 'datadog',
		Sentry: 'sentry',
		DynamoDB: 'dynamodb',
		Cassandra: 'cassandra',
		Oracle: 'oracle',
		Firebase: 'firebase',
		Flutter: 'flutter',
		Nuxt: 'nuxt',
		jQuery: 'jquery',
		Microservices: 'microservices?|microservicios',
		Unity: 'unity',
		Solidity: 'solidity',
		Stripe: 'stripe',
		PayPal: 'paypal',
		'Machine learning': 'machine learning|\\bml\\b',
		'Scrum master': 'scrum master',
		Shopify: 'shopify',
		SEO: 'seo',
		Vercel: 'vercel',
		Remix: 'remix',
		Symfony: 'symfony',
		Swift: 'swift(?:ui)?',
		Pulumi: 'pulumi',
		Prisma: 'prisma',
	};
	const MORE = {
		'Django REST Framework': ['django[ -]rest(?:[ -]framework)?|drf', ['rumio']],
		Express: ['express(?:\\.js)?', ['oxygen', 'reboot']],
		Redux: ['redux', ['trigo', 'oxygen']],
		Nginx: ['nginx', ['trigo']],
		Tailwind: ['tailwind(?: ?css)?', ['nextpyme', 'dietista']],
		Bootstrap: ['bootstrap', ['nextpyme']],
		CSS: ['s?css', ['gmf', 'shop', 'nextpyme']],
		HTML: ['html5?', ['gmf', 'shop']],
		Grafana: ['grafana', ['alavera']],
		Prometheus: ['prometheus', ['alavera']],
		Postman: ['postman', ['trigo', 'reboot']],
		GitLab: ['gitlab', ['trigo']],
		Figma: ['figma', ['reboot', 'shop']],
	};
	const W = (s, t) => new RegExp('(?<![\\w.+#-])(?:' + s + ')(?![\\w+#])', 'i').test(t);
	const lines = t => t.split(/\n+/).filter(x => x.trim()).length,
		count = t => new Set((t.match(JOBW) || []).map(x => x.toLowerCase())).size;
	const skills = t => {
		t = t
			.replace(/\b(LLM|AI|GenAI|OpenAI)s?[ -]APIs?\b/gi, '$1')
			.replace(/(\w)\/(?=\w)/g, (m, a, i, q) => (/ci\/cd|tcp\/ip|ux\/ui|ui\/ux/i.test(q.slice(Math.max(0, i - 2), i + 5)) ? m : a + ' / '));
		const s = techIn(t).filter(
				x =>
					!(x === 'React' && /react native/i.test(t) && !/react(?!(?:\.js)? native)/i.test(t)) &&
					!(x === 'Next.js' && !/next\.?js/i.test(t)) &&
					!(x === 'Go' && !/\bGo\b(?! to| ahead|-)|golang/.test(t)) &&
					!(x === 'CI/CD' && !/\bci\b|ci\/cd|continuous/i.test(t)),
			),
			add = k => {
				if (!s.includes(k)) s.push(k);
			};
		if (/\bGo\b(?! to| ahead|-)|golang/.test(t)) add('Go');
		if (/\brest(?:ful)? apis?\b|\bapis? rest\b/i.test(t)) add('REST APIs');
		for (const k in EXTRA) if (W(EXTRA[k], t)) add(k);
		for (const k in MORE) if (W(MORE[k][0], t)) add(k);
		if (s.includes('Django REST Framework') && s.includes('Django') && !/django(?![ -]rest)/i.test(t)) s.splice(s.indexOf('Django'), 1);
		return s;
	};
	const REQS = [
			[/\bback-?\s?end\b/i, 'Backend', 'Backend', 'his home turf, and his job at Smith.ai', 'su terreno, y su trabajo en Smith.ai'],
			[
				/\bfront-?\s?end\b|\b(?:algo|poco|parte) de front\b/i,
				'Frontend',
				'Frontend',
				'Vue and TypeScript at Smith.ai, React at TRIGO and OXYGEN',
				'Vue y TypeScript en Smith.ai, React en TRIGO y OXYGEN',
			],
			[
				/\bfull-?\s?stack\b/i,
				'Full-stack',
				'Full-stack',
				'his job at Smith.ai, and what he did alone at TRIGO',
				'su trabajo en Smith.ai, y lo que hizo solo en TRIGO',
			],
		],
		PART = /\b(?:part[- ]time|media jornada|jornada parcial|por horas|a few hours)\b/i;
	const is = t => {
		if (
			!waiting &&
			!/\n/.test(t) &&
			t.trim().split(/\s+/).length < 11 &&
			skills(t).length < 2 &&
			!/\d/.test(t) &&
			/\b(?:busco|buscamos|necesito|necesitamos|looking for|need|hiring|hire)\b/i.test(t)
		)
			return false;
		if (
			!/\?\s*$/.test(t) &&
			skills(t).length > 1 &&
			/^\W*(?:(?:key |main |tech(?:nical)? )?(?:requirements?|requisitos(?: t[eé]cnicos)?|must[- ]haves?|imprescindible|tech stack|stack|tecnolog[ií]as|skills?))\s*[:\-–]/i.test(
				t,
			)
		)
			return true;
		if (
			!/\?/.test(t) &&
			(t.match(/,/g) || []).length > 1 &&
			skills(t).length > 2 &&
			t.split(/[,\n]| and | y /).every(x => x.trim().split(/\s+/).length < 4) &&
			!/\b(?:he|his|him|david|[eé]l|sabe|usa|knows?|uses?|you|t[uú]|i|yo|me gusta|like|love)\b/i.test(t)
		)
			return true;
		if (
			/\b(?:busco|buscamos|necesito|necesitamos|looking for|need|hiring)\b/i.test(t) &&
			/\b(?:alguien|someone|persona|person|perfil|dev|developer|engineer|desarrollador\w*|programador\w*|ingenier\w+)\b/i.test(t) &&
			t.split(/\s+/).length > 9 &&
			REQS.filter(r => r[0].test(t)).length +
				(PART.test(t) ? 1 : 0) +
				(/\b(?:remote|remoto|teletrabajo|on-?site|presencial|hybrid)\b/i.test(t) ? 1 : 0) >
				1
		)
			return true;
		const w = t.trim().split(/\s+/).length,
			k = skills(t).length,
			j = count(t);
		const q =
			/\?\s*$/.test(t) ||
			/^\s*(?:does|do|is|are|has|have|can|could|what|which|how|why|where|when|who|tell|show|tiene|sabe|ha|puede|qu[eé]|cu[aá]\w+|c[oó]mo|d[oó]nde|qui[eé]n)\b/i.test(
				t,
			);
		if (
			!q &&
			k &&
			w > 5 &&
			/^\W*(?:necesitamos|buscamos|busco|se busca|estamos buscando|we need|we are looking|we're looking|looking for|hiring|i'm looking for|i need)\b/i.test(
				t,
			)
		)
			return true;
		if (
			k &&
			w > 9 &&
			w < 90 &&
			/\b(?:(?:we|i) have an?|(?:we|i)(?:'ve| have) got an?|there(?:'s| is) an?|tengo una?|tenemos una?|hay una?|about an?|for an?|para una?)\b.{0,50}\b(?:role|position|opening|vacancy|job|puesto|oferta|vacante|posici[oó]n)\b/i.test(
				t,
			)
		)
			return true;
		if (waiting && !q && (k > 1 || j > 1 || (k && w > 4) || ((w > 9 || lines(t) > 2) && k))) return true;
		if (
			!q &&
			k > 1 &&
			w > 4 &&
			/\b(?:\d+\+? ?(?:years?|yrs?|años?)|remote|remoto|hybrid|h[ií]brido|on-?site|presencial|looking for|we need|need an?|seeking|hiring|wanted|buscamos|busco|se busca|necesitamos|developer|engineer|desarrollador\w*|programador\w*)\b/i.test(
				t,
			) &&
			!/^\s*(?:i'?m|i am|soy)\b/i.test(t)
		)
			return true;
		return w > 14 && ((j >= 2 && k >= 1) || (j >= 1 && k >= 3) || (lines(t) > 3 && j >= 2) || (w > 25 && j >= 2));
	};
	/* what it demands and what it would merely like, read apart */
	const MUST =
			/\b(?:must[- ]have|required?|requirements?|essential|you have|you bring|what you need|we need|imprescindible|requisitos|necesari[oa]s?|obligatorio|necesitamos|responsibilit\w+|responsabilidades|what you.ll do|funciones)\b/i,
		NICE =
			/\b(?:nice[- ]to[- ]haves?|bonus(?: points)?|(?:is|are|as|be|a|big|huge)? ?(?:a )?plus|optional(?:ly)?|desirable|preferred|preferably|good to have|would be (?:great|nice)|extra points|se valorar?[aá]?n?|valorable|valoraremos|deseable|opcional(?:es)?|un plus|suma puntos|puntos extra)\b/i;
	const split = t => {
		const must = [],
			nice = [];
		let soft = false;
		for (const raw of t.replace(/([.;])\s+(?=[A-ZÁÉÍÓÚ¿])/g, '$1\n').split(/\n+/)) {
			const s = raw.trim();
			if (!s) continue;
			const m = NICE.exec(s);
			if (m && (m.index < 16 || /^\W*(?:any |some )?(?:experience|knowledge|familiarity|exposure|experiencia|conocimientos?)\b/i.test(s))) {
				nice.push(s);
				if (!skills(s).length || /:\s*$/.test(s)) soft = true;
				continue;
			}
			if (m) {
				const pre = s.slice(0, m.index),
					cut = Math.max(pre.lastIndexOf(','), pre.lastIndexOf('('), pre.lastIndexOf(' but '), pre.lastIndexOf(' pero '));
				const a = cut > 0 && skills(s.slice(0, cut)).length;
				if (a) {
					must.push(s.slice(0, cut));
					nice.push(s.slice(cut));
				} else nice.push(s);
				continue;
			}
			if (MUST.test(s) || (/^[A-ZÁÉÍÓÚ][^.,]{2,40}:?$/.test(s) && !skills(s).length && !/^[-•*]/.test(raw.trim()))) soft = false;
			(soft ? nice : must).push(s);
		}
		return { must: must.join('\n'), nice: nice.join('\n') };
	};
	/* named like a tool, in a list of tools, and new to me: say so instead of dropping it */
	const PLAINW =
		/^(?:interested|interesad[oa]|english|ci|cd|ingl[eé]s|spanish|español|german|french|remote|remoto|hybrid|eu|usa?|uk|eur|usd|gbp|you|your|we|our|the|and|or|with|must|nice|have|experience|senior|junior|mid|lead|full|part|time|developer|engineer|software|backend|frontend|stack|team|teams|agile|years?|knowledge|strong|good|solid|valencia|madrid|barcelona|sevilla|seville|london|berlin|europe|spain|españa|saas|b2b|b2c|ai|ia|llms?|api|apis|cv|hr|kpis?|cto|ceo|necesitamos|buscamos|experiencia|requisitos|se|valora|imprescindible|empresa|salario|jornada|contrato|remotely|startup|fintech|cet|bonus|plus|cloud|web|linux|git|tests?|testing|databases?|sql|agents?)$/i;
	const alien = t => {
		const out = [];
		for (const l of t.split(/\n+/)) {
			if (skills(l).length < 1) continue;
			for (const it of l
				.replace(/^[^:]{0,40}:/, '')
				.replace(/^\s*[-*•]\s*/, '')
				.split(/[,;•()]|\.\s|\/|\band\b|\by\b|\bor\b|\bo\b/)) {
				const w = it
					.trim()
					.replace(/[.!?]+$/, '')
					.trim();
				if (!w || w.split(/\s+/).length > 3 || w.length > 26 || w.length < 2 || skills(w).length || w.split(/\s+/).some(x => PLAINW.test(x)))
					continue;
				if (/^[A-Z][\w.+#-]*(?: [A-Z][\w.+#-]*){0,2}$/.test(w) && !out.includes(w) && !KB.some(d => norm(d.name).includes(norm(w)))) out.push(w);
			}
		}
		return out.slice(0, 5);
	};
	const run = async (t, { S, visit, R, fin }) => {
		/* "Django or FastAPI": one of them is enough */
		const all = skills(t),
			held = k => !!MORE[k] || has.has(k),
			either = {},
			drop = new Set();
		t.split(/[,;\n.•]|\band\b|\by\b/i).forEach(s => {
			if (!/\bor\b|\bo\b|\/|\bsimilar\b/i.test(s)) return;
			const g = skills(s);
			if (g.length < 2) return;
			const h = g.filter(held);
			if (h.length)
				g.filter(k => !held(k)).forEach(k => {
					drop.add(k);
					(either[h[0]] ||= []).push(k);
				});
		});
		const sk = all.filter(k => !drop.has(k)),
			where = k =>
				MORE[k]
					? MORE[k][1].map(i => by[i]).filter(Boolean)
					: k === 'Testing'
						? ['smith', 'alavera', 'rumio', 'oxygen'].map(i => by[i])
						: evidence(k),
			got = k => !!MORE[k] || has.has(k),
			yes = sk.filter(got),
			no0 = sk.filter(k => !got(k)),
			PARTS = split(t),
			mustS = new Set(skills(PARTS.must)),
			niceS = skills(PARTS.nice).filter(k => !mustS.has(k) && sk.includes(k)),
			lax = niceS.length && niceS.length < sk.length ? new Set(niceS) : new Set(),
			no = no0.filter(k => !lax.has(k)),
			wish = no0.filter(k => lax.has(k)),
			odd = alien(t);
		await S(L('extract', 'extraer'), L('what the offer asks for', 'lo que pide la oferta'), () => String(sk.length));
		await S(L('match', 'cruzar'), L('against his work', 'con su trabajo'), () => `${yes.length}/${sk.length}`);
		const miss = [],
			ask = [],
			ok = [],
			row = (a, b, c) => a.push([a === ok ? 1 : 0, b, c]);
		no.forEach(k =>
			row(
				miss,
				k,
				L('not in his work', 'no aparece en su trabajo') + (near[k] ? L(`; the closest is ${near[k]}`, `; lo más cercano es ${near[k]}`) : ''),
			),
		);
		const y = Math.max(
				0,
				...[...t.matchAll(/(\d{1,2})\s*(?:\+|or more|o más)?\s*(?:-|to|–|a)?\s*\d*\s*\+?\s*(?:years?|yrs?|años)/gi)]
					.map(m => +m[1])
					.filter(n => n < 21),
			),
			now = nowYM(),
			dev = (now[0] - 2023) * 12 + now[1] - 2;
		const per = {};
		for (const m of t.matchAll(
			/(\d{1,2})\s*(?:\+|or more|o más)?\s*(?:(?:-|to|–|a)\s*\d+\s*\+?)?\s*(?:years?|yrs?|años)['’]?\s*(?:of |de |in |with |con |en |working |professional |hands-on |commercial |solid |experience |experiencia |trabajando |the |strong )*([^\n,.;()]{2,40})/gi,
		)) {
			const k = techIn(m[2])[0];
			if (k && +m[1] < 21) per[k] = Math.max(per[k] || 0, +m[1]);
		}
		const PT = Object.entries(per);
		PT.forEach(([k, v]) => {
			const m = techMonths(k);
			row(
				m >= v * 12 ? ok : miss,
				L(`${v}+ years of ${k}`, `${v}+ años de ${k}`),
				m
					? L(
							`${human(m)} in jobs that use it; ${human(dev)} as a developer in all`,
							`${human(m)} en trabajos donde la usa; ${human(dev)} como desarrollador en total`,
						)
					: has.has(k)
						? L('no job lists it, only his own projects', 'no figura en ningún trabajo, solo en proyectos suyos')
						: L('not in his work', 'no aparece en su trabajo'),
			);
		});
		if (y && !PT.some(p => p[1] === y)) {
			const T = L(`${y}+ years`, `${y}+ años`),
				D = L(`${human(dev)} as a developer, since March 2023`, `${human(dev)} como desarrollador, desde marzo de 2023`);
			dev >= y * 12 ? row(ok, T, D) : row(miss, T, D);
		}
		if (
			/\b(bachelor\S*|master'?s|degree|b\.?sc|m\.?sc|grado|licenciatura|graduad[oa]|titulaci[oó]n|t[ií]tulo|universitari[oa]s?|ingenier[ií]a (?:t[eé]cnica|superior|inform[aá]tica|en)|computer science|university|carrera)(?![\wáéíóú])/i.test(
				t,
			)
		)
			row(miss, L('Degree', 'Titulación'), L('none in my notes; he trained at two bootcamps', 'no consta en mis notas; se formó en dos bootcamps'));
		if (/\b(senior|sr\.?|staff|principal|lead|tech lead)\b/i.test(t))
			row(
				ask,
				L('Seniority', 'Nivel'),
				L(
					`no level in my notes; what there is: ${human(dev)} as a developer, 1 year and 4 months of them alone on a product`,
					`mis notas no dan un nivel; lo que hay: ${human(dev)} como desarrollador, 1 año y 4 meses de ellos él solo con un producto`,
				),
			);
		if (/\b(english|ingl[eé]s)\b/i.test(t))
			row(
				/(fluent|native|bilingual|c2|excellent|nativo|fluido|biling[uü]e)[^\n.]{0,24}(english|ingl[eé]s)|(english|ingl[eé]s)[^\n.]{0,14}(fluent|native|bilingual|c2|nativo|fluido|biling)/i.test(
					t,
				)
					? ask
					: ok,
				L('English', 'Inglés'),
				L('professional working level', 'nivel profesional'),
			);
		if (/\b(spanish|español|castellano)\b/i.test(t)) row(ok, L('Spanish', 'Español'), L('native', 'nativo'));
		const ln = t.match(/\b(german|french|italian|portuguese|dutch|catalan|alemán|francés|italiano|portugués|neerlandés|catalán)\b/i);
		if (ln) row(miss, ln[0][0].toUpperCase() + ln[0].slice(1), L('not in my notes', 'no consta en mis notas'));
		const PL = (PLACE.exec(t) || [])[1],
			HERE = /^sevill/i.test(PL || ''),
			FACE = /\b(on-?site|hybrid|presencial|h[ií]brido|relocat\w+|office)\b/i.test(t);
		if (FACE)
			row(
				ask,
				/\bh[iy í]?brid|h[ií]brid/i.test(t) ? L('Hybrid', 'Híbrido') : L('On site', 'Presencial'),
				HERE
					? L('he lives in Seville; today he works remotely', 'vive en Sevilla; hoy trabaja en remoto')
					: PL
						? L(`the job is in ${PL}; he lives in Seville and works remotely now`, `el puesto es en ${PL}; vive en Sevilla y ahora trabaja en remoto`)
						: L('he lives in Seville and works remotely now', 'vive en Sevilla y ahora trabaja en remoto'),
			);
		else if (/\b(remote|remoto|teletrabajo)\b/i.test(t)) row(ok, L('Remote', 'Remoto'), L('that is how he works now', 'así trabaja ahora'));
		if (!sk.length) REQS.forEach(r => r[0].test(t) && row(ok, L(r[1], r[2]), L(r[3], r[4])));
		if (PART.test(t))
			row(
				ask,
				L('Part-time', 'Media jornada'),
				L('he worked part-time at Nextpyme; now he has a job at Smith.ai', 'trabajó a media jornada en Nextpyme; ahora tiene trabajo en Smith.ai'),
			);
		if (/\b(?:mentor\w*|coach\w*|mentori[ií]a|mentorizar)\b/i.test(t))
			row(
				ask,
				L('Mentoring', 'Mentoría'),
				L(
					'no formal mentoring in my notes; he does take part in code reviews at Smith.ai',
					'mis notas no hablan de mentoría como tal; en Smith.ai sí participa en revisiones de código',
				),
			);
		if (/\b(visa|work permit|right to work|authoriz\w+ to work|permiso de trabajo)\b/i.test(t))
			row(ask, L('Work permit', 'Permiso de trabajo'), L('not in my notes', 'no consta en mis notas'));
		const score = d => yes.filter(k => where(k).includes(d)).length,
			TOP20 = KB.filter(d => ['project', 'job'].includes(d.type))
				.sort((a, b) => score(b) - score(a))
				.filter(d => score(d) > 1)
				.slice(0, 2);
		yes.forEach(k =>
			row(
				ok,
				either[k] ? L(`${k} (or ${either[k].join(', ')})`, `${k} (o ${either[k].join(', ')})`) : k,
				(w => [...w.filter(d => TOP20.includes(d)), ...w.filter(d => !TOP20.includes(d))])(where(k))
					.slice(0, 3)
					.map(d => d.name)
					.join(', ') || L('his core stack', 'su stack habitual'),
			),
		);
		const LOW = s => (s === 'Degree' ? 'a degree' : s === 'Titulación' ? 'titulación' : s);
		OFF.last = {
			text: t,
			face:
				FACE && !HERE
					? PL
						? L(`the job is in ${PL} and he lives in Seville`, `el puesto es en ${PL} y él vive en Sevilla`)
						: L(
								'it asks for time in an office, and he lives in Seville and works remotely',
								'pide ir a la oficina, y él vive en Sevilla y trabaja en remoto',
							)
					: '',
			yes: lax.size ? yes.filter(k => !lax.has(k)) : yes,
			no,
			of: lax.size ? sk.length - lax.size : sk.length,
			miss: miss.map(m => LOW(m[1])),
			missRows: miss.map(m => [0, m[1], m[2]]),
		};
		const top = TOP20;
		const MT = miss.map(m => LOW(m[1])).filter(s => !/^\d+\+/.test(s) && !(sk.length === 1 && !yes.length && s === sk[0]));
		if (top.length) await visit(top.slice(0, innerWidth < 861 ? 1 : 2), yes);
		if (!sk.length && !miss.length && !ok.length) {
			R.tell(
				L(
					"I don't recognise any requirement in that text. Try pasting only the requirements.",
					'No reconozco ningún requisito en ese texto. Prueba a pegar solo los requisitos.',
				),
			);
			return fin(L('use the example', 'usa el ejemplo'));
		}
		const rq = sk.filter(k => !lax.has(k)),
			ry = rq.filter(got),
			wy = yes.filter(k => lax.has(k));
		const YR = miss.some(m => /^\d+\+/.test(m[1])) ? L(" He's also short of the years it asks for.", ' Y se queda corto de años.') : '';
		if (lax.size)
			R.tell(
				L(
					`It requires ${rq.length === 1 ? 'one technology' : rq.length + ' technologies'} and he has worked with ${ry.length === rq.length ? (rq.length === 1 ? 'it' : rq.length === 2 ? 'both' : 'all of them') : ry.length ? ry.length : 'none'}${ry.length ? `: ${list(ry)}` : ''}. ${lax.size === 1 ? `${wy.length ? `The optional one, ${wy[0]}, he has too` : `The optional one, ${[...lax][0]}, isn't in his work`}` : `Of the ${lax.size} it calls optional, ${wy.length ? `he has ${wy.length === lax.size ? 'all' : wy.length}: ${list(wy)}` : 'none'}`}.`,
					`Exige ${rq.length === 1 ? 'una tecnología' : rq.length + ' tecnologías'} y ha trabajado con ${ry.length === rq.length ? (rq.length === 1 ? 'ella' : 'todas') : ry.length ? ry.length : 'ninguna'}${ry.length ? `: ${list(ry)}` : ''}. ${lax.size === 1 ? (wy.length ? `La opcional, ${wy[0]}, también la tiene` : `La opcional, ${[...lax][0]}, no aparece en su trabajo`) : `De las ${lax.size} opcionales, ${wy.length ? `tiene ${wy.length === lax.size ? 'todas' : wy.length}: ${list(wy)}` : 'ninguna'}`}.`,
				) +
					(top.length ? L(` The best evidence is ${list(top.map(d => d.name))}.`, ` La mejor prueba: ${list(top.map(d => d.name))}.`) : '') +
					(MT.length ? L(` Missing: ${list(MT)}.`, ` Falta: ${list(MT)}.`) : '') +
					YR,
			);
		else
			R.tell(
				sk.length === 1 && yes.length === 1
					? L(
							`He has worked with ${yes[0]}, the one technology that offer names.`,
							`Ha trabajado con ${yes[0]}, la única tecnología que nombra esa oferta.`,
						)
					: sk.length
						? L(
								yes.length
									? `He has worked with ${yes.length === sk.length && sk.length > 1 ? (sk.length === 2 ? 'both' : 'all ' + sk.length) : yes.length + ' of the ' + sk.length} technologies in that offer: ${list(yes)}.`
									: sk.length === 1
										? `The one technology I recognise in that offer, ${sk[0]}, isn't in his work.`
										: `None of the ${sk.length} technologies in that offer shows up in his work.`,
								!yes.length
									? sk.length === 1
										? `La única tecnología que reconozco en esa oferta, ${sk[0]}, no aparece en su trabajo.`
										: `Ninguna de las ${sk.length} tecnologías de esa oferta aparece en su trabajo.`
									: `Ha trabajado con ${yes.length === sk.length && sk.length > 1 ? 'las ' + sk.length : yes.length + ' de las ' + sk.length} tecnologías de esa oferta: ${list(yes)}.`,
							) +
							(top.length ? L(` The best evidence is ${list(top.map(d => d.name))}.`, ` La mejor prueba: ${list(top.map(d => d.name))}.`) : '') +
							(miss.length ? L(`${MT.length ? ` Missing: ${list(MT)}.` : ''}${YR}`, `${MT.length ? ` Falta: ${list(MT)}.` : ''}${YR}`) : '')
						: L('That offer names no technology, so I go by the rest.', 'Esa oferta no nombra ninguna tecnología, así que voy a lo demás.'),
			);
		if (ok.length) {
			R.tell(L('What fits:', 'Lo que encaja:'));
			R.rows(ok);
		}
		if (miss.length) {
			R.tell(L('What it asks for and I can’t show:', 'Lo que pide y no puedo demostrar:'));
			R.rows(miss);
		}
		if (wish.length) {
			R.tell(L('Nice to have for them, and not in his work:', 'Se valora, y no aparece en su trabajo:'));
			R.rows(
				wish.map(k => [
					0,
					k,
					near[k] ? L(`the closest is ${near[k]}`, `lo más cercano es ${near[k]}`) : L('not in his work', 'no aparece en su trabajo'),
				]),
			);
		}
		if (odd.length)
			R.tell(
				L(
					`${list(odd)}: ${odd.length > 1 ? 'words' : 'a word'} I don't know, so ${odd.length > 1 ? 'they are' : 'it is'} not counted.`,
					`${list(odd)}: no ${odd.length > 1 ? 'las' : 'la'} conozco, así que no ${odd.length > 1 ? 'cuentan' : 'cuenta'}.`,
				),
			);
		if (ask.length) {
			R.tell(L('To talk about with him:', 'Para hablarlo con él:'));
			R.rows(ask);
		}
		R.tell(L('Before you write: he works at Smith.ai today, fully remote.', 'Antes de que le escribas: hoy trabaja en Smith.ai, 100% en remoto.'));
		R.tell(L('I read for known words, so check anything unusual yourself.', 'Busco palabras conocidas: lo que sea poco habitual, compruébalo tú.'));
		if (
			/\b(?:reach|contact|get in touch|speak (?:to|with)|talk to|interested|hablo|hablar con|contacto|contactar\w*|interesar\w*)\b/i.test(t) &&
			t.length < 600
		) {
			R.tell(L('And this is how you reach him:', 'Y así hablas con él:'));
			R.gate(...gateMail('A job', 'Un puesto'));
			return fin(
				L('write the email for me', 'escríbeme el correo'),
				L('what should I ask him in an interview?', '¿qué le pregunto en una entrevista?'),
			);
		}
		return fin(L('how do I contact him?', '¿cómo le contacto?'), L('open the cv', 'abre el cv'));
	};
	return {
		is,
		run,
		skills,
		where: k => MORE[k] && MORE[k][1].map(i => by[i]).filter(Boolean),
		wait: v => {
			waiting = v;
		},
		get on() {
			return waiting;
		},
		label: t => L(`job offer, ${t.trim().split(/\s+/).length} words`, `oferta, ${t.trim().split(/\s+/).length} palabras`),
	};
})();

Object.assign(late, { OFF });
