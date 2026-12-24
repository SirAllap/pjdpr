import { KB, norm, syn, techOf } from './projects.js';

/* words that point at something without naming it */
export const ALIAS = {
	clarity:
		'recruiter|recruiters|recruiting|recruitment|recruited|sourcer|sourcing|talent|human resources|hr|rrhh|recursos humanos|reclutador|reclutamiento|reclutando|seleccion de personal|headhunter|clarity ai',
	self: 'freelance|freelancer|freelancing|self employed|autonomo|por su cuenta',
	reboot: 'bootcamp|reboot',
	trigo: 'aerospace|aeroespacial|railway|ferroviario|trigo',
	alavera: 'alavera|card game|cards game|juego de cartas|trading card|tcg',
	agentglass: 'agentglass|agent glass|agentglas',
	rigset: 'rigset|rig set|mouse app|la del raton',
	vecinal: 'vecinal|residents community|comunidad de vecinos|comunidades de vecinos|neighbours app',
	miranda: 'miranda|travl|travel dashboard|hotel',
	dietista: 'dietista|dietitian|dietician|nutricionista',
	gmf: 'gmf|mediacion|mediation',
	frogger: 'frogger|frog game',
	peekbeats: 'peekbeats|peek beats',
	'context-diet': 'context diet|contextdiet',
	'local-review': 'local review',
	quickshell: 'quickshell|popups',
	waybar: 'waybar',
	ccusage: 'ccusage',
	jev: 'jev|inbox plugin',
	photos: 'oxygen photos|unsplash|photo app',
	shop: 'oxygen shop|oxygenshop',
	keyboard: 'keyboard|keyboards|teclado|miryoku|corne|bcorne|keymap|home row',
	smith: 'smith|smithai|smith ai',
	nextpyme: 'nextpyme|next pyme',
	oxygen: 'oxygen|oxygen coworking',
	rumio: 'rumio|gps app|routes app|hiking app|app de rutas|la de rutas',
	fulla: 'fulla|money app|budget app|expenses app|app de gastos|la de gastos|la de las cuentas',
	solfa: 'solfa|music app|music player|la de musica|app de musica',
	swapkin: 'swapkin|swap kin',
	pawcook:
		'pawcook|paw cook|dog food|cat food|pet food|dog one|pets one|comida de perros|comida para perros|la de los perros|la de perros|la de mascotas',
};

export const STOP = new Set(
	'theme tema colores colors colour colours color palette paleta cambia change moss graphite copper something algo sabe saber thing things a an the of to in on for and or is are was be do does did he his him she it its i me my you your what which who how with has have any that this can could would about at from un una el la los las de del en y o es son que cual quien como con ha tiene su sus para por se lo le mi tu te al algo hay some tell show dime muestra muestrame ensename ver see used use uses usa usado build built make made hecho ever david please'.split(
		' ',
	),
);
const toks = s =>
	norm(s)
		.replace(/[^a-z0-9#+./ ]/g, ' ')
		.split(/\s+/)
		.map(w => w.replace(/^[./]+|[./]+$/g, ''))
		.filter(Boolean);
export const index = KB.map(d => {
	const m = new Map(),
		put = (s, w) =>
			toks(s).forEach(t => {
				t = syn.get(t) || t;
				m.set(t, Math.max(m.get(t) || 0, w));
			});
	put(d.en, 1);
	put(d.es, 1);
	put(d.words, 2);
	put(d.stack.join(' '), 2.5);
	put(d.name + ' ' + d.id, 5);
	return m;
});
export const vocab = new Set(
	[...KB.flatMap(d => toks(d.words + ' ' + d.name + ' ' + d.id)), ...syn.keys(), ...techOf.keys()].filter(w => w.length > 3),
);
const idf = t => Math.log(1 + KB.length / (1 + index.filter(m => m.has(t)).length));

export const known = w => STOP.has(w) || vocab.has(w) || techOf.has(w) || syn.has(w);
export const COMMON = new Set(
	'want know like love need with their there where when which work works working make time long year years best good great most does have open tell show help code page tour here about hire salary cost much many more from this that than then into over nice sabe saber some someone something thing things algun people backend frontend cuanto cuantos tiempo anos mejor codigo abre abrir quiero puedo puedes donde cuando algun alguna tour guia compara compare contra hola hello gracias thanks contact contactar correo email resume curriculum stack demo source surprise sorprendeme aqui sobre hizo hace antes entre first last'.split(
		' ',
	),
);

export const search = ws =>
	KB.map((d, i) => ({ d, s: ws.reduce((a, w) => a + (index[i].get(w) || 0) * idf(w), 0) }))
		.filter(x => x.s > 1.6)
		.sort((a, b) => b.s - a.s);
