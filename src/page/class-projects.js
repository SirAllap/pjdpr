import { $, G } from './dom.js';

$('#arch').innerHTML = [
	['Tu Dietista Online', 'Site with online booking, designed and built on my own', 'React', 'https://tudietistaonline-am.com/'],
	['GMF Mediación', 'Website for a mediation office, my first client', 'JavaScript', 'https://www.gmfmediacion.com/'],
]
	.map(([n, d, l, u]) => `<a href="${u}"><strong>${n}</strong><span>${d}</span><i>${l}</i></a>`)
	.join('');
{
	const li = ([n, d, ...l]) => `<li><strong>${n}</strong><p>${d}</p><p>${l.map(([t, u]) => `<a href="${u}">${t}</a>`).join('')}</p></li>`;
	$('#oxy').innerHTML = [
		[
			'Hotel Miranda',
			'One hotel, two halves: its public website in PHP and SQL, and Travl, the staff dashboard, in React, TypeScript, Node and MongoDB.',
			['Website', G + 'miranda-hotel-php'],
			['Dashboard', G + 'hotel_miranda_dashboard'],
		],
		['Oxygen Photos', 'Photo browser on the Unsplash API, to learn React and Redux Toolkit.', ['Code', G + 'app-photos']],
		['Oxygen Shop', 'A Figma design turned into a shop page with HTML, CSS and JavaScript.', ['Code', G + 'OxygenShop']],
	]
		.map(li)
		.join('');
	$('#reb').innerHTML = [
		[
			'PeekBeats',
			'Live streaming for music producers, built by three of us with Vue and Socket.IO.',
			['Code', 'https://github.com/JuanAntonioLeonOjeda/Project-3---Streaming-App'],
		],
		[
			'Frogger',
			'The classic game, as a team project in plain JavaScript.',
			['Play', 'https://sirallap.github.io/proyecto1-frogger/'],
			['Code', G + 'proyecto1-frogger'],
		],
	]
		.map(li)
		.join('');
}
