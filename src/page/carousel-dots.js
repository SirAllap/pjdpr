{
	const m = document.querySelector('.more'),
		n = m?.children.length;
	if (n > 1) {
		const p = document.createElement('div');
		p.className = 'pips';
		p.innerHTML = '<i></i>'.repeat(n) + '<span></span>';
		p.setAttribute('aria-hidden', 'true');
		m.after(p);
		const d = [...p.querySelectorAll('i')],
			t = p.lastChild;
		let k = -1,
			q = 0;
		const f = () => {
			q = 0;
			const c = m.scrollLeft + m.clientWidth / 2,
				i =
					m.scrollLeft + m.clientWidth >= m.scrollWidth - 4
						? n - 1
						: m.scrollLeft < 4
							? 0
							: [...m.children].reduce(
									(b, e, j) =>
										Math.abs(e.offsetLeft + e.offsetWidth / 2 - c) < Math.abs(m.children[b].offsetLeft + m.children[b].offsetWidth / 2 - c) ? j : b,
									0,
								);
			if (i !== k) {
				k = i;
				d.forEach((e, j) => e.classList.toggle('on', j === i));
				t.textContent = `${i + 1} of ${n}`;
			}
		};
		m.addEventListener(
			'scroll',
			() => {
				q ||= requestAnimationFrame(f);
			},
			{ passive: true },
		);
		addEventListener('resize', f);
		f();
	}
}
