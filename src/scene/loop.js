import * as THREE from 'three';
import { late } from './late.js';
import { bootBoard, deck } from './keyboard.js';
import { mouse, rest, soft } from './logo.js';
import { D, FOV, calm, cam, canvas, renderer, scene, slots } from './stage.js';
import { boardEl } from './touch.js';
import { bootYear, ring } from './year.js';
import { state } from './state.js';

let last = 0,
	HH = 0;
const TOUCH = matchMedia('(hover:none)').matches;
let PAD = 0,
	BH = 0;
const size = () => {
	const w = document.documentElement.clientWidth,
		h = innerHeight;
	if (w === state.W && h === HH) return;
	const pad = Math.round(TOUCH ? Math.max(120, h * 0.2) : 100),
		need = h + pad * 2;
	if (w !== state.W || need > BH) {
		BH = need + (TOUCH ? 70 : 0);
		renderer.setSize(w, BH, false);
		canvas.style.height = BH + 'px';
	}
	state.W = w;
	HH = h;
	PAD = Math.floor((BH - h) / 2);
	cam.aspect = state.W / HH;
	cam.updateProjectionMatrix();
};
const paintPage = () => {
	const y = scrollY,
		top = Math.round(y) - PAD;
	canvas.style.transform = `translate3d(0,${top}px,0)`;
	cam.setViewOffset(state.W, HH, 0, top - y, state.W, BH);
	renderer.render(scene, cam);
	cam.clearViewOffset();
};
function draw(dt = 0) {
	size();
	const unit = (2 * D * Math.tan((FOV * Math.PI) / 360)) / HH;
	let any = 0;
	soft.x += (mouse.x - soft.x) * 0.06;
	soft.y += (mouse.y - soft.y) * 0.06;
	for (const n in slots) {
		const s = slots[n],
			r = s.el.getBoundingClientRect(),
			on = !s.wait && r.bottom > -PAD - 40 && r.top < HH + PAD + 40 && r.width > 0;
		if (s.warm && !on) {
			s.warm = 0;
			s.outer.visible = true;
			s.outer.position.set(0, 0, 0);
			s.outer.scale.setScalar(1e-5);
			s.tick(state.now, 0, soft);
			any ||= 1;
			continue;
		}
		if (on) s.warm = 0;
		s.outer.visible = on;
		if (!on) continue;
		any = n !== 'board' || any === 2 ? 2 : 1;
		const cy = r.top + r.height / 2;
		s.outer.position.set((r.left + r.width / 2 - state.W / 2) * unit, (HH / 2 - cy) * unit, 0);
		s.outer.scale.setScalar(((r.width * unit) / s.width) * (s === slots.mark && state.W < 621 ? 0.955 : 1));
		s.outer.rotation.x = calm.matches ? 0 : THREE.MathUtils.clamp((cy / HH - 0.5) * (n === 'board' ? 0.1 : 0), -0.4, 0.4);
		s.tick(state.now, dt, soft);
	}
	shown = any;
	if (any || drew) paintPage();
	drew = any;
}
/* nothing on screen: nothing drawn. Only the keyboard, and nobody touching or scrolling: half the frames. A slow phone: fewer pixels, not fewer frames */
let shown = 2,
	drew = 1,
	awake = 0,
	slowMs = 0,
	nMs = 0,
	PR = renderer.getPixelRatio(),
	odd = 0;
for (const e of ['scroll', 'pointerdown', 'pointermove', 'keydown', 'light', 'fly'])
	addEventListener(
		e,
		() => {
			awake = performance.now();
		},
		{ passive: true },
	);
const pace = gap => {
	if (gap > 120 || document.hidden) return;
	slowMs += gap;
	if (++nMs < 90) return;
	const m = slowMs / nMs;
	slowMs = nMs = 0;
	if (m > 24 && PR > 1.1) {
		PR = Math.max(1, PR - 0.35);
		renderer.setPixelRatio(PR);
		state.W = 0;
	}
};
const frame = ms => {
	if (ms - last < 14.5) return void requestAnimationFrame(frame);
	const dt = Math.min((ms - last) / 1000, 0.05);
	last = ms;
	if (!calm.matches) {
		state.now += dt;
		if (shown === 2) pace(dt * 1000);
		odd ^= 1;
		if (shown !== 1 || odd || performance.now() - awake < 1200) draw(shown === 1 && performance.now() - awake >= 1200 ? Math.min(dt * 2, 0.05) : dt);
	}
	requestAnimationFrame(frame);
};
rest()
	.then(() => renderer.compileAsync(scene, cam).catch(() => {}))
	.then(async () => {
		const T = new Set();
		scene.traverse(o => {
			for (const m of [o.material].flat()) if (m) for (const k of ['map', 'alphaMap']) m[k] && T.add(m[k]);
		});
		for (const t of T) {
			await rest();
			if (t.image)
				try {
					renderer.initTexture(t);
				} catch {}
		}
		await rest();
		window.GLOK = 1;
		return window.ENTER;
	})
	.then(p => {
		state.now = 1.2;
		draw();
		if (p && !calm.matches) (dispatchEvent(new CustomEvent('born', { detail: p })), draw());
		document.documentElement.classList.add('gl-on');
		requestAnimationFrame(frame);
		const go = () => {
			if (deck.tops.length) return;
			bootYear();
			const y = slots.year;
			y.wait = true;
			renderer
				.compileAsync(y.outer, cam, scene)
				.catch(() => {})
				.then(() => {
					y.wait = false;
					y.warm = 1;
					ring.dirty = 1;
					if (calm.matches) draw();
				});
			bootBoard();
			const s = slots.board;
			s.wait = true;
			renderer
				.compileAsync(s.outer, cam, scene)
				.catch(() => {})
				.then(() => {
					s.wait = false;
					s.warm = 1;
					if (calm.matches) draw();
				});
		};
		addEventListener('scroll', () => boardEl.getBoundingClientRect().top < innerHeight * 3 && go(), { passive: true });
		(window.requestIdleCallback || (f => setTimeout(f, 900)))(go, { timeout: 2600 });
	});
addEventListener('scroll', () => calm.matches && draw(), { passive: true });
addEventListener('resize', () => calm.matches && draw());
calm.addEventListener('change', () => draw());
new ResizeObserver(() => calm.matches && draw()).observe(document.body);
if (calm.matches) for (const d of [200, 800, 2000]) setTimeout(draw, d);

Object.assign(late, { TOUCH, draw });
