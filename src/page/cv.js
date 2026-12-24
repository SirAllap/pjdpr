import { $$ } from './dom.js';

/* ---- the CV: two pages to look at, one file to keep ---- */
const CVV = (() => {
	let el,
		m = 'light';
	const src = k => `/cv/${m}-${k}.webp`,
		paint = () => {
			el.querySelectorAll('img').forEach((i, k) => (i.src = src(k + 1)));
			el.dataset.m = m;
			el.querySelector('.m').textContent = m === 'light' ? 'Dark pages' : 'Light pages';
		},
		save = b => {
			const a = document.createElement('a');
			a.href = `/cv/David-Pallares-CV-${m}.pdf`;
			a.download = 'David-Pallares-CV.pdf';
			a.click();
			b.textContent = 'Saved';
		},
		make = () => {
			el = document.createElement('dialog');
			el.id = 'cvv';
			el.setAttribute('aria-label', 'David Pallarés Robaina, CV');
			el.innerHTML =
				'<div class="tb"><button class="s">Save the PDF</button><button class="m"></button><button class="x" aria-label="Close the CV"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 3l12 12M15 3L3 15"/></svg></button></div><div class="ps"><img width="1240" height="1754" alt="CV, page 1: contact details, Smith.ai, TRIGO and Nextpyme"><img width="1240" height="1754" alt="CV, page 2: earlier jobs, projects, skills, education and languages"></div>';
			document.body.append(el);
			const ps = el.querySelector('.ps');
			el.querySelector('.s').onclick = e => save(e.currentTarget);
			el.querySelector('.m').onclick = () => {
				m = m === 'light' ? 'dark' : 'light';
				el.querySelector('.s').textContent = 'Save the PDF';
				paint();
			};
			el.querySelector('.x').onclick = () => el.close();
			el.addEventListener('close', () => (document.documentElement.style.overflow = ''));
			ps.onclick = e => {
				const i = e.target.closest('img');
				if (!i) return el.close();
				const r = i.getBoundingClientRect(),
					x = (e.clientX - r.left) / r.width,
					y = (e.clientY - r.top) / r.height,
					big = ps.classList.toggle('big');
				const q = i.getBoundingClientRect();
				ps.scrollLeft += q.left + q.width * x - e.clientX;
				ps.scrollTop += q.top + q.height * y - e.clientY;
				if (!big) ps.scrollLeft = 0;
			};
		};
	return {
		open(mode) {
			if (!el) make();
			m = mode || (document.documentElement.dataset.mode === 'light' ? 'light' : 'dark');
			el.querySelector('.s').textContent = 'Save the PDF';
			el.querySelector('.ps').classList.remove('big');
			paint();
			document.documentElement.style.overflow = 'hidden';
			if (!el.open) el.showModal();
			el.querySelector('.ps').scrollTop = 0;
		},
		get on() {
			return !!el?.open;
		},
	};
})();
window.CVV = CVV;
$$('#cv,[data-cvv]').forEach(b => (b.onclick = () => CVV.open()));
