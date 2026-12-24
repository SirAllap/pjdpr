import { evidence } from '../knowledge/evidence.js';
import { X } from '../language/known-words.js';
import { L } from '../language/language.js';

/* technology families */
export const CATS = [
	[
		'databases',
		'bases de datos',
		X('databases?|dbs?|sql|nosql|bases? de datos|bbdd'),
		['PostgreSQL', 'PostGIS', 'MySQL', 'MongoDB', 'SQLite', 'Redis', 'Supabase'],
	],
	[
		'programming languages',
		'lenguajes de programación',
		X(
			'programming languages?|coding languages?|languages? (?:does|did) he (?:code|program|write)\\w*|lenguajes?(?: de programacion)?|languages? (?:does he )?(?:know|use)s?',
		),
		['Python', 'TypeScript', 'JavaScript', 'PHP', 'Kotlin', 'QML', 'Bash'],
	],
	[
		'frameworks',
		'frameworks',
		X('frameworks?|librar(?:y|ies)|librerias?'),
		['Django', 'React', 'Next.js', 'Vue', 'Laravel', 'React Native', 'Express'],
	],
	[
		'infrastructure',
		'infraestructura',
		X('devops|cloud|infra|infrastructure|infraestructura|deploy\\w*|despliegues?|desplegar|nube|servers?|servidores?|sysadmin|hosting'),
		['Docker', 'Nginx', 'AWS', 'CI/CD', 'Linux'],
	],
	[
		'mobile',
		'móvil',
		X('mobile(?: apps?| development| dev)?|phone apps?|apps? (?:de )?movil(?:es)?|movil(?:es)?|smartphone'),
		['Kotlin', 'Android', 'React Native'],
	],
	['real time', 'tiempo real', X('real ?time|tiempo real|live systems?|websockets?'), ['WebSockets', 'Redis', 'Celery']],
];
export const catPlan = ([a, b, , ts]) => {
	const r = ts.map(t => [t, evidence(t)]).filter(([, e]) => e.length),
		ds = [...new Set(r.flatMap(([, e]) => e))];
	return {
		step: [L('search', 'buscar'), L(a, b), String(r.length)],
		go: ds.slice(0, 1),
		terms: ts,
		tell: L(`What shows up in his work for ${a}, and where:`, `Lo que aparece en su trabajo sobre ${b}, y dónde:`),
		rows: r.map(([t, e]) => [
			1,
			t,
			e
				.slice(0, 3)
				.map(d => d.name)
				.join(', ') + (e.length > 3 ? L(` and ${e.length - 3} more`, ` y ${e.length - 3} más`) : ''),
		]),
		next: () => [
			L(`how long with ${r[0][0]}?`, `¿cuánto tiempo con ${r[0][0]}?`),
			L('what is his strongest skill?', '¿cuál es su punto fuerte?'),
			L('match a job offer', 'analiza una oferta'),
		],
	};
};
