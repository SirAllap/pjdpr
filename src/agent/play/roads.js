import { L } from '../language/language.js';
import { topOf } from './life.js';
import { setButtons } from './one-line.js';
import { BOT } from '../../mascot/mascot.js';
import { calm } from '../../page/dom.js';

/* you choose the word, he knows where you end: every road in this paragraph meets the others before the last line */
const roadText = () =>
	L(
		'David writes backend code in Python and Django all day. He works from Seville for Smith.ai, and after work he builds things of his own: agentglass, to watch many coding agents at once, and Alavera, a live card game. He likes problems that have been stuck for too long, and releasing often. He dislikes meetings without a clear goal. Next to him there is always a dog asleep, and her name is Luna.',
		'David escribe backend con Python y Django todos los días. Trabaja desde Sevilla para Smith.ai y después hace cosas suyas: agentglass, para seguir muchos agentes a la vez, y Alavera, un juego de cartas en directo. Le gustan los líos que llevan meses atascados y publicar a menudo. Las reuniones sin un objetivo claro, no. Muy cerca hay siempre una perra dormida, y se llama Luna.',
	);
const ROADS = R => {
	const box = document.createElement('div');
	box.className = 'gw qk';
	box.innerHTML = '<p class="qq" aria-live="polite"></p><div class="k-t"></div><div class="op"></div>';
	R.r.append(box);
	const tx = box.querySelector('.k-t'),
		qq = box.querySelector('.qq'),
		op = box.querySelector('.op'),
		W = roadText().split(' '),
		N = W.map(w => (w.match(/\p{L}/gu) || []).length),
		F = W.findIndex(w => /\.$/.test(w)) + 1;
	const S = W.map((w, i) => {
			const b = document.createElement(i < F ? 'button' : 'span');
			if (i < F) b.type = 'button';
			b.textContent = w;
			b.className = 'k-w' + (i < F ? ' f' : '');
			if (i) tx.append(' ');
			tx.append(b);
			return b;
		}),
		road = i => {
			const r = [i];
			while (i + N[i] < W.length) r.push((i += N[i]));
			return r;
		},
		wait = ms => new Promise(r => setTimeout(r, calm.matches ? 0 : ms));
	let id = 0,
		done = 0;
	const clear = () =>
			S.forEach(b => {
				b.classList.remove('on', 'end', 'way');
				b.style.removeProperty('--c');
			}),
		one = async i => {
			const me = ++id;
			clear();
			for (const j of road(i)) {
				if (me !== id || !box.isConnected) return;
				S[j].classList.add('on');
				await wait(300);
			}
			S.at(-1).classList.add('end');
			qq.textContent = L(
				`From “${W[i].replace(/[.,:]/g, '')}”, ${road(i).length - 1} hops, and Luna.`,
				`Desde «${W[i].replace(/[.,:]/g, '')}», ${road(i).length - 1} saltos, y Luna.`,
			);
		};
	const all = async () => {
		const me = ++id;
		clear();
		topOf(box);
		qq.textContent = L(`All ${F} starts, at the same time.`, `Las ${F} salidas, a la vez.`);
		const A = Array.from({ length: F }, (_, i) => road(i)),
			max = Math.max(...A.map(a => a.length));
		A.forEach((a, i) => S[a[0]].classList.add('on'));
		await wait(700);
		for (let s = 1; s < max; s++) {
			if (me !== id || !box.isConnected) return;
			const now = new Set(A.map(a => a[Math.min(s, a.length - 1)]));
			S.forEach((b, j) => {
				b.classList.toggle('way', (b.classList.contains('on') && !now.has(j)) || b.classList.contains('way'));
				b.classList.toggle('on', now.has(j));
			});
			qq.textContent = L(
				`${now.size} ${now.size > 1 ? 'roads' : 'road'} left.`,
				`${now.size > 1 ? 'Quedan' : 'Queda'} ${now.size} ${now.size > 1 ? 'caminos' : 'camino'}.`,
			);
			await wait(430);
		}
		S.at(-1).classList.add('end');
		qq.textContent = L(
			'When two roads touch, they never part again. That’s why she’s always at the end. Tap a word in bold to check.',
			'Cuando dos caminos se tocan, ya no se separan. Por eso ella está siempre al final. Toca una palabra en negrita y compruébalo.',
		);
	};
	const tell = async () => {
		done = 1;
		clear();
		op.replaceChildren();
		if (innerHeight <= 500) S.at(-1).scrollIntoView({ block: 'center' });
		qq.textContent = L('Don’t tell me. Let me think…', 'No me lo digas. Déjame pensar…');
		await wait(1500);
		if (!box.isConnected) return;
		S.at(-1).classList.add('end');
		qq.textContent = L('You’re on Luna.', 'Estás en Luna.');
		try {
			BOT.mood?.('happy', 1800);
		} catch {}
		setButtons(op, [
			[L('How?', '¿Cómo?'), () => all()],
			[
				L('I’m not', 'Pues no'),
				() => {
					qq.textContent = L(
						'Then a hop went astray. Tap the word you started on and I’ll count it with you.',
						'Entonces algún salto se torció. Toca la palabra por la que empezaste y lo contamos juntos.',
					);
				},
			],
		]);
		if (innerHeight > 500 || innerWidth < 560) topOf(box);
	};
	S.slice(0, F).forEach(
		(b, i) =>
			(b.onclick = () => {
				if (done) return one(i);
				qq.textContent = L('Shh, don’t show me. Only in your head.', 'Shh, no me la enseñes. Solo en tu cabeza.');
			}),
	);
	const e = W[0].replace(/\W/g, '');
	qq.textContent = L(
		`Pick a word in bold, in secret. Count its letters and move on that many words: ${e}, ${N[0]}, takes you to ${W[N[0]].replace(/[.,:]/g, '')}. Repeat until the text runs out.`,
		`Elige en secreto una palabra en negrita. Cuenta sus letras y avanza esas palabras: ${e}, ${N[0]}, te lleva a ${W[N[0]].replace(/[.,:]/g, '')}. Repite hasta que se acabe el texto.`,
	);
	setButtons(op, [[L('I’ve landed', 'Ya he llegado'), tell]]);
	topOf(box);
	setTimeout(() => topOf(box), 500);
};
export const ROADS_PLAY = c => {
	const n = ' ' + c.n.trim() + ' ',
		k = c.w.length,
		t = r => r.test(n);
	if (k > 12) return null;
	if (
		t(
			/ (?:guess|know|predict|adivina\w*|predice|sabes|acierta) (?:[a-z]+ ){0,4}(?:where i (?:ll |will )?(?:land|end|stop)|donde (?:acabo|acabare|caigo|caere|voy a (?:acabar|caer|parar)))/,
		) ||
		t(/ (?:pick a word|elijo una palabra|elige tu el final|secret word|palabra secreta|kruskal|adivina mi palabra|guess my word) /)
	)
		return {
			k: 'road25',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L('A paragraph about David, and one choice: yours.', 'Un párrafo sobre David y una sola elección: la tuya.'),
			act: R => {
				ROADS(R);
			},
			next: () => [L('a sentence that counts itself', 'una frase que se cuenta sola'), L('who is Luna?', '¿quién es Luna?')],
		};
	return null;
};
