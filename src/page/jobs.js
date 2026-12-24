import { $, calm } from './dom.js';

export const JOBS = [
	[
		'trigo',
		'Sep 2024',
		'Dec 2025',
		'1 yr 4 mo',
		'TRIGO Aerospace, Defense & Rail',
		'Full-stack Developer, on site in Seville',
		'Sole developer, responsible for backend and frontend.',
		[
			'Took each requirement from the first analysis to the finished feature, and refactored the existing code.',
			'High autonomy over the whole process, in two-week sprints with daily stand-ups.',
			'Ran it on Docker, Nginx and PostgreSQL, with the APIs tested in Postman.',
		],
		'Python, Django, React, Redux, PostgreSQL, Docker, Nginx',
	],
	[
		'nextpyme',
		'Feb 2024',
		'Aug 2024',
		'7 mo',
		'Nextpyme',
		'Junior Full-stack Developer, part-time, on site in Seville',
		'Worked with the CEO to turn client needs into web solutions.',
		[
			'Developed full-stack web apps with React, Next.js, Vue, Node.js and Laravel.',
			'Integrated REST APIs, with daily cron jobs in Node to keep the data consistent.',
			'Designed responsive interfaces with Bootstrap and Tailwind CSS.',
		],
		'PHP, Laravel, Node.js, React, Next.js, Vue, MySQL',
	],
	[
		'oxygen',
		'Jul 2023',
		'Jan 2024',
		'7 mo',
		'OXYGEN Coworking',
		'Full-stack Developer, remote',
		'Full-stack web apps with a mobile-first approach.',
		[
			'Developed and tested them with React, Redux, Node.js, Express and MongoDB.',
			'Created and consumed REST APIs.',
			'Worked with Agile methodology, code reviews and pair programming.',
			'I had just finished the MERN course at OXYGEN Academy.',
		],
		'React, Redux, Node.js, Express, MongoDB, PHP, MySQL, AWS',
	],
	['self', 'Mar 2023', 'Sep 2023', '7 mo', 'Self-employed', 'Web Developer, remote', 'Websites for clients.', [], 'React, TypeScript'],
	[
		'clarity',
		'Apr 2022',
		'Mar 2023',
		'1 yr',
		'Clarity AI',
		'Talent Acquisition Associate',
		'Sourced candidates for open positions.',
		[
			'Joined as Junior Sourcer and became Talent Acquisition Associate in October 2022.',
			'Kept the candidate database, screened applicants and held initial interviews.',
		],
		'',
	],
	[
		'reboot',
		'Oct 2021',
		'May 2022',
		'8 mo',
		'Reboot Academy',
		'Full-stack bootcamp, part-time',
		'Full-stack web development, working in teams.',
		[
			'Built responsive web apps with Vue, Node.js, Express and MongoDB.',
			'Developed APIs, tested them with Postman and deployed on Heroku and Netlify.',
			'Practised UX/UI with Miro and Figma.',
		],
		'Vue, Node.js, Express, MongoDB',
	],
];
$('#jobs').innerHTML = JOBS.map(
	([id, a, b, len, co, role, line, did, st, made]) =>
		`<li class="g" id="j-${id}"><p class="when"><span>${a} to ${b}</span><span>${len}</span></p><div class="who"><h3>${co}</h3><p>${role}</p></div><div class="did">${line ? `<strong>${line}</strong>` : ''}${
			did.length
				? `<ul>${did
						.filter(x => !/^(Created and consumed|Used Docker|Designed responsive|Practised)/.test(x))
						.map(x => `<li>${x}</li>`)
						.join('')}</ul>`
				: ''
		}${
			st
				? `<p class="k">${st
						.split(', ')
						.map(x => `<span>${x}</span>`)
						.join('')}</p>`
				: ''
		}${made ? `<p class="made">Built then: ${made.map(([n, i]) => `<a href="#a-${i}">${n}</a>`).join(', ')}</p>` : ''}</div></li>`,
).join('');
$('#older').onclick = () => {
	$('#jobs').classList.remove('fold');
	$('#j-oxygen').scrollIntoView({ block: 'start', behavior: calm.matches ? 'auto' : 'smooth' });
};
