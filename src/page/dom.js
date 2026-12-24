export const $ = (s, r = document) => r.querySelector(s),
	$$ = (s, r = document) => [...r.querySelectorAll(s)],
	G = 'https://github.com/SirAllap/';
export const calm = matchMedia('(prefers-reduced-motion: reduce)');
