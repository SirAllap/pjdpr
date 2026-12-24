import { by } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { late } from '../late.js';
import { BOT } from '../../mascot/mascot.js';
import { $, calm } from '../../page/dom.js';

/* ---- think of a project: he gets there in three or four questions, all of them facts from the page ---- */
const FACTQ = {
	omarchy: ['Is it a plugin for his Linux desktop?', '¿Es un plugin para su escritorio de Linux?', ['rigset', 'solfa', 'swapkin']],
	music: ['Does it play music?', '¿Pone música?', ['solfa']],
	mouse: ['Does it look after your mouse?', '¿Se ocupa de tu ratón?', ['rigset']],
	open: [
		'Can anyone read its code today?',
		'¿Cualquiera puede leer su código hoy?',
		['agentglass', 'rumio', 'fulla', 'pawcook', 'rigset', 'solfa', 'swapkin'],
	],
	game: ['Do you play it?', '¿Se juega?', ['alavera']],
	out: ['Would you use it in the kitchen, or out on a walk?', '¿La usarías en la cocina, o de paseo?', ['rumio', 'pawcook']],
	pet: ['Is there food in it?', '¿Sale comida?', ['pawcook']],
	money: ['Does it count money?', '¿Cuenta dinero?', ['fulla']],
};
const nextQ = S => {
	const has = i => S.includes(i);
	return S.length < 2
		? null
		: has('solfa') && has('fulla')
			? 'omarchy'
			: has('solfa')
				? 'music'
				: has('rigset')
					? 'mouse'
					: has('alavera') && has('fulla')
						? 'open'
						: has('alavera')
							? 'game'
							: has('rumio') && has('fulla')
								? 'out'
								: has('rumio')
									? 'pet'
									: 'money';
};
export const saveAct = async (R, cv, name) => {
	const blob = await new Promise(r => cv.toBlob(r, 'image/jpeg', 0.92)),
		file = blob && new File([blob], name, { type: 'image/jpeg' }),
		share = file && navigator.canShare?.({ files: [file] });
	return [
		share ? L('Share it', 'Compartir') : L('Save it', 'Guardar'),
		async () => {
			if (share) {
				try {
					await navigator.share({ files: [file] });
				} catch {}
			} else {
				const a = document.createElement('a');
				a.href = URL.createObjectURL(blob);
				a.download = name;
				a.click();
				setTimeout(() => URL.revokeObjectURL(a.href), 4000);
			}
		},
	];
};
export const GUESS = R => {
	const T = (window.TEX || []).filter(([i]) => FACTQ.open[2].includes(i) || ['alavera', 'vecinal'].includes(i));
	let S = T.map(t => t[0]);
	const said = [],
		box = document.createElement('div');
	box.className = innerWidth < 861 ? 'gw' : 'gw wide';
	box.innerHTML = `<div class="bd">${T.map(([i, s]) => `<i data-i="${i}"><img alt="${by[i].name}" src="${s}"></i>`).join('')}</div><p class="qq" aria-live="polite"></p><div class="yn"><button data-a="1"></button><button data-a=""></button></div>`;
	R.r.append(box);
	const qq = box.querySelector('.qq'),
		[Y, N] = box.querySelectorAll('.yn button'),
		end = () => {
			const s = $('#log');
			s.scrollTop = s.scrollHeight;
		};
	let key;
	const clap = out => out.forEach((i, k) => setTimeout(() => box.querySelector(`[data-i="${i}"]`)?.classList.add('down'), k * 90)),
		step = () => {
			key = nextQ(S);
			if (key) {
				qq.textContent = L(FACTQ[key][0], FACTQ[key][1]);
				Y.textContent = L('Yes', 'Sí');
				N.textContent = 'No';
				BOT.trick('wink');
				end();
				return;
			}
			const d = by[S[0]];
			key = 'end';
			box.querySelector(`[data-i="${d.id}"]`).classList.add('won');
			qq.textContent = L(`${d.name}. It was ${d.name}, wasn't it?`, `${d.name}. Era ${d.name}, ¿verdad?`);
			Y.textContent = L('It was', 'Era ese');
			N.textContent = L('No, another one', 'No, era otro');
			BOT.trick('wink');
			end();
		};
	box.onclick = e => {
		const b = e.target.closest('.yn button');
		if (!b || box.dataset.off) return;
		const y = !!b.dataset.a;
		if (key === 'end') {
			box.dataset.off = 1;
			box.querySelector('.yn').remove();
			const d = by[S[0]];
			if (y) {
				qq.textContent = L(
					`Knew it. ${said.length} questions, and you gave it away in the ${said.length > 3 ? 'third' : 'second'}.`,
					`Lo sabía. ${said.length} preguntas, y te delataste en la ${said.length > 3 ? 'tercera' : 'segunda'}.`,
				);
				BOT.trick('spin');
				dispatchEvent(new CustomEvent('pour', { detail: d.id }));
				if (scrollY > 200) scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' });
				R.acts([
					[L(`Tell me about ${d.name}`, `Háblame de ${d.name}`), () => late.ask(L(`what is ${d.name}?`, `¿qué es ${d.name}?`))],
					[L('Again', 'Otra vez'), () => late.ask(L('guess my project', 'adivina mi proyecto'))],
				]);
			} else {
				box.querySelector('.won')?.classList.replace('won', 'down');
				qq.textContent = L(
					'Then one of us read the page wrong. This is what you told me:',
					'Entonces uno de los dos ha leído mal la página. Esto me has dicho:',
				);
				BOT.trick('flat');
				R.rows(said.map(([k, v]) => [v ? 1 : 0, L(FACTQ[k][0], FACTQ[k][1]), v ? L('yes', 'sí') : 'no']));
				R.acts([[L('Again', 'Otra vez'), () => late.ask(L('guess my project', 'adivina mi proyecto'))]]);
			}
			end();
			return;
		}
		said.push([key, y]);
		const yes = FACTQ[key][2],
			keep = S.filter(i => yes.includes(i) === y);
		clap(S.filter(i => !keep.includes(i)));
		S = keep;
		qq.textContent = '…';
		setTimeout(step, calm.matches ? 0 : 620);
	};
	step();
};
