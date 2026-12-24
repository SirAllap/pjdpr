import { L } from '../language/language.js';
import { touch } from '../pane/answer.js';
import { BOT } from '../../mascot/mascot.js';
import { $ } from '../../page/dom.js';

/* ---- he hides in the one place you can't look: the blind spot of your right eye ---- */
export const VANISH = () => {
	let d = $('#gone');
	if (!d) {
		d = document.createElement('dialog');
		d.id = 'gone';
		document.body.append(d);
	}
	d.innerHTML = `<p aria-live="polite"></p><div class="ln"><b aria-hidden="true">+</b><i aria-hidden="true"><s></s><s></s></i></div><button></button>`;
	const p = d.querySelector('p'),
		b = d.querySelector('button'),
		A = touch.matches
			? L(
					'Cover your left eye. Look at the cross with the other one, not at him. Now bring the phone closer, slowly.',
					'Tápate el ojo izquierdo. Con el otro mira la cruz, no a él. Ahora acércate el móvil, despacio.',
				)
			: L(
					'Cover your left eye. Look at the cross with the other one, not at him. Now lean in, slowly.',
					'Tápate el ojo izquierdo. Con el otro mira la cruz, no a él. Ahora acércate a la pantalla, despacio.',
				);
	p.textContent = A;
	b.textContent = L('He’s gone', 'Ha desaparecido');
	let done = 0;
	b.onclick = () => {
		if (done) {
			d.close();
			return;
		}
		done = 1;
		d.classList.add('hi');
		p.textContent = L(
			'He never moved. That is your blind spot, the one place where you can’t see him. Look straight at him.',
			'No se ha movido. Ese es tu punto ciego, el único sitio donde no puedes verle. Míralo de frente.',
		);
		b.textContent = L('Come back', 'Vuelve');
	};
	d.className = '';
	d.onclose = () => BOT.trick('wink');
	d.showModal();
};
