import { L } from '../language/language.js';
import { pane, stat, stop } from './session.js';
import { late } from '../late.js';
import { BOT } from '../../mascot/mascot.js';
import { $, $$, calm } from '../../page/dom.js';
import { state } from '../state.js';

const LG = $('#log'),
	glide = h => {
		if (calm.matches || !h) return;
		requestAnimationFrame(() => {
			const z = LG.offsetHeight;
			if (Math.abs(z - h) > 3)
				LG.animate([{ height: h + 'px' }, { height: z + 'px' }], {
					duration: Math.min(420, 200 + Math.abs(z - h)),
					easing: 'cubic-bezier(.3,.9,.3,1)',
				});
		});
	};

export const wake = () => {
	if (!pane.classList.contains('think')) return;
	const h = LG.offsetHeight;
	$$('.th').forEach(e => e.remove());
	pane.classList.remove('think', 'small');
	LG.style.minHeight = '';
	BOT.think(0);
	glide(h);
};
export const muse = (r, h) => {
	const t = late.node('div', 'th', null, r);
	t.setAttribute('aria-hidden', 'true');
	t.innerHTML =
		'<i><b style="flex:4"></b><b style="flex:2"></b><b style="flex:5"></b><b style="flex:3"></b></i><i><b style="flex:3"></b><b style="flex:5"></b><b style="flex:2"></b></i>';
	if (h && !LG.style.minHeight) LG.style.minHeight = h + 'px';
	pane.classList.add('think');
	BOT.think(1);
};
export const tuck = () => {
	if (!pane.classList.contains('think') || pane.classList.contains('small')) return;
	const h = LG.offsetHeight;
	LG.style.minHeight = '';
	pane.classList.add('small');
	glide(h);
};
export const busy = b => {
	b || wake();
	pane.classList.toggle('busy', b);
	dispatchEvent(new CustomEvent('busy', { detail: b }));
};
export const take = f => {
	if (!state.driving) return;
	if (f !== 1 && pane.classList.contains('think')) {
		state.wheel = state.run;
		state.driving = false;
		return;
	}
	if (pane.classList.contains('think')) {
		const r = $('.run.live');
		r && late.node('p', 'say', L('Stopped. Ask me something else.', 'Parado. Pregúntame otra cosa.'), r);
	}
	state.run++;
	busy(false);
	state.driving = false;
	BOT.free();
	stat.textContent = L('you have the wheel', 'tienes tú el timón');
	$('.run.live')?.classList.remove('live');
	stop.hidden = true;
	$$('.step.doing').forEach(s => s.classList.replace('doing', 'cut'));
};
addEventListener('wheel', e => !pane.contains(e.target) && take(), { passive: true });
addEventListener('touchmove', e => !pane.contains(e.target) && take(), { passive: true });
stop.onclick = () => {
	state.driving = true;
	take(1);
};

export { LG };
