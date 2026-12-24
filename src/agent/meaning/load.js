import { $ } from '../../page/dom.js';

/* the word table comes when someone is about to talk, and the first answer waits for it */
{
	let on = null;
	const get = () =>
		(on ||= fetch('/data/vectors.json')
			.then(r => r.json())
			.then(
				v => {
					window.VEC = v;
					dispatchEvent(new Event('vec'));
				},
				() => {
					on = null;
				},
			));
	window.WORDS = () => (window.VEC ? null : Promise.race([get(), new Promise(ok => setTimeout(ok, 6000))]));
	$('#q').addEventListener('focus', get);
	for (const e of ['pointerdown', 'pointerenter']) $('#session').addEventListener(e, get);
}
