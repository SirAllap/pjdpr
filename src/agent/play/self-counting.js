import { norm } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { topOf } from './life.js';
import { setButtons } from './one-line.js';
import { $, calm } from '../../page/dom.js';
import { state } from '../state.js';

/* ---- a sentence that counts its own letters, and a job that reads the same upside down ---- */
const SELF = (() => {
	const EN = [
			'zero',
			'one',
			'two',
			'three',
			'four',
			'five',
			'six',
			'seven',
			'eight',
			'nine',
			'ten',
			'eleven',
			'twelve',
			'thirteen',
			'fourteen',
			'fifteen',
			'sixteen',
			'seventeen',
			'eighteen',
			'nineteen',
			'twenty',
			'twenty-one',
			'twenty-two',
			'twenty-three',
			'twenty-four',
			'twenty-five',
			'twenty-six',
			'twenty-seven',
			'twenty-eight',
			'twenty-nine',
			'thirty',
		],
		ES = [
			'cero',
			'una',
			'dos',
			'tres',
			'cuatro',
			'cinco',
			'seis',
			'siete',
			'ocho',
			'nueve',
			'diez',
			'once',
			'doce',
			'trece',
			'catorce',
			'quince',
			'dieciséis',
			'diecisiete',
			'dieciocho',
			'diecinueve',
			'veinte',
			'veintiuna',
			'veintidós',
			'veintitrés',
			'veinticuatro',
			'veinticinco',
			'veintiséis',
			'veintisiete',
			'veintiocho',
			'veintinueve',
			'treinta',
		],
		PL = { a: 'aes', e: 'ees', i: 'íes', o: 'oes', u: 'úes' };
	const vow = s =>
		s
			.toLowerCase()
			.normalize('NFD')
			.replace(/[\u0300-\u036f]/g, '');
	const cnt = s => {
		const c = [0, 0, 0, 0, 0];
		for (const ch of vow(s)) {
			const i = 'aeiou'.indexOf(ch);
			if (i >= 0) c[i]++;
		}
		return c;
	};
	const HEADS = es =>
		es
			? [
					'esta frase tiene',
					'en esta frase hay',
					'esta frase contiene',
					'si cuentas, esta frase tiene',
					'esta frase lleva',
					'aquí mismo hay',
					'esta frase tiene justo',
				]
			: [
					'this sentence has',
					'this sentence contains',
					'this very sentence has',
					'in this sentence there are',
					'this line has',
					'count them: this sentence has',
					'this sentence holds',
				];
	const build = (nm, h, v, es) => {
		const p = v.map((n, i) => (es ? `${ES[n]} ${n === 1 ? 'aeiou'[i] : PL['aeiou'[i]]}` : `${EN[n]} ${'aeiou'[i]}${n === 1 ? '' : '’s'}`));
		return `${nm}, ${h} ${p.slice(0, 4).join(', ')} ${es ? (/^h?[ií]/i.test(p[4]) ? 'e' : 'y') : 'and'} ${p[4]}.`;
	};
	const solve = (nm, es, skip = '') => {
		const W = es ? ES : EN,
			WC = W.map((w, n) => [cnt(w + ' ')]);
		for (const h of HEADS(es)) {
			const base = cnt(nm + ' ' + h + (es ? ' y' : ' and'));
			let seed = 7;
			const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
			for (let r = 0; r < 900; r++) {
				let v = [0, 1, 2, 3, 4].map(() => 1 + Math.floor(rnd() * 13));
				for (let k = 0; k < 60; k++) {
					const c = [...base];
					for (let i = 0; i < 5; i++) {
						const w = WC[v[i]]?.[0];
						if (!w) {
							c[0] = 99;
							break;
						}
						for (let j = 0; j < 5; j++) c[j] += w[j];
						const l = cnt(es ? (v[i] === 1 ? 'aeiou'[i] : PL['aeiou'[i]]) : 'aeiou'[i]);
						for (let j = 0; j < 5; j++) c[j] += l[j];
					}
					if (c.some(q => q > 30 || q < 1)) break;
					let same = 1;
					for (let j = 0; j < 5; j++) if (c[j] !== v[j]) same = 0;
					if (same) {
						const s = build(nm, h, v, es);
						if (s !== skip && String(cnt(s)) === String(v)) return { s, v };
					}
					/* change one or all, at random: it hops out of loops */ if (rnd() < 0.6) v = c;
					else {
						const j = Math.floor(rnd() * 5);
						v = [...v];
						v[j] = c[j];
					}
				}
			}
		}
		return null;
	};
	return solve;
})();
let WAIT_MS = '';
const setTitle = s =>
	s
		.trim()
		.replace(/\s+/g, ' ')
		.split(' ')
		.map(w => (w === w.toLowerCase() ? w.replace(/^./, x => x.toUpperCase()) : w))
		.join(' ')
		.slice(0, 22);
const SELF_COUNT = (R, nm, prev = '') => {
	const f = SELF(nm, state.es, prev) || SELF(nm, state.es);
	if (!f)
		return R.tell(
			L(
				`I can’t find one for ${nm}. The numbers never settle. Try another name.`,
				`Con ${nm} no me sale: los números no se asientan. Prueba otro nombre.`,
			),
		);
	const { s } = f,
		box = document.createElement('div');
	box.className = 'gw qc';
	box.innerHTML = '<div class="q-s"></div><div class="q-v"></div><p class="qq" aria-live="polite"></p><div class="op"></div>';
	R.r.append(box);
	const st = box.querySelector('.q-s'),
		vw = box.querySelector('.q-v'),
		qq = box.querySelector('.qq'),
		op = box.querySelector('.op'),
		V = 'aeiou',
		bare = c =>
			c
				.toLowerCase()
				.normalize('NFD')
				.replace(/[\u0300-\u036f]/g, '');
	let H = [[], [], [], [], []],
		go = 0;
	s.split(' ').forEach((w, i) => {
		if (i) st.append(' ');
		const W = document.createElement('span');
		W.className = 'q-w';
		W.setAttribute('aria-hidden', 'true');
		for (const ch of w) {
			const c = document.createElement('em');
			c.textContent = ch;
			const k = V.indexOf(bare(ch));
			if (k >= 0) H[k].push(c);
			W.append(c);
		}
		st.append(W);
	});
	st.setAttribute('role', 'text');
	st.setAttribute('aria-label', s);
	const bt = [...V].map((c, k) => {
		const b = document.createElement('button');
		b.type = 'button';
		b.innerHTML = `<b>${c}</b><span>0</span>`;
		b.setAttribute('aria-label', L(`count the ${c}`, `cuenta la ${c}`));
		b.onclick = () => {
			go++;
			count(k, go);
		};
		vw.append(b);
		return b;
	});
	const wait = ms => new Promise(r => setTimeout(r, ms)),
		count = async (k, id) => {
			H.flat().forEach(c => (c.className = ''));
			bt.forEach((b, j) => b.classList.toggle('on', j === k));
			const n = bt[k].lastChild,
				q = calm.matches ? 0 : Math.min(150, 1300 / H[k].length);
			for (let i = 0; i < H[k].length; i++) {
				if (id !== go || !box.isConnected) return;
				H[k][i].className = 'hit';
				n.textContent = i + 1;
				q && (await wait(q));
			}
			bt[k].classList.add('ok');
		};
	const all = async () => {
		const id = ++go;
		bt.forEach(b => {
			b.className = '';
			b.lastChild.textContent = '0';
		});
		qq.textContent = L('It says how many of each vowel it has. Let’s check.', 'Dice cuántas vocales tiene, una por una. Vamos a comprobarlo.');
		await wait(calm.matches ? 0 : 900);
		for (let k = 0; k < 5; k++) {
			if (id !== go || !box.isConnected) return;
			await count(k, id);
			await wait(calm.matches ? 0 : 360);
		}
		if (id !== go) return;
		H.flat().forEach(c => (c.className = 'hit'));
		bt.forEach(b => b.classList.remove('on'));
		qq.textContent = L('All five are right. It counts itself, your name included.', 'Las cinco cuadran. Se cuenta a sí misma, con tu nombre dentro.');
		act();
	};
	const act = () =>
		setButtons(op, [
			[
				L('Copy it', 'Cópiala'),
				e => {
					navigator.clipboard
						?.writeText(s)
						.then(() => {
							op.firstChild.textContent = L('Copied', 'Copiada');
						})
						.catch(() => {
							const r = document.createRange();
							r.selectNodeContents(st);
							getSelection().removeAllRanges();
							getSelection().addRange(r);
						});
				},
			],
			[
				L('Another', 'Otra'),
				() => {
					box.remove();
					SELF_COUNT(R, nm, s);
				},
			],
			[
				L('New name', 'Otro nombre'),
				() => {
					WAIT_MS = 'self';
					const q = $('#q');
					q.placeholder = L('a name…', 'un nombre…');
					q.focus();
					qq.textContent = L('Type a name below.', 'Escribe un nombre abajo.');
				},
			],
		]);
	act();
	all();
	topOf(box);
	setTimeout(() => topOf(box), 500);
};
/* I DECIDE and I CHECK are made of letters with a level mirror line, so they survive being turned over */
const FLIP = (R, word) => {
	const box = document.createElement('div');
	box.className = 'gw qf';
	box.innerHTML = '<div class="q-g"><div class="q-p"></div></div><p class="qq" aria-live="polite"></p><div class="op"></div>';
	R.r.append(box);
	const pl = box.querySelector('.q-p'),
		qq = box.querySelector('.qq'),
		op = box.querySelector('.op'),
		id = state.run;
	const OK = /^[BCDEHIKOX0138 ]+$/,
		put = l => {
			pl.replaceChildren(
				...l.map(([t, c]) => {
					const p = document.createElement('div');
					p.textContent = t;
					p.className = c || 'l';
					return p;
				}),
			);
			fit();
		},
		fit = () => {
			const ps = [...pl.children];
			let f = Math.min(54, (pl.clientHeight - 34) / ps.length / 1.12);
			pl.style.setProperty('--f', f + 'px');
			const w = Math.max(...ps.map(p => p.scrollWidth)),
				W = pl.clientWidth - 36;
			if (w > W) pl.style.setProperty('--f', Math.floor(((f * W) / w) * 10) / 10 + 'px');
		};
	let a = 0,
		to = 0,
		v = 0,
		raf = 0,
		last = 0,
		down = null;
	const show = () => {
			pl.style.transform = `rotateX(${a}deg)`;
			const m = ((a % 360) + 360) % 360,
				over = m > 90 && m < 270;
			pl.classList.toggle('ov', over);
			pl.style.setProperty('--sh', Math.abs(Math.cos((a * Math.PI) / 180)).toFixed(3));
		},
		loop = n => {
			raf = 0;
			if (!box.isConnected) return;
			const d = Math.min(0.03, (n - last) / 1000 || 0.016);
			last = n;
			if (!down) {
				v += ((to - a) * 46 - v * 8.5) * d;
				a += v * d;
				if (Math.abs(to - a) < 0.15 && Math.abs(v) < 0.6) {
					a = to;
					v = 0;
					show();
					return rest();
				}
			}
			show();
			raf = requestAnimationFrame(loop);
		},
		kick = () => {
			raf || ((last = performance.now()), (raf = requestAnimationFrame(loop)));
		};
	const flipped = () => Math.round(a / 180) % 2 !== 0;
	let mine = word || '';
	const rest = () => {
		if (!flipped()) return;
		if (mine) {
			const good = OK.test(mine);
			qq.textContent = good
				? L(`${mine} survives. Not many do.`, `${mine} sobrevive. No le pasa a casi nadie.`)
				: L(`${mine} doesn’t. Only words made of B C D E H I K O X do.`, `${mine} no. Solo las que llevan B C D E H I K O X.`);
		} else
			qq.textContent = L(
				'The first line falls apart. His two don’t. No trick: it’s the letters.',
				'La primera línea se rompe. Las dos suyas, no. Sin truco: son las letras.',
			);
	};
	const turn = () => {
		to = Math.round(to / 180) * 180 + 180;
		calm.matches ? ((a = to), show(), rest()) : kick();
	};
	pl.onpointerdown = e => {
		down = { y: e.clientY, a, t: performance.now(), l: e.clientY, m: 0 };
		try {
			pl.setPointerCapture(e.pointerId);
		} catch {}
		kick();
	};
	pl.onpointermove = e => {
		if (!down) return;
		const dy = e.clientY - down.y;
		down.m = Math.max(down.m, Math.abs(dy));
		v = (down.l - e.clientY) * 30;
		down.l = e.clientY;
		a = down.a - (dy * 180) / Math.max(120, pl.clientHeight * 0.9);
	};
	pl.onpointerup = pl.onpointercancel = () => {
		if (!down) return;
		const m = down.m;
		down = null;
		if (m < 6) return turn();
		to = Math.round((a + v * 0.12) / 180) * 180;
		kick();
	};
	const lay = () => {
		const wide = innerHeight <= 500 && innerWidth >= 560;
		pl.style.height = (wide ? 150 : Math.min(250, Math.max(150, innerHeight * 0.4 - 190))) + 'px';
		const lh = $('#log').clientHeight;
		pl.style.height = Math.round(Math.max(118, Math.min(250, lh - (wide ? 16 : 158)))) + 'px';
		fit();
		topOf(box);
	};
	const start = () => {
		put(mine ? [[mine]] : [[L('AGENTS TYPE', 'AGENTS TYPE'), 'q'], ['I DECIDE'], ['I CHECK']]);
		qq.textContent = mine
			? L('Turn it over.', 'Dale la vuelta.')
			: L('How he works, in three lines. Turn it over.', 'Cómo trabaja, en tres líneas. Dale la vuelta.');
		setButtons(op, [
			[L('Turn it', 'Gírala'), turn],
			[
				L('Try a word', 'Prueba una palabra'),
				() => {
					WAIT_MS = 'flip';
					const q = $('#q');
					q.placeholder = L('a word or a name…', 'una palabra o un nombre…');
					q.focus();
					qq.textContent = L('Type it below.', 'Escríbela abajo.');
				},
			],
		]);
	};
	pl.setAttribute('role', 'img');
	pl.setAttribute('aria-label', mine || 'AGENTS TYPE. I DECIDE. I CHECK.');
	lay();
	start();
	for (const t of [260, 620]) setTimeout(lay, t);
	addEventListener('resize', function f() {
		box.isConnected ? lay() : removeEventListener('resize', f);
	});
	setTimeout(
		() => {
			if (box.isConnected && id === state.run && !to && !down) turn();
		},
		calm.matches ? 0 : 1500,
	);
	topOf(box);
	setTimeout(() => topOf(box), 500);
};
export const SELF_PLAY = c => {
	const n =
			' ' +
			norm(c.text)
				.replace(/[’']/g, '')
				.replace(/[^a-z0-9ñ ]/g, ' ')
				.replace(/ +/g, ' ')
				.trim() +
			' ',
		k = n.split(' ').length - 2,
		t = r => r.test(n),
		raw = c.text
			.trim()
			.replace(/[.!¡]+$/, '')
			.replace(/^(?:my name is|i am|i'm|me llamo|soy|try|prueba(?: con)?)\s+/i, '');
	const self = nm => ({
			k: 'self24',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L('Count along.', 'Cuenta conmigo.'),
			act: R => {
				SELF_COUNT(R, nm);
			},
			next: () => [L('turn his job upside down', 'dale la vuelta a su trabajo'), L('draw him in one line', 'dibújalo con una sola línea')],
		}),
		flip = w => ({
			k: 'flip24',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: w ? L('Let’s see.', 'A ver.') : L('His own words from About, cut short.', 'Sus palabras de About, recortadas.'),
			act: R => {
				FLIP(R, w);
			},
			next: () => [L('a sentence that counts itself', 'una frase que se cuenta sola'), L('how does he use AI?', '¿cómo usa la IA?')],
		});
	if (WAIT_MS) {
		const w = WAIT_MS;
		WAIT_MS = '';
		if (
			k &&
			k < 4 &&
			raw.length < 23 &&
			!/[?¿/\d]/.test(raw) &&
			/^[\p{L}][\p{L}'’ -]*$/u.test(raw) &&
			c.named.every(d => d.type === 'fact') &&
			!c.tech.length &&
			!t(/ (?:who|what|how|why|quien|que|como|no|nothing|nada|stop|back|surprise|sorprendeme|cv|help|ayuda|open|abre|show|draw|dibuja) /)
		)
			return w === 'self' ? self(setTitle(raw)) : flip(raw.toUpperCase());
	}
	if (k > 11) return null;
	let m;
	if (
		t(/ (?:sentence|phrase|frase|oracion) /) &&
		t(/ (?:counts?|counting|itself|se cuenta|cuenta sola|cuente sola|sola|si misma|sus letras|its letters) /) &&
		!t(/ (?:his|him|he|su carrera|en una sola frase|una sola frase|in one sentence) /)
	) {
		m = /(?:for|para|with|con)\s+([\p{L}'’-]+(?: [\p{L}'’-]+)?)\s*$/u.exec(raw);
		if (m && !/^(?:me|mi|my|you|ti|si|sí)\b/i.test(m[1])) return self(setTitle(m[1]));
		if (state.guestName) return self(state.guestName.split(' ')[0]);
		WAIT_MS = 'self';
		return {
			k: 'askself',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: L(
				'I need a name to put in it. Yours, or someone you want to send it to.',
				'Necesito un nombre para meterlo dentro. El tuyo, o el de alguien a quien quieras mandársela.',
			),
			next: () => ['Marta', 'Alex', 'Luna'],
		};
	}
	if (
		t(/ (?:upside down|turn it over|flip (?:his|the) (?:job|work|sentence)|al reves|del reves|boca abajo|dale la vuelta) /) &&
		t(/ (?:his|he|job|work|sentence|name|su|trabajo|frase|word|words|que hace) /) &&
		!t(/ (?:page|pagina|web|site|luna|yourself|you|keyboard|teclado) /)
	)
		return flip('');
	m = /^(?:flip|turn over|voltea|gira)\s+(?:the (?:word|name)\s+|la palabra\s+)?([\p{L}]{2,12})$/iu.exec(raw);
	if (m && !/^(?:it|him|her|you|again|coin|over|the|una?|el|la|luna|a|page|cards?|moneda|backflip|table)$/i.test(m[1]) && !c.named.length)
		return flip(m[1].toUpperCase());
	return null;
};
