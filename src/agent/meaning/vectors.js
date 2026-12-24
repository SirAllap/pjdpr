import { norm } from '../knowledge/projects.js';
import { ESW } from '../language/language.js';
import { shortFor } from '../language/spelling.js';
import { BANK, JBANK, PBANK } from '../phrases/basics.js';
import { RECRUIT_FROM, RECRUIT_TO } from '../phrases/recruiters.js';
import { late } from '../late.js';
import { state } from '../state.js';

/* ---- meaning: a table of word vectors (GloVe, public domain), not a language model. Loaded once the page is quiet ---- */

addEventListener(
	'vec',
	() => {
		const { w, es: e, d, b, k: ks } = window.VEC,
			n64 = c => (c > 96 ? c - 71 : c > 64 ? c - 65 : c === 45 ? 62 : c === 95 ? 63 : c + 4),
			vecs = (o => {
				for (let i = 0, j = 0; i < b.length; i += 2) {
					const v = (n64(b.charCodeAt(i)) << 6) | n64(b.charCodeAt(i + 1));
					for (const x of [v >> 8, (v >> 4) & 15, v & 15]) if (j < o.length) o[j++] = Math.round((x - 8) * 11.314);
				}
				return o;
			})(new Int8Array(w.split(' ').length * d)),
			at = new Map(w.split(' ').map((x, i) => [x, i])),
			ph = new Map(),
			st = [];
		for (const p of e.split(' ')) {
			const [k, t] = p.split(':');
			(k.includes('_') ? ph : st).push ? st.push([k, t.split('|')]) : ph.set(k.replace(/_/g, ' '), t.split('|'));
		}
		const exact = new Map(st);
		state.V = {
			vecs,
			at,
			d,
			ph,
			kk: ks && Float32Array.from(ks, c => Math.exp((n64(c.charCodeAt(0)) - 63) / 10)),
			exact,
			real: new Set((window.VEC.r || '').split(' ')),
			st: st.filter(([k]) => k.length > 3).sort((a, b) => b[0].length - a[0].length),
		};
		state.V.bank = [BANK, PBANK, JBANK].map(B => {
			const last = new Map();
			B.forEach(([, p], i) => p.split('|').forEach(s => last.set(s, i)));
			return B.flatMap(([t, p], i) =>
				p
					.split('|')
					.filter(s => last.get(s) === i)
					.map(s => ({ t, i, s, v: s[0] === '~' ? embed(lex(s.slice(1), 1)) : embed(lex(s, 0)) }))
					.filter(x => x.v.w.reduce((a, [, q, u]) => a + (u ? 0 : q), 0) > 0.3),
			);
		});
	},
	{ once: true },
);
const WH = {
	who: 0.5,
	where: 0.55,
	when: 0.5,
	why: 0.6,
	how: 0.16,
	long: 0.4,
	not: 0.3,
	many: 0.35,
	much: 0.3,
	which: 0.2,
	what: 0.12,
	now: 0.3,
	can: 0.12,
	you: 0.3,
	your: 0.3,
	i: 0.12,
	he: 0.1,
	him: 0.12,
	his: 0.1,
	it: 0.1,
	is: 0.05,
	the: 0.03,
	a: 0.03,
	an: 0.03,
	does: 0.05,
	do: 0.07,
	did: 0.08,
	of: 0.03,
	to: 0.04,
	in: 0.06,
	for: 0.08,
	me: 0.1,
	my: 0.12,
	there: 0.15,
	and: 0.02,
	but: 0.03,
	with: 0.1,
	would: 0.1,
	has: 0.07,
	have: 0.08,
	are: 0.05,
	am: 0.08,
	be: 0.05,
	was: 0.06,
	this: 0.1,
	that: 0.06,
	on: 0.06,
	at: 0.06,
	or: 0.12,
	if: 0.15,
	ok: 0.02,
	so: 0.03,
	hey: 0.02,
	please: 0.02,
	any: 0.15,
	some: 0.06,
	good: 0.5,
};
export const lex = (s, sp) => {
	let t = norm(s)
		.replace(/[’']/g, "'")
		.replace(/\bwhat's|\bwhats\b/g, 'what is')
		.replace(/\bhow's\b/g, 'how is')
		.replace(/\bwho's\b/g, 'who is')
		.replace(/n't\b/g, ' not')
		.replace(/\b(dont|doesnt|didnt|cant|isnt|wont)\b/g, m => m.slice(0, -1).replace(/n$/, '') + ' not')
		.replace(/'(s|re|ve|ll|d|m)\b/g, ' ')
		.replace(/[^a-z0-9+#ñ ]/g, ' ')
		.replace(/ +/g, ' ')
		.trim();
	if (sp) for (const [k, v] of state.V.ph) t = (' ' + t + ' ').replace(' ' + k + ' ', ' ' + v.join(' ') + ' ').trim();
	const out = [];
	for (const w of t.split(' ').flatMap(x => (shortFor[x] || x).split(' '))) {
		if (!w) continue;
		if (sp && !(w.length > 4 && state.V.at.has(w) && !state.V.exact.has(w) && !state.V.st.some(([k]) => w.startsWith(k)))) {
			const e = state.V.exact.get(w) || state.V.st.find(([k]) => w.startsWith(k))?.[1];
			if (e) {
				out.push(...e.slice(0, 1).concat(w.length > 4 && e[1] ? [e[1]] : []));
				continue;
			}
			if (ESW.has(w)) continue;
			const g = [w.replace(/cion(es)?$/, 'tion'), w.replace(/dad(es)?$/, 'ty'), w.replace(/[oae]s?$/, ''), w.replace(/[oa]s?$/, 'e')].find(
				x => x.length > 3 && state.V.at.has(x),
			);
			if (g) {
				out.push(g);
				continue;
			}
		}
		out.push(w);
	}
	return out;
};
export const embed = ts => {
	const v = new Float32Array(state.V.d),
		seen = [];
	for (const w of ts) {
		let i = state.V.at.get(w);
		if (i == null && w.length > 4) i = state.V.at.get(w.replace(/(ing|ed|es|s)$/, ''));
		if (i == null) {
			if (w.length > 2 && !ESW.has(w)) seen.push([w, 0.7, 1]);
			continue;
		}
		const q = WH[w] ?? Math.min(1, 0.28 + Math.log10(1 + i) / 4.6);
		seen.push([w, q]);
		const g = state.V.kk ? state.V.kk[i] : q;
		for (let k = 0; k < state.V.d; k++) v[k] += g * state.V.vecs[i * state.V.d + k];
	}
	let l = 0;
	for (const x of v) l += x * x;
	l = Math.sqrt(l) || 1;
	for (let k = 0; k < state.V.d; k++) v[k] /= l;
	v.w = seen;
	return v;
};
/* every telling word of the question has to have a counterpart in the phrase it is matched with */
const COV = 0.62,
	wv = new Map(),
	vecOf = w => {
		if (wv.has(w)) return wv.get(w);
		let i = state.V.at.get(w);
		if (i == null && w.length > 4) i = state.V.at.get(w.replace(/(ing|ed|es|s)$/, ''));
		let r = null;
		if (i != null) {
			r = new Float32Array(state.V.d);
			let l = 0;
			for (let k = 0; k < state.V.d; k++) {
				r[k] = state.V.vecs[i * state.V.d + k];
				l += r[k] * r[k];
			}
			l = Math.sqrt(l) || 1;
			for (let k = 0; k < state.V.d; k++) r[k] /= l;
		}
		wv.set(w, r);
		return r;
	};
const cover = (v, b) => {
	let a = 0,
		t = 0;
	for (const [w, q] of v.w) {
		if (q < 0.32) continue;
		t += q;
		if (b.w.some(([x]) => x === w)) {
			a += q;
			continue;
		}
		const x = vecOf(w);
		if (!x) {
			t += q * 0.5;
			continue;
		}
		let m = 0;
		for (const [z] of b.w) {
			const y = vecOf(z);
			if (!y) continue;
			let c = 0;
			for (let k = 0; k < state.V.d; k++) c += x[k] * y[k];
			if (c > m) m = c;
		}
		if (state.V.kk) m = Math.min(1, 1.25 * m + 0.06);
		a += q * Math.max(0, m);
		if (q > 0.55 && m < 0.36) t += q * 0.35;
	}
	return t ? a / t : 1;
};
export const nearest = (v, B, n = '') => {
	let best = [];
	const miss = v.w.reduce((a, [, q, u]) => a + (u ? q : 0), 0) / (v.w.reduce((a, [, q]) => a + q, 0) || 1);
	const you = / (you|your|eres|te|tu|estas|puedes|sabes) /.test(n),
		he = / (he|him|his|david|guy|dev|developer|el|este|su) /.test(n);
	for (const b of B) {
		let c = 0;
		for (let k = 0; k < state.V.d; k++) c += v[k] * b.v[k];
		if (state.V.kk) c = Math.min(1, 0.87 * c + 0.16);
		let a = 0,
			t = 0;
		for (const [w, q] of v.w) {
			t += q;
			if (b.v.w.some(([x]) => x === w)) a += q;
		}
		let u = 0,
			s = 0;
		for (const [w, q] of b.v.w) {
			s += q;
			if (v.w.some(([x]) => x === w)) u += q;
		}
		const o = (a / (t || 1) + u / (s || 1)) / 2;
		c *= 1 - 0.45 * miss;
		const by = /\b(you|your)\b|^~.*\b(eres|te|tu|usas|puedes|ves|haces|duermes)\b/.test(b.s),
			bh = /\b(he|him|his|david)\b|^~.*\b(el|su)$/.test(b.s);
		best.push([0.68 * c + 0.32 * o - (by && !bh && he && !you ? 0.16 : 0) - (bh && !by && you && !he ? 0.1 : 0), b, o]);
	}
	best.sort((a, b) => b[0] - a[0]);
	best = best.slice(0, 24);
	for (const x of best) {
		x[3] = cover(v, x[1].v);
		const bw = x[1].v.w,
			rc = cover(x[1].v, v);
		x[0] -=
			Math.max(0, 0.55 - rc) * 0.3 +
			(bw.some(([z, , u]) => u && !v.w.some(([y]) => y === z)) ? 0.1 : 0) +
			Math.max(0, COV - x[3]) * 0.45 +
			(!state.es && x[1].s[0] === '~' ? 0.22 : 0);
	}
	best.sort((a, b) => b[0] - a[0]);
	if (n && B === state.V.bank[0]) {
		const N =
			' ' +
			norm(n)
				.replace(/[^a-z0-9ñ ]/g, ' ')
				.replace(/ +/g, ' ')
				.trim() +
			' ';
		best = best.filter(x => {
			const g = BANK[x[1].i]?.[2];
			return !g || x[1].i < RECRUIT_FROM || x[1].i >= RECRUIT_TO || g.test(N);
		});
	}
	const top = best[0];
	return top ? { r: top[3], s: top[0], b: top[1], o: top[2], gap: top[0] - (best.find(x => x[1].i !== top[1].i)?.[0] || 0) } : null;
};

Object.assign(late, { lex, embed, nearest });
