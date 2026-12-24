import { $, G } from './dom.js';

$('#rows').innerHTML = [
	['agentglass-local-review', 'Reviews pull requests on your own machine', 'Plugin'],
	['agentglass-jev-inbox-plugin', 'Puts the notifications that need you first', 'Plugin'],
	['agentglass-accounts', 'Switches between Claude accounts in one click', 'Plugin'],
	['quickshell-popups', 'Nine themed desktop popups for Hyprland', 'QML'],
	['waybar-scripts-collection', 'System monitors, from fan control to moon phases', 'Python'],
	['ccusage-gnome', 'Claude Code usage in the GNOME top bar', 'JavaScript'],
]
	.map(([n, d, l]) => `<a id="t-${n}" href="${G + n}"><strong>${n}</strong><span>${d}</span><i>${l}</i></a>`)
	.join('');
