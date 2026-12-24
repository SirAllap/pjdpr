import { L, say, span } from '../language/language.js';
import { JOBS } from '../../page/jobs.js';
import { state } from '../state.js';

export const PATH = ['smith', 'trigo', 'nextpyme', 'oxygen', 'self', 'clarity', 'reboot'];
export const DUTY = {
	smith: [
		[
			'Backend services and APIs with Python and Django.',
			'Web interfaces with TypeScript and Vue.',
			'Automated tests and code reviews, plus performance, reliability and security.',
			'Cloud infrastructure, containers and CI/CD.',
			'Third-party services and LLM integrations.',
		],
		[
			'Servicios y APIs de backend con Python y Django.',
			'Interfaces web con TypeScript y Vue.',
			'Tests automáticos y revisiones de código, además de rendimiento, fiabilidad y seguridad.',
			'Infraestructura en la nube, contenedores y CI/CD.',
			'Integraciones con servicios de terceros y LLM.',
		],
	],
	trigo: [
		0,
		[
			'Era el único desarrollador, responsable de backend y frontend.',
			'Analizaba requisitos, desarrollaba funcionalidades nuevas y refactorizaba las existentes.',
			'Mucha autonomía en todo el proceso, en sprints de dos semanas con dailies.',
			'Usaba Docker, Nginx y PostgreSQL, y probaba las APIs con Postman.',
		],
	],
	nextpyme: [
		0,
		[
			'Trabajaba con el CEO para convertir lo que necesitaban los clientes en soluciones web.',
			'Aplicaciones full-stack con React, Next.js, Vue, Node.js y Laravel.',
			'Integraba APIs REST, con tareas diarias en Node para mantener los datos al día.',
			'Interfaces adaptables con Bootstrap y Tailwind CSS.',
		],
	],
	oxygen: [
		0,
		[
			'Aplicaciones web full-stack, con enfoque mobile-first.',
			'Las desarrollaba y probaba con React, Redux, Node.js, Express y MongoDB.',
			'Creaba y consumía APIs REST.',
			'Metodología Agile, revisión de código y pair programming.',
		],
	],
	clarity: [
		0,
		[
			'Buscaba candidatos para los puestos abiertos.',
			'Entró como Junior Sourcer y pasó a Talent Acquisition Associate en octubre de 2022.',
			'Mantenía la base de datos, filtraba candidatos y hacía las primeras entrevistas.',
		],
	],
	reboot: [
		0,
		[
			'Desarrollo web full-stack, trabajando en equipo.',
			'Aplicaciones con Vue, Node.js, Express y MongoDB.',
			'APIs probadas con Postman y desplegadas en Heroku y Netlify.',
			'UX/UI con Miro y Figma.',
		],
	],
};
JOBS.forEach(([id, , , , , , line, did]) => {
	if (DUTY[id]) DUTY[id][0] = [line, ...did];
});
export const ROLE = {
	smith: 'Software Engineer',
	trigo: 'Full-stack Developer',
	nextpyme: 'Junior Full-stack Developer',
	oxygen: 'Full-stack Developer',
	clarity: 'Talent Acquisition Associate',
};
export const duty = (R, d) => {
	const u = DUTY[d.id]?.[state.es ? 1 : 0],
		when = d.to ? L(' for ', ' durante ') + span(d) : L(' since January 2026', ' desde enero de 2026');
	R.tell(
		d.id === 'reboot'
			? L('He studied full-stack web development at Reboot Academy', 'Estudió desarrollo web full-stack en Reboot Academy') + when + '.'
			: d.id === 'self'
				? say(d)
				: d.to
					? L(`He was ${ROLE[d.id]} at ${d.name}${when}. What he did there:`, `Fue ${ROLE[d.id]} en ${d.name}${when}. Lo que hacía allí:`)
					: L(`He has been a ${ROLE[d.id]} at ${d.name}${when}. What he does there:`, `Es ${ROLE[d.id]} en ${d.name}${when}. Lo que hace allí:`),
	);
	if (u) R.points(u);
};
export const more = d => {
	const i = PATH.indexOf(d.id);
	return [
		d.to ? L('how long was he there?', '¿cuánto tiempo estuvo allí?') : L('how long has he been there?', '¿cuánto tiempo lleva allí?'),
		...(PATH[i + 1] ? [L('and before that?', '¿y antes de eso?')] : []),
	];
};
