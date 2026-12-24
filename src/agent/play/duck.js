/* ---- things the page does with you, not for you: the letters vote, the duck listens, the coin falls ---- */
export const DUCKS = [
	['What did you expect to happen?', '¿Qué esperabas que pasara?'],
	['And what happens instead? Word for word.', '¿Y qué pasa en su lugar? Palabra por palabra.'],
	['Did you check that, or are you assuming it?', '¿Eso lo has comprobado o lo das por hecho?'],
	['When did it last work?', '¿Cuándo funcionó por última vez?'],
	['What changed since then?', '¿Qué ha cambiado desde entonces?'],
	['Explain that line to me as if I were a duck.', 'Explícame esa línea como si yo fuera un pato.'],
	['What is the smallest case that still breaks?', '¿Cuál es el caso más pequeño que todavía falla?'],
	['Read me the error. All of it, not the last line.', 'Léeme el error. Entero, no la última línea.'],
	["Is that the file that's actually running?", '¿Seguro que ese es el fichero que se está ejecutando?'],
	['What would you tell a colleague who asked you this?', '¿Qué le dirías a un compañero que te preguntara esto?'],
	['Who else touches that value?', '¿Quién más toca ese valor?'],
	["If you're right, what else should be broken too?", 'Si tienes razón, ¿qué más tendría que estar roto?'],
	['Have you slept?', '¿Has dormido?'],
	['Say it again, slower.', 'Dímelo otra vez, más despacio.'],
	["What is the one thing you haven't looked at because it can't be that?", '¿Qué es lo único que no has mirado porque «no puede ser eso»?'],
	['Mm-hm.', 'Ajá.'],
];
export const DUCKW = [
	[
		/ (?:works? on my machine|en mi (?:maquina|ordenador) (?:va|funciona)) /,
		"Then what does your machine have that the other one doesn't?",
		'¿Y qué tiene tu máquina que no tenga la otra?',
	],
	[
		/ (?:null|undefined|none|nan|nil|nulo) /,
		'Who was supposed to fill it, and did they arrive on time?',
		'¿Quién tenía que rellenarlo, y llegó a tiempo?',
	],
	[/ (?:cache|cached|cachead\w*) /, 'Clear it. Now, is it still broken?', 'Bórrala. Y ahora, ¿sigue roto?'],
	[
		/ (?:css|z index|align|center|centrar|div) /,
		'Put a red border on everything. Which box is lying to you?',
		'Ponle un borde rojo a todo. ¿Qué caja te está mintiendo?',
	],
	[
		/ (?:async|await|promise|race|sometimes|a veces|random\w*|flaky|aleatori\w*) /,
		'So it depends on who gets there first. Who gets there first?',
		'Entonces depende de quién llegue antes. ¿Quién llega antes?',
	],
	[/ (?:tests?|testing) /, 'Does the test fail for the reason you think it fails?', '¿El test falla por lo que tú crees que falla?'],
	[
		/ (?:prod|production|produccion|deploy\w*|despleg\w*) /,
		'What is different in production? Say it out loud, even the obvious.',
		'¿Qué hay distinto en producción? Dilo en voz alta, hasta lo obvio.',
	],
	[/ (?:api|request|endpoint|404|500|401|403|cors) /, 'What does the server say it received?', '¿Qué dice el servidor que ha recibido?'],
	[/ (?:off by one|loop|bucle|index|indice) /, 'What happens on the first turn, and on the last?', '¿Qué pasa en la primera vuelta, y en la última?'],
	[/ (?:slow|lento|performance|memory|memoria) /, 'Have you measured it, or does it feel slow?', '¿Lo has medido, o te parece lento?'],
	[/ (?:merge|git|rebase|branch|rama) /, 'Which commit is the last good one?', '¿Cuál es el último commit bueno?'],
	[
		/ (?:date|dates|timezone|utc|fecha\w*|zona horaria) /,
		"It's always the time zone. Which one is it in?",
		'Siempre es la zona horaria. ¿En cuál está?',
	],
	[
		/ (?:the ai|chatgpt|claude|copilot|la ia|agent|agente) /,
		"And what did it assume that you didn't tell it?",
		'¿Y qué dio por hecho que tú no le dijiste?',
	],
];
export const hashQ = s => {
	let h = 7;
	for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
	return h;
};
export let voted = new Set();
