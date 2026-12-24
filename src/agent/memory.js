import { PATH } from './knowledge/duties.js';
import { evidence } from './knowledge/evidence.js';
import { F } from './knowledge/notes.js';
import { by } from './knowledge/projects.js';
import { L } from './language/language.js';
import { state } from './state.js';

/* ---- memory ---- */
const told = {},
	turn = {};

export const vary = (k, ...a) => a[(turn[k] = (turn[k] ?? -1) + 1) % a.length];
export const tick1 = (d, a) => {
	(told[d.id] ||= new Set()).add(a);
};
export const T = p => p[state.es ? 1 : 0];
export const PROJ = d => d.type === 'project' || d.type === 'tool',
	CLASS = ['miranda', 'peekbeats', 'frogger', 'photos', 'shop'],
	CLIENT = ['dietista', 'gmf'];
const mon = [
	'January enero',
	'February febrero',
	'March marzo',
	'April abril',
	'May mayo',
	'June junio',
	'July julio',
	'August agosto',
	'September septiembre',
	'October octubre',
	'November noviembre',
	'December diciembre',
].map(s => s.split(' '));
export const when = ([y, m]) => L(mon[m - 1][0] + ' ' + y, mon[m - 1][1] + ' de ' + y);
export const nowYM = () => {
	const t = new Date();
	return [t.getFullYear(), t.getMonth() + 1];
};
export const techMonths = t => {
	const S = new Set();
	evidence(t)
		.filter(d => d.type === 'job' && d.id !== 'reboot')
		.forEach(d => {
			for (let i = 0; i < months(d); i++) S.add(d.from[0] * 12 + d.from[1] + i);
		});
	return S.size;
};
export const months = d => {
	const b = d.to || nowYM();
	return (b[0] - d.from[0]) * 12 + b[1] - d.from[1] + 1;
};
export const human = m => {
	const y = Math.floor(m / 12),
		r = m % 12;
	return [y && `${y} ${y > 1 ? L('years', 'años') : L('year', 'año')}`, r && `${r} ${r > 1 ? L('months', 'meses') : L('month', 'mes')}`]
		.filter(Boolean)
		.join(L(' and ', ' y '));
};
export const JOBSBY = () => PATH.map(i => by[i]);

/* questions that would still be worth asking about something */
const ASKS = {
	why: ['why did he build it?', '¿por qué lo hizo?'],
	how: ['how does it work?', '¿cómo funciona?'],
	feat: ['what can it do?', '¿qué puede hacer?'],
	data: ['is my data safe?', '¿es seguro?'],
	plat: ['where does it run?', '¿dónde funciona?'],
	free: ['is it open source?', '¿es de código abierto?'],
	scale: ['how big is it?', '¿cómo de grande es?'],
	hard: ['what was the hard part?', '¿qué fue lo difícil?'],
	who: ['who is it for?', '¿para quién es?'],
	name: ['why that name?', '¿por qué ese nombre?'],
	devices: ['which devices?', '¿qué dispositivos?'],
	status: ['is it finished?', '¿está terminado?'],
	stack: ['and its stack?', '¿y su stack?'],
};
const JASKS = {
	duty: ['what did he do there?', '¿qué hacía allí?'],
	stack: ['what did he use there?', '¿qué usaba allí?'],
	alone: ['was he on a team?', '¿trabajaba en equipo?'],
	where: ['was it remote?', '¿era en remoto?'],
	long: ['how long was he there?', '¿cuánto tiempo estuvo allí?'],
	left: ['why did he leave?', '¿por qué lo dejó?'],
};
const NOWHY = ['alavera', 'vecinal', 'rumio'];
const can = (d, a) => (a === 'why' && NOWHY.includes(d.id) ? false : a === 'stack' ? d.stack.length > 1 : !!F[d.id]?.[a]);
export const follow = (d, n = 3) => {
	const t = told[d.id] || new Set();
	if (d.type === 'job') {
		const i = PATH.indexOf(d.id),
			o = ['duty', 'stack', 'alone', 'long', 'where']
				.filter(a => !t.has(a) && (a !== 'stack' || d.stack.length > 1) && (a !== 'left' || (d.to && d.id !== 'reboot')))
				.map(a =>
					d.to
						? T(JASKS[a])
						: {
								duty: L('what does he do there?', '¿qué hace allí?'),
								stack: L('what does he use there?', '¿qué usa allí?'),
								alone: L('is he on a team?', '¿trabaja en equipo?'),
								where: L('is it remote?', '¿es en remoto?'),
								long: L('how long has he been there?', '¿cuánto tiempo lleva allí?'),
							}[a],
				)
				.slice(0, n - 1);
		return [
			...o,
			...(d.id === 'reboot' && o.length < 2 ? [L('his class projects?', '¿sus proyectos de clase?')] : []),
			...(PATH[i + 1] ? [L('and before that?', '¿y antes de eso?')] : [L('and after that?', '¿y después de eso?')]),
		];
	}
	if (d.id === 'about')
		return [
			L('how did he get into tech?', '¿cómo llegó a la programación?'),
			L('what does he care about?', '¿qué le importa?'),
			L('why should I hire him?', '¿por qué contratarle?'),
		].slice(0, n);
	if (d.id === 'keyboard')
		return [
			L('show the mouse layer', 'enseña la capa del ratón'),
			...(t.has('why') ? [] : [L('why that layout?', '¿por qué esa distribución?')]),
			L('what editor does he use?', '¿qué editor usa?'),
		];
	const o = Object.keys(ASKS)
		.filter(a => !t.has(a) && can(d, a))
		.map(a => T(ASKS[a]));
	if ((d.demo || d.code) && !t.has('open')) o.splice(1, 0, L(`open ${d.name}`, `abre ${d.name}`));
	return [...o.slice(0, n - 1), ...(PROJ(d) ? [L('something similar', 'algo parecido')] : [])].slice(0, n);
};

export { told };
