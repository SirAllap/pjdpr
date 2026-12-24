import { $, $$ } from './dom.js';

const LAY = [
	['base', 'My own version of the Miryoku layout. Hold a home row key and it becomes Super, Alt, Ctrl or Shift.'],
	['nav', 'Hold space, and h j k l are the arrows.'],
	['mouse', 'Hold tab, and h j k l move the mouse.'],
	['media', 'Hold esc for volume, tracks and lights.'],
	['sym', 'Hold enter for symbols under the left hand.'],
	['num', 'Hold backspace for numbers under the left hand.'],
];
$('#layers').innerHTML = LAY.map(([n], i) => `<button data-l="${i}" aria-pressed="${!i}">${n}</button>`).join('');
$('#cap').textContent = LAY[0][1];
addEventListener('layer', e => {
	$$('#layers button').forEach((b, i) => b.setAttribute('aria-pressed', i === e.detail));
	$('#cap').textContent = LAY[e.detail][1];
});
