import { DUTY, PATH, ROLE } from '../knowledge/duties.js';
import { F } from '../knowledge/notes.js';
import { by } from '../knowledge/projects.js';
import { L, list, say, span } from '../language/language.js';
import { T, follow, tick1, vary, when } from '../memory.js';

/* ---- one plan per kind of answer ---- */
export const NO = (k = '') =>
	vary(
		'no' + k,
		L("My notes don't say, and I won't guess.", 'Mis notas no lo dicen y no me lo voy a inventar.'),
		L("That isn't written down anywhere I can read.", 'Eso no está escrito en nada que yo pueda leer.'),
		L("I don't have that one. Better a gap than a made-up answer.", 'Eso no lo tengo. Mejor un hueco que una respuesta inventada.'),
	);
export const askHim = () => L('how do I contact him?', '¿cómo le contacto?');
export const gateMail = (s1, s2) => ['david.pr.developer@gmail.com', 'mailto:david.pr.developer@gmail.com?subject=' + encodeURIComponent(L(s1, s2))];
export const jobPlan = (d, lead) => {
	tick1(d, 'duty');
	const u = d.id === 'self' ? null : T(DUTY[d.id]),
		w = d.to ? L(' for ', ' durante ') + span(d) : L(' since January 2026', ' desde enero de 2026');
	const t =
		d.id === 'reboot'
			? L('He studied full-stack web development at Reboot Academy', 'Estudió desarrollo web full-stack en Reboot Academy') + w + '.'
			: d.id === 'self'
				? say(d)
				: d.to
					? L(`He was ${ROLE[d.id]} at ${d.name}${w}. What he did there:`, `Fue ${ROLE[d.id]} en ${d.name}${w}. Lo que hacía allí:`)
					: L(`He has been a ${ROLE[d.id]} at ${d.name}${w}. What he does there:`, `Es ${ROLE[d.id]} en ${d.name}${w}. Lo que hace allí:`);
	return { go: [d], tell: [...(lead ? [lead] : []), t, ...(d.id === 'self' ? [T(F.self.duty)] : [])], points: u, topic: d, next: () => follow(d) };
};
export const intro1 = d => {
	tick1(d, 'say');
	return { go: [d], step: [L('find', 'buscar'), d.name, '1'], tell: say(d), topic: d, next: () => follow(d) };
};
export const stackPlan = d => {
	tick1(d, 'stack');
	return {
		go: [d],
		terms: d.stack,
		topic: d,
		tell:
			d.id === 'smith'
				? L(
						'Behind: Python, Django, PostgreSQL, Redis and Celery. In front: TypeScript and Vue. Around it: Docker, AWS, Terraform and GitHub Actions. And REST APIs and LLM integrations.',
						'Por detrás: Python, Django, PostgreSQL, Redis y Celery. Por delante: TypeScript y Vue. Alrededor: Docker, AWS, Terraform y GitHub Actions. Y APIs REST e integraciones con LLM.',
					)
				: F[d.id]?.stack
					? T(F[d.id].stack)
					: d.id === 'clarity'
						? L(
								'No code there: it was a talent role. Sourcing, a candidate database, screening and first interviews.',
								'Allí no programaba: era un puesto de talento. Búsqueda, base de datos de candidatos, filtro y primeras entrevistas.',
							)
						: d.stack.length
							? `${d.name}: ${list(d.stack)}.`
							: L('No stack listed for that one.', 'No tengo su stack.'),
		next: () => [...(d.stack[0] ? [L(`where else does he use ${d.stack[0]}?`, `¿dónde más usa ${d.stack[0]}?`)] : []), ...follow(d, 2)],
	};
};
export const leftPlan = d => {
	tick1(d, 'left');
	const nx = by[PATH[PATH.indexOf(d.id) - 1]];
	if (!d.to)
		return {
			go: [d],
			topic: d,
			tell: L("He hasn't left. Smith.ai is where he works now.", 'No se ha ido. Smith.ai es donde trabaja ahora.'),
			next: () => follow(d),
		};
	const gap = (nx.from[0] - d.to[0]) * 12 + nx.from[1] - d.to[1],
		a = d.name,
		b = nx.name,
		s = nx.id === 'self' ? L('freelancing', 'el trabajo de autónomo') : b;
	return {
		go: [d],
		topic: d,
		src: 'none',
		tell: [
			NO('left'),
			gap < 0
				? L(
						`What the dates show: he started at ${b} in ${when(nx.from)} and ${d.id === 'self' ? 'freelanced' : 'stayed at ' + a} until ${when(d.to)}, so the two overlapped.`,
						`Lo que dicen las fechas: empezó en ${b} en ${when(nx.from)} y ${d.id === 'self' ? 'siguió como autónomo' : 'siguió en ' + a} hasta ${when(d.to)}, así que coincidieron.`,
					)
				: gap === 0
					? L(
							`What the dates show: ${a} ended in ${when(d.to)}, the same month ${s} started.`,
							`Lo que dicen las fechas: ${a} terminó en ${when(d.to)}, el mismo mes en que empezó ${s}.`,
						)
					: L(
							`What the dates show: ${a} ended in ${when(d.to)} and ${s} started the next month, with no gap.`,
							`Lo que dicen las fechas: ${a} terminó en ${when(d.to)} y ${s} empezó al mes siguiente, sin parón.`,
						),
		],
		next: () => [L('and after that?', '¿y después de eso?'), L('any gaps?', '¿hay parones?'), askHim()],
	};
};
