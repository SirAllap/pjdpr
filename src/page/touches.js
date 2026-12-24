import { $ } from './dom.js';

$('#more3').onclick = () => {
	$('#rows').classList.remove('fold');
	$('#rows a:nth-child(4)').focus({ preventScroll: true });
};

{
	const p = $('#session'),
		q = $('#q'),
		bar = $('#bar'),
		typed = () => p.classList.toggle('typed', !!q.value.trim());
	q.addEventListener('input', typed);
	$('#ask').addEventListener('submit', () => setTimeout(typed));
	const top = () => bar.classList.toggle('on', scrollY > 8);
	addEventListener('scroll', top, { passive: true });
	top();
	addEventListener('keydown', e => {
		if (e.key === '/' && !e.ctrlKey && !e.metaKey && !/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) {
			e.preventDefault();
			$('#q').focus();
		}
	});
}

/* with the chat open, typing goes to the chat */
addEventListener(
	'keydown',
	e => {
		if (
			e.key.length === 1 &&
			e.key !== ' ' &&
			!e.ctrlKey &&
			!e.metaKey &&
			!e.altKey &&
			$('#session').classList.contains('open') &&
			matchMedia('(pointer:fine)').matches &&
			!/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)
		) {
			e.stopImmediatePropagation();
			$('#q').focus({ preventScroll: true });
		}
	},
	true,
);
