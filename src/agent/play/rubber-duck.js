import { BOT } from '../../mascot/mascot.js';
import { $ } from '../../page/dom.js';

/* ---- a duck to talk to, a coin to toss ---- */
(() => {
	const css = document.head.appendChild(document.createElement('style'));
	css.textContent = `#bot .b{transition:background .3s,border-radius .3s,box-shadow .3s}#bot.duck .b{background:#ffd84a!important;border-radius:50% 50% 46% 46%/54% 54% 42% 42%!important;box-shadow:inset -5px -6px 0 #e9b51f55}#bot .beak{position:absolute;left:50%;top:22px;width:17px;height:9px;margin-left:-8.5px;border-radius:50% 50% 60% 60%/40% 40% 90% 90%;background:#ff8a2a;box-shadow:inset 0 -3px 0 #d9661488;transform:scale(0);transition:transform .25s .1s cubic-bezier(.3,1.6,.5,1)}#bot .tuft{position:absolute;left:50%;top:-6px;width:9px;height:9px;margin-left:-2px;border-radius:0 90% 0 90%;background:#ffd84a;transform:scale(0) rotate(-20deg);transform-origin:20% 100%;transition:transform .25s .15s}#bot.duck .beak{transform:none}#bot.duck .tuft{transform:rotate(-20deg)}#bot.duck s{background:#241c08}#bot.duck i{display:none}#bot.blank .b>*{visibility:hidden}`;
	const b = document.querySelector('#bot'),
		body = b.querySelector('.b');
	for (const k of ['beak', 'tuft']) {
		const u = document.createElement('u');
		u.className = k;
		body.append(u);
	}
	const calm = matchMedia('(prefers-reduced-motion: reduce)');
	window.DUCK = {
		on: false,
		i: 0,
		set(v) {
			this.on = v;
			b.classList.toggle('duck', v);
			if (!calm.matches)
				body.animate([{ scale: '1 1' }, { scale: '1.25 .7' }, { scale: '.85 1.2' }, { scale: '1 1' }], { duration: 420, easing: 'ease-out' });
		},
		quack() {
			if (!calm.matches)
				b.querySelector('.beak').animate([{ scale: '1 1' }, { scale: '1.15 1.9' }, { scale: '1 1' }, { scale: '1.15 1.7' }, { scale: '1 1' }], {
					duration: 520,
				});
		},
	};
	window.COIN = heads => {
		const end = () => {
			b.classList.toggle('blank', !heads);
			setTimeout(() => b.classList.remove('blank'), heads ? 0 : 2200);
		};
		if (calm.matches) return end();
		if (BOT.J) BOT.J.spin(1150, 'i', 5);
		body
			.animate(
				BOT.J
					? [
							{ transform: 'none' },
							{ transform: 'translateY(-90px)', offset: 0.45, easing: 'ease-in' },
							{ transform: 'none', offset: 0.86 },
							{ transform: 'translateY(-9px)', offset: 0.93 },
							{ transform: 'none' },
						]
					: [
							{ transform: 'translateY(0) rotateX(0)' },
							{ transform: 'translateY(-90px) rotateX(1080deg)', offset: 0.45, easing: 'ease-in' },
							{ transform: 'translateY(0) rotateX(2160deg)', offset: 0.86 },
							{ transform: 'translateY(-9px) rotateX(2160deg)', offset: 0.93 },
							{ transform: 'translateY(0) rotateX(2160deg)' },
						],
				{ duration: 1300, easing: 'ease-out' },
			)
			.finished.then(end, () => {});
	};
})();

/* which of the small projects you are on */
{
	const m = $('.more'),
		n = [];
	if (n.length) {
		const d = document.createElement('div');
		d.className = 'mc';
		d.setAttribute('aria-hidden', 'true');
		d.innerHTML = '<i></i>'.repeat(n.length);
		m.after(d);
		const f = () => {
			const x = m.scrollLeft + m.clientWidth / 2;
			let b = 0;
			n.forEach((e, i) => {
				if (Math.abs(e.offsetLeft + e.offsetWidth / 2 - x) < Math.abs(n[b].offsetLeft + n[b].offsetWidth / 2 - x)) b = i;
			});
			[...d.children].forEach((e, i) => e.classList.toggle('on', i === b));
		};
		m.addEventListener('scroll', f, { passive: true });
		f();
	}
}

/* earlier questions stay one tap away instead of piling up above the answer */
{
	const log = $('#log'),
		o = document.createElement('button');
	o.type = 'button';
	o.id = 'prev9';
	o.hidden = true;
	$('#min').before(o);
	const n = () => {
		const k = log.querySelectorAll('.run.old').length - 1;
		o.hidden = k < 1 || log.classList.contains('all');
		const t = BOT.tr(`${k} earlier`, `${k} ${k > 1 ? 'anteriores' : 'anterior'}`);
		if (o.textContent !== t) o.textContent = t;
	};
	o.onclick = () => {
		log.classList.add('all');
		n();
		log.scrollTop = 0;
	};
	new MutationObserver(n).observe(log, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
	new MutationObserver(() => {
		if (!$('#session').classList.contains('open') && document.documentElement.classList.contains('talk')) {
			document.documentElement.classList.remove('talk');
			document.body.style.paddingBottom = '';
		}
	}).observe($('#session'), { attributes: true, attributeFilter: ['class'] });
}

/* type something, think better of it, wipe it: he eats the letters, and gives them back if you ask */
{
	const q = $('#q'),
		still = matchMedia('(prefers-reduced-motion: reduce)');
	let last = '',
		eaten = '',
		sent = 0,
		done = 0;
	q.addEventListener(
		'keydown',
		e => {
			if (e.key === 'Enter') sent = performance.now();
		},
		true,
	);
	$('#ask').addEventListener(
		'submit',
		() => {
			sent = performance.now();
		},
		true,
	);
	const eat = t => {
		const r = q.getBoundingClientRect(),
			m = $('#bot').getBoundingClientRect(),
			cs = getComputedStyle(q),
			g = document.createElement('canvas').getContext('2d');
		g.font = cs.font;
		const cw = g.measureText('0').width,
			n = Math.min(t.length, Math.floor((r.width - 6) / cw)),
			X = m.left + m.width / 2,
			Y = m.top + m.height * 0.62;
		if (!still.matches)
			for (let i = 0; i < n; i++) {
				if (t[i] === ' ') continue;
				const s = document.createElement('i');
				s.textContent = t[i];
				s.setAttribute('aria-hidden', 'true');
				s.style.cssText = `position:fixed;z-index:12;left:${r.left + i * cw}px;top:${r.top + 9}px;font:${cs.font};line-height:24px;font-style:normal;color:var(--txt);pointer-events:none`;
				document.body.append(s);
				const dx = X - (r.left + i * cw) - cw / 2,
					dy = Y - r.top - 21;
				s.animate(
					[
						{ transform: 'none', opacity: 1 },
						{ transform: `translate(${dx * 0.5}px,${dy - 14 - (i % 3) * 5}px) rotate(${((i % 5) - 2) * 24}deg)`, opacity: 1, offset: 0.55 },
						{ transform: `translate(${dx}px,${dy}px) scale(.2) rotate(${((i % 5) - 2) * 60}deg)`, opacity: 0.2 },
					],
					{ duration: 420 + i * 8, delay: i * 26, easing: 'cubic-bezier(.5,0,.8,.5)', fill: 'both' },
				).finished.then(
					() => s.remove(),
					() => s.remove(),
				);
			}
		const T = still.matches ? 0 : n * 34 + 430;
		BOT.chew?.(T);
		setTimeout(() => {
			if (q.value) return;
			eaten = t;
			BOT.hint(BOT.tr('ate it. \u21b5 to get it back', 'me la he comido. \u21b5 y vuelve'));
			clearTimeout(eat.t);
			eat.t = setTimeout(() => {
				if (eaten) {
					eaten = '';
					BOT.hint('');
				}
			}, 9000);
		}, T + 120);
	};
	q.addEventListener('input', () => {
		const v = q.value;
		if (!v && last.length >= 7 && !done && !eaten && performance.now() - sent > 400 && !$('#session').matches('.busy')) {
			done = 1;
			eat(last);
		} else if (v && eaten) {
			eaten = '';
			BOT.hint('');
		}
		last = v.length > last.length || !v ? v : last.length - v.length > 3 ? last : v.length < 3 ? last : last;
	});
	const back = e => {
		if (!eaten || q.value) return;
		e.preventDefault();
		e.stopImmediatePropagation();
		q.value = last = eaten;
		eaten = '';
		BOT.hint('');
		q.dispatchEvent(new Event('input', { bubbles: true }));
		if (document.activeElement !== q && !matchMedia('(pointer:coarse)').matches) q.focus({ preventScroll: true });
	};
	$('#ask').addEventListener('submit', back, true);
	q.addEventListener(
		'keydown',
		e => {
			if (e.key === 'Enter') back(e);
		},
		true,
	);
}
