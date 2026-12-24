import { late } from './late.js';
import { crewApi, fly } from './logo.js';
import { calm, cam, canvas, painters, renderer, scene, slots } from './stage.js';
import { markEl } from './touch.js';
import { state } from './state.js';

/* a picture of the visitor's own initials, to keep */
const snap = name => {
	const m = slots.mark,
		keep = [m.outer.position.clone(), m.outer.scale.x, m.outer.rotation.x, crewApi.mark.position.y, renderer.getPixelRatio()],
		hid = [];
	const hide = o => {
		if (o.visible) {
			o.visible = false;
			hid.push(o);
		}
	};
	for (const n in slots) if (n !== 'mark') hide(slots[n].outer);
	m.g.children.forEach(o => o !== crewApi.mark && hide(o));
	const S = 1080;
	m.outer.visible = true;
	m.outer.position.set(0, 0.35, 0);
	m.outer.rotation.x = 0;
	m.outer.scale.setScalar(0.64);
	crewApi.mark.position.y = 0;
	renderer.setPixelRatio(1);
	renderer.setSize(S, S, false);
	cam.aspect = 1;
	cam.updateProjectionMatrix();
	renderer.render(scene, cam);
	const c = document.createElement('canvas'),
		x = c.getContext('2d');
	c.width = c.height = S;
	const bg = x.createRadialGradient(S / 2, S * 0.42, 60, S / 2, S * 0.45, S * 0.75);
	bg.addColorStop(0, '#24272c');
	bg.addColorStop(1, '#111214');
	x.fillStyle = bg;
	x.fillRect(0, 0, S, S);
	x.drawImage(canvas, 0, 0, S, S);
	const fam = getComputedStyle(document.querySelector('h1')).fontFamily,
		mono = getComputedStyle(document.getElementById('q')).fontFamily;
	x.textAlign = 'center';
	x.fillStyle = '#f2f4f6';
	let fs = 68;
	do x.font = `800 ${fs}px ${fam}`;
	while (x.measureText(name).width > S - 220 && (fs -= 4) > 24);
	const w = x.measureText(name).width;
	x.fillText(name, S / 2 - fs * 0.32, S * 0.83);
	const bx = S / 2 - fs * 0.32 + w / 2 + fs * 0.14,
		bh = fs * 0.92,
		bw = bh * 0.74,
		by = S * 0.83 - bh * 0.86;
	x.beginPath();
	x.roundRect(bx, by, bw, bh, bw * 0.17);
	x.fill();
	x.fillStyle = '#111214';
	for (const k of [0.32, 0.62]) {
		x.beginPath();
		x.roundRect(bx + bw * k - bw * 0.06, by + bh * 0.26, bw * 0.14, bh * 0.28, bw * 0.07);
		x.fill();
	}
	x.fillStyle = '#9aa0a8';
	x.font = `500 28px ${mono}`;
	x.fillText("in particles, at David Pallarés's portfolio", S / 2, S * 0.905);
	m.outer.position.copy(keep[0]);
	m.outer.scale.setScalar(keep[1]);
	m.outer.rotation.x = keep[2];
	crewApi.mark.position.y = keep[3];
	hid.forEach(o => {
		o.visible = true;
	});
	renderer.setPixelRatio(keep[4]);
	state.W = 0;
	late.draw();
	return c;
};
let homeT;
const tryPour = (id, n = 0) => {
	if (crewApi.pour(id)) {
		clearTimeout(homeT);
		homeT = setTimeout(() => crewApi.shape() === id && crewApi.swap(null), 14000);
		if (calm.matches) late.draw();
	} else if (n < 40) setTimeout(() => tryPour(id, n + 1), 150);
};
addEventListener('pour', e => tryPour(e.detail));
addEventListener('glass', e => {
	clearTimeout(homeT);
	if (e.detail === null) {
		if (crewApi.shape() === 'glass') crewApi.swap(null);
	} else crewApi.glass(e.detail);
	if (calm.matches) late.draw();
});
addEventListener('initials', e => {
	const { text, name, done } = e.detail;
	crewApi.swap(text);
	if (calm.matches) late.draw();
	if (done) {
		const t0 = performance.now(),
			look = () => {
				if (crewApi.busy() && performance.now() - t0 < 9000) return setTimeout(look, 120);
				let c = null;
				try {
					c = snap(name);
				} catch {}
				done(c);
			};
		setTimeout(look, calm.matches ? 60 : 1500);
	}
});
new IntersectionObserver(([x]) => {
	if (!x.isIntersecting && crewApi.guest())
		setTimeout(() => {
			const r = markEl.getBoundingClientRect();
			if (r.bottom < 0) crewApi.swap(null);
		}, 400);
}).observe(markEl);
addEventListener('fly', e => fly(e.detail.id, e.detail.done));
addEventListener('busy', e => {
	state.busy = e.detail;
});
addEventListener('light', e => {
	state.lights = e.detail;
});
addEventListener('theme', () => {
	painters.forEach(f => f());
	if (calm.matches) late.draw();
});

Object.assign(late, { tryPour });
