import { L } from '../language/language.js';
import { words } from '../language/spelling.js';
import { close, node } from '../pane/answer.js';
import { JELLY } from '../../mascot/body.js';
import { BOT } from '../../mascot/mascot.js';
import { calm } from '../../page/dom.js';
import { THEME } from '../../page/theme.js';

/* ---- change this site from the chat: a real diff, an approval, and he runs across to apply it ---- */
export const TWEAK = (() => {
	const el = document.head.appendChild(document.createElement('style')),
		fx = document.head.appendChild(document.createElement('style'));
	fx.textContent = `html.wipe{view-transition-name:root}::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal}::view-transition-new(root){animation:wipe 1s cubic-bezier(.55,.05,.35,1) both}@keyframes wipe{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}::view-transition-group(runner){animation-duration:1s;animation-timing-function:cubic-bezier(.55,.05,.35,1)}::view-transition-old(runner){display:none}::view-transition-new(runner){animation:none}.runner{position:fixed;z-index:60;top:44vh;left:-12px;width:68px;height:92px;margin-left:-68px;view-transition-name:runner;pointer-events:none}.runner.go{left:calc(100vw + 80px)}.runner i{position:absolute;inset:0;border-radius:12px;background:var(--acc);display:flex;justify-content:center;gap:14px;padding-top:24px;animation:hop .2s infinite alternate ease-in-out}.runner b{width:10px;height:26px;border-radius:6px;background:var(--on);translate:9px 0}@keyframes hop{from{transform:translateY(5px) rotate(5deg) scale(1.06,.94)}to{transform:translateY(-16px) rotate(9deg) scale(.95,1.06)}}.diff{margin-top:10px;border:1px solid var(--line);border-radius:11px;overflow:hidden;font:500 13.5px/1.6 var(--mono)}.diff p{margin:0;padding:7px 12px;overflow-wrap:anywhere;white-space:pre-wrap}.diff .f{color:var(--dim);background:var(--pane2)}.diff .d{background:rgba(248,81,73,.15);color:#ffa198}.diff .a{background:rgba(63,185,80,.16);color:#7ee787}`;
	const C = {
		pink: ['#ff6fae', 'rosa|fucsia'],
		red: ['#ff5a52', 'rojo|roja'],
		orange: ['#ff9447', 'naranja'],
		yellow: ['#ffd84a', 'amarillo|amarilla'],
		green: ['#4ade80', 'verde'],
		turquoise: ['#3fd9c6', 'turquesa|teal|cyan|cian|aqua'],
		blue: ['#5aa2ff', 'azul|celeste'],
		purple: ['#a884ff', 'morado|morada|violeta|violet|lila|lilac'],
		gold: ['#ffc34d', 'dorado|dorada|oro|golden'],
		white: ['#f1f2f4', 'blanco|blanca|silver|plata'],
		black: ['#3a3d42', 'negro|negra'],
	};
	const base = { acc: '#f1f2f4', bg: '#141517', metal: '#f4f6fa', font: 'Rubik', corner: '10px', bot: '1' };
	let st = {},
		past = [],
		timer = 0;
	const lum = h => {
		const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
		return 0.3 * r + 0.59 * g + 0.11 * b;
	};
	const paint = () => {
		const D = THEME.now() === 'dark',
			H = 'html[data-mode]';
		let s = '';
		if (st.acc)
			s += D
				? `${H}{--acc:${st.acc};--on:${lum(st.acc) > 0.42 ? '#141517' : '#ffffff'}}`
				: `${H}{--acc:color-mix(in oklab,${st.acc} 72%,#101216);--on:#fff}`;
		if (st.bg)
			s += `${H}{--bg:color-mix(in oklab,${st.bg} 17%,${D ? '#111214' : '#f6f7f8'});--pane:color-mix(in oklab,${st.bg} ${D ? 20 : 9}%,${D ? '#1a1c1f' : '#fdfdfe'});--pane2:color-mix(in oklab,${st.bg} 22%,${D ? '#26292d' : '#e6e9ec'})}`;
		if (st.font) {
			const f =
				st.font === 'Comic Sans MS'
					? '"Comic Sans MS","Chalkboard SE","Comic Neue",cursive'
					: st.font === 'serif'
						? 'Georgia,"Noto Serif",serif'
						: 'var(--mono)';
			s += `body,main :not(.im *):not(svg *),#session *,.lead,h1,h2,h3{font-family:${f}!important}${st.font === 'mono' ? 'main :is(h1,h2,h3):not(.im *){letter-spacing:-.075em!important;font-size:.86em}' : ''}`;
		}
		if (st.corner)
			s +=
				st.corner === '0'
					? 'main :not(.im *):not(svg *),#session,#session *,#bot .b{border-radius:0!important}'
					: 'main :is(a,button),#session button,#ask{border-radius:99px!important}#session{border-radius:28px!important}';
		if (st.bot) s += `#bot .b{scale:${st.bot}!important}`;
		el.textContent = s;
		dispatchEvent(new Event('tint'));
		dispatchEvent(new CustomEvent('metal', { detail: st.metal || null }));
	};
	addEventListener('theme', () => {
		if (st.acc || st.bg) paint();
	});
	const go = next => {
		clearInterval(timer);
		let doll = null;
		const swap = () => {
			st = next;
			paint();
			if (doll && JELLY.still(doll)) doll.parentNode.classList.add('m3');
		};
		if (calm.matches || !document.startViewTransition) return swap();
		const r = document.body.appendChild(document.createElement('div'));
		r.className = 'runner';
		r.innerHTML = '<i><b></b><b></b></i>';
		if (window.BOT?.J || (typeof BOT !== 'undefined' && BOT.J)) {
			doll = document.createElement('canvas');
			doll.width = doll.height = 416;
			doll.style.cssText = 'position:absolute;left:-70px;top:-58px;width:208px;height:208px;max-width:none';
			r.firstChild.append(doll);
		}
		document.documentElement.classList.add('wipe');
		const t = document.startViewTransition(() => {
			swap();
			r.classList.add('go');
		});
		t.finished.finally(() => {
			r.remove();
			document.documentElement.classList.remove('wipe');
		});
	};
	const disco = () => {
		let h = 0;
		clearInterval(timer);
		timer = setInterval(() => {
			h += 30;
			const x = new Option().style;
			x.color = `hsl(${h % 360} 95% 68%)`;
			const m = x.color
				.match(/\d+/g)
				.map(v => (+v).toString(16).padStart(2, '0'))
				.join('');
			st = { ...st, acc: '#' + m, metal: '#' + m };
			paint();
			if (h > 1050) {
				clearInterval(timer);
				st = past.pop() || {};
				paint();
			}
		}, 210);
	};
	const read = c => {
		const n = ' ' + words(c.text).join(' ') + ' ',
			w = c.w.length;
		if (/ (?:letters?|text|font|letras?|texto|fuente) /.test(n) && / (?:bigger|larger|smaller|small|big|mas grandes?|pequen\w*|grandes?) /.test(n))
			return null;
		if (
			w > 14 ||
			(c.named.length && !/ (?:web|site|website|page|pagina|sitio) /.test(n)) ||
			(/ (?:he|his|did|does|has|ha|suyo|project|proyecto) /.test(n) && !/ letters /.test(n))
		)
			return null;
		if (/ (?:undo|revert|reset|deshaz\w*|devuelve\w*|restore|como estaba|put it back|go back to normal|change it back|vuelve a ponerlo) /.test(n)) {
			if (past.length) return { undo: 1 };
			return w < 5
				? {
						no: L(
							'Nothing to undo yet. Change something first, then I can take it back.',
							'Todavía no hay nada que deshacer. Cambia algo primero y luego lo devuelvo a su sitio.',
						),
					}
				: null;
		}
		const verb =
				/ (?:make|change|paint|turn|switch|set|put|use|colou?r|want|try|give|do it|pon|ponlo|ponla|ponte|cambia\w*|pinta\w*|haz\w*|quiero|usa|prueba|vuelvete|activa|hazlo|hazla) /.test(
					n,
				),
			short = w < 4;
		const hex = /#[0-9a-f]{6}\b/i.exec(c.text)?.[0]?.toLowerCase(),
			name = hex ? hex : Object.keys(C).find(k => new RegExp(` (?:${k}|${C[k][1]})(?:e?s)? `).test(n)),
			col = hex || (name && C[name][0]);
		if (/ comic /.test(n)) {
			if (!TWEAK.neue) {
				TWEAK.neue = 1;
				const l = document.head.appendChild(document.createElement('link'));
				l.rel = 'stylesheet';
				l.href = 'https://fonts.googleapis.com/css2?family=Comic+Neue:wght@400;700&display=swap';
			}
			return { font: 'Comic Sans MS' };
		}
		if (/ (?:disco|party mode|party|fiesta|modo fiesta|rave) /.test(n) && (verb || short)) return { disco: 1 };
		if (col && (verb || (short && !/ (?:why|what|por que|que) /.test(n)))) {
			if (/ (?:letters?|letras?|logo|dpr|chrome|metal|cromo|lights?|beams?|luz|luces|initials|iniciales) /.test(n)) return { metal: col, name };
			if (/ (?:background|fondo|bg) /.test(n)) return { bg: col, name };
			if (/ (?:website|web|site|page|pagina|sitio|portfolio|everything|todo|toda) /.test(n) && !/ (?:buttons?|botones|accent) /.test(n))
				return { acc: col, bg: col, name };
			return { acc: col, name };
		}
		if (!verb && !/ (?:matrix|hacker) (?:mode|style|look|theme) | modo (?:matrix|hacker) /.test(n)) return null;
		if (
			/ (?:mono|monospace|monospaced|terminal|hacker|matrix|code) (?:font|style|mode|look)?/.test(n) &&
			/ (?:font|site|page|web|everything|it|todo|letra|fuente|look|style|mode|modo|estilo) /.test(n)
		)
			return / matrix | hacker /.test(n) ? { font: 'mono', acc: C.green[0], metal: C.green[0] } : { font: 'mono' };
		if (/ (?:serif|times|elegant|elegante|newspaper|periodico) /.test(n)) return { font: 'serif' };
		if (/ (?:rounder|round|rounded|redond\w+) /.test(n)) return { corner: '99px' };
		if (/ (?:square|squared|sharp|cuadrad\w+) /.test(n)) return { corner: '0' };
		if (/ (?:you|yourself|mascot|bot|cursor|tu|te|mascota|ponte|hazte) /.test(n)) {
			if (/ (?:bigger|big|huge|giant|grande|gigante|enorme) /.test(n)) return { bot: '1.7' };
			if (/ (?:smaller|small|tiny|pequen\w+|diminut\w+|enano) /.test(n)) return { bot: '.55' };
		}
		if (
			/ (?:site|website|page|web|pagina|font|colou?rs?|fuente|colores|theme|tema|design|diseno|background|fondo|buttons?|botones) /.test(n) &&
			/ (?:make|change|paint|turn|cambia\w*|pinta\w*|pon|haz\w*) /.test(n) &&
			!/ (?:could|podria|did|who|quien|for me|para mi) /.test(n)
		)
			return {
				no: L(
					'That one is beyond me. I can change colours, the font, the corners, the light behind the letters, or my own size. The facts stay as they are.',
					'A eso no llego. Puedo cambiar colores, la fuente, las esquinas, la luz de las letras o mi tamaño. Los datos se quedan como están.',
				),
			};
		return null;
	};
	const LINE = {
		acc: v => ['--acc', v],
		bg: v => ['--bg-tint', v],
		metal: v => ['chrome.color', v],
		font: v => ['font-family', v],
		corner: v => ['border-radius', v],
		bot: v => ['#bot scale', v],
	};
	const plan = c => {
		const p = read(c);
		if (!p) return null;
		const more = () => [L('undo it', 'deshazlo'), L('make the letters gold', 'pon las letras doradas'), L('use Comic Sans', 'usa Comic Sans')];
		if (p.no)
			return {
				k: 'tweakno',
				keep: 1,
				topic: undefined,
				tell: p.no,
				next: () => [L('make it green', 'ponlo verde'), L('make the letters gold', 'pon las letras doradas')],
			};
		if (p.undo)
			return {
				k: 'tweak',
				topic: undefined,
				step: ['git revert', 'HEAD', 'ok'],
				tell: L('Reverted. As if nothing had happened.', 'Revertido. Aquí no ha pasado nada.'),
				act: async () => {
					const b = past.pop();
					if (innerWidth < 861) close();
					go(b);
				},
				next: () => [L('who made this site?', '¿quién ha hecho esta web?'), L('make it pink', 'ponlo rosa')],
			};
		const keys = p.disco ? [] : Object.keys(p).filter(k => LINE[k]),
			lines = p.disco
				? [['--acc: ' + (st.acc || base.acc) + ';', '--acc: hsl(var(--party) 95% 68%);']]
				: keys.map(k => {
						const [a, v] = LINE[k](p[k]);
						return [`${a}: ${st[k] || base[k]};`, `${a}: ${v};`];
					});
		return {
			k: 'tweak',
			topic: undefined,
			step: [L('patch', 'parchear'), keys.includes('metal') && keys.length === 1 ? 'letters.js' : 'site.css', `+${lines.length} −${lines.length}`],
			tell:
				p.font === 'Comic Sans MS'
					? L("It's your visit. I'll look away.", 'Es tu visita. Yo miro para otro lado.')
					: L('Here is the change. It only happens in your tab:', 'Este es el cambio. Solo pasa en tu pestaña:'),
			act: R => {
				const d = node('div', 'diff', null, R.r);
				node('p', 'f', keys.includes('metal') && keys.length === 1 ? 'letters.js' : 'site.css', d);
				lines.forEach(([a, b]) => {
					node('p', 'd', '- ' + a, d);
					node('p', 'a', '+ ' + b, d);
				});
				R.gate(
					L('apply it to this page', 'aplicarlo a esta página'),
					null,
					L('Merged. Say “undo” whenever you like.', 'Hecho. Di «deshazlo» cuando quieras.'),
				);
				R.r.querySelector('.gate:last-child .yes').addEventListener('click', () => {
					past.push({ ...st });
					const next = { ...st, ...Object.fromEntries(keys.map(k => [k, p[k]])) };
					setTimeout(() => {
						if (innerWidth < 861) close();
						BOT.hint(L('undo it', 'deshazlo'));
						setTimeout(() => BOT.hint(''), 9000);
						if (p.disco) return disco();
						go(next);
						if (p.font === 'Comic Sans MS') setTimeout(() => BOT.wince(), calm.matches ? 0 : 1300);
					}, 260);
				});
			},
			next: () => (past.length ? more() : [L('make the letters gold', 'pon las letras doradas'), L('use Comic Sans', 'usa Comic Sans')]),
		};
	};
	return {
		plan,
		get st() {
			return st;
		},
	};
})();
