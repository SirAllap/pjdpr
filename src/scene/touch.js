import * as THREE from 'three';
import { late } from './late.js';
import { deck } from './keyboard.js';
import { crewApi, hits, mouse, plane, ray, soft } from './logo.js';
import { calm, cam, slots } from './stage.js';
import { state } from './state.js';

/* ---------- frame ---------- */
const ndc = new THREE.Vector2(9, 9);
const markEl = slots.mark.el,
	hint = document.getElementById('orbit-hint'),
	hintText = hint.textContent;
addEventListener('pointermove', e => {
	mouse.x = (e.clientX / innerWidth) * 2 - 1;
	mouse.y = (e.clientY / innerHeight) * 2 - 1;
	soft.px = mouse.x;
	soft.py = -mouse.y;
	soft.on = 1;
});
addEventListener('look', e => {
	soft.px = (e.detail.x / innerWidth) * 2 - 1;
	soft.py = -((e.detail.y / innerHeight) * 2 - 1);
});
const pick = e => {
	ndc.set((e.clientX / innerWidth) * 2 - 1, -((e.clientY / innerHeight) * 2 - 1));
	ray.setFromCamera(ndc, cam);
	const h = ray.intersectObjects(hits, false)[0];
	state.hover = h ? h.object.userData.id : null;
	markEl.style.cursor = state.hover ? 'pointer' : '';
	hint.textContent = state.hover ? `open ${state.hover}` : hintText;
};
markEl.addEventListener('pointermove', pick);
markEl.addEventListener('pointerleave', () => {
	state.hover = null;
	hint.textContent = hintText;
});
const poked = e => {
	ndc.set((e.clientX / innerWidth) * 2 - 1, -((e.clientY / innerHeight) * 2 - 1));
	ray.setFromCamera(ndc, cam);
	plane.constant = 0;
	const p = ray.ray.intersectPlane(plane, new THREE.Vector3());
	return p && crewApi.over(p) ? p : null;
};
let press = null,
	puffed = false;
markEl.addEventListener('contextmenu', e => e.preventDefault());
markEl.addEventListener('pointerdown', e => {
	puffed = false;
	const p = !calm.matches && !e.button && poked(e);
	if (!p) return;
	clearTimeout(press?.t);
	press = {
		x: e.clientX,
		y: e.clientY,
		t: setTimeout(() => {
			if (crewApi.hold(p)) {
				puffed = true;
				navigator.vibrate?.(12);
			}
		}, 240),
	};
});
markEl.addEventListener('pointermove', e => {
	if (press && !puffed && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 10) {
		clearTimeout(press.t);
		press = null;
	}
});
for (const k of ['pointerup', 'pointercancel'])
	addEventListener(k, () => {
		if (!press) return;
		clearTimeout(press.t);
		press = null;
		if (puffed) crewApi.free();
	});
markEl.addEventListener('click', e => {
	if (puffed) {
		puffed = false;
		return;
	}
	const p = !calm.matches && poked(e);
	if (p) {
		const s0 = crewApi.shape();
		if (s0 === 'moon') {
			crewApi.shock(p, 1);
			late.tryPour('luna');
			dispatchEvent(new Event('lunadog'));
			return;
		}
		if (s0 === 'luna') {
			crewApi.swap(null);
			return;
		}
		crewApi.shock(p, 1);
		dispatchEvent(new Event('poked'));
		return;
	}
	pick(e);
	if (!state.hover) return;
	hint.classList.add('known');
	const id = state.hover,
		go = () => dispatchEvent(new CustomEvent('open-project', { detail: id }));
	!calm.matches && crewApi.pour(id) ? setTimeout(go, 860) : go();
});

export const boardEl = document.querySelector('[data-slot=board]');
boardEl.addEventListener('click', e => {
	ndc.set((e.clientX / innerWidth) * 2 - 1, -((e.clientY / innerHeight) * 2 - 1));
	ray.setFromCamera(ndc, cam);
	const h = ray.intersectObjects(deck.tops, false)[0];
	if (!h) return;
	const k = h.object.userData.key;
	k.v = 1.3;
	state.lastKey = state.now;
	if (!k.hold && !deck.layer) dispatchEvent(new CustomEvent('kbkey', { detail: k.map[0].split('|')[0] }));
	if (k.hold) deck.set(deck.layer === k.hold ? 0 : k.hold, true);
	if (calm.matches) late.draw();
});
addEventListener('pull', e => {
	const d = e.detail;
	let k = null;
	if (d.ch) k = deck.keys.find(q => q.map[0].split('|')[0] === d.ch);
	else {
		for (const [ox, oy] of [
			[0, 0],
			[0, -11],
			[0, 11],
			[-13, 0],
			[13, 0],
			[-12, -10],
			[12, 10],
			[12, -10],
			[-12, 10],
		]) {
			ndc.set(((d.x + ox) / innerWidth) * 2 - 1, -(((d.y + oy) / innerHeight) * 2 - 1));
			ray.setFromCamera(ndc, cam);
			const q = ray.intersectObjects(deck.tops, false)[0]?.object.userData.key;
			if (q && /^[a-z]$/.test(q.map[0].split('|')[0])) {
				k = q;
				break;
			}
		}
	}
	const ch = k?.map[0].split('|')[0];
	if (!/^[a-z]$/.test(ch || '')) return;
	d.ch = ch;
	k.tip.visible = false;
	deck.out = k;
	if (calm.matches) late.draw();
});
addEventListener('unpull', () => {
	if (deck.out) {
		deck.out.tip.visible = true;
		deck.out.v = 1.3;
		deck.out = null;
	}
	if (calm.matches) late.draw();
});

export { markEl };
