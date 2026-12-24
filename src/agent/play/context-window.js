import { by, norm } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { DOTS } from './walking-dots.js';
import { BOT } from '../../mascot/mascot.js';
import { $ } from '../../page/dom.js';

/* ---- you are the context window: carry the whole conversation, every turn ---- */
const CTXG = R => {
	const T = [L('system', 'sistema'), L('files', 'archivos'), L('tools', 'comandos'), L('chat', 'chat')],
		box = document.createElement('div');
	box.className = 'gw cg';
	box.innerHTML = `<p class="qq" aria-live="polite"></p><div class="pads">${T.map((n, i) => `<button data-i="${i}">${n}</button>`).join('')}</div><div class="meter" aria-hidden="true"><i class="a"></i><i class="b"></i></div><div class="yn"><button class="go"></button></div>`;
	R.r.append(box);
	const P = [...box.querySelectorAll('.pads button')],
		qq = box.querySelector('.qq'),
		go = box.querySelector('.go'),
		[A, B] = box.querySelectorAll('.meter i'),
		end = () => {
			const l = $('#log');
			l.scrollTop += box.getBoundingClientRect().top - l.getBoundingClientRect().top - 10;
		};
	let S = [],
		at = 0,
		taps = 0,
		on = false,
		best = 0;
	const wait = ms => new Promise(k => setTimeout(k, ms)),
		lit = (i, ms) => {
			P[i].classList.add('on');
			setTimeout(() => P[i].classList.remove('on'), ms);
		};
	const meter = () => {
		A.style.width = Math.min(100, (taps - S.length > 0 ? taps - S.length : 0) * 1.5) + '%';
		B.style.width = Math.min(40, S.length * 1.5) + '%';
	};
	const turn = async () => {
		on = false;
		box.classList.remove('yt');
		let n;
		do n = (Math.random() * 4) | 0;
		while (S.length > 1 && S.at(-1) === n && S.at(-2) === n);
		S.push(n);
		qq.textContent =
			S.length === 1
				? L('One thing to remember. Watch.', 'Una cosa que recordar. Mira.')
				: L(`One more thing. That’s ${S.length}, from the start.`, `Una cosa más. Ya son ${S.length}, desde el principio.`);
		await wait(620);
		const v = Math.max(210, 430 - S.length * 22);
		for (const i of S) {
			if (!box.isConnected) return;
			lit(i, v * 0.72);
			await wait(v);
		}
		at = 0;
		on = true;
		box.classList.add('yt');
		qq.textContent =
			S.length === 1
				? L('Your turn: tap it.', 'Te toca: púlsala.')
				: L(`Your turn: all ${S.length}, in order.`, `Te toca: las ${S.length}, en orden.`);
	};
	const over = () => {
		on = false;
		box.classList.remove('yt');
		const n = S.length - 1;
		best = Math.max(best, n);
		box.classList.add('sum');
		qq.innerHTML = '';
		const b = document.createElement('b');
		b.textContent =
			n < 1
				? L('Lost on the first one. Your window is very small.', 'Perdido a la primera. Tu ventana es muy pequeña.')
				: L(`${taps} taps to carry ${n} thing${n > 1 ? 's' : ''}.`, `${taps} toques para llevar ${n} cosa${n > 1 ? 's' : ''}.`);
		const s = document.createElement('span');
		s.textContent =
			n < 2
				? L(
						'An agent does this too: it rereads the whole conversation on every turn.',
						'A un agente le pasa lo mismo: relee la conversación entera en cada turno.',
					)
				: L(
						`About ${Math.max(0, taps - n)} of them were rereading. An agent does the same on every turn, and that’s what context-diet cuts down.`,
						`Unos ${Math.max(0, taps - n)} fueron releer. Un agente hace lo mismo en cada turno, y eso es lo que recorta context-diet.`,
					);
		qq.append(b, s);
		go.textContent = L('Again', 'Otra vez');
		go.hidden = false;
		BOT.trick(n > 7 ? 'spin' : 'flat');
		end();
	};
	P.forEach(
		(b, i) =>
			(b.onpointerdown = e => {
				e.preventDefault();
				tap(i);
			}),
	);
	P.forEach(
		(b, i) =>
			(b.onclick = e => {
				if (e.detail === 0) tap(i);
			}),
	);
	const tap = i => {
		if (!S.length && !go.hidden) return go.onclick();
		if (!on) return;
		lit(i, 150);
		taps++;
		if (S[at] !== i) {
			P[S[at]].classList.add('was');
			setTimeout(() => P.forEach(p => p.classList.remove('was')), 1400);
			return over();
		}
		at++;
		meter();
		if (at === S.length) {
			on = false;
			box.classList.remove('yt');
			if (S.length % 4 === 0) BOT.trick('wink');
			setTimeout(turn, 480);
		}
	};
	go.onclick = () => {
		S = [];
		taps = 0;
		at = 0;
		meter();
		box.classList.remove('sum');
		go.hidden = true;
		turn();
		end();
	};
	go.textContent = L('Start', 'Empezar');
	qq.textContent = L(
		'Each turn I add one thing. You repeat them all, from the start.',
		'En cada turno añado una cosa. Tú las repites todas, desde el principio.',
	);
	box._s = () => S;
	end();
	setTimeout(end, 500);
	setTimeout(end, 1100);
};
export const DOTS_PLAY = c => {
	const n =
			' ' +
			norm(c.text)
				.replace(/[’']/g, '')
				.replace(/[^a-z0-9ñ ]/g, ' ')
				.replace(/ +/g, ' ')
				.trim() +
			' ',
		k = n.split(' ').length - 2,
		t = r => r.test(n);
	if (k > 12) return null;
	if (
		t(/ (?:dots?|puntos) /) &&
		(t(/ (?:thirteen|13|trece|few|fewest|pocos|cuantos) /) || t(/ (?:show|make|muestra\w*|ensena\w*|haz|walk|move|andan|caminan) /)) &&
		!t(/ (?:fuertes?|debiles|weak|strong|connect) /)
	)
		return {
			k: 'dots18',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L('Keep your eyes on them.', 'No les quites ojo.'),
			act: R => {
				DOTS(R);
			},
			next: () => [L('who is Luna?', '¿quién es Luna?'), L('be the context window', 'sé la ventana de contexto')],
		};
	if (
		t(/ (?:context window|ventana de contexto|contexto) /) &&
		t(/ (?:be|play|game|am|im|become|sere?|se|juego|jugar|soy|jugamos|test|try|reto|challenge) /) &&
		!t(/ (?:what|que es|how (?:big|large)|yours?|tuya) /)
	)
		return {
			k: 'ctx18',
			keep: 1,
			topic: by['context-diet'],
			src: 'none',
			tell: L('Let’s see how much you can carry.', 'A ver cuánto aguantas.'),
			act: R => {
				CTXG(R);
			},
			next: () => [L('how does context-diet work?', '¿cómo funciona context-diet?'), L('thirteen dots', 'trece puntos')],
		};
	return null;
};
