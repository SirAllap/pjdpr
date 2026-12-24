import { BOT } from '../../mascot/mascot.js';
import { COV } from '../../page/covers.js';
import { $, $$, calm } from '../../page/dom.js';

/* agentglass: the approval on the cover is a real question. Say yes, and see why agents have to ask */
{
	const cv = $('[data-cv=agentglass]'),
		m = cv && COV.get('agentglass');
	let mid = 0;
	if (m) {
		const v = m.v,
			go = t => {
				v.currentTime = t;
				v.play().catch(() => {});
			};
		cv.style.cursor = 'pointer';
		cv.addEventListener('click', e => {
			if (mid || calm.matches) return;
			if (v.currentTime < 6.75 || v.currentTime > 8.4) return go(6.5);
			const r = cv.getBoundingClientRect(),
				yes = e.clientX > r.left + r.width / 2;
			if (!yes) {
				go(8.33);
				BOT.calm();
				return BOT.say(BOT.tr('Safe. Nothing was lost.', 'Salvado. No se perdió nada.'), 2400);
			}
			mid = 1;
			v.pause();
			BOT.shock();
			navigator.vibrate?.([20, 40, 60]);
			const see = x => {
					const b = x.getBoundingClientRect();
					return b.width && b.bottom > 0 && b.top < innerHeight && b.right > 0 && b.left < innerWidth;
				},
				cards = $$('.p').filter(see),
				xs = [...$$('#bar .mark,#bar nav a,#work h2'), ...cards.flatMap(p => $$('.cv video,.cv .hd0,h3,.k span,.links>*,p', p))].filter(see),
				run = [];
			const fall = (x, d, k) => {
				const s = Math.random() - 0.5;
				run.push(
					x.animate(
						[
							{ translate: '0 0', rotate: '0deg' },
							{ translate: `${s * 40}px ${-14 * k}px`, rotate: `${s * 8}deg`, offset: 0.16, easing: 'cubic-bezier(.5,0,.9,.5)' },
							{ translate: `${s * 180}px ${innerHeight * 1.15}px`, rotate: `${s * 150 * k}deg` },
						],
						{ duration: 820, delay: d, fill: 'both' },
					),
				);
			};
			xs.forEach(x => fall(x, (1 - x.getBoundingClientRect().top / innerHeight) * 260 + Math.random() * 160, 1));
			cards.forEach((x, i) => fall(x, 430 + i * 90, 0.25));
			const end = () => {
				run.forEach(a => a.cancel());
				mid = 0;
				v.play().catch(() => {});
				removeEventListener('wheel', end);
				removeEventListener('touchmove', end);
			};
			addEventListener('wheel', end, { passive: true });
			addEventListener('touchmove', end, { passive: true });
			setTimeout(() => {
				if (mid) BOT.say(BOT.tr('That was the build.', 'Eso era la build.'), 1500);
			}, 1150);
			setTimeout(() => {
				if (!mid) return;
				run.forEach(a => {
					a.updatePlaybackRate(-1.5);
					a.play();
				});
				Promise.all(run.map(a => a.finished)).then(
					() => {
						end();
						BOT.calm();
						BOT.say(BOT.tr('Now you know why it asks', 'Por eso pregunta antes'), 3200);
					},
					() => {},
				);
			}, 2750);
		});
	}
}
