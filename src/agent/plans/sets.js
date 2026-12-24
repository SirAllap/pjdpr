import { ORDER } from '../knowledge/projects.js';
import { X } from '../language/known-words.js';
import { CLASS, CLIENT } from '../memory.js';

/* sets of projects */
export const LISTS = [
	[
		X('omarchy|hyprland|desktop (?:plugins?|tools?)|linux (?:tools?|apps?|plugins?)|plugins? de escritorio'),
		'For the Omarchy and Hyprland desktop:',
		'Para el escritorio Omarchy y Hyprland:',
		['rigset', 'solfa', 'swapkin', 'quickshell', 'waybar'],
	],
	[
		X('plugins?|extensions?|extensiones'),
		'Plugins and extensions:',
		'Plugins y extensiones:',
		['rigset', 'solfa', 'swapkin', 'context-diet', 'local-review', 'jev', 'accounts', 'ccusage'],
	],
	[
		X(
			'(?:built?|made?|make|do|did|hizo|hacia|programo|construyo) (?:\\w+ )?(?:while|mientras|during|durante) (?:\\w+ )?(?:\\w*stud\\w+|estudi\\w+)|class projects?|school projects?|student projects?|course ?work|projects? (?:from|at) (?:school|class|bootcamp)|proyectos? de (?:clase|curso|estudios|estudiante)|practicas',
		),
		'Made while he was studying, and kept apart from the rest:',
		'Los hizo mientras estudiaba, y van aparte del resto:',
		CLASS,
	],
	[
		X('clients?|client sites?|client work|customers?|clientes?|paid work'),
		'Two client sites. GMF Mediación was his first real client, with two meetings a week. He also worked with client needs at Nextpyme, alongside the CEO.',
		'Dos webs de clientes. GMF Mediación fue el primero de verdad, con dos reuniones por semana. En Nextpyme también trabajaba sobre lo que pedían los clientes, con el CEO.',
		CLIENT,
	],
	[
		X('open ?source|codigo abierto|public repos?|repos? publicos?|contribut\\w+|github projects?|free software|software libre|oss'),
		'Public on his GitHub:',
		'Públicos en su GitHub:',
		['agentglass', 'rigset', 'solfa', 'swapkin', 'fulla', 'rumio', 'pawcook', 'context-diet', 'local-review'],
	],
	[
		X('private|privados?|closed source|cerrados?'),
		'Two are private for now. I can describe them, but there is no link:',
		'Dos son privados por ahora. Puedo describirlos, pero no hay enlace:',
		['alavera', 'vecinal'],
	],
	[
		X('demos?|live sites?|(?:something|anything) (?:to|i can) try|try (?:something|one)|probar(?: algo)?|links?|enlaces?'),
		'These you can open right now:',
		'Estos los puedes abrir ahora mismo:',
		['agentglass', 'fulla', 'pawcook', 'frogger', 'dietista', 'gmf'],
	],
	[
		X('games?|juegos?|gaming|videojuegos?'),
		'Alavera is the big one. Frogger was a class project. Rigset is not a game, but it notices when you open one.',
		'Alavera es el grande. Frogger fue un proyecto de clase. Rigset no es un juego, pero se entera cuando abres uno.',
		['alavera', 'frogger', 'rigset'],
	],
	[
		X('(?:side|personal|own|pet) (?:projects?|work)|proyectos? (?:personal(?:es)?|propios?)'),
		'His own projects, in his order:',
		'Sus proyectos, en su orden:',
		ORDER,
	],
	[
		X('(?:small|smaller|other) (?:tools?|projects?)|tools?|herramientas?|utilidades|otros proyectos|more projects|mas proyectos'),
		'The smaller tools:',
		'Las herramientas pequeñas:',
		['context-diet', 'local-review', 'jev', 'accounts', 'quickshell', 'waybar', 'ccusage'],
	],
];
export const ROLES = [
	[
		X('data (?:scientist|science|analyst|engineer)|machine learning|ml|cientifico de datos|analista de datos|ingeniero de datos'),
		0,
		'data or machine learning',
		'datos o machine learning',
		['Python', 'PostgreSQL'],
		'He has Python and PostgreSQL, but nothing here shows data science or model training.',
		'Tiene Python y PostgreSQL, pero aquí no hay nada de ciencia de datos ni de entrenar modelos.',
	],
	[
		X('devops|sre|platform engineer|cloud engineer|sysadmin'),
		0,
		'DevOps',
		'DevOps',
		['Docker', 'AWS', 'Terraform', 'GitHub Actions', 'CI/CD', 'Nginx'],
		'It is part of his job at Smith.ai: cloud infrastructure, containers and CI/CD. He has never held a pure DevOps role, and there is no Kubernetes.',
		'Es parte de su trabajo en Smith.ai: infraestructura en la nube, contenedores y CI/CD. No ha tenido un puesto puro de DevOps, y no hay Kubernetes.',
	],
	[
		X('qa|tester'),
		0,
		'QA',
		'QA',
		['Testing', 'CI/CD'],
		'He writes automated tests at Smith.ai and works with QA, but he has not held a QA role.',
		'Escribe tests automáticos en Smith.ai y trabaja con QA, pero no ha tenido un puesto de QA.',
	],
	[
		X('(?:mobile|android|ios) (?:developer|engineer|dev)|desarrollador (?:movil|android|ios)'),
		0,
		'mobile',
		'móvil',
		['Kotlin', 'Android', 'React Native'],
		'He has built for phones on his own: Fulla in Kotlin, Rumio in React Native. No mobile job so far, and no Swift.',
		'Ha hecho apps por su cuenta: Fulla en Kotlin y Rumio en React Native. Ningún empleo de móvil hasta ahora, y nada de Swift.',
	],
	[
		X('designer|disenador|diseno|design|ux|ui|figma'),
		0,
		'design',
		'diseño',
		['React'],
		'He builds interfaces and practised UX/UI with Miro and Figma, but he is an engineer, not a designer.',
		'Construye interfaces y practicó UX/UI con Miro y Figma, pero es ingeniero, no diseñador.',
	],
	[
		X('full ?-?stack'),
		1,
		'full-stack',
		'full-stack',
		['Django', 'React', 'PostgreSQL', 'Docker'],
		'Yes. It is what he does at Smith.ai, and it was his title at TRIGO, Nextpyme and OXYGEN. At TRIGO he covered both sides alone.',
		'Sí. Es lo que hace en Smith.ai, y fue su puesto en TRIGO, Nextpyme y OXYGEN. En TRIGO llevaba las dos partes él solo.',
	],
	[
		X('front ?-?end|react developer'),
		1,
		'frontend',
		'frontend',
		['React', 'TypeScript', 'Next.js', 'Vue'],
		'Yes, though the backend comes first for him. He has built interfaces in every developer job, and at Smith.ai today it is TypeScript and Vue.',
		'Sí, aunque lo primero para él es el backend. Ha hecho interfaces en todos sus trabajos de desarrollo, y hoy en Smith.ai es con TypeScript y Vue.',
	],
	[
		X('back ?-?end|python developer|django developer'),
		1,
		'backend',
		'backend',
		['Python', 'Django', 'PostgreSQL', 'Redis', 'Docker'],
		'Yes, that is his home turf: Django, PostgreSQL and Docker. It is also his job now, at Smith.ai.',
		'Sí, es su terreno: Django, PostgreSQL y Docker. También es su trabajo actual, en Smith.ai.',
	],
];
