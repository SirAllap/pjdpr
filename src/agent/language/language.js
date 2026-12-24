import { late } from '../late.js';
import { BOT } from '../../mascot/mascot.js';
import { $ } from '../../page/dom.js';
import { state } from '../state.js';

/* ---- language, memory, clock ---- */
export let seen = 'top';
export const L = (e, s) => (state.es ? s : e),
	say = d => (state.es ? d.es : d.en);
export const ESW = new Set(
		'ayudame ayudarme decidir llamarle escribirle decirme cuentame enseñame explicame guardame descargar pega pegas dime dame tienes disponibilidad inmediata inmediato preaviso incorporacion incorporarse incorporarte empezar buscas buscais ofrece cobrar cobras saber sabes cara cruz patito moneda pedimos que el la los las del en con para como cual cuales quien cuanto cuanta cuantos cuantas es son un una unos y su sus ha hace hizo hacia tiene dime abre abreme proyecto proyectos trabajo trabajos trabaja trabajaba hola gracias ensename ensena muestra muestrame sabe comparar compara mejor curro esta este esto eso donde cuando porque por algo mas cuentame quiero puedo puedes puede eres soy vive habla idiomas estudio estudios dejo entro llego fue era estuvo hay parones debiles fuertes disponible sueldo cobra edad novia perro teclado capa salta baila gira chiste adios vale venga dale otra otro sorprendeme abierto abierta ofertas busca buscando interesa pon ponlo ponla quita letra tecla devuelve devuelvela cambia pinta letras pagina deshazlo modo ayuda recomiendas aprender aprendo recomienda debo deberia dibuja dibujar mirar aburro aburrido aburrida puntos volvamos volver voltereta haz hazme analiza oferta hablame hablar de do me te se lo ya pero programador ensenamelo muestramelo y entonces tan si no cosas gente ni asi bien aqui ahi sus tus mi mis tio tia contratarle contratarlo contratar resumen linea seguro serio verdad repite codigo empresa entendido entiendes entiendo pedido acaricia vete escondete quitate duerme alguna vez navidad o dile diselo dale sube baja arriba abajo atras vuelve siguiente anterior sigue seguir seguimos continua adelante perfecto estupendo guay mola chulo chula jaja jajaja jajajaja guia guiame llevame acompaname paso visita recorrido recorre parada empieza empezamos manda mandale escribe imprime borra cierra repite terminar termina experiencia equipo solo remoto le les gusta si buenas buenos tal estas usa usaba usado nadie sirve funciona lenguajes tecnologias bases datos anos largo corto primero primer ultimo anterior'.split(
			' ',
		),
	),
	ENW = new Set(
		'the what which who how why where when is are was does did do he his him with for and show has have had open i you your it its there that this an hi hello thanks work worked works compare tell can could should would at of to in on any from by about job jobs project projects first last best long yes sure name live speak hire good she we they them his be been being will but not or so just like get got really why more than think want need me my one out up if no please make yourself mode change page site website undo letters looking open bigger mode party use'.split(
			' ',
		),
	);
export const lang = s => {
	if (state.forced !== null) {
		state.es = state.forced;
		state.forced = null;
		return BOT.lang(state.es);
	}
	const w = late.words(s),
		c =
			w.filter(x => ESW.has(x)).length +
			(/[¿¡ñáéíóú]/i.test(s) ? 2 : 0) +
			(/\b(?:he|ha|has|han) [a-z]+[ai]do\b|\bja(?:ja)+|\bno (?:me|se|te|lo) [a-z]/i.test(s) ? 2 : 0),
		e = w.filter(x => ENW.has(x)).length;
	if (c !== e) state.es = c > e;
	else if (!state.es && w.length > 1) {
		const o = w.filter(
			x =>
				x.length > 3 &&
				!/^(?:java|kafka|lambda|data|media|camera|area|idea|agenda|demo|video|photo|logo|hello|info|intro|also|into|piano|audio|mongo|yoga|pizza|extra|luna|alavera|vecinal|rumio|solfa|fulla|david|django|trigo|does|goes|this|visa|formula|drama|promo|euros?|tomatoe?s|gemini)$/.test(
					x,
				),
		);
		if (o.length > 1 && o.filter(x => /(?:[ao]s?|cion|iones|dad|ales|ial|icas?)$/.test(x)).length >= o.length * 0.67) state.es = true;
	}
	BOT.lang(state.es);
	$('#min').textContent = L('hide', 'ocultar');
};
export const span = d => {
	const t = new Date(),
		a = d.from,
		b = d.to || [t.getFullYear(), t.getMonth() + 1],
		m = (b[0] - a[0]) * 12 + (b[1] || 1) - (a[1] || 1) + (a[1] && d.to ? 1 : 0),
		y = Math.floor(m / 12),
		r = m % 12;
	return [y && `${y} ${y > 1 ? L('years', 'años') : L('year', 'año')}`, r && `${r} ${r > 1 ? L('months', 'meses') : L('month', 'mes')}`]
		.filter(Boolean)
		.join(L(' and ', ' y '));
};
export const list = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + L(' and ', ' y ') + a.at(-1));
