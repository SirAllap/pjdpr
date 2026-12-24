import { BOT } from '../../mascot/mascot.js';

/* ---- what he could not answer goes on a slip, and the slips go to David if you say so ---- */
(() => {
	const $ = s => document.querySelector(s),
		list = [];
	const css = document.head.appendChild(document.createElement('style'));
	css.textContent = `#slips{max-width:520px;margin:26px auto 0;padding:18px;border:1px solid var(--line);border-radius:14px;background:var(--pane);text-align:left}#slips[hidden]{display:none}#slips p{margin:0 0 12px!important;font:500 14px/1.45 var(--mono)!important;color:var(--dim)!important;max-width:none!important}#slips ul{list-style:none;margin:0 0 14px;padding:0;display:grid;gap:8px}#slips li{display:flex;align-items:center;gap:6px;padding:2px 2px 2px 14px;border-radius:10px;background:var(--acc);color:var(--on);font:500 15px/1.35 var(--sans,inherit)}#slips li span{flex:1;overflow-wrap:anywhere;padding:8px 0}#slips li button{flex:none;width:44px;height:44px;border:0;background:none;color:inherit;display:grid;place-items:center;cursor:pointer}#slips li svg{width:16px;height:16px;stroke:currentColor;stroke-width:2.4;fill:none;stroke-linecap:round}#slips a{display:flex;align-items:center;justify-content:center;height:48px;border-radius:10px;border:1px solid var(--line);background:var(--pane2);color:var(--txt);font:500 14px var(--mono);text-decoration:none}
#bot .slip{position:absolute;right:-7px;top:14px;width:15px;height:18px;border-radius:2px;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.5);z-index:-1;transform:rotate(14deg);display:none}#bot .slip::after{content:"";position:absolute;left:3px;right:3px;top:5px;height:6px;border:solid #8b919a;border-width:1.5px 0}#bot.has .slip{display:block}`;
	const box = document.createElement('div');
	box.id = 'slips';
	box.hidden = true;
	$('#deal').after(box);
	const paper = document.createElement('u');
	paper.className = 'slip';
	$('#bot .b').prepend(paper);
	const mail = () =>
		'mailto:david.pr.developer@gmail.com?subject=' +
		encodeURIComponent(BOT.tr("Questions your agent couldn't answer", 'Preguntas que tu agente no supo contestar')) +
		'&body=' +
		encodeURIComponent(
			BOT.tr('Hi David,\n\nYour agent had no answer for ', 'Hola, David:\n\nTu agente no supo contestar a ') +
				(list.length > 1 ? BOT.tr('these', 'esto') : BOT.tr('this', 'esto')) +
				':\n\n' +
				list.map(s => '- ' + s).join('\n') +
				'\n\n',
		);
	const paint = () => {
		box.hidden = !list.length;
		$('#bot').classList.toggle('has', !!list.length);
		if (!list.length) return;
		const n = list.length;
		box.innerHTML = '<p></p><ul></ul><a></a>';
		box.children[0].textContent =
			n > 1
				? BOT.tr(`You asked ${n} things I don't know. Send them to David?`, `Me has preguntado ${n} cosas que no sé. ¿Se las mando a David?`)
				: BOT.tr("You asked one thing I don't know. Send it to David?", 'Me has preguntado una cosa que no sé. ¿Se la mando a David?');
		list.forEach((s, i) => {
			const li = box.children[1].appendChild(document.createElement('li')),
				t = li.appendChild(document.createElement('span')),
				b = li.appendChild(document.createElement('button'));
			t.textContent = s;
			b.type = 'button';
			b.setAttribute('aria-label', BOT.tr('Drop this one', 'Quitar esta'));
			b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
			b.onclick = () => {
				list.splice(i, 1);
				paint();
			};
		});
		box.children[2].textContent = BOT.tr('Allow: open the draft', 'Permitir: abrir el borrador');
		box.children[2].href = mail();
	};
	window.SLIPS = {
		add: q => {
			const s = q.trim().replace(/\s+/g, ' ');
			if (/(?:^|[^a-záéíóú])(?:you|your|yourself|tú|tu|tus|te|eres|dime|puedes|sabes)(?:[^a-záéíóú]|$)/i.test(s)) return false;
			if (s.length < 9 || s.split(' ').length < 3 || s.length > 180 || list.some(x => x.toLowerCase() === s.toLowerCase())) return false;
			list.push(s);
			if (list.length > 5) list.shift();
			paint();
			return true;
		},
		get n() {
			return list.length;
		},
		list,
		mail,
		clear: () => {
			list.length = 0;
			paint();
		},
	};
})();
{
	const s = document.head.appendChild(document.createElement('style'));
	s.textContent =
		'@media(max-height:500px) and (min-width:560px){#hello u{display:none}#session .next{flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:none;margin-right:-18px;padding-right:18px}#session .next::-webkit-scrollbar{display:none}#session .next>*{flex:0 0 auto;white-space:nowrap}}#hello u{text-decoration:none}';
}
