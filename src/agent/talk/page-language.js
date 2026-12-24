import { by } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { BOT } from '../../mascot/mascot.js';
import { $ } from '../../page/dom.js';
import { LANG } from '../../page/language.js';
import { state } from '../state.js';

/* ---- the language of the page ---- */
/* the page itself in the other language: asked in either one, whatever the page is speaking now. It reads the raw text, before anything guesses */
let PGN = 0,
	pageAsked = null;
export const PAGE_LANGUAGE = text => {
	const q =
			' ' +
			text
				.toLowerCase()
				.normalize('NFD')
				.replace(/[\u0300-\u036f]/g, '')
				.replace(/[^a-z0-9]+/g, ' ')
				.trim() +
			' ',
		k = q.trim().split(' ').length,
		X = r => r.test(q);
	if (k > 16) return null;
	const ES9 = X(/ (?:spanish|spanis|spansh|spainish|espanol|espanhol|espnol|espaol|espanyol|espannol|castellano|castilian) /),
		EN9 = X(/ (?:english|englis|inglish|engish|enlgish|ingles|inglesa|ingle) /),
		OT = X(
			/ (?:french|frances|german|aleman|italian|italiano|portuguese|portugues|catalan|gallego|galician|euskera|basque|chinese|chino|japanese|japones|arabic|arabe|russian|ruso|dutch|polish|klingon|latin) /,
		);
	if (!ES9 && !EN9 && !OT && !X(/ (?:language|idioma|lang|lengua) /)) return null;
	const PPL = X(
			/ (?:he|his|him|david|speaks|habla|nivel|level|cv|resume|curriculum|interview|entrevista|escribe|code|coding|programming|programacion|learn|aprender|why|because|luna|alavera|rumio|fulla|pawcook|solfa|rigset|swapkin|vecinal|agentglass) /,
		),
		PG = X(
			/ (?:page|site|website|web|webpage|pagina|paginas|pag|sitio|interface|interfaz|ui|portfolio|portafolio|portafolios|idioma|language|lang|version|todo|everything|whole thing|all of it|textos?|texts?|botones|buttons|menus?|this|esto|hazla|ponla|ponmela|dejala|pasala|cambiala|traducela|traducemela|vuelvela|traduceme) /,
		),
		DO = X(
			/ (?:change|chage|swap|switch|swich|put|set|turn|translate|make|show|see|view|read|have|get|want|need|prefer|give|cambi\w*|camvia\w*|pon\w*|haz\w*|hacer|pasa\w*|traduc\w*|muestra\w*|ensena\w*|quiero|querria|prefiero|necesito|ver|verla|leer\w*|dame|puedes|podrias|se puede|can|could|available|disponible|hay|tienes|vuelve\w*|volver|back|go|deja\w*|esta|is|in|en|to|a) /,
		),
		was9 = !!pageAsked && state.lastQ === pageAsked,
		bare =
			k < 7 &&
			/^ (?:(?:please|por favor|porfa|ok|vale|and|y|now|ahora|in|en|to|a|al|back|otra|vez|de|nuevo|again|switch|change|cambia|cambiar|pon|ponlo|put|it|lo|make|turn|show|me|hazlo|full|all) )*(?:spanish|espanol|castellano|english|ingles)(?: (?:please|por favor|porfa|now|ahora|version|mode|modo|again|otra|vez))* $/.test(
				q,
			),
		flip =
			k < 9 && !ES9 && !EN9 && !OT && !PPL && X(/ (?:change|switch|swap|cambi\w*|otro|other|another) /) && X(/ (?:language|idioma|lang|lengua) /);
	const chip = v => (v ? 'pon la página en español' : 'put the page in English'),
		ask = (e, s) => (state.es ? s : e);
	if (OT && (PG || was9) && DO && !PPL)
		return (
			(pageAsked = text),
			{
				k: 'pglang',
				keep: 1,
				topic: undefined,
				src: 'none',
				tell: ask(
					'I only have two: English and Spanish. Pick one and I’ll turn the page over.',
					'Solo tengo dos: español e inglés. Elige uno y le doy la vuelta a la página.',
				),
				next: () => [ask('put the page in Spanish', 'pon la página en español'), ask('put the page in English', 'pon la página en inglés')],
			}
		);
	/* me, not the page */
	if (
		ES9 !== EN9 &&
		!PPL &&
		k < 10 &&
		!PG &&
		X(/ (?:you|tu|puedes|podemos|podria|hablas|hablar|hablame|contesta\w*|responde\w*|speak|talk|answer|reply|chat|charlar) /) &&
		!X(/ (?:translate|traduc\w*|last|ultima|that|eso) /)
	) {
		const v = ES9;
		state.es = v;
		BOT.lang(v);
		const on = (LANG.now === 'es') === v;
		return (
			(pageAsked = text),
			{
				k: 'pgtalk',
				keep: 1,
				topic: undefined,
				src: 'none',
				tell: v
					? 'Claro. Escríbeme en español y sigo en español.' + (on ? '' : ' Si quieres, le doy la vuelta también a la página.')
					: 'Sure. Write to me in English and I’ll stay in English.' + (on ? '' : ' I can turn the page over too, if you like.'),
				next: () => [...(on ? [] : [chip(v)]), v ? '¿qué hace ahora?' : 'what does he do now?'],
			}
		);
	}
	if (
		(ES9 !== EN9 &&
			!PPL &&
			((PG && DO) || (bare && (was9 || !state.lastQ || !X(/ (?:in|en) /) || X(/ (?:pon|put|cambia|cambiar|switch|change) /))) || (was9 && k < 9))) ||
		flip
	) {
		const v = flip ? LANG.now === 'en' : ES9,
			on = (LANG.now === 'es') === v;
		state.es = v;
		BOT.lang(v);
		PGN++;
		return (
			(pageAsked = text),
			{
				k: 'pglang',
				keep: 1,
				topic: undefined,
				src: 'none',
				act: on ? undefined : () => LANG.set(v ? 'es' : 'en'),
				tell: on
					? v
						? 'Ya está en español. Sube y compruébalo, que yo espero.'
						: 'It’s in English already. Scroll up and check, I’ll wait.'
					: (v
							? [
									'Hecho: toda la página en español, botones incluidos. Lo que sale dibujado en los vídeos se queda en inglés.',
									'Listo, ya habla español entera. Si la quieres otra vez en inglés, pídemelo en el idioma que te salga.',
								]
							: [
									'Done: the whole page is in English, buttons and all.',
									'There you go, English from top to bottom. Ask me in either language when you want it back.',
								])[PGN % 2],
				next: () => [
					v ? '¿qué hace ahora?' : 'what does he do now?',
					v ? '¿cuál es el mejor proyecto?' : 'which project is best?',
					v ? 'pon la página en inglés' : 'put the page in Spanish',
				],
			}
		);
	}
	/* "in Spanish", after an answer: the page turns, and the answer comes again */
	if (bare && ES9 !== EN9 && state.lastQ) {
		const v = ES9;
		if ((LANG.now === 'es') !== v) LANG.set(v ? 'es' : 'en');
		return { again: state.lastQ, force: v, keep: 1 };
	}
	/* and his languages, which are another matter */
	if (PPL && X(/ (?:cv|resume|curriculum) /) && (ES9 || EN9) && k < 11)
		return {
			k: 'cvlang',
			keep: 1,
			topic: undefined,
			src: 'cv',
			tell: ask(
				'The CV is in English, only. The page is in both: ask and I’ll turn it over.',
				'El CV está solo en inglés. La página sí está en los dos: pídemelo y le doy la vuelta.',
			),
			next: () => [
				ask('open the cv', 'abre el cv'),
				LANG.now === 'en' ? ask('put the page in Spanish', 'pon la página en español') : ask('put the page in English', 'pon la página en inglés'),
			],
		};
	if (ES9 && !EN9 && k < 9 && X(/ (?:he|david|speaks|habla) /) && X(/ (?:speak|speaks|habla|know|sabe|fluent) /) && !X(/ (?:you|tu|page|web) /))
		return {
			k: 'spk25',
			keep: 1,
			go: [by.about],
			topic: by.about,
			src: 'cv',
			tell: ask(
				'It’s his first language. English is the one he works in, at a professional level.',
				'Es su lengua materna. En inglés trabaja, a nivel profesional.',
			),
			next: () => [ask('where does he live?', '¿dónde vive?'), ask('is he used to remote work?', '¿está acostumbrado al remoto?')],
		};
	return null;
};
addEventListener('pagelang', e => {
	state.es = e.detail === 'es';
	$('#min').textContent = L('hide', 'ocultar');
});
if (LANG.now === 'es') {
	state.es = true;
	BOT.lang(true);
}
