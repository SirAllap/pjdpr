import { BOT } from '../../mascot/mascot.js';

/* ---- /compact: the same page, summed up, the way an agent sums up a long chat ---- */
(() => {
	const doc = document.documentElement,
		$ = s => document.querySelector(s),
		calm = matchMedia('(prefers-reduced-motion: reduce)');
	const css = document.head.appendChild(document.createElement('style'));
	css.textContent = `#cut{display:none}html.compact #cut{display:flex;align-items:center;justify-content:center;gap:12px;margin:0 auto 26px;color:var(--dim);font:500 14px var(--mono)}html.compact #cut::before,html.compact #cut::after{content:"";flex:1;height:1px;background:var(--line)}#cut button{height:44px;padding:0 4px;border:0;background:none;color:var(--txt);font:inherit;text-decoration:underline;text-underline-offset:5px;cursor:pointer}
html.compact :is(#start,.verbs,#now,#older,#experience .sub,#rows,#arch,#learn,#year,#keys,#work .sub,#orbit-hint,#smith .d,#deal){display:none!important}
html.compact .hero{display:flex!important;flex-direction:column;min-height:0!important;padding:0 0 18px!important;text-align:center}html.compact .hero .slotbox{order:-1}html.compact [data-slot=mark]{width:min(54vw,300px)!important;margin:0 auto!important;translate:none!important}html.compact .hero h1{font-size:clamp(36px,10vw,56px)!important}html.compact .hero .lead{margin-inline:auto;max-width:34ch}
html.compact main section{min-height:0!important;padding-block:0!important;margin-block:0!important}html.compact main .wrap{max-width:720px;padding-block:0!important;margin-block:0 26px!important}
html.compact #smith{display:block;margin:0 0 8px!important;padding:0!important;border:0!important}html.compact :is(#smith h2,#work h2,#hola){font-size:26px!important;line-height:1.2!important;margin:0 0 4px!important;letter-spacing:-.03em}
html.compact #jobs{margin:0!important;padding:0!important}html.compact #jobs::before,html.compact #jobs::after,html.compact #jobs .g::before,html.compact #jobs .g::after,html.compact #jobs .did{display:none!important}html.compact #jobs .g{display:flex!important;flex-direction:row-reverse;justify-content:space-between;align-items:baseline;gap:12px;margin:0!important;padding:9px 0!important;border:0!important;border-top:1px solid var(--line)!important}html.compact #jobs .g p{margin:0!important}html.compact #jobs .who p{display:none}html.compact #jobs .who h3{font-size:16px!important;line-height:1.35!important;margin:0!important;letter-spacing:-.01em}html.compact #jobs .when{flex:none;font-size:13px!important}html.compact #jobs .when>:not(:first-child){display:none}
html.compact #grid,html.compact .more{display:flex!important;flex-wrap:wrap;gap:8px!important;margin:0!important;padding:0!important;overflow:visible!important}html.compact .more{display:contents!important}html.compact #grid .p{all:unset;box-sizing:border-box;cursor:pointer}html.compact #grid .p .tx{all:unset}html.compact #grid .p :is(.cv,.im,.k,.links,p,a.cover){display:none!important}html.compact #grid .p h3{font:500 15px var(--mono)!important;letter-spacing:0!important;margin:0!important;padding:12px 14px;border:1px solid var(--line);border-radius:10px;background:var(--pane)}
html.compact #about .wrap{display:block!important}html.compact #about :is(figure,h2,p:not(#turf)){display:none!important}html.compact #turf{margin:0!important;max-width:none}html.compact #contact{padding-bottom:110px!important}
html.compact #hola{text-align:center}::view-transition-group(root){animation-duration:.45s}`;
	const line = document.createElement('div');
	line.id = 'cut';
	line.innerHTML = '<span></span><button type="button"></button>';
	$('#top .hero').after(line);
	const words = () => {
		let n = 0;
		const w = document.createTreeWalker($('main'), 4);
		let t;
		while ((t = w.nextNode())) {
			const e = t.parentElement;
			if (!t.data.trim() || !e.checkVisibility?.() || e.closest('.cv,#cut')) continue;
			n += t.data.trim().split(/\s+/).length;
		}
		return n;
	};
	let y = 0;
	const fmt = n => n.toLocaleString(BOT.tr('en', 'es'));
	const flip = async f => {
		const names = [$('#top h1'), $('#hola'), ...document.querySelectorAll('#grid .p h3')].filter(Boolean);
		names.forEach((e, i) => (e.style.viewTransitionName = 'c' + i));
		const done = () => names.forEach(e => (e.style.viewTransitionName = ''));
		if (document.startViewTransition && !calm.matches) {
			const t = document.startViewTransition(f);
			await t.finished.catch(() => {});
		} else f();
		done();
		dispatchEvent(new Event('resize'));
		dispatchEvent(new Event('scroll'));
	};
	const on = async () => {
		if (doc.classList.contains('compact')) return null;
		const older = $('#jobs').classList.contains('fold');
		window.YARN?.cut?.();
		y = scrollY;
		const a = words();
		let b = 0;
		await flip(() => {
			doc.classList.add('compact');
			$('#jobs').classList.remove('fold');
			on.older = older;
			b = words();
			scrollTo({ top: 0, behavior: 'instant' });
			line.firstChild.textContent = BOT.tr(`compacted: ${fmt(a)} words → ${fmt(b)}`, `compactada: ${fmt(a)} palabras → ${fmt(b)}`);
			line.lastChild.textContent = BOT.tr('expand', 'ampliar');
		});
		return [a, b];
	};
	const off = async to => {
		if (!doc.classList.contains('compact')) return false;
		await flip(() => {
			doc.classList.remove('compact');
			if (on.older) $('#jobs').classList.add('fold');
			const e = to && $('#' + to);
			scrollTo({ top: e ? e.getBoundingClientRect().top + scrollY - 90 : y, behavior: 'instant' });
		});
		return true;
	};
	line.lastChild.onclick = () => off();
	document.addEventListener(
		'click',
		e => {
			if (!doc.classList.contains('compact')) return;
			const p = e.target.closest?.('#grid .p');
			if (p) {
				e.preventDefault();
				e.stopPropagation();
				off(p.id);
			}
		},
		true,
	);
	window.COMPACT = {
		on,
		off,
		get is() {
			return doc.classList.contains('compact');
		},
	};
})();
