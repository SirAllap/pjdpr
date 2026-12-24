import { KB, norm, techOf } from './projects.js';

/* ---- brain ---- */
export const OFFER =
	'Backend engineer. Python and Django, PostgreSQL, Redis and Docker in production. Experience with AWS and CI/CD. React and TypeScript are a plus. Kubernetes and GraphQL nice to have. You will build AI agents.';
const HEFT = ['fulla', 'rumio', 'agentglass', 'alavera'];
export const evidence = t =>
	KB.filter(d => d.type !== 'fact' && d.stack.includes(t)).sort(
		(a, b) => (b.type === 'job') - (a.type === 'job') || HEFT.indexOf(b.id) - HEFT.indexOf(a.id),
	);
export const techIn = s => {
	const n =
			' ' +
			norm(s)
				.replace(/[^a-z0-9#+./]/g, ' ')
				.replace(/[.](?=\s|$)/g, ' ') +
			' ',
		o = new Set();
	for (const [k, t] of techOf) {
		if (
			[
				'next',
				'go',
				'rest',
				'channels',
				'api',
				'apis',
				'shell',
				'container',
				'containers',
				'tests',
				'arch',
				'swift',
				'spring',
				'socket',
				'expo',
			].includes(k) &&
			!((k === 'go' && / Go[ ,.]/.test(s)) || (k === 'rest' && / rest api/.test(n)) || /^(apis?|containers?|tests|expo)$/.test(k))
		)
			continue;
		if (n.includes(' ' + k + ' ')) o.add(t);
	}
	if (/ (ai|ia|coding) (agents?|agentes?) | agentes? de ia /.test(n)) o.add('AI agents');
	return [...o];
};
