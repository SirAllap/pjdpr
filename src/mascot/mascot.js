import { JELLY } from './body.js';
import { lens } from './lens.js';
import { $, $$, calm } from '../page/dom.js';

/* The agent is the terminal cursor, awake. It ends every heading, rides the timeline, stands on each project, and types a question that fits what is on screen. */
export const BOT = (() => {
	const b = $('#bot'),
		body = $('#bot .b'),
		tip = $('#bot .tip'),
		pane = $('#session'),
		W = 34,
		H = 46;
	const tail = [...Array(5)].map(() => {
		const i = document.createElement('i');
		i.className = 'smear';
		i.setAttribute('aria-hidden', 'true');
		document.body.append(i);
		return i;
	});
	const P = s => s.split(' / ').map(x => x.split(' = '));
	const SUG = {
		top: P(
			'I have one minute = tengo un minuto / is he senior? = ¿es senior? / does he fit my offer? = ¿encaja en mi oferta? / sum him up in 3 lines = resúmelo en 3 líneas / guess my project = adivina mi proyecto / my boss is coming = que viene mi jefe / thirteen dots = trece puntos / read my mind = léeme la mente / a sentence that counts itself = una frase que se cuenta sola / turn his job upside down = dale la vuelta a su trabajo / don’t yawn = no bosteces / draw him in one line = dibújalo con una sola línea / count the white cards = cuenta las cartas blancas / how long does my name live? = ¿cuánto vive mi nombre? / am I predictable? = ¿soy predecible? / show me a magic trick = haz un truco de magia / on the edge: come closer = de canto: acércate / lights off = apaga la luz / write a ransom note = escribe una nota de rescate / /compact this page = /compact esta página / make this site pink = pon la web en rosa / write my name up there = escribe mi nombre ahí arriba / why should I hire him? = ¿por qué contratarle? / match a job offer = analiza una oferta / how long has he used Python? = ¿cuánto tiempo lleva con Python? / what can you do? = ¿qué puedes hacer?',
		),
		smith: P('what does he do at Smith? = ¿qué hace en Smith? / has he led a team? = ¿ha liderado un equipo?'),
		'j-trigo': P('what did he do at TRIGO? = ¿qué hizo en TRIGO? / did he work alone at TRIGO? = ¿trabajaba solo en TRIGO?'),
		'j-nextpyme': P('what did he do at Nextpyme? = ¿qué hizo en Nextpyme?'),
		'j-oxygen': P('what did he do at OXYGEN? = ¿qué hizo en OXYGEN?'),
		'j-self': P('who was his first client? = ¿quién fue su primer cliente?'),
		'j-clarity': P('why was he a recruiter? = ¿por qué era reclutador?'),
		'j-reboot': P('how did he get into tech? = ¿cómo llegó a la programación?'),
		work: P('which project is best? = ¿cuál es el mejor proyecto?'),
		agentglass: P('what can agentglass do? = ¿qué puede hacer agentglass? / why did he build agentglass? = ¿por qué hizo agentglass?'),
		alavera: P('how does Alavera work? = ¿cómo funciona Alavera? / how big is Alavera? = ¿cómo de grande es Alavera?'),
		vecinal: P('what is Vecinal? = ¿qué es Vecinal? / how does Vecinal work? = ¿cómo funciona Vecinal?'),
		rumio: P('how does Rumio work? = ¿cómo funciona Rumio?'),
		rigset: P('what does Rigset do? = ¿qué hace Rigset? / how does Rigset work? = ¿cómo funciona Rigset?'),
		fulla: P('what does Fulla do? = ¿qué hace Fulla? / does Fulla collect data? = ¿Fulla recoge datos?'),
		solfa: P('how does Solfa work? = ¿cómo funciona Solfa?'),
		swapkin: P('what does Swapkin do? = ¿qué hace Swapkin?'),
		pawcook: P('what does PawCook do? = ¿qué hace PawCook?'),
		'context-diet': P('what does context-diet do? = ¿qué hace context-diet?'),
		rows: P('which plugins has he made? = ¿qué plugins ha hecho?'),
		arch: P('his class projects? = ¿sus proyectos de clase?'),
		luna: P(
			'draw him in one line = dibújalo con una sola línea / draw Luna without looking = dibuja a Luna sin mirar / who is Luna? = ¿quién es Luna? / what does Luna do all day? = ¿qué hace Luna todo el día?',
		),
		about: P(
			'draw him in one line = dibújalo con una sola línea / shuffle his portrait = baraja su retrato / what does he care about? = ¿qué le importa? / what are his weak points? = ¿cuáles son sus puntos débiles?',
		),
		vim: P('what editor does he use? = ¿qué editor usa? / tell me about his keyboard = háblame de su teclado'),
		contact: P('how do I contact him? = ¿cómo le contacto? / open the cv = abre el cv'),
	};
	let lean = null,
		perch = 0,
		es = 0,
		at = null,
		mode = 'fixed',
		pos = { x: -99, y: 0, s: 1 },
		hop = null,
		held = null,
		awake = false,
		sug = '',
		typing = 0,
		line = 0,
		lastY = scrollY,
		vel = 0,
		trail = [];
	const doc = document.documentElement,
		phone = () => innerWidth < 861 || (innerHeight < 500 && innerWidth > 559),
		cv = document.createElement('canvas').getContext('2d');

	/* where to stand: feet position, in page coordinates */
	const endOf = h => {
		const w = document.createTreeWalker(h, 4);
		let n, l;
		while ((n = w.nextNode())) if (n.data.trim()) l = n;
		const r = document.createRange();
		r.selectNodeContents(l);
		const q = [...r.getClientRects()].at(-1),
			c = getComputedStyle(h),
			f = parseFloat(c.fontSize);
		cv.font = `${c.fontWeight} ${f}px ${c.fontFamily}`;
		const s = (f * 0.84) / H;
		return {
			x: Math.min(q.right + f * 0.24, doc.clientWidth - W * s - 6),
			y: q.bottom + scrollY - (cv.measureText('x').fontBoundingBoxDescent || f * 0.22) + f * 0.06,
			s,
		};
	};
	const spots = () =>
		[
			['top', $('#top h1')],
			['smith', $('#smith h2')],
			...$$('#jobs>.g').map(e => [e.id, e]),
			['work', $('#work h2')],
			...$$('.p[id]').map(e => [e.id, e]),
			['rows', $('#rows').previousElementSibling],
			['arch', $('#arch').previousElementSibling],
			['luna', $('#about figure')],
			['about', $('#about h2')],
			['blocks', $('#blocks')],
			['vim', $('#vim')],
			['contact', $('#hola')],
		].filter(([, e]) => {
			if (!e.offsetParent) return 0;
			if (!e.parentElement.classList.contains('more') || innerWidth > 860) return 1;
			const r = e.getBoundingClientRect(),
				m = r.left + r.width / 2;
			return m > 0 && m < innerWidth;
		});
	let read9 = null,
		key9 = null;
	const REST = 'rest'; /* between words he sits on the cable, so no legend is hidden */
	const stand = e => {
		if (key9 && e.id === 'vim') {
			if (key9 === REST) {
				const a = KEYBOARD.at(KEYBOARD.key('t')),
					b = KEYBOARD.at(KEYBOARD.key('y'));
				if (a && b) {
					const s = Math.min(1.1, (a.w / W) * 0.74);
					if (Math.abs(a.y - b.y) > a.w * 2.5) {
						const c = KEYBOARD.at(KEYBOARD.key('6'));
						return { x: c.x - (W * s) / 2, y: c.y - c.w * 0.52 + scrollY, s };
					}
					return { x: (a.x + b.x) / 2 - (W * s) / 2, y: Math.min(a.y, b.y) + a.w * 0.06 + scrollY, s };
				}
			}
			const p = KEYBOARD.at(key9 === REST ? KEYBOARD.key('g') : key9),
				s = Math.min(1.1, (p.w / W) * 0.74);
			return { x: p.x - (W * s) / 2, y: p.y + scrollY, s };
		}
		const r = e.getBoundingClientRect();
		if (e.classList.contains('g')) return phone() ? { x: r.left - 1 - W * 0.31, y: r.top + scrollY + 26, s: 0.62 } : endOf($('h3', e));
		if (e.tagName === 'FIGURE')
			return { x: r.left + r.width * (perch ? 0.2 : 0.785) - W / 2, y: r.top + scrollY + r.height * (perch ? 0.592 : 0.572), s: 1 };
		if (e.classList.contains('p') && e === read9 && phone()) {
			const p = endOf($('h3', e)),
				s = 0.7;
			return { x: Math.min(p.x + 3, doc.clientWidth - W * s - 20), y: p.y, s };
		}
		if (e.classList.contains('p'))
			return {
				x: r.right - W * (phone() ? 1 : 1.2) - 14,
				y: r.top + scrollY + 3,
				s: innerHeight < 500 && innerWidth > 559 ? 0.6 : phone() ? 1 : 1.2,
			};
		const h = /^H\d$/.test(e.tagName) ? e : $('h1,h2,h3', e);
		if (h && h.offsetWidth > 4) return endOf(h);
		return { x: Math.min(r.right - W - 8, doc.clientWidth - W - 10), y: r.top + scrollY + 3, s: 1 };
	};
	/* while an answer is on its way he types the lines it will fill */
	let th0 = 0,
		due9 = 0;
	const TL = 940,
		nib = () => {
			const ls = $$('#log .th i'),
				s = 0.62;
			if (!ls.length) return null;
			const n = calm.matches ? 0 : Math.max(0, performance.now() - th0),
				j = Math.floor(n / TL) % ls.length,
				u = (n % TL) / TL,
				r = ls[j].getBoundingClientRect(),
				q = ls[(j || ls.length) - 1].getBoundingClientRect(),
				up = r.bottom + 3;
			if (u < 0.2 && n > TL) {
				const k = u / 0.2;
				if (!j) ls.forEach(l => l.style.setProperty('--w', (1 - k) * 100 + '%'));
				return {
					x: q.right + (r.left - q.right) * k,
					y: q.bottom + 3 + (up - q.bottom - 3) * k - Math.sin(Math.PI * k) * 13,
					s,
					r: -12 * Math.sin(Math.PI * k),
				};
			}
			const p = Math.min(1, n > TL ? (u - 0.2) / 0.8 : u),
				w = Math.abs(Math.sin(p * Math.PI * 4));
			ls[j].style.setProperty('--w', p * 100 + '%');
			return { x: r.left + r.width * p + 1, y: up - w * 4, s, r: 5, q: w };
		};
	const jot = () => {
		due9 = 0;
		if (!pane.classList.contains('think')) return;
		if (!hop && !at && awake) {
			const p = nib();
			p && put(p, 1.08 - 0.12 * (p.q ?? 0.7), 0.92 + 0.12 * (p.q ?? 0.7), p.r);
		}
		due9 = requestAnimationFrame(jot);
	};
	const think = v => {
		if (v) {
			pane.classList.remove('home');
			th0 = performance.now();
			b.classList.add('awake');
			awake = true;
			look(4, 1);
			if (calm.matches) return;
			if (!at && !hop) {
				hop = { from: { ...pos }, d: 80, t: th0, ms: 300, up: 18, spin: 0 };
				th0 += 300;
				tick || (tick = requestAnimationFrame(frame));
			}
			due9 || (due9 = requestAnimationFrame(jot));
		} else {
			look(0, -2.5);
			if (!at) {
				if (calm.matches) return put(home());
				hop = { from: { ...pos }, d: 80, t: performance.now(), ms: 420, up: 30, spin: 360 };
				tick || (tick = requestAnimationFrame(frame));
			}
		}
	};
	const home = () => {
		if (pane.classList.contains('think')) {
			const p = nib();
			if (p) return p;
		}
		const l = $('#ask label'),
			in_ = l.offsetParent;
		if (!in_ && !$('#ahead').offsetParent) {
			const r = pane.getBoundingClientRect(),
				s = 0.6;
			return {
				x: (r.width < 120 && r.width > 76 ? r.left + (r.width < 90 ? 22 : 26) : r.left + r.width / 2) - (W * s) / 2,
				y: r.top + r.height / 2 + (H * s) / 2,
				s,
			};
		}
		const r = (in_ ? l : $('#ahead')).getBoundingClientRect(),
			s = 0.6;
		return { x: (in_ ? r.left + r.width / 2 : r.left + 22) - (W * s) / 2, y: r.top + r.height / 2 + (H * s) / 2, s };
	};

	const J = JELLY.mount(b, body, pane, calm);
	if (J) {
		const ba = body.animate.bind(body);
		body.animate = (k, o) => {
			J.kick(-2.4);
			return ba(k, o);
		};
	}
	const put = (p, sx = 1, sy = 1, rot = 0) => {
		pos = p;
		if (J) {
			J.at(p.x, p.y - (mode === 'absolute' ? scrollY : 0), p.s, sy);
			sx = sy = 1;
		}
		const k = p.x + ',' + (p.y - H) + ',' + p.s + ',' + rot + ',' + sx + ',' + sy;
		if (k === put.k) return;
		put.k = k;
		b.style.transform = `translate(${p.x}px,${p.y - H}px) scale(${p.s})`;
		b.style.setProperty('--s', p.s);
		body.style.transform = `rotate(${rot}deg) scale(${sx},${sy})`;
		b.classList.toggle('flip', p.x > innerWidth * 0.55);
	};
	const goal = () => (lean ? lean.p : at ? stand(at) : home()),
		chatting = () => pane.matches('.open,.busy') && !pane.matches('.tour');
	const leap = (el, quick) => {
		const m = el ? 'absolute' : 'fixed',
			from = { ...pos },
			under = !el && pane.classList.contains('open') && awake;
		if (m !== mode) from.y += m === 'absolute' ? scrollY : -scrollY;
		{
			const o = m === 'absolute' ? scrollY : 0;
			from.y = Math.min(o + innerHeight + 90, Math.max(o - 40, from.y));
		}
		landY = scrollY;
		say('');
		mode = m;
		at = el;
		if (el !== read9) read9 = null;
		if (el?.tagName !== 'FIGURE') {
			perch = 0;
			b.classList.remove('back');
		}
		el && pane.classList.remove('home');
		b.style.position = m;
		tail.forEach(t => (t.style.position = m));
		$$('.g.now').forEach(e => e.classList.remove('now'));
		el?.classList.contains('g') && el.classList.add('now');
		const to = goal(),
			d = Math.hypot(to.x - from.x, to.y - from.y);
		trail = [];
		if (calm.matches || quick || under) {
			hop = null;
			pane.classList.toggle('home', !el);
			b.classList.remove('air');
			put(to);
			if (under && !calm.matches)
				body.animate([{ transform: 'scale(0)' }, { transform: 'scale(1.25,.8)' }, { transform: 'scale(.92,1.1)' }, { transform: 'none' }], {
					duration: 420,
					easing: 'ease-out',
				});
			return;
		}
		b.classList.add('air');
		hop = {
			from,
			d,
			t: performance.now(),
			ms: Math.abs(vel) > 3 && el ? Math.min(330, 200 + d * 0.3) : Math.min(720, 340 + d * 0.6),
			up: Math.min(110, 26 + d * 0.16),
			spin: d > 300 && !(Math.abs(vel) > 3 && el) ? (to.x < from.x ? -360 : 360) : 0,
			edge: phone() && d > 90 ? doc.clientWidth - W * 0.62 : 0,
		};
		tick || (tick = requestAnimationFrame(frame));
	};
	let tick = 0,
		landY = 0;
	const frame = n => {
		tick = 0;
		if (hop) {
			const h = hop,
				t = Math.min(1, (n - h.t) / h.ms),
				e = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2,
				g = goal(),
				x0 = h.from.x + (g.x - h.from.x) * e,
				x = h.edge ? x0 + (Math.max(x0, h.edge) - x0) * Math.min(1, Math.sin(Math.PI * t) * 1.7) : x0,
				s = h.from.s + (g.s - h.from.s) * e,
				st = Math.sin(Math.PI * t) * 0.22;
			let y = h.from.y + (g.y - h.from.y) * e - Math.sin(Math.PI * t) * h.up;
			/* in the air he passes under the menu, never over it */
			{
				const o = mode === 'absolute' ? scrollY : 0,
					m = o + roof() + H * s;
				if (g.y >= m && y < m) y = m;
			}
			put({ x, y, s }, 1 - st * 0.7, 1 + st, h.spin * e + (h.spin ? 0 : Math.sin(Math.PI * t) * (g.x > h.from.x ? 9 : -9)));
			trail.unshift({ x, y, s });
			tail.forEach((i, k) => {
				const p = trail[(k + 1) * 2];
				i.style.opacity = p ? Math.max(0, 0.08 - k * 0.03) : 0;
				if (p) i.style.transform = `translate(${p.x}px,${p.y - H}px) scale(${p.s * (1 - k * 0.09)})`;
			});
			if (t < 1) return void (tick = requestAnimationFrame(frame));
			const k7 = hop.key;
			if (k7 && k7 !== REST && key9 === k7) KEYBOARD.hit(k7);
			hop = null;
			pane.classList.toggle('home', !at && !lean && !pane.classList.contains('think'));
			tail.forEach(i => {
				i.style.opacity = 0;
				i.style.transform = 'none';
			});
			b.classList.remove('air');
			put(goal());
			if (J) J.kick(-6.5);
			else
				body.animate([{ transform: 'scale(1.26,.7)' }, { transform: 'scale(.9,1.12)' }, { transform: 'scale(1.04,.97)' }, { transform: 'none' }], {
					duration: 380,
					easing: 'ease-out',
				});
			setTimeout(pick, Math.abs(vel) > 3 ? 0 : 60);
		}
	};
	const look = (x, y) => {
		b.style.setProperty('--ex', x + 'px');
		b.style.setProperty('--ey', y + 'px');
		J?.look(x, y);
	};
	/* a remark never sits on top of words or buttons: it takes the first free side, or stays quiet */
	const room = () => {
		const r = b.getBoundingClientRect(),
			s = pos.s,
			w = tip.offsetWidth * s,
			h = tip.offsetHeight * s,
			g = 7,
			vw = doc.clientWidth,
			busy = [],
			near = q => q.width && q.bottom > r.top - 90 && q.top < r.bottom + 90;
		const walk = document.createTreeWalker($('main'), 4),
			R = document.createRange();
		let n;
		while ((n = walk.nextNode())) {
			if (!n.data.trim() || !n.parentElement.offsetParent) continue;
			if (!near(n.parentElement.getBoundingClientRect())) continue;
			R.selectNodeContents(n);
			busy.push(...R.getClientRects());
		}
		$$('main button,main .btn,#bar,#session').forEach(e => busy.push(e.getBoundingClientRect()));
		const mid = r.top + (r.height - h) / 2,
			card = at?.classList.contains('p'),
			all = card
				? [
						[r.right - w, r.bottom + g],
						[r.left - g - w, r.bottom + g],
					]
				: at?.tagName === 'FIGURE'
					? [[(f => Math.max(f.left + 8, Math.min(f.right - w - 8, r.left + (r.width - w) / 2)))(at.getBoundingClientRect()), r.top - g - h - 4]]
					: [
							[r.right + g, mid],
							[r.left, r.top - g - h],
							[r.right - w, r.top - g - h],
							[r.left - g - w, mid],
							[r.right + g, r.top - h * 0.6],
							[r.left, r.bottom + g],
							[r.right - w, r.top - h - 20],
							[Math.min(r.left, vw - w - 18), r.top - h - 20],
						];
		const ed = Math.min(16, vw * 0.04) - 1,
			p = all.find(
				([x, y]) =>
					x > ed &&
					x + w < vw - ed &&
					y > 4 &&
					((at?.tagName === 'FIGURE' && y > roof()) ||
						!busy.some(q => q.left < x + w + 6 && q.right > x - 6 && q.top < y + h + 1 && q.bottom > y - 1)),
			);
		if (p) {
			tip.style.left = (p[0] - r.left) / s + 'px';
			tip.style.top = (p[1] - r.top) / s + 'px';
		}
		return !!p;
	};
	const say = (t, ms) => {
		clearTimeout(say.t);
		if (t) {
			tip.textContent = t;
			if (!room()) t = '';
		}
		b.classList.toggle('talk', !!t);
		if (t && ms) say.t = setTimeout(() => b.classList.remove('talk'), ms);
	};

	const MOVES = {
		flat: [
			[
				{ transform: 'none', transformOrigin: '50% 100%' },
				{ transform: 'scale(1.06,1.08)', transformOrigin: '50% 100%', offset: 0.12 },
				{ transform: 'scale(1.5,.1)', transformOrigin: '50% 100%', offset: 0.24 },
				{ transform: 'scale(1.5,.1)', transformOrigin: '50% 100%', offset: 0.8 },
				{ transform: 'scale(.92,1.12)', transformOrigin: '50% 100%', offset: 0.92 },
				{ transform: 'none', transformOrigin: '50% 100%' },
			],
			1900,
		],
		jump: [
			[
				{ transform: 'none' },
				{ transform: 'scale(1.2,.72)' },
				{ transform: 'translateY(-16px) scale(.9,1.14)' },
				{ transform: 'translateY(0) scale(1.18,.78)' },
				{ transform: 'none' },
			],
			620,
		],
		spin: [[{ transform: 'rotate(0)' }, { transform: 'translateY(-14px) rotate(190deg)' }, { transform: 'rotate(360deg)' }], 700],
		dance: [[0, -14, 12, -14, 12, 0].map((a, i) => ({ transform: `rotate(${a}deg) translateY(${i % 2 ? -5 : 0}px)` })), 1100],
	};
	const trick = k => {
		if (calm.matches) return;
		const go = () =>
			k === 'wink'
				? J
					? J.wink()
					: $('s', b).animate([{ transform: 'none' }, { transform: 'scaleY(.1)' }, { transform: 'scaleY(.1)' }, { transform: 'none' }], 520)
				: body.animate(...(m => [m[0], { duration: m[1], easing: 'ease-in-out' }])(MOVES[k]));
		setTimeout(go, hop ? 760 : 120);
	};
	/* at each place he reacts to what is there; he only speaks when the line makes sense on its own */
	const FACE = { happy: 'happy', love: 'happy love', shut: 'shut', wide: 'wide' };
	const PATH = {
		heart: 'M12 21C5 15.4 2 12 2 8a5.2 5.2 0 0 1 10-2.2A5.2 5.2 0 0 1 22 8c0 4-3 7.4-10 13z',
		note: 'M9 3v11.2A4 4 0 1 0 11.4 18V8H19V3z',
		coin: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.2 5h2.4v10h-2.4z',
		crumb: 'M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12z',
	};
	const bits = (k, n, down) => {
		if (calm.matches) return;
		for (let i = 0; i < n; i++) {
			const v = document.createElementNS('http://www.w3.org/2000/svg', 'svg'),
				p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
			v.setAttribute('viewBox', '0 0 24 24');
			v.setAttribute('class', 'bit ' + k);
			p.setAttribute('d', PATH[k]);
			p.setAttribute('fill-rule', 'evenodd');
			v.append(p);
			b.append(v);
			const x = (i % 2 ? 1 : -1) * (9 + Math.random() * 15),
				y = down ? 18 : -(30 + Math.random() * 20),
				z = 0.7 + Math.random() * 0.6;
			v.animate(
				[
					{ transform: 'translate(0,0) scale(.2)', opacity: 0 },
					{ transform: `translate(${x * 0.5}px,${y * 0.35}px) scale(${z})`, opacity: 1, offset: 0.25 },
					{ transform: `translate(${x}px,${y}px) scale(${z * 0.8}) rotate(${x}deg)`, opacity: 0 },
				],
				{ duration: down ? 620 : 1500, delay: i * (down ? 110 : 190), easing: 'ease-out', fill: 'both' },
			).finished.then(
				() => v.remove(),
				() => v.remove(),
			);
		}
	};
	const anim = (f, ms, n = 1) =>
		calm.matches ||
		body.animate(
			f.map(t => ({ transform: t })),
			{ duration: ms, iterations: n, easing: 'ease-in-out' },
		);
	const nod = () => anim(['none', 'translateY(3px) scale(1.06,.92)', 'translateY(-7px) scale(.95,1.07)', 'none'], 420, 2);
	const RE = {
			smith: { f: 'happy', go: nod, say: 'This is his job today = Este es su trabajo ahora' },
			'j-reboot': { f: 'happy', go: nod, say: 'He learned to code here = Aquí aprendió a programar' },
			'j-nextpyme': { f: 'happy', ms: 3400, go: nod, say: 'Tap any tag = Toca una etiqueta' },
			agentglass: {
				f: 'happy',
				go: () =>
					anim(
						MOVES.jump[0].map(k => k.transform),
						620,
						2,
					),
				say: 'He uses it daily = La usa a diario',
			},
			alavera: {
				f: 'wide',
				go: () =>
					J
						? (J.spin(900), anim(['none', 'translateY(-16px)', 'none'], 820))
						: anim(
								['perspective(220px) rotateY(0)', 'perspective(220px) translateY(-14px) rotateY(180deg)', 'perspective(220px) rotateY(360deg)'],
								820,
							),
			},
			vecinal: {
				f: 'shut',
				go: () => anim(['none', 'rotate(-7deg)', 'rotate(7deg)', 'rotate(-5deg)', 'none'], 700),
				say: 'Private code = Código privado',
			},
			rumio: {
				f: 'happy',
				go: () => anim(['none', 'translate(-5px,-9px) rotate(-7deg)', 'translate(-9px,0)', 'translate(-4px,-9px) rotate(7deg)', 'none'], 620, 3),
			},
			rigset: { f: 'wide', go: () => anim(['none', 'translateX(-3px)', 'translateX(3px)', 'translateX(-3px)', 'none'], 150, 6) },
			fulla: {
				f: 'happy',
				go: () => {
					nod();
					bits('coin', 5);
				},
			},
			solfa: {
				f: 'happy',
				go: () => {
					anim(
						MOVES.dance[0].map(k => k.transform),
						1100,
						2,
					);
					bits('note', 6);
				},
			},
			swapkin: {
				f: 'wide',
				go: () => {
					J ? J.spin(620) : anim(['none', 'rotateY(90deg)', 'none'], 420);
					b.classList.add('swap');
					setTimeout(() => b.classList.remove('swap'), 1500);
				},
			},
			pawcook: {
				f: 'happy',
				go: () => {
					anim(['none', 'scale(1.12,.84)', 'none'], 230, 6);
					bits('crumb', 8, 1);
				},
			},
			'context-diet': {
				f: 'wide',
				go: () => anim(['none', 'scale(1.35,.92)', 'scale(1.35,.92)', 'scale(.55,1.08)', 'scale(.55,1.08)', 'none'], 1900),
			},
			luna: {
				f: 'love',
				ms: 3400,
				go: () => {
					anim(['none', 'rotate(-9deg) translateY(-3px)', 'none', 'rotate(9deg) translateY(-3px)', 'none'], 850, 3);
					bits('heart', 9);
				},
				say: 'This is Luna. Pet her = Esta es Luna. Acaríciala',
			},
			mine: {
				f: 'love',
				ms: 3600,
				say: 'Drag me around = Arrástrame por ahí',
				go: () => {
					anim(
						MOVES.dance[0].map(k => k.transform),
						1000,
						2,
					);
					bits('heart', 7);
				},
			},
			blocks: { f: 'happy', ms: 2800, say: '63 days in a row = 63 días seguidos', go: () => anim(['none', 'translateY(-9px)', 'none'], 420, 3) },
			vim: {
				ms: 3000,
				say: 'Hold a key, take it = Mantén una tecla y llévatela',
				go: () => anim(['none', 'translateY(-11px)', 'scale(1.16,.8)', 'none'], 300, 3),
			},
			contact: { f: 'happy', ms: 9000, go: () => (calm.matches ? nod() : knock()) },
		},
		spoke = new Set();
	let stay = 0;
	const face = f => {
		b.classList.remove('happy', 'love', 'shut', 'wide');
		if (f) b.classList.add(...FACE[f].split(' '));
	};
	const react = (k, again) => {
		const r = RE[k];
		clearTimeout(react.t);
		face();
		if (!r) return;
		const ms = r.ms || 2300;
		stay = performance.now() + ms;
		face(r.f);
		r.go && r.go();
		if (r.say && !(k === 'luna' && at?.tagName !== 'FIGURE') && (again || k === 'luna' || !spoke.has(k))) {
			spoke.add(k);
			say(r.say.split(' = ')[es], ms - 100);
		}
		react.t = setTimeout(face, ms);
	};
	$('#about figure').addEventListener('click', () => {
		if (at === $('#about figure')) react('luna', 1);
	});
	/* the question it types for you */
	let hint = '';
	const type = t => {
		const q = $('#q');
		if (hint) return;
		if (t === sug) return;
		sug = t;
		clearInterval(typing);
		if (calm.matches) return void (q.placeholder = t);
		let i = 0;
		q.placeholder = '';
		if (/Luna/.test(t) && !type.wal && window.__dog && !q.value) {
			type.wal = 1;
			const w = es ? '¿la sacamos de pas' : 'time for a wal';
			let j = 0,
				d = 1,
				z = 0;
			typing = setInterval(() => {
				if (q.value || sug !== t) {
					window.__dog(0);
					return clearInterval(typing);
				}
				if (d > 0) {
					q.placeholder = w.slice(0, ++j);
					if (j === w.length - 1) window.__dog(1);
					if (j === w.length) {
						window.__dog(2);
						d = 0;
					}
				} else if (!d) {
					if (++z > 26) d = -1;
				} else {
					j -= 1;
					q.placeholder = w.slice(0, j);
					if (j === w.length - 4) window.__dog(0);
					if (j <= 0) {
						clearInterval(typing);
						sug = '';
						type(t);
					}
				}
			}, 34);
			return;
		}
		typing = setInterval(() => {
			q.placeholder = t.slice(0, ++i);
			if (i >= t.length) clearInterval(typing);
		}, 26);
	};
	let where = 'top';
	/* the status line under the prompt: where you are, the way a terminal says it */
	const foot = () => {
		const f = $('#foot b');
		if (!f) return;
		let h;
		const e = where === 'top' || where === 'luna' ? null : $('#' + CSS.escape(where));
		h = e && (where === 'smith' ? 'Smith.ai' : (e.matches('h2,h3') ? e : $('h3,h2', e))?.textContent.trim().replace(/\s+/g, ' '));
		const s = document.documentElement.lang === 'es';
		if (where === 'contact') h = s ? 'el final' : 'the end';
		if (where === 'luna') h = 'Luna';
		if (where === 'vim') h = s ? 'el teclado' : 'the keyboard';
		if (where === 'rows') h = s ? 'las herramientas' : 'the tools';
		if (where === 'arch') h = s ? 'las webs de clientes' : 'the client sites';
		f.textContent = pane.classList.contains('open')
			? s
				? 'enter para enviar, esc para ocultar'
				: 'enter to send, esc to hide'
			: h
				? (s ? 'leyendo ' : 'reading ') + h
				: s
					? 'una sesión con el portfolio de David'
					: 'a session with David’s portfolio';
	};
	setTimeout(foot);
	new MutationObserver(foot).observe(pane, { attributes: true, attributeFilter: ['class'] });
	addEventListener('pagelang', e => {
		es = e.detail === 'es' ? 1 : 0;
		foot();
		hint = '';
		sug = '';
		offer(where);
		if (at && !hop && !held) setTimeout(() => put(goal()), 30);
	});
	const offer = id => {
		if (id !== where) {
			where = id;
			line = 0;
			foot();
		}
		const q = $('#q');
		if (!q) return;
		const wide = t => {
				cv.font = getComputedStyle(q).font;
				return cv.measureText(t).width < q.clientWidth - 4;
			},
			s = SUG[id]?.filter(x => wide(x[es]));
		if (s)
			type(
				s.length
					? s[line % s.length][es]
					: (es ? ['¿es senior?', '¿y su stack?', 'sorpréndeme'] : ['is he senior?', 'his stack?', 'surprise me'])[line % 3],
			);
	};
	setInterval(() => {
		const q = $('#q');
		if (q && !q.placeholder && !q.value && pane.matches('.open') && !pane.matches('.busy,.tour,.think')) {
			clearInterval(typing);
			sug = '';
			q.placeholder = es ? 'pregunta algo más' : 'ask a follow-up';
		}
	}, 700);
	setInterval(() => {
		if (at && phone() && !hop && held !== b && pane.classList.contains('open')) {
			const r = b.getBoundingClientRect(),
				p = pane.getBoundingClientRect();
			if (r.bottom > p.top + 2 && r.top < p.bottom) {
				held = null;
				leap(null);
			}
		}
	}, 300);
	setInterval(() => {
		if (SUG[where]?.length > 1 && !pane.matches('.open,.busy') && !document.hidden && awake) {
			line++;
			offer(where);
		}
	}, 3600);

	/* the keyboard is his instrument: he types on it, holds the layer you pick, and goes where you press */
	const VIM = $('#vim'),
		WORDS = 'hello,david,luna,vim,hjkl,ship'.split(','),
		HOLA = 'hola,david,luna,vim,hjkl,listo'.split(',');
	let word = 0,
		due8 = 0,
		due7 = 0,
		want8 = null,
		since8 = 0,
		held8 = null;
	const seat = () => {
		if (!window.KEYBOARD || !KEYBOARD.ready()) return 0;
		const r = $('#board').getBoundingClientRect(),
			m = r.top + r.height / 2;
		return m > innerHeight * 0.2 && m < innerHeight * 0.86;
	};
	const over = () => {
		due7 = 0;
		if (!key9) return;
		if (at === VIM && !hop && held !== b) put(goal(), pos.q || 1, pos.q ? 2 - pos.q : 1);
		due7 = requestAnimationFrame(over);
	};
	const step = (k, up = 0.5) => {
		if (!key9 || at !== VIM || hop || held === b) return;
		const from = { ...pos };
		key9 = k;
		const g = goal(),
			d = Math.hypot(g.x - from.x, g.y - from.y);
		if (d < 2) {
			k !== REST && KEYBOARD.hit(k);
			if (J) J.kick(-6);
			else body.animate([{ transform: 'none' }, { transform: 'scale(1.16,.8)' }, { transform: 'none' }], { duration: 170 });
			return;
		}
		hop = { from, d, t: performance.now(), ms: Math.min(400, 190 + d * 0.45), up: 14 + d * up * 0.2, spin: 0, key: k };
		tick || (tick = requestAnimationFrame(frame));
	};
	/* desk(): should he be there now, and is he? desk(0): get up */
	const desk = v => {
		if (v === 0 || !seat() || calm.matches || pane.matches('.tour')) {
			if (key9) {
				key9 = null;
				clearTimeout(due8);
				window.KEYBOARD && (KEYBOARD.busy = 0);
				say('');
			}
			return 0;
		}
		if (key9) return 1;
		if (at !== VIM) {
			leap(VIM);
			offer('vim');
			return 1;
		}
		if (performance.now() < stay) {
			setTimeout(pick, Math.max(60, stay - performance.now()));
			return 1;
		}
		if (!KEYBOARD.at(KEYBOARD.key('g'))) return 0;
		KEYBOARD.busy = 1;
		key9 = KEYBOARD.hold() || KEYBOARD.key((es ? HOLA : WORDS)[word][0]);
		want8 = null;
		since8 = performance.now();
		leap(VIM);
		due7 || (due7 = requestAnimationFrame(over));
		clearTimeout(due8);
		due8 = setTimeout(() => play8(0), 900);
		offer('vim');
		return 1;
	};
	const play8 = i => {
		clearTimeout(due8);
		if (!key9) return;
		const go = ms => {
			due8 = setTimeout(() => play8(i), ms);
		};
		if (hop || held === b) return go(90);
		const h = KEYBOARD.hold();
		if (h) {
			if (held8 !== h) {
				held8 = h;
				step(h, 0.8);
				since8 = performance.now();
			} else if (key9 !== REST && performance.now() - since8 > 650) step(REST, 0.6);
			else if (KEYBOARD.own === KEYBOARD.layer() && performance.now() - since8 > 5200) {
				KEYBOARD.back();
				return go(900);
			}
			i = 0;
			return go(260);
		}
		held8 = null;
		if (want8) {
			const k = KEYBOARD.key(want8);
			want8 = null;
			if (k) step(k, 0.6);
			i = 0;
			return go(1900);
		}
		const L = es ? HOLA : WORDS,
			w = L[word % L.length];
		if (i < w.length) {
			step(KEYBOARD.key(w[i]));
			i++;
			return go(i < w.length ? 430 : 640);
		}
		if (i === w.length) {
			i++;
			step(REST, 0.7);
			setTimeout(() => key9 && !KEYBOARD.hold() && say(w, 1500), 440);
			return go(2100);
		}
		word = (word + 1) % L.length;
		i = 0;
		KEYBOARD.next();
		go(700);
	};
	addEventListener('kbkey', e => {
		if (!key9 || !KEYBOARD.key(e.detail)) return;
		const k = KEYBOARD.key(e.detail);
		if (hop) {
			want8 = e.detail;
			return;
		}
		step(k, 0.6);
		clearTimeout(due8);
		due8 = setTimeout(() => play8(0), 2400);
	});

	/* follow the reader */
	const roof = () => $('#bar').getBoundingClientRect().bottom + 5,
		fits = s => s.y - H * s.s > roof();
	const deck = () => Math.min(innerHeight, pane.getBoundingClientRect().top) - 4;
	/* the page is moving and his spot is about to leave: he jumps to the bar, which never does, and rides there until it stops */
	const cling = () => {
		if (!phone() || !awake || chatting() || calm.matches) return;
		const v = Math.abs(vel);
		if (at && (!held || held === at)) {
			const y = (hop ? goal().y : pos.y) - scrollY,
				h = H * pos.s;
			if (y - h < roof() + 2 || y > deck() + h * 0.5) {
				held = null;
				stay = 0;
				clearTimeout(react.t);
				face();
				say('');
				leap(null);
			}
		} else if (!at && !hop && v > 1)
			put(home(), 1 - Math.min(0.12, v * 0.004), 1 + Math.min(0.12, v * 0.004), Math.max(-16, Math.min(16, vel * 0.6)));
	};
	const pick = () => {
		if (!awake || held || hop) return;
		if (chatting()) {
			desk(0);
			if (at) leap(null);
			else put(home());
			return;
		}
		if (desk()) return;
		const all = spots()
				.map(([id, e]) => {
					const p = stand(e);
					return { id, e, y: p.y - scrollY, s: p.s };
				})
				.sort((a, b) => a.y - b.y),
			low = innerHeight * 0.66;
		let best = all.filter(s => fits(s) && s.y < low).at(-1),
			passed = all.filter(s => s.y < low).at(-1);
		offer((best || passed || all[0]).id);
		const cur = at && all.find(s => s.e === at),
			in_ = s => fits(s) && s.y < deck();
		let want = best
			? best.e
			: phone()
				? cur && in_(cur)
					? at
					: (all.find(in_) || {}).e || null
				: at || (all.find(s => fits(s) && s.y < innerHeight * 0.9) || {}).e || null;
		/* down the list like down a stair: nobody gets skipped while they are still on screen */
		if (best && cur && at.matches('.g')) {
			const i = all.indexOf(cur),
				d = Math.sign(all.indexOf(best) - i),
				nx = all[i + d];
			if (d && nx !== best && nx.e.matches('.g') && in_(nx)) {
				best = nx;
				want = nx.e;
			}
		}
		if (at && want !== at && performance.now() < stay && Math.abs(scrollY - landY) < 150 && cur && fits(cur) && cur.y < innerHeight * 0.9)
			return void setTimeout(pick, Math.max(60, stay - performance.now()));
		if (want !== at) {
			stay = 0;
			clearTimeout(react.t);
			face();
			say('');
			leap(want);
			const k = want && best && best.id;
			if (k) setTimeout(() => at === want && !held && !hop && react(k), calm.matches ? 0 : 780);
		} else if (!at) put(home());
	};
	$('.more').addEventListener(
		'scroll',
		() => {
			clearTimeout(pick.t);
			pick.t = setTimeout(pick, 120);
		},
		{ passive: true },
	);
	let due = 0;
	const rail = () => {
		const j = $('#jobs'),
			r = j.getBoundingClientRect();
		j.style.setProperty('--p', Math.min(1, Math.max(0, (innerHeight * 0.45 - r.top) / r.height)));
	};
	addEventListener(
		'scroll',
		() => {
			vel = vel * 0.6 + (scrollY - lastY) * 0.4;
			lastY = scrollY;
			look(0, Math.max(-4, Math.min(4, vel * 0.25)));
			if (!at && !hop && awake) put(home());
			cling();
			rail();
			if (!due)
				due = setTimeout(() => {
					due = 0;
					if (phone() && Math.abs(vel) > 5) return;
					pick();
				}, 90);
			clearTimeout(look.t);
			look.t = setTimeout(() => {
				vel = 0;
				look(at ? -2.5 : 0, at ? 2 : -2.5);
				pick();
			}, 160);
		},
		{ passive: true },
	);
	addEventListener('pointermove', e => {
		if (e.pointerType !== 'mouse') return;
		const r = b.getBoundingClientRect(),
			x = e.clientX - r.left - r.width / 2,
			y = e.clientY - r.top - r.height / 3,
			d = Math.hypot(x, y) || 1;
		look((x / d) * 4, (y / d) * 4);
	});
	const settle = () => {
		if (!hop && awake) put(goal());
		pick();
	};
	new ResizeObserver(settle).observe(document.body);
	new ResizeObserver(() => {
		if (!hop && awake && !at) put(home());
		clearTimeout(settle.t);
		if (at && !held)
			settle.t = setTimeout(() => {
				if (at && !hop && !held) pick();
			}, 60);
	}).observe(pane);
	addEventListener('resize', settle);
	{
		let w = 0;
		const tall = () => {
			if (innerWidth === w) return;
			w = innerWidth;
			doc.style.setProperty('--vh', innerHeight / 100 + 'px');
		};
		if (matchMedia('(pointer:coarse)').matches) {
			tall();
			addEventListener('resize', tall);
		}
	}
	/* the box sits on the keyboard. In a frame the host already makes room; on its own page the gap is measured again once both heights have settled */
	const vv = window.visualViewport,
		framed = window.parent !== window;
	let kb = 0;
	const gap = () => {
		const k = framed || !vv || vv.scale > 1.05 ? 0 : Math.max(0, Math.round(doc.clientHeight - vv.height - vv.offsetTop)),
			v = k < 90 ? 0 : k;
		if (v !== kb) {
			kb = v;
			pane.style.setProperty('--kb', v + 'px');
			settle();
		}
	};
	const gaps = () => {
		gap();
		for (const t of [60, 180, 360, 700]) setTimeout(gap, t);
	};
	if (vv && !framed) {
		vv.addEventListener('resize', gaps);
		vv.addEventListener('scroll', gap);
		addEventListener('resize', gaps);
		addEventListener('focusin', gaps);
		addEventListener('focusout', gaps);
	}
	b.onclick = () => {
		if (b.classList.contains('back')) {
			say('');
			return void dispatchEvent(new Event('botpet'));
		}
		if (at?.tagName === 'FIGURE') return react('luna', 1);
		if (at?.id === 'hola' && (knock.on ? heard() : haggle())) return;
		J ? J.kick(-9, 2) : body.animate([{ transform: 'scale(1.2,.75)' }, { transform: 'scale(.9,1.15)' }, { transform: 'none' }], { duration: 300 });
		$('#ask').requestSubmit();
	};

	/* he knocks on the glass: five of the seven knocks everybody knows. Two taps finish it */
	const knock = () => {
		if (knock.done || calm.matches) return;
		knock.done = 1;
		const at0 = at;
		let n = 0;
		const T = [0, 340, 510, 680, 1020],
			W1 = es
				? ['toc', 'toc, toc', 'toc, toc-toc', 'toc, toc-toc-toc', 'toc, toc-toc-toc, toc…']
				: ['knock', 'knock, knock', 'knock, knock, knock', 'knock, knock, knock, knock', 'knock ×4… knock?'];
		const go = () => {
			n = 0;
			stay = performance.now() + 9e3;
			face('wide');
			T.forEach(t =>
				setTimeout(() => {
					if (at !== at0 || hop || dealt > -1 || pane.classList.contains('open')) return;
					body.animate([{ transform: 'none' }, { transform: 'scale(1.34,1.26) translateY(-2px)' }, { transform: 'none' }], {
						duration: 150,
						easing: 'ease-out',
					});
					say(W1[n++]);
					if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(14);
				}, t + 300),
			);
			setTimeout(() => {
				if (at === at0 && !hop && !pane.classList.contains('open') && knock.on && !knock.n && dealt < 0)
					say(es ? 'Te toca: dos toques' : 'Your turn: two taps', 5200);
			}, 2700);
		};
		knock.on = 1;
		knock.n = 0;
		go();
		knock.t = setTimeout(() => {
			knock.on = 0;
			if (at === at0 && dealt < 0) face();
		}, 9e3);
	};
	const heard = () => {
		knock.n++;
		body.animate([{ transform: 'none' }, { transform: 'scale(1.2,.8)' }, { transform: 'none' }], { duration: 140 });
		say(es ? (knock.n < 2 ? 'toc' : 'toc, toc') : knock.n < 2 ? 'knock' : 'knock, knock');
		navigator.vibrate?.(14);
		clearTimeout(knock.t);
		if (knock.n < 2)
			knock.t = setTimeout(() => {
				knock.on = 0;
				haggle();
			}, 900);
		else {
			knock.on = 0;
			setTimeout(() => {
				face('love');
				J ? J.spin(700) : 0;
				anim(['none', 'translateY(-18px)', 'none'], 420, 3);
				bits('heart', 9);
				say(es ? '¡Eso es!' : 'That’s the one!', 1700);
			}, 260);
			setTimeout(() => {
				if (at?.id === 'hola' && !hop) haggle();
			}, 2300);
		}
		return true;
	};

	/* at the end he asks for approval, like any agent, and settles for less each time */
	const deal = $('#deal'),
		STEPS = [
			[
				'open a draft to David',
				'abrir un borrador para David',
				() => {
					location.href = 'mailto:david.pr.developer@gmail.com';
				},
				'Off you go = Todo tuyo',
			],
			['his CV, then?', '¿y su CV?', () => $('#cv').click(), 'Good choice = Buena elección'],
			[
				'copy his email, just in case?',
				'¿copiar su email, por si acaso?',
				() => navigator.clipboard?.writeText('david.pr.developer@gmail.com').catch(() => {}),
				'Copied = Copiado',
			],
		];
	let dealt = -1;
	const show = i => {
		dealt = i;
		b.style.setProperty('--mk', 1 - i * 0.17);
		$('p', deal).textContent = STEPS[i][es];
		$('span', deal).textContent = es ? (i ? 'entonces…' : 'tu agente quiere') : i ? 'then…' : 'your agent wants to';
		$('[data-no]', deal).textContent = es ? 'Denegar' : 'Deny';
		$('[data-ok]', deal).textContent = es ? 'Permitir' : 'Allow';
		deal.inert = false;
		deal.classList.add('on');
		stay = performance.now() + 9e3;
		say('');
		face(i ? 'happy' : 'wide');
		calm.matches ||
			$('.c', deal).animate(
				[
					{ transform: `translateX(${i ? -14 : 0}px) scale(.96)`, opacity: 0.3 },
					{ transform: 'none', opacity: 1 },
				],
				{ duration: 260, easing: 'cubic-bezier(.2,1.3,.4,1)' },
			);
	};
	const fold = () => {
		deal.classList.remove('on');
		deal.inert = true;
		b.style.removeProperty('--mk');
	};
	const haggle = () => {
		if (dealt > -1) return deal.classList.contains('on');
		show(0);
		return true;
	};
	$('[data-ok]', deal).onclick = () => {
		const s = STEPS[dealt];
		fold();
		stay = performance.now() + 3200;
		face('love');
		bits('heart', 5);
		say(s[3].split(' = ')[es], 2600);
		react.t = setTimeout(face, 2600);
		s[2]();
	};
	$('[data-no]', deal).onclick = () => {
		anim(['none', 'rotate(-7deg)', 'rotate(7deg)', 'none'], 220, 2);
		if (dealt < STEPS.length - 1) return show(dealt + 1);
		fold();
		face();
		stay = performance.now() + 7e3;
		say(es ? 'Aquí espero.' : "I'll wait here.", 3200);
		b.classList.add('back');
	};

	/* pick him up, and let go */
	let grab = null;
	const loose = () => {
		mode = 'fixed';
		b.style.position = 'fixed';
		tail.forEach(t => (t.style.position = 'fixed'));
		at = null;
		hop = null;
		pane.classList.remove('home');
		b.classList.remove('air');
		$$('.g.now').forEach(e => e.classList.remove('now'));
	};
	b.addEventListener('pointerdown', e => {
		if (calm.matches || !awake || e.button || grab) return;
		grab = { x: e.clientX, y: e.clientY, on: 0, log: [] };
		J?.kick(-5, ((e.clientX - b.getBoundingClientRect().left) / (W * pos.s) - 0.5) * -4);
		b.setPointerCapture(e.pointerId);
	});
	b.addEventListener('pointermove', e => {
		const g = grab;
		if (!g || g.fly) return;
		if (!g.on) {
			if (Math.hypot(e.clientX - g.x, e.clientY - g.y) < 7) return;
			g.on = 1;
			held = b;
			stay = 0;
			clearTimeout(react.t);
			say('');
			g.s = Math.max(1, pos.s) * 1.15;
			loose();
			face('wide');
			g.rot = 0;
			b.classList.add('grab');
			lens.on();
		}
		g.log.push([e.clientX, e.clientY, performance.now()]);
		if (g.log.length > 6) g.log.shift();
		const l = g.log[0],
			dt = Math.max(16, performance.now() - l[2]),
			vx = (e.clientX - l[0]) / dt;
		g.rot += (Math.max(-38, Math.min(38, vx * -26)) - g.rot) * 0.35;
		put({ x: e.clientX - (W * g.s) / 2, y: e.clientY + H * g.s * 0.8, s: g.s }, 0.94, 1.1, g.rot);
		lens.at(e.clientX, e.clientY);
	});
	const bite = () => {
		b.classList.add('bit');
		navigator.vibrate?.([20, 40, 20]);
		dispatchEvent(new CustomEvent('chomp'));
		face('wide');
		stay = performance.now() + 3600;
		anim(['none', 'translate(-6px,-8px) rotate(-16deg)', 'translate(5px,0) rotate(12deg)', 'none'], 320, 3);
		bits('crumb', 7, 1);
		pick();
		spoke.add('luna');
		setTimeout(() => say(es ? '¡Luna! Me ha mordido' : 'Luna! She bit me', 3400), 1500);
		hint2();
	};
	const hint2 = () => setTimeout(() => BOT.hint(es ? '¿qué te ha pasado?' : 'what happened to you?'), 3800);
	const drop = e => {
		const g = grab;
		if (!g || g.fly) return;
		if (!g.on) {
			grab = null;
			return;
		}
		lens.off();
		b.classList.remove('grab');
		g.fly = 1;
		const l = g.log[0] || [e.clientX, e.clientY, performance.now() - 16],
			dt = Math.max(16, performance.now() - l[2]);
		let vx = ((e.clientX - l[0]) / dt) * 1000,
			vy = ((e.clientY - l[1]) / dt) * 1000,
			{ x, y, s } = pos,
			rot = g.rot,
			vr = vx * 0.5,
			last = performance.now();
		const land = () => {
			grab = null;
			held = null;
			face();
			const fg = $('#about figure').getBoundingClientRect(),
				mx = x + (W * s) / 2,
				my = y - (H * s) / 2;
			if (!b.classList.contains('bit') && Math.hypot((mx - fg.left) / fg.width - 0.78, (my - fg.top) / fg.width - 0.78) < 0.2) return bite();
			const card = document
					.elementsFromPoint(Math.max(1, Math.min(innerWidth - 1, x + (W * s) / 2)), Math.max(1, y - (H * s) / 2))
					.map(q => q.closest?.('.p[id]'))
					.find(Boolean),
				k = card && spots().find(([, q]) => q === card),
				p = card && stand(card);
			if (k && fits({ y: p.y - scrollY, s: p.s })) {
				stay = performance.now() + 2800;
				leap(card);
				setTimeout(() => at === card && !hop && react(k[0], 1), 780);
				return;
			}
			pick();
			if (!hop && !at) leap(null);
		};
		if (Math.hypot(vx, vy) < 260) return void setTimeout(land, 60);
		const fly = n => {
			const d = Math.min(0.03, Math.max(0.001, (n - last) / 1000));
			last = n;
			vy += 2700 * d;
			x += vx * d;
			y += vy * d;
			rot += vr * d;
			const w = W * s,
				h = H * s,
				floor = pane.getBoundingClientRect().top;
			let sq = 0;
			if (x < 4) {
				x = 4;
				vx = Math.abs(vx) * 0.66;
				vr *= -0.7;
				sq = 1;
			}
			if (x + w > doc.clientWidth - 4) {
				x = doc.clientWidth - 4 - w;
				vx = -Math.abs(vx) * 0.66;
				vr *= -0.7;
				sq = 1;
			}
			if (y - h < 4) {
				y = 4 + h;
				vy = Math.abs(vy) * 0.6;
				sq = 2;
			}
			if (y > floor) {
				y = floor;
				vy = -Math.abs(vy) * 0.52;
				vx *= 0.72;
				vr = vx * 0.8;
				sq = 2;
				if (Math.abs(vy) < 190) {
					put({ x, y, s }, 1.25, 0.74, 0);
					face('shut');
					return void setTimeout(land, 620);
				}
			}
			if (sq) navigator.vibrate?.(8);
			put({ x, y, s }, sq === 1 ? 0.8 : sq ? 1.2 : 1, sq === 1 ? 1.15 : sq ? 0.8 : 1, rot);
			requestAnimationFrame(fly);
		};
		requestAnimationFrame(fly);
	};
	b.addEventListener('pointerup', drop);
	b.addEventListener('pointercancel', drop);
	b.addEventListener(
		'click',
		e => {
			if (grab?.on) {
				e.stopImmediatePropagation();
				e.preventDefault();
			}
		},
		true,
	);

	/* a finger that rests on the page is a good wall: he walks over, leans on it and nods off. Take it away and he falls */
	let press = 0;
	const nap = (x, y) => {
		if (calm.matches || !awake || hop || grab || held || chatting() || document.querySelector('dialog[open]') || String(getSelection()).trim())
			return;
		const s = Math.max(1, Math.min(1.5, doc.clientWidth / 300)),
			w = W * s,
			h = H * s,
			d = x > doc.clientWidth / 2 ? -1 : 1,
			gapx = phone() ? 27 : 9,
			yy = Math.min(pane.getBoundingClientRect().top - 6, Math.max(roof() + h + 4, y + h * 0.42)),
			from = { ...pos };
		if (mode === 'absolute') from.y -= scrollY;
		desk(0);
		held = b;
		stay = 0;
		clearTimeout(react.t);
		say('');
		face();
		loose();
		press.on = 1;
		lean = { d, s, p: { x: x + d * (gapx + w / 2) - w / 2, y: yy, s }, t: 0 };
		from.y = Math.min(innerHeight + 90, Math.max(-40, from.y));
		b.classList.add('air');
		hop = { from, d: 100, t: performance.now(), ms: Math.min(760, 380 + Math.hypot(lean.p.x - from.x, yy - from.y) * 0.6), up: 38, spin: 0 };
		tick || (tick = requestAnimationFrame(frame));
		const L0 = lean;
		setTimeout(() => {
			if (lean !== L0) return;
			navigator.vibrate?.(9);
			look(-d * 4, -2);
			const t0 = performance.now(),
				go = n => {
					if (lean !== L0 || L0.off) return;
					const u = Math.min(1, (n - t0) / 420),
						e = 1 - (1 - u) ** 3,
						br = u === 1 ? Math.sin((n - t0) / 620) : 0;
					L0.r = -d * (15 * e + br * 0.8);
					put(L0.p, 1 + br * 0.012, 1 - br * 0.016, L0.r);
					if (n - t0 > 1300 && !L0.z) {
						L0.z = 1;
						face('shut');
						say('z z z');
					}
					requestAnimationFrame(go);
				};
			requestAnimationFrame(go);
		}, hop.ms + 30);
	};
	const topple = () => {
		const l = lean;
		if (!l || l.off) return;
		l.off = 1;
		say('');
		if (hop || !l.r) {
			hop = null;
			lean = null;
			held = null;
			face();
			b.classList.remove('air');
			leap(null);
			setTimeout(pick, 500);
			return;
		}
		const t0 = performance.now(),
			r0 = l.r;
		face('wide');
		const go = n => {
			const u = Math.min(1, (n - t0) / 300),
				r = r0 + (-l.d * 84 - r0) * u * u,
				sl = l.d * -12 * u * u;
			if (lean !== l) return;
			put({ ...l.p, x: l.p.x + sl }, 1, 1, r);
			if (u < 1) return requestAnimationFrame(go);
			navigator.vibrate?.(12);
			J && J.kick(-5);
			setTimeout(() => {
				if (lean !== l) return;
				const t1 = performance.now(),
					up = m => {
						const q = Math.min(1, (m - t1) / 260),
							e = 1 - (1 - q) ** 2;
						if (lean !== l) return;
						put({ ...l.p, x: l.p.x + sl * (1 - e), y: l.p.y - Math.sin(Math.PI * q) * 16 }, 1, 1, -l.d * 84 * (1 - e));
						if (q < 1) return requestAnimationFrame(up);
						face();
						trick('wink');
						say(topple.n % 2 ? (es ? 'Estaba pensando' : 'I was thinking') : es ? 'No estaba dormido' : 'I wasn’t asleep', 1500);
						topple.n++;
						setTimeout(() => {
							if (lean !== l) return;
							lean = null;
							held = null;
							say('');
							leap(null);
							setTimeout(pick, 60);
						}, 1650);
					};
				requestAnimationFrame(up);
			}, 520);
		};
		requestAnimationFrame(go);
	};
	topple.n = 0;
	addEventListener(
		'pointerdown',
		e => {
			clearTimeout(press.t);
			if (
				!e.isPrimary ||
				e.button ||
				lean ||
				e.target.closest?.(
					'a,button,input,textarea,summary,label,dialog,canvas,figure,#bar,#session,#bot,#board,#deal,[role=button],[data-slot],.p.play',
				)
			)
				return void (press = 0);
			press = { x: e.clientX, y: e.clientY, t: setTimeout(() => press && nap(press.x, press.y), e.pointerType === 'mouse' ? 1100 : 850) };
		},
		{ passive: true },
	);
	addEventListener(
		'pointermove',
		e => {
			if (press && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 12) {
				clearTimeout(press.t);
				press = 0;
				topple();
			}
		},
		{ passive: true },
	);
	for (const k of ['pointerup', 'pointercancel'])
		addEventListener(
			k,
			() => {
				if (press) {
					clearTimeout(press.t);
					press = 0;
				}
				topple();
			},
			{ passive: true },
		);
	addEventListener(
		'scroll',
		() => {
			if (lean && Math.abs(vel) > 1) topple();
		},
		{ passive: true },
	);

	/* asleep it is a plain cursor; then it opens its eyes */
	const wake = () => {
		if (awake) return;
		awake = true;
		b.classList.add('awake');
		say("hi, I'm his agent", 2600);
		document.documentElement.classList.add('greet');
		setTimeout(() => document.documentElement.classList.remove('greet'), 2900);
		setTimeout(pick, calm.matches ? 0 : 2700);
	};
	/* the entrance: a cursor on an empty page. It opens its eyes, types his name, jumps, and the page comes out of the landing */
	const enter = async () => {
		clearTimeout(window.__t9);
		setTimeout(() => window.__in(), 4200);
		const h = $('#top h1'),
			txt = h.textContent;
		let skip = scrollY > 40 || document.hidden,
			go = null;
		const cut = () => {
				skip = true;
				go?.();
			},
			EV = ['pointerdown', 'keydown', 'wheel', 'touchmove'];
		EV.forEach(e => addEventListener(e, cut, { passive: true }));
		const until = (ms, f) =>
			new Promise(ok => {
				const t0 = performance.now();
				go = ok;
				const t = () => {
					const n = performance.now() - t0;
					if (skip || doc.classList.contains('in')) return ok();
					if (f?.(Math.min(1, n / ms)) === true || n >= ms) return ok();
					requestAnimationFrame(t);
				};
				t();
			});
		const f = parseFloat(getComputedStyle(h).fontSize),
			s = (f * 0.84) / H,
			on = document.createElement('span'),
			off = document.createTextNode(txt);
		on.className = 'on';
		h.replaceChildren(on, off);
		const R = document.createRange(),
			gap = f * 0.1;
		const spot = n => {
			const T = on.firstChild || off;
			if (n) {
				R.setStart(T, n - 1);
				R.setEnd(T, n);
			} else {
				R.setStart(off, 0);
				R.setEnd(off, 1);
			}
			const q = [...R.getClientRects()].at(-1);
			return {
				x: Math.min(n ? q.right + gap : q.left, doc.clientWidth - W * s - 6),
				y: q.bottom + scrollY - (cv.measureText('x').fontBoundingBoxDescent || f * 0.22) + f * 0.06,
				s,
			};
		};
		endOf(h);
		mode = 'absolute';
		b.style.position = mode;
		put(spot(0));
		b.classList.add('in');
		doc.classList.add('typing');
		if (!skip) {
			await until(Math.max(60, 430 - performance.now()));
			b.classList.add('awake');
			look(5, 1);
			anim(['none', 'scale(1.14,.84)', 'scale(.95,1.08)', 'none'], 210);
			await until(230);
			let n = 0;
			await until(txt.length * 30, k => {
				const m = Math.ceil(k * txt.length);
				if (m !== n) {
					n = m;
					on.textContent = txt.slice(0, n);
					off.data = txt.slice(n);
					const j = n % 2;
					put(spot(n), j ? 1.08 : 0.96, j ? 0.93 : 1.05, n < txt.length ? 4 : 0);
				}
			});
		}
		h.textContent = txt;
		h.style.color = 'var(--txt)';
		const e = endOf(h);
		put(e);
		look(0, -5);
		if (!skip && !window.GLOK) await until(600, () => !!window.GLOK);
		if (!skip) {
			await until(110, k => put(e, 1 + 0.2 * k, 1 - 0.24 * k));
			const up = Math.min(74, e.y - scrollY - H * e.s - 8);
			await until(330, k => put({ ...e, y: e.y - Math.sin(Math.PI * k) * up }, 1 - 0.12 * Math.sin(Math.PI * k), 1 + 0.16 * Math.sin(Math.PI * k)));
		}
		put(e);
		window.__in(skip ? undefined : { x: e.x + (W * e.s) / 2, y: e.y - scrollY - (H * e.s) / 2 });
		h.style.color = '';
		b.classList.add('awake');
		if (!skip) anim(['scale(1.34,.62)', 'scale(.9,1.14)', 'none'], 300);
		look(0, 0);
		EV.forEach(e => removeEventListener(e, cut));
	};
	document.fonts.ready.then(async () => {
		if (window.ENTER) await enter();
		at = $('#top h1');
		mode = 'absolute';
		b.style.position = mode;
		put(stand(at));
		b.classList.add('in');
		if (scrollY > 40) {
			awake = true;
			b.classList.add('awake');
			pick();
		} else setTimeout(wake, window.ENTER ? 700 : 1300);
		offer('top');
		rail();
	});
	return {
		J,
		think,
		chew: ms => {
			clearTimeout(react.t);
			face('wide');
			if (!calm.matches)
				body.animate([{ transform: 'none' }, { transform: 'scale(1.12,.86)' }, { transform: 'scale(.94,1.1)' }, { transform: 'none' }], {
					duration: 210,
					iterations: Math.max(2, Math.ceil(ms / 210) + 2),
				});
			react.t = setTimeout(() => {
				face('happy');
				react.t = setTimeout(face, 1800);
			}, ms + 420);
		},
		hush: () => say(''),
		bitten: () => b.classList.contains('bit'),
		mend: () => {
			b.classList.remove('bit');
			face('happy');
			nod();
			react.t = setTimeout(face, 2600);
		},
		tr: (a, c) => (es ? c : a),
		at: t => at?.tagName === t && !hop,
		perch: v => {
			perch = v;
			if (at?.tagName === 'FIGURE') {
				stay = performance.now() + 1500;
				clearTimeout(react.t);
				face();
				say('');
				leap(at);
			}
		},
		back: v => b.classList.toggle('back', !!v),
		watch: (x, y) => {
			const r = b.getBoundingClientRect(),
				dx = x - r.left - r.width / 2,
				dy = y - r.top - r.height / 3,
				d = Math.hypot(dx, dy) || 1;
			look((dx / d) * 5, (dy / d) * 5);
		},
		shock: () => {
			stay = performance.now() + 5000;
			clearTimeout(react.t);
			face('wide');
			anim(['none', 'translateY(-10px) scale(.9,1.15)', 'none'], 300, 2);
		},
		calm: () => {
			face('happy');
			nod();
			react.t = setTimeout(face, 2600);
		},
		ride: () => {
			if (!chatting()) return;
			held = pane;
			if (at) leap(null);
		},
		petted: () => {
			RE.luna.say = '';
		},
		need: el => {
			if (!phone() && el.id === 'agentglass') el = $('#work h2');
			if (el.id === 'about') el = $('#about figure');
			if (phone() && (innerHeight > 500 || innerWidth < 560) && el.classList.contains('p')) {
				const r = el.getBoundingClientRect(),
					t = r.top + scrollY;
				return t - roof() - 6;
			}
			const p = stand(el);
			return Math.min(el.getBoundingClientRect().top + scrollY, p.y - H * p.s) - roof() - 10;
		},
		hint: t => {
			hint = t;
			clearInterval(typing);
			sug = '';
			$('#q').placeholder = t || '';
		},
		hold: el => {
			awake = true;
			b.classList.add('awake');
			if (chatting()) {
				held = pane;
				if (at) leap(null);
				look(0, -4);
				return;
			}
			held = el;
			read9 = el;
			if (el !== at || hop) leap(el);
		},
		free: () => {
			held = null;
			pick();
		},
		say,
		react,
		wince: () => {
			stay = performance.now() + 3200;
			clearTimeout(react.t);
			face('shut');
			anim(['none', 'rotate(-6deg)', 'rotate(6deg)', 'none'], 180, 4);
			say(es ? '¿Ya puedo mirar?' : 'Can I look now?', 2800);
			react.t = setTimeout(face, 3000);
		},
		sug: () => sug,
		lang: v => {
			es = v ? 1 : 0;
		},
		pick,
		where: () => where,
		trick,
	};
})();
