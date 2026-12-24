import js from '@eslint/js';
import globals from 'globals';

// The 3D scene and the agent load after the page, so the modules that cross that line meet on window.
const shared = [
	'AIR',
	'BOT',
	'COIN',
	'COMPACT',
	'COV',
	'CVV',
	'DUCK',
	'JELLY',
	'KEYBOARD',
	'KEYCAP',
	'LAMP',
	'LANG',
	'SHOTS',
	'SLIPS',
	'THEME',
	'TILES',
	'WORDS',
	'YARN',
];

export default [
	{ ignores: ['dist'] },
	js.configs.recommended,
	{ rules: { 'no-empty': ['error', { allowEmptyCatch: true }], 'no-unused-vars': ['error', { args: 'none', caughtErrors: 'none' }] } },
	{
		files: ['src/**/*.js'],
		languageOptions: { globals: { ...globals.browser, ...Object.fromEntries(shared.map(name => [name, 'readonly'])) } },
	},
	{ files: ['*.config.js'], languageOptions: { globals: globals.node } },
	{ files: ['public/sw.js'], languageOptions: { globals: globals.serviceworker } },
];
