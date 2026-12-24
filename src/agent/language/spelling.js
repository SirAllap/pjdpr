import { norm } from '../knowledge/projects.js';
import { COMMON, known, vocab } from '../knowledge/search.js';
import { KNOWN, REALW } from './known-words.js';
import { late } from '../late.js';
import { state } from '../state.js';

const osa = (a, b) => {
	const d = [...Array(a.length + 1)].map((_, i) => [i]);
	for (let j = 1; j <= b.length; j++) d[0][j] = j;
	for (let i = 1; i <= a.length; i++)
		for (let j = 1; j <= b.length; j++) {
			d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1]));
			if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
		}
	return d[a.length][b.length];
};
export const shortFor = {
	bild: 'build',
	bilt: 'built',
	builded: 'built',
	hwo: 'how',
	hw: 'how',
	waht: 'what',
	wath: 'what',
	wht: 'what',
	taht: 'that',
	teh: 'the',
	hte: 'the',
	whta: 'what',
	wehre: 'where',
	whre: 'where',
	whne: 'when',
	whens: 'when is',
	coom: 'como',
	cmo: 'como',
	qeu: 'que',
	cuanot: 'cuanto',
	cunto: 'cuanto',
	cuano: 'cuanto',
	dodne: 'donde',
	dond: 'donde',
	doens: 'does',
	deos: 'does',
	ahs: 'has',
	hsa: 'has',
	hvae: 'have',
	jsut: 'just',
	adn: 'and',
	nad: 'and',
	kiero: 'quiero',
	kiere: 'quiere',
	ke: 'que',
	xk: 'por que',
	qnd: 'cuando',
	cdo: 'cuando',
	bn: 'bien',
	toy: 'estoy',
	ta: 'esta',
	muxo: 'mucho',
	ablar: 'hablar',
	ase: 'hace',
	aser: 'hacer',
	aria: 'haria',
	aver: 'a ver',
	gonna: 'going to',
	wanna: 'want to',
	gotta: 'have to',
	lemme: 'let me',
	gimme: 'give me',
	dunno: 'do not know',
	idk: 'i do not know',
	cuz: 'because',
	coz: 'because',
	bc: 'because',
	rn: 'right now',
	btw: 'by the way',
	imo: 'in my opinion',
	wud: 'would',
	cud: 'could',
	shud: 'should',
	dis: 'this',
	dat: 'that',
	wen: 'when',
	hav: 'have',
	wrk: 'work',
	wrks: 'works',
	diff: 'different',
	prev: 'previous',
	curr: 'current',
	thats: 'that is',
	theres: 'there is',
	lets: 'let us',
	wont: 'will not',
	wouldnt: 'would not',
	shouldnt: 'should not',
	couldnt: 'could not',
	arent: 'are not',
	wasnt: 'was not',
	id: 'i would',
	ill: 'i will',
	wats: 'what is',
	stak: 'stack',
	tek: 'tech',
	wich: 'which',
	whic: 'which',
	proyect: 'project',
	proyects: 'projects',
	projet: 'project',
	experiance: 'experience',
	experince: 'experience',
	expirience: 'experience',
	developper: 'developer',
	enginer: 'engineer',
	recruter: 'recruiter',
	dificult: 'difficult',
	wat: 'what',
	becuase: 'because',
	u: 'you',
	ur: 'your',
	r: 'are',
	pls: 'please',
	plz: 'please',
	thx: 'thanks',
	ty: 'thanks',
	tks: 'thanks',
	wut: 'what',
	whats: 'what is',
	whos: 'who is',
	hows: 'how is',
	wheres: 'where is',
	whys: 'why is',
	hes: 'he is',
	shes: 'he is',
	dont: 'do not',
	didnt: 'did not',
	doesnt: 'does not',
	isnt: 'is not',
	cant: 'can not',
	hasnt: 'has not',
	im: 'i am',
	ive: 'i have',
	youre: 'you are',
	abt: 'about',
	exp: 'experience',
	xp: 'experience',
	yrs: 'years',
	yr: 'year',
	mths: 'months',
	q: 'que',
	k: 'que',
	xq: 'por que',
	pq: 'por que',
	porq: 'por que',
	pa: 'para',
	tb: 'tambien',
	tmb: 'tambien',
	dnd: 'donde',
	cv: 'cv',
	qe: 'que',
	msg: 'message',
	info: 'info',
	curro: 'trabajo',
	curra: 'trabaja',
	curraba: 'trabajaba',
	currado: 'trabajado',
	currar: 'trabajar',
	curros: 'trabajos',
	laburo: 'trabajo',
	chamba: 'trabajo',
	peli: 'pelicula',
	proyectazo: 'proyecto',
	repos: 'repo',
	proj: 'project',
	projs: 'projects',
	tech: 'tech',
	techs: 'technologies',
	langs: 'languages',
	dev: 'developer',
	devs: 'developers',
	mates: 'teammates',
	boss: 'manager',
};
export const words = s =>
	norm(s)
		.replace(/smith\.? ?ai\b/g, 'smith')
		.replace(/[’`´]/g, "'")
		.replace(/\bwon't\b/g, 'will not')
		.replace(/\bcan't\b/g, 'can not')
		.replace(/n't\b/g, ' not')
		.replace(/\b(what|who|how|where|why|when|he|she|it|that|there|here)'s\b/g, '$1 is')
		.replace(/'(re)\b/g, ' are')
		.replace(/'m\b/g, ' am')
		.replace(/'ve\b/g, ' have')
		.replace(/'d\b/g, ' would')
		.replace(/'ll\b/g, ' will')
		.replace(/'s\b/g, '')
		.replace(/[^a-z0-9#+./:$ -]/g, ' ')
		.replace(/(^|\s)-+|-+(?=\s|$)/g, ' ')
		.split(/\s+/)
		.map(w => w.replace(/^[./]+(?=.)|[./:]+$/g, ''))
		.filter(Boolean)
		.flatMap(w => (shortFor[w] || w).split(' '));
let targets;
export const spell = (w, first, raw) => {
	if (REALW.has(w) || (state.es && w.length > 6 && /[aeir](?:melo|mela|selo|sela|noslo|nosla|me|nos|lo|la|los|las|le|les|se|te)$/.test(w))) return w;
	if (/^(?:flechas?|enchufe|teclea|taladr\w+)$/.test(w)) return w;
	if (w.length < 4 || /[^a-z]/.test(w) || known(w) || KNOWN.has(w) || COMMON.has(w)) return w;
	if (!first && raw.includes(w[0].toUpperCase() + w.slice(1))) return w;
	if (/(.)\1\1/.test(w)) {
		const s = w.replace(/(.)\1\1+/g, '$1');
		if (known(s) || KNOWN.has(s)) return s;
	}
	{
		const t = {
			postgress: 'postgres',
			postgre: 'postgres',
			postgressql: 'postgresql',
			postgresq: 'postgresql',
			postgrsql: 'postgresql',
			postgesql: 'postgresql',
			postrgres: 'postgres',
			phyton: 'python',
			pyton: 'python',
			pithon: 'python',
			pyhton: 'python',
			pythn: 'python',
			piton: 'python',
			djanjo: 'django',
			djando: 'django',
			dyango: 'django',
			yango: 'django',
			tipescript: 'typescript',
			typescrip: 'typescript',
			typscript: 'typescript',
			javascrip: 'javascript',
			javscript: 'javascript',
			kubernete: 'kubernetes',
			kubernets: 'kubernetes',
			kuberntes: 'kubernetes',
			dokcer: 'docker',
			doker: 'docker',
			rediss: 'redis',
			celeri: 'celery',
			terrafrom: 'terraform',
			graphq: 'graphql',
			recat: 'react',
			raect: 'react',
		}[w];
		if (t) return t;
	}
	if (state.V && (state.V.at.has(w) || state.V.real.has(w)) && !/^(teh|adn|taht|waht)$/.test(w)) return w;
	targets ||= [...new Set([...vocab, ...KNOWN])].filter(t => t.length > 3);
	const max = w.length > 9 ? 2 : 1;
	let best = w,
		bd = max + 0.5;
	for (const t of targets) {
		if (Math.abs(t.length - w.length) > max) continue;
		if (w.startsWith(t) && t.length > 4) return w;
		if (t[0] !== w[0] && !(t[0] === w[1] && t[1] === w[0])) continue;
		if (w.length < 6 && t.length < w.length && !/(.)\1/.test(w)) continue;
		if (!state.es && state.V && !state.V.at.has(t) && !vocab.has(t)) continue;
		const d = osa(w, t) - (vocab.has(t) ? 0.1 : 0);
		if (d < bd) {
			bd = d;
			best = t;
		}
	}
	return best;
};

Object.assign(late, { words });
