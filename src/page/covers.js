/* Live covers. Each one plays, on a loop, the thing its project does. Every frame is a pure function of time, so a cover can be paused or sampled anywhere. */
export const COV = (() => {
	const c01 = x => (x < 0 ? 0 : x > 1 ? 1 : x),
		S = (t, a, b) => {
			const x = c01((t - a) / (b - a));
			return x * x * (3 - 2 * x);
		},
		mix = (a, b, k) => a + (b - a) * k,
		pop = (t, a, d = 0.5) => {
			const x = c01((t - a) / d);
			return x ? 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2 : 0;
		},
		on = (t, a, b, f = 0.35) => S(t, a, a + f) * (1 - S(t, b - f, b));
	const T = (e, x = 0, y = 0, s = 1, r = 0, o) => {
		e.style.transform = `translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`;
		if (o != null) e.style.opacity = o;
	};

	const wave = (w, y, a, l, p, h) => {
		let d = `M0 ${y}`;
		for (let x = 0; x <= w; x += w / 24)
			d += `L${x.toFixed(1)} ${(y + Math.sin(x / l + p) * a + Math.sin((x / l) * 1.9 - p * 1.3) * a * 0.35).toFixed(1)}`;
		return d + `L${w} ${h}L0 ${h}Z`;
	};
	const C = {};

	/* agentglass: his own share card, moving, with an approval coming in */
	C.agentglass = { video: 'agentglass', big: 1, len: 13, at: 11.9 };

	/* Alavera: one real turn. 7 beats 5, 9 beats 4, both cards change owner */

	C.alavera = { video: 'alavera', big: 1, len: 12.9, at: 11 };

	/* Vecinal: a month in the building */
	C.vecinal = {
		len: 11,
		at: 7.4,
		head: `<h4>Vecinal</h4><p>Software for residents' communities.</p>`,
		stage: `<div class="roof"></div><div class="blk">${Array.from({ length: 20 }, (_, i) => `<i><u></u></i>`).join('')}<em></em></div><div class="tk t1"><small>Fees</small><b><span>0</span> of 20 paid</b><s><u></u></s></div><div class="tk t2"><small>Repairs</small><b>Leak in 3B</b><span class="st">Reported</span></div><div class="tk t3"><small>Bookings</small><b>Pool, Saturday 11:00</b><span class="st ok">Booked</span></div>`,
		tick(t, q) {
			const order = [7, 2, 14, 11, 0, 18, 5, 9, 16, 3, 12, 1, 19, 8, 13, 4, 17, 6, 15, 10],
				off = 1 - S(t, 10.2, 10.9),
				n = Math.min(20, Math.floor(c01((t - 0.7) / 3.9) * 20.99)),
				fix = t > 7;
			q.all('.blk>i').forEach((e, i) => {
				const p = order.indexOf(i) < n;
				e.className = (p ? 'paid' : '') + (i === 11 && t > 4.9 && t < 10.3 ? (fix ? ' fixed' : ' leak') : '');
				e.style.opacity = p ? 0.25 + 0.75 * off : 1;
			});
			q('.t1 span').textContent = n;
			q('.t1 u').style.width = n * 5 * off + '%';
			[
				['.t1', 0.3],
				['.t2', 4.8],
				['.t3', 8],
			].forEach(([s, a]) => {
				const v = pop(t, a, 0.5) * off;
				T(q(s), (1 - v) * 70, 0, 1, 0, c01(v));
			});
			const st = q('.t2 .st');
			st.textContent = fix ? 'Fixed' : t > 5.9 ? 'Plumber on it' : 'Reported';
			st.classList.toggle('ok', fix);
		},
	};

	/* Rumio: the GPX draws itself while distance and climb add up */
	const RT = 'M70 520C150 505 170 440 235 445S330 520 395 470 400 340 470 320 560 385 610 330 600 200 680 165 800 190 830 120',
		PR = [0, 0.05, 0.12, 0.1, 0.2, 0.34, 0.3, 0.44, 0.6, 0.55, 0.7, 0.86, 0.8, 0.93, 1, 0.97],
		topo = () => {
			let o = '';
			[
				[300, 300, 1],
				[660, 240, 0.9],
			].forEach(([x, y, k], j) => {
				for (let r = 1; r < 11; r++) {
					let d = '';
					for (let a = 0; a <= 48; a++) {
						const g = (a / 48) * 6.283,
							R =
								r * 36 * k * (1 + 0.16 * Math.sin(g * 2 + j + r * 0.12) + 0.1 * Math.sin(g * 3 - j * 2 + r * 0.2) + 0.05 * Math.sin(g * 5 + r * 0.5));
						d += (a ? 'L' : 'M') + (x + Math.cos(g) * R * 1.25).toFixed(0) + ' ' + (y + Math.sin(g) * R * 0.82).toFixed(0);
					}
					o += `<path d="${d}Z"/>`;
				}
			});
			return o;
		};
	C.rumio = {
		len: 10,
		at: 6.2,
		head: `<div class="mk2"><svg viewBox="0 0 160 120"><path d="M22 92 56 100 92 24 132 30" fill="none" stroke="#fff" stroke-width="20" stroke-linejoin="round"/><circle cx="20" cy="91" r="13" fill="#15803d" stroke="#86efac" stroke-width="9"/><circle cx="134" cy="30" r="13" fill="#15803d" stroke="#fff" stroke-width="9"/></svg><h4>Rumio</h4></div><p>Discover &amp; share outdoor GPS routes</p>`,
		stage: `<svg class="map" viewBox="0 0 900 600"><g class="topo">${topo()}</g><path class="ghost" d="${RT}"/><path class="rt" d="${RT}" pathLength="1"/><circle class="s0" cx="70" cy="520" r="15"/><g class="pt"><circle r="44"/><circle r="19"/></g></svg><div class="pf"><svg viewBox="0 0 900 150" preserveAspectRatio="none"><defs><clipPath id="pfc"><rect x="0" y="0" width="0" height="150"/></clipPath></defs><path class="p0"/><path class="p1" clip-path="url(#pfc)"/></svg></div><div class="nums"><div><b class="km"></b><small>km</small></div><div><b class="up"></b><small>m climbed</small></div></div>`,
		init(q) {
			const d = 'M0 150' + PR.map((v, i) => `L${i * 60} ${(140 - v * 125).toFixed(0)}`).join('') + 'L900 150Z';
			q('.p0').setAttribute('d', d);
			q('.p1').setAttribute('d', d);
			q.len = q('.rt').getTotalLength();
		},
		tick(t, q) {
			const k = S(t, 0.6, 7.4),
				o = 1 - S(t, 9.3, 9.9),
				p = q('.rt').getPointAtLength(q.len * k);
			q('.rt').style.strokeDasharray = `${k} 1`;
			q('.rt').style.opacity = k > 0.002 ? o : 0;
			q('.pt').setAttribute('transform', `translate(${p.x} ${p.y})`);
			q('.pt circle').setAttribute('r', 32 + Math.sin(t * 5) * 9);
			q('#pfc rect').setAttribute('width', 900 * k * (o > 0.05 ? 1 : 0));
			let up = 0;
			const f = k * 15;
			for (let i = 1; i < 16; i++) {
				const g = Math.max(0, PR[i] - PR[i - 1]);
				up += g * c01(f - i + 1);
			}
			q('.km').textContent = (12.4 * k).toFixed(1);
			q('.up').textContent = Math.round(560 * up);
		},
	};

	/* Rigset: a game opens and the mouse changes with it */
	C.rigset = { video: 'rigset', len: 10, at: 8.3 };

	/* Fulla: the month as a vessel, and who owes whom */
	C.fulla = {
		len: 12,
		at: 6.4,
		head: `<h4>Fulla</h4><p>What comes in, what goes out, <br>and what stays.</p>`,
		stage: `<svg class="ves" viewBox="0 0 600 600"><defs><clipPath id="vc"><circle cx="300" cy="300" r="262"/></clipPath></defs><circle cx="300" cy="300" r="262" fill="#120f22"/><g clip-path="url(#vc)"><path class="w2" fill="#e8b84a" opacity=".5"/><path class="w1" fill="#f7f1e3"/></g><circle cx="300" cy="300" r="272" fill="none" stroke="#e8b84a" stroke-width="30"/></svg><div class="left"><b></b><small>left this month</small></div>${[
			['in', 'Salary', '+ €1,900'],
			['out', 'Rent', '− €700'],
			['out', 'Groceries', '− €54'],
			['owe', 'Ana owes you', '€27'],
		]
			.map(([c, a, b]) => `<div class="mv ${c}"><span>${a}</span><b>${b}</b></div>`)
			.join('')}`,
		tick(t, q) {
			const a = [1.1, 3.3, 5.3, 7.3],
				v = [1900, -700, -54, 27];
			let m = 0;
			q.all('.mv').forEach((e, i) => {
				const x = t - a[i],
					k = S(x, 0.55, 1.25),
					o = on(x, -0.35, 1.25, 0.3);
				m += v[i] * S(x, 1, 1.6) * (1 - S(t, 10.9, 11.7));
				const side = i % 2 ? 1 : -1;
				T(e, mix(side * 230, 0, k), mix(i < 2 ? -190 : -170, -30, k), mix(1, 0.35, k), side * mix(3, 0, k), o);
			});
			const y = mix(560, 130, m / 2100),
				sp = a.reduce((s, z) => s + on(t - z, 1, 2.2, 0.3), 0);
			q('.w1').setAttribute('d', wave(600, y, 9 + sp * 17, 58, t * 2.4, 600));
			q('.w2').setAttribute('d', wave(600, y - 14, 12 + sp * 20, 74, -t * 1.9 + 2, 600));
			const l = q('.left');
			l.querySelector('b').textContent = '€' + Math.round(m).toLocaleString('en');
			l.classList.toggle('dry', y > 360);
		},
	};

	/* Solfa: everything from the keyboard */
	C.solfa = { video: 'solfa', len: 10, at: 8 };

	/* Swapkin: one account runs low, the other takes its place */
	C.swapkin = {
		len: 9,
		at: 3.4,
		head: `<h4>Swapkin</h4><p>One bar for <b>every coding agent account</b>. One key to switch.</p>`,
		stage: `${['work', 'personal'].map(n => `<div class="ac ${n}"><svg viewBox="0 0 400 400"><circle cx="200" cy="200" r="170"/><circle class="u" cx="200" cy="200" r="170" pathLength="100"/></svg><b></b><small>${n}</small></div>`).join('')}<kbd>a</kbd><div class="ss"><i></i>same session, new account</div>`,
		tick(t, q) {
			const k = S(t, 3.7, 4.6) * (1 - S(t, 8.2, 8.9)),
				w = mix(71, 97, c01((t - 0.3) / 3)) * (1 - S(t, 8.2, 8.9)) + 71 * S(t, 8.2, 8.9),
				p = mix(18, 33, c01((t - 4.6) / 3.4)) * (1 - S(t, 8.2, 8.9)) + 18 * S(t, 8.2, 8.9),
				A = Math.sin(k * 3.14);
			[
				['.work', w, k, 1],
				['.personal', p, 1 - k, -1],
			].forEach(([s, v, f, d]) => {
				const e = q(s);
				T(e, mix(-150, 205, f), mix(-20, -20, f) + A * d * 150, mix(1, 0.62, f));
				e.style.zIndex = f < 0.5 ? 2 : 1;
				e.style.opacity = mix(1, 0.6, f);
				e.querySelector('.u').style.strokeDasharray = `${v} 100`;
				e.querySelector('b').textContent = Math.round(v) + '%';
				e.classList.toggle('low', v > 90);
			});
			q('kbd').classList.toggle('dn', t > 3.4 && t < 3.8);
			T(q('.ss'), 0, (1 - S(t, 4.7, 5.1)) * 16, 1, 0, on(t, 4.7, 8.2, 0.4));
		},
	};

	/* PawCook: the bowl fills by weight, and the onion is not allowed in */
	const F = {
		chicken:
			'<path d="M20 62c-8-26 14-50 44-46 26 4 34 30 18 48-14 16-52 20-62-2Z" fill="#f3c9a0"/><path d="M32 54c0-14 12-26 28-26" stroke="#e2a872" stroke-width="5" fill="none" stroke-linecap="round"/>',
		rice: [
			[24, 40, -20],
			[44, 28, 30],
			[62, 44, -40],
			[36, 58, 10],
			[58, 64, 50],
			[78, 56, -10],
			[74, 30, 70],
		]
			.map(
				([x, y, r]) =>
					`<ellipse cx="${x}" cy="${y}" rx="12" ry="6" transform="rotate(${r} ${x} ${y})" fill="#fffdf6" stroke="#ddd3bd" stroke-width="2"/>`,
			)
			.join(''),
		carrot:
			'<path d="M14 74C24 44 50 22 72 20c10 0 14 8 10 16C74 56 42 76 14 74Z" fill="#f58220"/><path d="M76 24c2-12 10-18 18-18M80 28c10-4 16-2 20 4" stroke="#3c8865" stroke-width="7" fill="none" stroke-linecap="round"/>',
		onion:
			'<path d="M50 10c4 14 34 22 34 46 0 20-16 32-34 32S16 76 16 56c0-24 30-32 34-46Z" fill="#b8548f"/><path d="M50 20c-6 16-16 24-16 40 0 12 6 20 16 26M50 20c6 16 16 24 16 40 0 12-6 20-16 26" stroke="#e7a8cd" stroke-width="4" fill="none"/>',
	};
	C.pawcook = {
		len: 11,
		at: 7.1,
		head: `<div class="pw"><svg viewBox="0 0 64 64"><g fill="#f59e0b"><path d="M32 56c-7 0-13-5-13-11 0-7 6-11 13-11s13 4 13 11c0 6-6 11-13 11Z"/><ellipse cx="14" cy="32" rx="5.5" ry="7"/><ellipse cx="50" cy="32" rx="5.5" ry="7"/><ellipse cx="23" cy="18" rx="5" ry="6.5"/><ellipse cx="41" cy="18" rx="5" ry="6.5"/></g></svg>PawCook</div><h4>Real food.<br>For your<br>real pet.</h4>`,
		stage: `${['chicken', 'rice', 'carrot', 'chicken', 'carrot', 'rice', 'onion'].map((n, i) => `<svg class="fd ${n}" viewBox="0 0 100 92">${F[n]}</svg>`).join('')}<svg class="bowl" viewBox="0 0 700 330"><path d="M30 40h640c0 150-90 270-200 270H230C120 310 30 190 30 40Z" fill="#e4572e"/><path d="M30 40h640c0 24-3 47-8 70H38c-5-23-8-46-8-70Z" fill="#c9431d"/><rect x="8" y="16" width="684" height="44" rx="22" fill="#f2724c"/></svg><div class="gr"><b></b><small>of 240 g</small></div><div class="tox"><b>No onion</b><small>toxic for dogs and cats</small></div>`,
		tick(t, q) {
			const e = q.all('.fd'),
				X = [-150, 30, 170, 60, -60, -200],
				o = 1 - S(t, 10, 10.6);
			let g = 0;
			for (let i = 0; i < 6; i++) {
				const a = 0.5 + i * 0.78,
					k = c01((t - a) / 0.55),
					y = k * k;
				T(
					e[i],
					X[i],
					mix(-150, -8 - (i % 3) * 26, y) + Math.sin(c01((t - a - 0.55) / 0.3) * 3.14) * -22,
					1.5,
					i * 47 + k * 70,
					c01((t - a) / 0.15) * o,
				);
				g += 40 * S(t, a + 0.5, a + 0.75);
			}
			const a = 6,
				x = t - a,
				f = c01(x / 0.5),
				b = c01((x - 0.5) / 0.8);
			T(e[6], mix(40, 430, b), mix(-330, -120, f * f) - Math.sin(b * 3.14) * 260 + b * b * 340, 1.7, f * 60 + b * 420, x > 0 && b < 1 ? 1 : 0);
			T(q('.tox'), 0, 0, pop(t, 6.5, 0.45), -4, 1 - S(t, 9.4, 9.8));
			T(q('.bowl'), 0, 0, 1, Math.sin(c01((t - 6.5) / 0.5) * 12) * 1.6 * (1 - c01((t - 6.5) / 0.5)));
			q('.gr b').textContent = Math.round(g * o) + ' g';
		},
	};

	/* context-diet: every turn re-reads the chat, unless a worker does the reading */
	C.diet = {
		len: 10,
		at: 3.6,
		head: `<small class="kk">context-diet</small><h4><b>98%</b> of a month's tokens went on rereading the chat.</h4>`,
		stage: `<div class="hd"><b></b><small></small></div><div class="cols">${'<i><u></u><s></s></i>'.repeat(10)}</div><div class="wk">worker<i></i><i></i><i></i></div>`,
		tick(t, q) {
			const d = S(t, 4.4, 5.6) * (1 - S(t, 9, 9.7)),
				r = 1 - S(t, 9, 9.7),
				c = q.all('.cols i');
			c.forEach((e, i) => {
				const g = pop(t, 0.3 + i * 0.32, 0.45) * (t < 9.2 ? 1 : r),
					full = 60 + i * 44,
					slim = 58 + i * 9;
				e.children[0].style.height = mix(full, slim, S(t, 4.4 + i * 0.07, 5.3 + i * 0.07)) * g + 'px';
				e.children[1].style.height = 22 * c01(g) + 'px';
			});
			q('.hd b').textContent = d > 0.5 ? 'On a diet' : 'Today';
			q('.hd small').textContent = d > 0.5 ? 'a worker reads, and keeps the pages' : 'each turn carries all the ones before';
			q('.hd').classList.toggle('gn', d > 0.5);
			T(q('.wk'), 0, (1 - d) * 40, 1, 0, d);
			q.all('.wk i').forEach((e, i) => {
				const k = (t * 0.9 + i / 3) % 1;
				T(e, mix(0, 190, k), 0, 1, 0, Math.sin(k * 3.14) * d);
			});
		},
	};

	/* a rendered film: portrait or landscape cut, loaded when it comes near, playing only on screen */
	let AV1 = false;
	navigator.mediaCapabilities
		?.decodingInfo({
			type: 'file',
			video: { contentType: 'video/mp4; codecs="av01.0.05M.08"', width: 1280, height: 832, bitrate: 12e5, framerate: 30 },
		})
		.then(r => {
			AV1 = r.supported && r.smooth && r.powerEfficient;
		})
		.catch(() => {});
	const film = (el, id, c) => {
		const v = document.createElement('video');
		v.muted = v.loop = v.playsInline = true;
		v.setAttribute('muted', '');
		v.setAttribute('playsinline', '');
		v.preload = 'none';
		v.tabIndex = -1;
		v.disablePictureInPicture = true;
		el.append(v);
		let cut = '';
		const fit = () => {
			const k = el.clientWidth / el.clientHeight > 1.2 ? (c.big && el.clientWidth * devicePixelRatio > 1500 ? 'w' : 'x') : 'm';
			if (k === cut || !el.clientWidth) return;
			const on = !v.paused;
			cut = k;
			v.poster = `/img/${k === 'w' ? 'x' : k}-${c.video}.webp`;
			v.src = `/img/${k}-${c.video}${AV1 ? '.av1' : ''}.mp4`;
			if (on) v.play().catch(() => {});
		};
		{
			const near = new IntersectionObserver(
				([e]) => {
					if (!e.isIntersecting) return;
					near.disconnect();
					new ResizeObserver(fit).observe(el);
					fit();
				},
				{ rootMargin: '1400px 0px' },
			);
			near.observe(el);
		}
		/* the first thing you see is the name and the real panel; the story starts on the next lap */
		if (c.len === 10)
			v.addEventListener(
				'loadedmetadata',
				() => {
					if (v.duration > c.at && v.currentTime < 0.1) v.currentTime = c.at;
				},
				{ once: true },
			);
		const m = { el, c, v, film: 1, play: () => v.play().catch(() => {}), stop: () => v.pause() };
		live.set(id, m);
		return m;
	};
	const live = new Map(),
		mount = el => {
			const id = el.dataset.cv,
				c = C[id];
			if (c.video) return film(el, id, c);
			el.innerHTML = `<div class="cs">${c.back || ''}<div class="hd0">${c.head}</div><div class="sg">${c.stage}</div></div>`;
			const s = el.firstChild,
				cache = {},
				q = k => (cache[k] ||= s.querySelector(k));
			q.all = k => (cache['*' + k] ||= [...s.querySelectorAll(k)]);
			const m = { el, c, q, t: c.at, s };
			c.init && c.init(q);
			live.set(id, m);
			const fit = () => {
				const w = el.clientWidth;
				if (!w) return;
				const land = el.clientWidth / el.clientHeight > 1.2;
				s.classList.toggle('land', land);
				s.style.setProperty('--k', w / (land ? 1600 : 1080));
				s.style.height = el.clientHeight / (w / (land ? 1600 : 1080)) + 'px';
			};
			new ResizeObserver(fit).observe(el);
			fit();
			c.tick(c.at, q);
			return m;
		};
	const seen = new Set();
	let raf = 0,
		last = 0;
	const run = n => {
		const dt = Math.min(0.05, (n - last) / 1000 || 0);
		last = n;
		seen.forEach(m => {
			m.t = (m.t + dt) % m.c.len;
			m.c.tick(m.t, m.q, m);
		});
		raf = seen.size ? requestAnimationFrame(run) : 0;
	};
	const start = () => {
		const io = new IntersectionObserver(
			es => {
				es.forEach(e => {
					const m = live.get(e.target.dataset.cv);
					const on = e.isIntersecting && !matchMedia('(prefers-reduced-motion: reduce)').matches;
					if (m.film) {
						on ? m.play() : m.stop();
						return;
					}
					if (on) {
						seen.add(m);
					} else seen.delete(m);
				});
				if (seen.size && !raf) {
					last = performance.now();
					raf = requestAnimationFrame(run);
				}
			},
			{ threshold: 0.3 },
		);
		document.querySelectorAll('.cv').forEach(e => {
			mount(e);
			io.observe(e);
		});
	};
	return {
		start,
		get: id => live.get(id),
		seek: (id, t) => {
			const m = live.get(id);
			if (m.film) return void (m.v.currentTime = t ?? m.c.at);
			seen.delete(m);
			m.c.tick(t ?? m.c.at, m.q);
		},
		mount,
		C,
	};
})();

COV.start();
