import { by, norm } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { intro1 } from './basics.js';
import { state } from '../state.js';

/* ---- his keyboard, the real one: what it is made of, and why ---- */
export const KBD = c => {
	const n =
			' ' +
			c.n.trim() +
			'  ' +
			norm(c.text || '')
				.replace(/[^a-z0-9ñ ]/g, ' ')
				.trim() +
			' ',
		X = r => r.test(n),
		k = c.w.length,
		other = (c.named || []).some(d => d && d !== by.keyboard);
	if (other || k > 18) return null;
	const kb = X(/ (?:keyboards?|teclados?|key ?boards?|miryoku) /),
		caps = X(/ (?:key ?caps?|keycaps?|klp|lame keycaps?) /) || (X(/ teclas /) && !X(/ (?:cuantas|pulsar|pulso|toco|combinacion|atajos?) /)),
		on = (state.topic === by.keyboard || /^kb/.test(state.lastK || '')) && k < 10,
		sure =
			X(/ (?:how many keys|cuantas teclas|knobs?|dials?|key ?switches|tilting kit|case 3d ?printed|carcasa) /) ||
			X(/ (?:what|which|que|q) (?:key ?|mx )?(?:switch|switches) /),
		at = kb || on || sure;
	if (!at && !caps) return null;
	const M = (k, en, es_, nx, src = 'cv') => ({ k, keep: 1, go: [by.keyboard], topic: by.keyboard, src, tell: L(en, es_), next: () => nx }),
		q1 = L('what keycaps are those?', '¿qué teclas son esas?'),
		q2 = L('why is it tilted?', '¿por qué está inclinado?'),
		q3 = L('show the mouse layer', 'enseña la capa del ratón'),
		q4 = L('what is Miryoku?', '¿qué es Miryoku?');
	if (
		X(/ (?:how many|cuantas) (?:\w+ )?(?:keys|teclas) /) ||
		(on &&
			X(/ (?:how many|cuantas) /) &&
			k < 6 &&
			!X(/ (?:layers?|capas?|hours?|horas?|years?|anos?|words?|palabras?|people|personas|projects?|proyectos) /))
	)
		return M(
			'kbn',
			'Fifty-six, 28 a hand. A full-size keyboard has over a hundred; the layers cover the difference without the hands moving.',
			'Cincuenta y seis, 28 por mano. Un teclado grande pasa de cien; la diferencia la ponen las capas, sin mover las manos.',
			[q4, q3],
		);
	if (X(/ (?:bluetooth|wireless|inalambric[oa]|wired|cable|cables|usb|usb c|batter\w+|bateria|pilas?|cord) /))
		return M(
			'kbwire',
			X(/ (?:why|por que) /)
				? 'Because a cable never needs charging. Each half has a USB-C port on its inner side and one lead joins them.'
				: 'With a cable. Each half has a USB-C port on its inner side and one lead joins the two. No Bluetooth, no batteries to forget about.',
			X(/ (?:why|por que) /)
				? 'Porque un cable no hay que cargarlo. Cada mitad tiene un USB-C en el lado de dentro y un cable las une.'
				: 'Con cable. Cada mitad tiene un USB-C en el lado de dentro y un cable las une. Ni Bluetooth ni pilas que olvidar.',
			[q1, q2],
		);
	if (
		X(
			/ (?:tilt\w*|crooked|curved?|bent|angled?|slant\w*|ergonomic\w*|torcid[oa]s?|inclinad[oa]s?|curvad[oa]s?|arquead[oa]s?|doblad[oa]s?|heights?|alturas?|raised|levantad[oa]s?) /,
		)
	)
		return M(
			'kbtilt',
			'A tilting kit: every row of switches sits at its own height and angle, so the keys curve towards the fingers instead of lying flat.',
			'Un tilting kit: cada fila va a su altura y con su ángulo, así que las teclas se curvan hacia los dedos en vez de estar planas.',
			[q1, L('is it wireless?', '¿es inalámbrico?')],
		);
	if (X(/ (?:switch|switches|interruptor\w*|linear|lineales|clicky|tactile|loud|noisy|noise|quiet|ruido|ruidoso|silencios[oa]|suena|suenan) /))
		return X(/ (?:loud|noisy|noise|quiet|ruido|ruidoso|silencios[oa]|suena\w*) /)
			? M(
					'kbnoise',
					"I only have it in 3D, and here it's silent. How it sounds at two in the morning is a question for David, or for Luna.",
					'Yo solo lo tengo en 3D, y aquí no suena. Cómo suena a las dos de la mañana habría que preguntárselo a David. O a Luna.',
					[q1, q2],
				)
			: M(
					'kbsw',
					"Clear ones with a red stem, and that's as far as my eyes go: the model isn't in my notes. Ask David, and clear your afternoon.",
					'Transparentes y con el vástago rojo, y hasta ahí llego: el modelo no está en mis notas. Pregúntaselo a David, y hazte un hueco esa tarde.',
					[q1, q2],
				);
	if (
		X(
			/ (?:buy|bought|price|cost|costs|expensive|cheap|sell|comprar\w*|compro|precio|cuesta|costo|caro|barato|vende\w*|where can i get|donde (?:se )?consig\w+) /,
		)
	)
		return M(
			'kbbuy',
			"What he paid isn't in my notes. The keycaps are the easy part: the models are free, there's a link under the board, and a 3D printer does the rest.",
			'Cuánto le costó no está en mis notas. Las teclas son lo fácil: los modelos son libres, tienes el enlace debajo del teclado, y el resto lo hace una impresora 3D.',
			[q1, L('how do I contact him?', '¿cómo le escribo?')],
		);
	if (X(/ (?:knobs?|dials?|wheels?|round things?|ruedas?|ruedecitas?|ruletas?|mandos?|perillas?|botones redondos|cosas redondas) /))
		return M(
			'kbknob',
			"Two aluminium knobs, one for each half. What he has them turning isn't in my notes. Mine only get dizzy.",
			'Dos mandos de aluminio, uno por mitad. Qué controla con ellos no está en mis notas. A mí solo me marean.',
			[q1, q2],
		);
	if (
		X(/ (?:colou?rs?|color|colores|white|blanco|blanca|lights?|rgb|luces|luz|glow\w*|brill\w*) /) &&
		!X(/ (?:mode|modo|dark|oscuro) /) &&
		(kb || (on && !X(/ (?:page|site|web|pagina|theme|tema|logo) /))) &&
		!X(/ (?:make|turn|paint|pon\w*|pinta\w*|change|cambia\w*) /)
	)
		return M(
			'kbcol',
			'White on white: case and keys. The colour comes from below, one light for each row, green at the top and violet by the thumbs.',
			'Blanco sobre blanco: carcasa y teclas. El color viene de abajo, una luz por fila: verde arriba y violeta en los pulgares.',
			[q1, q2],
		);
	if (X(/ (?:case|carcasa|caja|printed|impres[oa]s?|3d print\w*) /))
		return M(
			'kbcase',
			"A white 3D-printed case. Look at its sides and you'll see the printer's layers: I drew those too.",
			'Una carcasa blanca impresa en 3D. Mírale los lados y verás las capas de la impresora: esas también las dibujé.',
			[q1, q2],
		);
	if (caps || (on && X(/ (?:blank|letters?|legends?|en blanco|sin letras|letras) /)))
		return M(
			'kbcap',
			X(/ (?:blank|letters?|legends?|letras) /)
				? "His real ones are blank: no letters at all. I put them here so you can read the layers. He doesn't need them; I do."
				: 'KLP Lamé, by braindefender: low, soft squares with a hollow for the finger. The model above is drawn from the original files. One white lie: his real ones have no letters.',
			X(/ (?:blank|letters?|legends?|letras) /)
				? 'Las suyas de verdad van en blanco, sin una sola letra. Aquí están para que puedas leer las capas. Él no las necesita; yo sí.'
				: 'KLP Lamé, de braindefender: cuadrados bajos y suaves con un hueco para el dedo. El modelo de arriba sale de los archivos originales. Una mentira piadosa: las suyas de verdad no llevan letras.',
			[L('are they blank?', '¿van sin letras?'), q2],
		);
	if (X(/ (?:two|2|dos|split|halves|half|partido|dividido|separad[oa]s?|mitades) /) && !X(/ (?:years?|anos?|jobs?|trabajos?|projects?|proyectos?) /))
		return M(
			'kbsplit',
			'Each hand gets its own half, so they can sit as far apart as your shoulders. A cable joins them.',
			'Cada mano tiene su mitad, así que pueden ir tan separadas como los hombros. Un cable las une.',
			[q1, q2],
		);
	if (kb && X(/ (?:nerd|geek|friki|obsess\w*|obsesionad[oa]|mechanical|mecanico|enthusiast|weird|raro) /))
		return M(
			'kbnerd',
			"Here's the evidence: 56 keys, six layers, a layout of his own, blank keycaps and every row at its own angle. I'll let you be the judge.",
			'Estas son las pruebas: 56 teclas, seis capas, una distribución propia, teclas sin letras y cada fila con su ángulo. Tú dirás.',
			[q1, q2],
		);
	if (kb && X(/ (?:touch|press|play with|tocar\w*|pulsar\w*|jugar|probar\w*|try) /))
		return M(
			'kbtouch',
			"Please do. Tap a key and I'll run to it, or hold one and pull: it comes off.",
			'Toca, toca. Pulsa una tecla y voy corriendo, o mantenla y tira: se sale.',
			[q3, q1],
			'none',
		);
	if (kb && k < 6 && X(/ (?:ensena\w*|muestra\w*|muestrame) /)) return { ...intro1(by.keyboard), keep: 1 };
	if (kb && X(/ (?:3d|model|modelo|render) /) && X(/ (?:who|quien|how|como|made|designed|built|hizo|hecho|disen\w+) /))
		return M(
			'kb3d',
			"David wanted his real keyboard here, so it's drawn from photos of it, in three.js. The keycaps come from braindefender's original models.",
			'David quería aquí su teclado de verdad, así que está dibujado a partir de fotos, en three.js. Las teclas salen de los modelos originales de braindefender.',
			[q1, q2],
		);
	return null;
};
