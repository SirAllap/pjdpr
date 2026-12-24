import { KB, TECH, by, has, norm, techOf } from '../knowledge/projects.js';
import { ALIAS } from '../knowledge/search.js';
import { L } from './language.js';

/* things he names, in the order he names them. The longest name wins. */
let NAMES;
export const find = n => {
	NAMES ||= [
		...KB.filter(d => d.id !== 'about').flatMap(d =>
			[...(ALIAS[d.id] || '').split('|'), norm(d.name).replace(/[^a-z0-9 -]/g, ''), d.id]
				.filter(w => w && !(d.id === 'self' && w === 'self') && !(d.id === 'waybar' && w.length < 6))
				.map(w => [w, d]),
		),
	].sort((a, b) => b[0].length - a[0].length);
	let s = n;
	const out = [];
	for (const [w, d] of NAMES) {
		const i = s.indexOf(' ' + w + ' ');
		if (i < 0) continue;
		s = s.slice(0, i + 1) + '~'.repeat(w.length) + s.slice(i + 1 + w.length);
		if (!out.some(o => o.d === d)) out.push({ i, d, w });
	}
	return out.sort((a, b) => a.i - b.i).map(o => o.d);
};

Object.defineProperty(by.self, 'name', { get: () => L('Self-employed', 'Autónomo') });
Object.defineProperty(by.keyboard, 'name', { get: () => L('keyboard', 'teclado') });
Object.assign(TECH, { Nginx: '', Express: 'expressjs', Redux: '' });
['Nginx', 'Express', 'Redux'].forEach(t => {
	has.add(t);
	techOf.set(t.toLowerCase(), t);
});
export const MENTION = {
	postman: ['Postman', 'trigo', 'reboot'],
	css: ['CSS', 'gmf', 'shop', 'nextpyme'],
	html: ['HTML', 'gmf', 'shop'],
	figma: ['Figma', 'reboot', 'shop'],
	miro: ['Miro', 'reboot'],
	bootstrap: ['Bootstrap', 'nextpyme'],
	heroku: ['Heroku', 'reboot'],
	netlify: ['Netlify', 'reboot'],
	axios: ['Axios', 'nextpyme'],
	gitlab: ['GitLab', 'trigo'],
	tmux: ['tmux', 'agentglass'],
	grafana: ['Grafana', 'alavera'],
	prometheus: ['Prometheus', 'alavera'],
	loki: ['Loki', 'alavera'],
};
export const NOTHIS =
	'cobol fortran perl haskell scala elixir erlang clojure julia matlab salesforce wordpress drupal magento shopify jquery sass webpack jenkins ansible selenium cypress playwright jest pytest photoshop unity unreal blender solidity blockchain spark hadoop tableau excel oracle cassandra dynamodb firebase vercel pandas numpy tensorflow pytorch nuxt remix symfony wasm grpc helm datadog sentry microservices microservicios'.split(
		' ',
	);
