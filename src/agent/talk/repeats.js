import { norm } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { nowYM } from '../memory.js';
import { late } from '../late.js';
import { state } from '../state.js';

/* ---- the questions a recruiter types first: read by shape, answered whole ---- */
export const HOPS = new Set(),
	hop = s =>
		norm(s)
			.replace(/[^a-z0-9ñ ]/g, '')
			.replace(/ +/g, ' ')
			.trim();
/* the same question again: he remembers, answers shorter, and in the end just points */
const SEEN = new Map();
export let deja = null,
	asked1 = null;
export const DEJA = (plans, text) => {
	asked1 ??= text.slice(0, 90);
	const p = plans[0],
		t = [p?.tell || []].flat().filter(Boolean);
	if (
		plans.length > 1 ||
		!t.length ||
		p.close ||
		p.trick ||
		state.visit ||
		p.visit ||
		p.fresh ||
		/^(?:math|deja|poem|duck\w*|coin|bored|hello|hi|thanks|bye|inject)$/.test(p.k || '')
	)
		return plans;
	const id = hop(text),
		sig = t.join('|') + (p.rows || []).length,
		was = SEEN.get(id);
	if (deja?.go) {
		deja = null;
		return plans;
	}
	if (!was || was.sig !== sig) {
		SEEN.set(id, { sig, n: 1 });
		return plans;
	}
	const n = ++was.n,
		long = t.join(' ').length > 150 || p.rows?.length || p.points?.length,
		one = (/:$/.test(t[0].trim()) ? p.points?.[0] || t[1] || (p.rows?.[0] ? p.rows[0].slice(1).join(': ') + '.' : t[0]) : t[0])
			.split(/(?<=[.!?]) (?=[A-ZÁÉÍÓÚÑ¿¡“«])/)[0]
			.replace(/:$/, '.');
	deja = { text };
	if (n === 2 && !long) return plans;
	const say1 =
		n === 2
			? L('You asked me that already, so the short one: ', 'Eso ya me lo has preguntado, así que en corto: ') + one
			: n === 3
				? L('Third time. I like this one too: ', 'Tercera vez. A mí también me gusta esta: ') + one
				: L(`Number ${n}. The answer hasn't moved, and neither have I.`, `Van ${n}. La respuesta no se ha movido, y yo tampoco.`);
	return [
		{
			...p,
			tell: say1,
			points: null,
			rows: null,
			end: null,
			chips: null,
			next: () => [...(long ? [L('the full answer', 'la respuesta entera')] : []), ...(p.next?.() || [])].slice(0, 3),
		},
	];
};

export const durs = [];
export const career = () => ({ from: [2023, 3] }),
	careerM = () => {
		const n = nowYM();
		return (n[0] - 2023) * 12 + n[1] - 2;
	};
export const LIVE = d =>
	d.priv
		? L('not yet: it is private, with no public link', 'todavía no: es privado, sin enlace público')
		: d.id === 'fulla'
			? L('yes, you can download it from GitHub, for Android', 'sí, se descarga de GitHub, para Android')
			: d.demo
				? L('yes, you can open it now', 'sí, puedes abrirlo ahora')
				: d.code
					? L('yes, the code is on GitHub', 'sí, el código está en GitHub')
					: L('my notes don’t say', 'mis notas no lo dicen');

Object.assign(late, { career });
