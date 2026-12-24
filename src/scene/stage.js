import * as THREE from 'three';
import 'three/addons/geometries/RoundedBoxGeometry.js';
import { late } from './late.js';

// Every 3D object follows an empty DOM slot ([data-slot]), so layout stays in CSS.

export const calm = matchMedia('(prefers-reduced-motion: reduce)');
export const canvas = document.getElementById('gl');
export const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
export const scene = new THREE.Scene();
export const D = 14,
	FOV = 32;
export const cam = new THREE.PerspectiveCamera(FOV, 1, 0.1, 80);
cam.position.z = D;
// Colours come from the page theme: css() reads a variable, paint() reruns on every switch.
export const css = n => new THREE.Color(getComputedStyle(document.documentElement).getPropertyValue(n).trim());
export const painters = [],
	paint = f => {
		painters.push(f);
		f();
	};
addEventListener('theme', () => {
	for (const f of painters) f();
	if (calm.matches) late.draw();
});
const pmrem = new THREE.PMREMGenerator(renderer);
paint(() => {
	// studio light, baked into reflections
	const room = new THREE.Scene(),
		acc = css('--acc'),
		acc2 = css('--acc2'),
		bg = css('--bg');
	const box = (w, h, x, y, z, c, k) => {
		const m = new THREE.Mesh(
			new THREE.PlaneGeometry(w, h),
			new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide }),
		);
		m.position.set(x, y, z);
		m.lookAt(0, 0, 0);
		room.add(m);
	};
	room.add(
		new THREE.Mesh(
			new THREE.SphereGeometry(30, 16, 12),
			new THREE.MeshBasicMaterial({ color: bg.clone().multiplyScalar(1.6), side: THREE.BackSide }),
		),
	);
	box(12, 3, 0, 9, 4, 0xffffff, 8);
	box(16, 1.5, 0, 3, 12, 0xffffff, 6);
	box(16, 0.7, 0, 0.4, 13, 0xffffff, 2.2);
	box(15, 2.6, 2, -3, 12, acc, 2.6);
	box(2.4, 12, -10, 0, 4, acc2, 5);
	box(2.2, 11, 10, 0, 4, acc, 5);
	box(9, 1.6, 0, -8, 5, acc2, 3);
	const old = scene.environment;
	scene.environment = pmrem.fromScene(room, 0.03).texture;
	old && old.dispose();
});
const key = new THREE.DirectionalLight(0xffffff, 1.6);
key.position.set(4, 8, 8);
scene.add(key);

export const slots = {};

export const slot = (name, width, build) => {
	const el = document.querySelector(`[data-slot=${name}]`);
	if (!el) return;
	const outer = new THREE.Group(),
		g = new THREE.Group();
	outer.add(g);
	scene.add(outer);
	slots[name] = { el, outer, g, width, tick: build(g) };
};
const V = pts => pts.map(([x, y]) => new THREE.Vector2(x, y));
export const loop = (cls, pts) => {
	const s = new cls();
	s.setFromPoints(V(pts));
	s.closePath();
	return s;
};
