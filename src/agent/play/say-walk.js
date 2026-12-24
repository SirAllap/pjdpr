import { BOT } from '../../mascot/mascot.js';
import { $ } from '../../page/dom.js';

/* ---- never write the word "walk" near a dog: she comes up from behind the bar, one letter at a time ---- */
{
	const q = $('#q'),
		S = $('#session'),
		still = matchMedia('(prefers-reduced-motion: reduce)');
	let el = null,
		lv = 0,
		sat = 0;
	const W9 = /(?:^|[^\p{L}])(w|wa|wal|walk|walki|walkie|walkies|walks|p|pa|pas|pase|paseo|paseito|paseos)$/iu,
		FULL = /(?:^|[^\p{L}])(?:walk|walkies|walks|paseo|paseito|paseos)(?=$|[^\p{L}])/iu;
	const make = () => {
		if (el) return;
		el = document.createElement('div');
		el.id = 'dog9';
		el.setAttribute('aria-hidden', 'true');
		el.innerHTML = '<i></i>';
		S.append(el);
	};
	const rise = n => {
		if (n === lv) return;
		lv = n;
		if (n) make();
		if (!el) return;
		el.dataset.n = n;
		S.classList.toggle('dog', !!n);
		if (n === 3 && !still.matches)
			$('i', el).animate([{ rotate: '0deg' }, { rotate: '-9deg' }, { rotate: '-9deg' }, { rotate: '5deg' }, { rotate: '0deg' }], {
				duration: 1500,
				easing: 'cubic-bezier(.4,0,.3,1)',
				delay: 260,
			});
		if (n === 3 && !sat) {
			sat = 1;
			BOT.shock?.();
			BOT.say?.(BOT.tr('You said it. Now you have to', 'Lo has dicho. Ahora la sacas tú'), 4200);
		}
		if (!n && sat) {
			sat = 0;
		}
	};
	q.addEventListener('input', () => {
		const v = q.value;
		if (FULL.test(v)) return rise(3);
		const m = W9.exec(v),
			w = m ? m[1].toLowerCase() : '';
		rise(/^wal$|^pas/.test(w) ? 2 : /^wa$|^pa$/.test(w) && v.trim().length < 24 ? 1 : 0);
	});
	$('#ask').addEventListener('submit', () => setTimeout(() => rise(0), 900));
	window.__dog = rise;
}
