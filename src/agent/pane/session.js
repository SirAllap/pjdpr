import { $, $$, calm } from '../../page/dom.js';

/* ---- hands: cursor, highlights, map ---- */
export const feed = $('#log'),
	q = $('#q'),
	pane = $('#session'),
	stat = $('#stat'),
	stop = $('#stop');

export const wait = ms => new Promise(r => setTimeout(r, calm.matches ? 0 : ms));
export const dim = () => {
	$$('.lit').forEach(e => e.classList.remove('lit'));
	light([]);
};
export const light = ids => dispatchEvent(new CustomEvent('light', { detail: ids }));
