import { by, norm } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { late } from '../late.js';
import { BOT } from '../../mascot/mascot.js';
import { $, calm } from '../../page/dom.js';

/* ---- nine covers, your finger and his back turned. It is arithmetic: colour is odd, and he counts ---- */
const MAGIC = R => {
	const pool = (window.TEX || []).map(t => t[0]),
		pic = Object.fromEntries(window.TEX || []),
		n = (MAGIC.n = (MAGIC.n || 0) + 1),
		win = pool[n === 1 ? Math.max(0, pool.indexOf('alavera')) : (Math.random() * pool.length) | 0],
		rest = pool
			.filter(i => i !== win)
			.sort(() => Math.random() - 0.5)
			.slice(0, 8),
		ids = [...rest.slice(0, 4), win, ...rest.slice(4)];
	if (ids.length < 9) return;
	const box = document.createElement('div');
	box.className = 'gw mg';
	box.innerHTML = `<div class="bd">${ids.map((i, k) => `<i class="${k % 2 ? 'dull' : ''}"><img alt="${by[i].name}" src="${pic[i]}"></i>`).join('')}</div><p class="qq" aria-live="polite"></p><div class="yn"><button type="button"></button></div>`;
	R.r.append(box);
	const T = [...box.querySelectorAll('.bd i')],
		qq = box.querySelector('.qq'),
		b = box.querySelector('button'),
		ways = L('up, down or sideways', 'arriba, abajo o a los lados');
	let s = 0;
	/* cell by cell: who can still be under the finger after each count. 5 leaves the odd ones empty; 3 leaves only the middle */
	const STEP = [
		[
			[],
			L('Put a finger on any cover in colour. Don’t tell me which.', 'Pon un dedo en cualquier portada con color. No me digas cuál.'),
			L('It’s there', 'Ya está'),
		],
		[
			[],
			L(
				`I’m not looking. Move your finger 5 times, one cover at a time: ${ways}. Changing your mind is allowed.`,
				`No miro. Mueve el dedo 5 veces, de portada en portada: ${ways}. Puedes volver atrás.`,
			),
			L('Done, 5', 'Hecho, 5'),
		],
		[
			[2, 6, 8],
			L('You’re not on any of those three, so they go. Now move 2 times.', 'En esas tres no estás, así que fuera. Ahora muévete 2 veces.'),
			L('Done, 2', 'Hecho, 2'),
		],
		[[0], L('Not on that one either. Move 3 times.', 'En esa tampoco. Muévete 3 veces.'), L('Done, 3', 'Hecho, 3')],
		[
			[1, 3, 5],
			L('Getting warm. The last ones: move 4 times. Back and forth counts.', 'Caliente, caliente. Las últimas: muévete 4 veces. Ir y volver cuenta.'),
			L('Done, 4', 'Hecho, 4'),
		],
		[[7], '', ''],
	];
	const show = () => {
			const [gone, say9, go] = STEP[s];
			gone.forEach((k, j) => setTimeout(() => T[k].classList.add('down'), calm.matches ? 0 : j * 110));
			qq.textContent = say9;
			b.textContent = go;
			BOT.back(s > 0 && s < 5);
			if (s === 5) {
				box.querySelector('.yn').remove();
				qq.textContent = '…';
				setTimeout(
					() => {
						const d = by[win];
						T[4].classList.add('won');
						qq.textContent = L(`Your finger is on ${d.name}. You can lift it now.`, `Tienes el dedo en ${d.name}. Ya lo puedes levantar.`);
						BOT.back(false);
						BOT.trick('spin');
						R.acts([
							[
								L('How did you do that?', '¿Cómo lo has hecho?'),
								c => {
									c.disabled = true;
									R.tell(
										L(
											"Odd and even. You start on colour and every move switches between colour and grey, so after 5 moves you're on grey, always. I only take away covers you can't be on, and the last count leaves you one place to be. The free will was decorative.",
											'Pares e impares. Empiezas en color y cada paso cambia entre color y gris, así que tras 5 pasos siempre estás en gris. Yo solo quito portadas donde no puedes estar, y la última cuenta te deja un único sitio. Lo de elegir era decorativo.',
										),
									);
								},
							],
							[L('Again', 'Otra vez'), () => late.ask(L('do a magic trick', 'haz un truco de magia'))],
						]);
						end();
					},
					calm.matches ? 0 : 900,
				);
			}
			end();
		},
		end = () => {
			const l = $('#log');
			setTimeout(
				() =>
					l.scrollTo({
						top: l.scrollTop + box.getBoundingClientRect().top - l.getBoundingClientRect().top - 6,
						behavior: calm.matches ? 'auto' : 'smooth',
					}),
				60,
			);
		};
	b.onclick = () => {
		s++;
		show();
	};
	show();
};
export const magic = c => {
	const q =
		' ' +
		norm(c.text)
			.replace(/[^a-z0-9 ]/g, ' ')
			.replace(/ +/g, ' ')
			.trim() +
		' ';
	if (
		c.w.length < 12 &&
		((/ (?:magic|magia|mago|magician) /.test(q) && !/ (?:he|his|david|project|proyecto|number|the gathering|behind|detras) /.test(q)) ||
			/ (?:card trick|truco de cartas|haz(?:me)? un truco|do a trick|show me a trick|another trick|otro truco) /.test(q))
	)
		return {
			k: 'magic',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L('Nine covers, five in colour. You’ll need one finger.', 'Nueve portadas, cinco en color. Solo necesitas un dedo.'),
			act: R => MAGIC(R),
			next: () => [],
		};
	if (
		/ (?:walk|walkies|paseo|pasear|sacar a la perra|sacar a luna) /.test(q) &&
		c.w.length < 9 &&
		!/ (?:me through|through|tour|web|page|pagina|rumio|walk in|visita) /.test(q)
	)
		return {
			k: 'walk',
			keep: 1,
			topic: undefined,
			go: [by.luna].filter(Boolean),
			src: 'none',
			tell: L(
				'You wrote it in front of her. Now she won’t blink until somebody finds the lead, and I don’t have arms.',
				'Lo has escrito delante de ella. Ahora no va a parpadear hasta que alguien encuentre la correa, y yo no tengo brazos.',
			),
			act: () => {
				window.__dog?.(3);
				setTimeout(() => window.__dog?.(0), 6500);
			},
			next: () => [L('who is Luna?', '¿quién es Luna?'), L('can I pet her?', '¿la puedo acariciar?')],
		};
	return null;
};
