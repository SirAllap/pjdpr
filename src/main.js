import './styles/index.css';

// the page
import './page/tiles.js';
import './page/carousel-dots.js';
import './page/tools.js';
import './page/class-projects.js';
import './page/jobs.js';
import './page/keyboard-layers.js';
import './page/covers.js';
import './page/touches.js';
import './mascot/body.js';
import './mascot/mascot.js';
import './page/theme.js';
import './page/cv.js';
import './page/screens.js';
import './page/agent-loader.js';
import './page/menu.js';
import './page/language.js';

// The 3D travels on its own: the page is already readable while it loads. The agent comes later still (page/agent-loader.js).
import('./scene/index.js').catch(error => {
	console.warn('The 3D scene could not start', error);
	window.__in?.();
});

// update() so that whoever has the worker of the previous site gets this one on the first visit
if ('serviceWorker' in navigator && import.meta.env.PROD)
	addEventListener('load', () =>
		navigator.serviceWorker
			.register('/sw.js')
			.then(registration => registration.update())
			.catch(() => {}),
	);
