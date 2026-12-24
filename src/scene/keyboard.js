import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { late } from './late.js';
import { calm, cam, css, loop, paint, slot, slots } from './stage.js';
import { state } from './state.js';

/* ---------- David's keyboard: the real 56 keys, his own Miryoku layers, vim motions on the home row ---------- */

// [row, col, x, y, angle, height, knob, legend per layer] from the real board and its Vial file
const MAP = [
	[0, 2, 257.5, 82.5, 0, 1.0, 0, ['2', null, null, null, null, 'f3']],
	[0, 3, 347.5, 75.6, 0, 1.0, 0, ['3', null, null, null, null, 'f4']],
	[0, 4, 437.5, 88.6, 0, 1.0, 0, ['4', null, null, null, null, 'f5']],
	[5, 2, 1050.5, 88.6, 0, 1.0, 0, ['7', 'home', null, null, null, 'f8']],
	[5, 3, 1140.5, 75.6, 0, 1.0, 0, ['8', 'pgup', null, null, null, 'f9']],
	[5, 4, 1230.5, 82.5, 0, 1.0, 0, ['9', 'pgdn', null, null, null, 'f10']],
	[0, 0, 78, 98.8, 0, 1.0, 0, ['esc', null, null, null, null, 'f1']],
	[0, 1, 166.5, 100.3, 0, 1.0, 0, ['1', null, null, null, null, 'f2']],
	[0, 5, 529, 104.5, 0, 1.0, 0, ['5', null, null, null, null, 'f6']],
	[5, 1, 959, 104.5, 0, 1.0, 0, ['6', 'ins', null, null, null, 'f7']],
	[5, 5, 1321.5, 100.3, 0, 1.0, 0, ['0', 'end', null, null, null, 'f11']],
	[5, 6, 1410, 98.8, 0, 1.0, 0, ['bksp', null, null, null, null, 'f12']],
	[1, 3, 347.5, 165.6, 0, 1.0, 0, ['e', null, null, null, '*', '8']],
	[1, 6, 622.5, 158.5, 0, 1.0, 0, ['vol+', null, null, null, null, null]],
	[6, 0, 865.5, 158.5, 0, 1.0, 0, ['pgup', null, null, null, null, null]],
	[6, 3, 1140.5, 165.6, 0, 1.0, 0, ['i', null, '↑|wheel', null, null, null]],
	[1, 0, 78, 188.8, 0, 1.0, 0, ['tab', null, null, null, null, null]],
	[1, 2, 257.5, 172.5, 0, 1.0, 0, ['w', null, null, null, '&', '7']],
	[1, 4, 437.5, 178.6, 0, 1.0, 0, ['r', null, null, null, '(', '9']],
	[6, 2, 1050.5, 178.6, 0, 1.0, 0, ['u', null, '↓|wheel', null, null, null]],
	[6, 4, 1230.5, 172.5, 0, 1.0, 0, ['o', null, '→|wheel', null, null, null]],
	[6, 6, 1410, 188.8, 0, 1.0, 0, ['[', null, null, null, null, null]],
	[1, 1, 166.5, 190.3, 0, 1.0, 0, ['q', null, null, null, '{', '[']],
	[1, 5, 529, 194.5, 0, 1.0, 0, ['t', null, null, null, '}', ']']],
	[6, 1, 959, 194.5, 0, 1.0, 0, ['y', null, '←|wheel', null, null, null]],
	[6, 5, 1321.5, 190.3, 0, 1.0, 0, ['p', null, null, null, null, null]],
	[2, 6, 622.5, 248.5, 0, 1.0, 0, ['vol-', null, null, null, null, null]],
	[7, 0, 865.5, 248.5, 0, 1.0, 0, ['pgdn', null, null, null, null, null]],
	[2, 2, 257.5, 262.5, 0, 1.0, 0, ['s|alt', 'alt', 'alt', 'alt', '$', '4']],
	[2, 3, 347.5, 255.6, 0, 1.0, 0, ['d|ctrl', 'ctrl', 'ctrl', 'ctrl', '%', '5']],
	[2, 4, 437.5, 268.6, 0, 1.0, 0, ['f|shift', 'shift', 'shift', 'shift', '^', '6']],
	[7, 2, 1050.5, 268.6, 0, 1.0, 0, ['j|shift', '↓', '↓|mouse', 'vol-', 'ctrl', 'ctrl']],
	[7, 3, 1140.5, 255.6, 0, 1.0, 0, ['k|ctrl', '↑', '↑|mouse', 'vol+', 'alt', 'alt']],
	[7, 4, 1230.5, 262.5, 0, 1.0, 0, ['l|alt', '→', '→|mouse', 'fx', 'gui', 'gui']],
	[2, 0, 78, 278.8, 0, 1.0, 0, ['bksp', null, null, null, null, 'prt']],
	[2, 1, 166.5, 280.3, 0, 1.0, 0, ['a|gui', 'gui', 'gui', 'gui', ':', ';']],
	[2, 5, 529, 284.5, 0, 1.0, 0, ['g', null, null, null, '+', '=']],
	[7, 1, 959, 284.5, 0, 1.0, 0, ['h', '←', '←|mouse', 'rgb', 'shift', 'shift']],
	[7, 5, 1321.5, 280.3, 0, 1.0, 0, [';|gui', null, null, null, null, 'f10']],
	[7, 6, 1410, 278.8, 0, 1.0, 0, ["'", null, null, null, null, null]],
	[3, 3, 347.5, 345.6, 0, 1.0, 0, ['c', 'copy', 'copy', null, '@', '2']],
	[3, 6, 622.5, 338.5, 0, 0.88, 1, ['mute', null, null, null, null, null]],
	[8, 0, 865.5, 338.5, 0, 0.88, 1, ['fx', null, null, null, null, null]],
	[8, 3, 1140.5, 345.6, 0, 1.0, 0, [',', null, null, 'next', null, null]],
	[3, 0, 78, 368.8, 0, 1.0, 0, ['shift', null, null, null, null, 'shift']],
	[3, 2, 257.5, 352.5, 0, 1.0, 0, ['x', 'cut', 'cut', null, '!', '1']],
	[3, 4, 437.5, 358.6, 0, 1.0, 0, ['v', 'paste', 'paste', null, '#', '3']],
	[8, 2, 1050.5, 358.6, 0, 1.0, 0, ['m', null, null, 'prev', null, null]],
	[8, 4, 1230.5, 352.5, 0, 1.0, 0, ['.', null, null, 'hue+', null, null]],
	[8, 6, 1410, 368.8, 0, 1.0, 0, ['\\', null, null, null, null, null]],
	[3, 1, 166.5, 370.3, 0, 1.0, 0, ['z', 'undo', 'undo', null, '~', '`']],
	[3, 5, 529, 374.5, 0, 1.0, 0, ['b', null, null, null, '|', '\\']],
	[8, 1, 959, 374.5, 0, 1.0, 0, ['n', null, null, 'hue-', null, null]],
	[8, 5, 1321.5, 370.3, 0, 1.0, 0, ['/', null, null, null, null, '']],
	[4, 3, 388, 474, 3, 1.0, 0, ['esc|media', null, null, null, '(', '.']],
	[4, 4, 485, 483, 10, 1.0, 0, ['space|nav', null, null, null, ')', '0']],
	[9, 2, 1003, 483, -10, 1.0, 0, ['bksp|num', 'bksp', 'right|click', 'play', null, null]],
	[9, 3, 1100, 474, -3, 1.0, 0, ['del', 'del', 'mid|click', 'mute', null, null]],
	[4, 5, 584, 492, 28, 1.45, 0, ['tab|mouse', null, null, null, '_', '-']],
	[9, 1, 904, 492, -28, 1.45, 0, ['enter|sym', 'enter', 'left|click', 'stop', null, null]],
];

/* KLP Lamé keycap profiles, measured from the STL files by braindefender (CC BY-SA 4.0) */
const LAME = {
	tall: {
		r: 'fZf3f8f_f5fke8d9cxbxbBaIZIXESyOqKxHFDeAAfogGgMgPgKf0fMeRc-b-bNaTZSXPS8OyK3HJDfAAgRg2g9g_g8gmf-fEduckb0a4Z3XuTWPILIHUDkAAh3iNiRiRiGhog5fyeTdQcdbkahX-TlPVLQHaDoAAjfj7kAkBj2jairhkf9ebdmcpbjY0UWP8LsHmDqAAlKlvl0l1ltlRkhjYhyfkerdtcoaHVkRBMlIUEEAAl8mnmsmtmhmClOkFicgIfDeBc5alWLRmNDIoEOAAlJltlzlylglAkLjLh2fuepdfcPaMWBRmNKIpEMAAjdj6j-j9jrjHiZhVf4eWdVcKa3ZSVURQM6IjEJAAh3iNiQiNh5hagsfpeUdKcKbAZvYdU_RKM-IuEfAAgRg3g9g_g3gef2e7dvcZbfaVZFXyVDRSNSI-EhAAfogIgOgPgEfpfGeRdCbxa4ZxYkXTVARSNTJGEnAAfaf4f-f_f1fdezd1chbXagZdYTXIVCRXNbJJEqAAfogIgNgPgEfpe8d9cobaakZkYaXQVbRsNrJVExAAgRg3g9g_gzgWfkefdFbta7Z6YyXkWASMOCJmE1AAh2iMiPiLhzhIgMe3dRcBbMaQZKYAWkSlOQJrE6AAjcj4j8j4jaiphjgJeacpb1a2ZxYlXUTROqJ4E8AAlEloltlslDkHi3hRfZdIcGbGZ-YxXhTvO5J9E9AAlzmcmhmgl0kxjeh2f6drb5a5ZqYYXCT4O4J3E5AAlBlmlrlqlAj9ivhLfOdJbAaAYxXbWETdOdJiExAAjaj2j6j1jRifhUf1eBb_Z3Y2XqWVU_S1N7JLEiAAh1iLiOiFhng7f5ehc4a7Y1X2WrVZUISSNeI2EXAAgQg2g9g9gsgJfUeJcrawYnXWWNU6TnSDNXIwEVAAfogHgNgOf-fcekdVbuZ6XyWwVoUZTKRrNGIkENAAfaf4f-f-ftfIePc-bZZiXdWhVaUMS_RfM-IfELAA',
		z: 'LoMTMtNLQlVwasfwkPnGoXpRpyqDqjrKr-tBuZwGLnMTMsNMQdV2atfYkRnGoYpSp0qEqkrLr-tBuawGLkMQMqNKQMVkage_j4nJoZpWp4qIqnrNr_tCuawGL0MiM9NxS2XvcJgrlOnuo3ppqFqUqwrVsGtIudwGLtMeM6NmSrXUbmf1keoCpMp_qZqkq7resOtPujwGLlMZM3NfSIW6bKfWjooepxqlq9rBrOrqsVtRuiwGLiMYM4NzS-Xpb9gCkTpHqyror-r3r1sGsqtguqwGLlMcM-O3URZBdqhelVqLr5s5tVtHsxsztLt3u3wGLtMiNDPOVIa4fYj3oZsEthudu2unt7tst1uUvGwGL0MnNIQmXJcYhMl9qhthvAv-wZwOvRutukuyvSwGLkMUMzNnT6acgBldqauiwIxUx4xzwyv2vYvUvkwGLnMXM3OwVmb_hDmQruv8xlyxzWzRyRxCwRv6v3wGLoMXM1OLVUbtiDoDtzxozM0R0z0vzuyOxLwhwMwGLnMXM1NzVZcZi3o9u5zD0o1t2R2P1TzgyKxMwiwGLkMUMyNmU7cRjQpsv10m2H3O3y3w2805zPx7w4wGL0MmNHQfYGfXl8skyy2p4D495c5X4k2S0UypxQwGLtMiNBPDW1ePlSr9yf4A5f6i7E7F6b371hzbxmwGLmMdM-NpVdc_kQrSx74j6w758i8n8D5j2t0Kx7wGLjMbM-NrUXb4jAqCwz3M7U8o9d9r9N7B3v0xyNwGLmMeNANnURcPjFqDw22y7s9F9--R958B4a1LyawGLtMjNEOmV7cnj1qwxS3G7-9Z-S-l-Q8p421bygwGL0MoNKQrXjeCktrYxg3Q8L9l-e-x-e9E5H1lyjwGLkMVM2OSUvbxiYpAvQ1l7F9Z-c-4-o9g5f1yypwGLnMYM3OYVgcXjXqNw52o779n-k-8-r9j5h10ypwGLoMYM2OCV5dPkNrDxc3O8T9v-o-9-r9g5h1zypwG',
		g: 'xg5Y8o9n939o8o5Yxi609k9L8985899L9k6z6Y5I4W4F4A4F4W5I6Z3a1N0Izuzozu0I1N3a0cyCwywPwGwPwyyC0cxwvYuLtqtitquLvYxwvZtQsSr8r3r8sStQvZterzrHq4q0q4rHrztep7q8qYqLqHqLqYq8p8',
	},
	flat: {
		r: 'fQf2f9f-fwfMeXdQb5bFaEY-XwWLS6PbLyICEGAAfggGgMgOgAfbekdccDbPaPZIX8WVTBPgL3IBEHAAgRg2g8g9gugHfMeBclbuatZlYZWsTUPuMAIHEJAAhkiHiNiNh5hNgLe7dUcfbeaWZGXVTxQEMPIREOAAjSj0j4j3jdinhagBeNdYcXbNZ-YBUZQhMkIfETAAlHlllplnlIkGiqhHfFeOdOcHa8YwU8Q7M4ItEXAAmAmbmemcl7kyjPhhfbehdjcdbSZEVORJNCIzEbAAlHlllolnlJkIiuhJfKeQdQcJa8YyU-Q8M5ItEYAAjTj0j5j4jcinhagEeRdbcYbOZ_YCUZQhMlIgETAAhkiIiNiNh4hQgUfBddckbjaZZJXYTzQFMQISEOAAgRg2g8g9gtgGfLeBckbuatZlYYWqTTPtMAIHEJAAfggGgMgOf_fbendicIbSaSZLX-WYTDPiL4IBEHAAfPf2f8f-fwfMeXdPb5bFaEY9XwWLS6PbLyICEGAAfggGgMgOgAfbekddcDbPaPZIX8WVTBPgL3IBEHAAgRg2g8g9gvgJfNeCcnbvauZmYZWsTVPvMBIIEJAAhkiHiMiNh5hMgLe7dUcfbeaVZGXVTxQEMPIREOAAjSj0j4j4jeiohbgCeNdYcXbNZ-YCUZQhMkIfETAAlHlllolnlJkHishIfGePdOcIa8YwU9Q7M4ItEXAAl_mbmemcl8kyjQhifcehdjcdbSZFVPRJNCIzEbAAlHlllolnlJkIiuhJfKeQdQcJa8YyU-Q8M5ItEYAAjSj0j4j4jeiohbgFeTdbcZbPZ_YDUaQhMlIgETAAhkiHiNiNh4hRgVfCdeckbjaaZJXZTzQFMQISEOAAgSg3g9g-gtgGfLeBckbuatZlYYWqTTPtMAIHEJAAfggGgMgOf_fbendicIbTaSZLX-WYTDPiL4IBEHAAfQf2f9f-fwfMeXdQb5bFaEY-XwWLS6PbLyICEGAA',
		z: 'OwPhP_QgU2aDe3jMnDogpjqFqFpXn6mxl-lelMlHOwPhP_QgUyZ_e2jJnGoipkqGqGpXn5myl_lelNlHOxPkQCQiUqZ0exjGnDolpmqIqIpWn6myl_lelNlHOzPnQFQmUoZvetjFnToqpqqLqKpYn6mzmAlflNlHO1PrQKQsUpZsexjInmo5p0qRqMpWn9m1mClglNlHO4PvQPQwUKZSeijAnvpDp9qYqUpYn_m3mElhlNlHO5PyQRQzT9ZHeYjIn1pOqDqdqUpZoBm5mFlhlNlHO4PwQPQyUJZKeXi7nmpBp8qYqUpZn_m3mElhlNlHO1PrQLQuUxZvexjAnco1pzqRqMpXn9m1mClglNlHOzPnQGQoU2ZYeIiym_olpnqKqKpZn7mzmAlflNlHOxPkQCQjUuZ1eyjGnHolpmqIqIpVn5myl_lelNlHOwPiQAQiU9Z-epi4m6odphqFqGpYn6myl_lelNlHOwPhP-QiUvaEe3jQnDogpjqFqFpXn6mxl-lelMlHOwPhP_QfUxZ-e2jJnGoipkqGqGpXn5myl_lelNlHOxPkQCQiUhZperjDnBokplqIqIpWn6myl_lelNlHOzPnQFQnUpZweujFnToqpqqLqKpYn6mzmAlflNlHO1PrQLQtUiZletjGnlo4p0qRqMpXn9m1mClglNlHO4PvQPQwUGZOeci-ntpDp9qYqUpYn_m3mElhlNlHO5PyQRQ0T6ZFeVjHn0pNqDqdqUpZoBm5mFlhlNlHO4PwQPQzUKZKeXi7nmpBp8qYqUpZn_m3mElhlNlHO1PsQLQuUoZlesi9nYo0pyqRqMpXn9m1mClglNlHOzPnQHQoUyZVeEiwm8okpnqKqKpZn7m0mAlflNlHOxPkQCQjUuZ2eyjHnHolpmqIqIpVn5myl_lelNlHOwPiQAQhU8Z9eoi3m6odphqFqGpZn6myl_lelNlHOwPhP_QgU2aDe3jMnDogpjqFqFpXn6mxl-lelMlH',
		g: 'nVqZqAplpeplqAqZnVqZo4n0nUnLnUn0o4qZqAn0mmmCl4mCmmn0qAplnUmClclRlcmCnUplpenLl4lRlHlRl4nLpeplnUmClclRlcmCnUplqAn0mmmCl4mCmmn0qAqZo4n0nUnLnUn0o4qZnVqZqAplpeplqAqZnV',
	},
	sad: {
		r: 'fQf0f7f-f9fvfafCeYdncIY7WTTkQnNlKXHDDnAAfggEgLgOgMf9fofKend0cXZPWiTrQuNoKbHGDpAAgRg1g7g9g7gogXf7fUegdPaBXNUPRMOBKuHRDuAAhkiGiMiOiKhvhUg4gQfceYbEYDVARwOZK-HeD0AAjSjyj4j5jyjPifiBhZgrfzc2ZkWNSwPPLfHyEAAAlHlklolplhkwjriuiJhWgbfUblXyT9QHMNIOEMAAmAmbmfmemOlQj7idhrgxfqeicOYFUYQgMmIiEXAAlHlllolnlRkZjIhpghflebdPb5YnUuQsMnIeEUAAjTj0j5j4jhivhogQfDeHdAbyagYLUZQfMiIZEUAAhkiIiNiNh5hSgXfGdvc3bzalZUXZT4QKMQITEKAAgRg2g8g9gtgGfLeAcqbzawZmYXWoTQPpL6ICEDAAfggGgMgOf_fcemdicIbTaTZKX9WUS9PbLyH-EBAAfPf2f8f-fwfMeXdPb5bFaEY9XwWLS6PbLyICEGAAfggGgMgOgAfaejdccFbPaQZGX6WRS3PVLtH0ECAAgRg2g8g9gugHfLeAcrbzavZkYVWiTJPiLwH3ECAAhkiHiMiNh6hPgNfCdqcybtahZSXSTxQDMLIOEJAAjSjzj4j4jiivhngNe_eEc7bvabYDUPQUMWIUELAAlHlllololSkYjGhlghfjebdPb6YpUgQeMfIbEQAAl_mamememTlZkHihhzg7f3ewdKYtUhQjMcIYENAAlHlklololfkwjritiGhSgXfHbMXSToP8MMIJEGAAjSjzj4j5jyjOifiAhXglfrcwZWWCSuPNLmH2EAAAhkiGiMiOiJhwhVg5gQfdeVbGYEVBR0OcLAHhD2AAgSg1g8g-g8gogUf3fSeddHZ-XJUNRKN9KrHODtAAfggEgLgOgMf9fofMend1cZZPWjTsQvNpKbHEDpAAfQf0f7f-f9fvfafCeYdncJY7WTTkQnNlKXHEDnAA',
		z: 'OwPcP0QNRNVGXOYdZ3a7cMesgZhyi7jzkbk0lDlHOwPcP1QORVVRXVY0Z9bDcSergah2i-j1kck1lDlHOxPfP4QTRsVmXaY6aQbZcdeygih8jCj4kdk2lDlHOzPiP8QVRgWBYoaCbTcVdKfTg9iOjQkBkjk4lDlHO1PnQBQbRxWPaPbwdAd7eogKhlitjkkNkqk7lElHO4PrQHQiRgWOa7eQfdglhYhziyjikIkjk1lAlFlHO5PvQMQqSRXKcMgsiWjkkdk2k6k9lAlDlFlGlHlHO4PuQMQsTSX_c-hkkRlomonHnFmgl-lmlWlNlJlHO1PrQJQqULZGd9igljm_oAoiohnxmzmFlmlTlKlHOzPnQGQnUqZMd6ikmQnvoypWpXoknXmblxlYlLlHOxPkQCQjUwZ6e0jKm4oSpUp0pxo_npmml4lblMlHOwPiQAQiU6Z5esi3m7oZpcqBqApRn0mtl8ldlMlHOwPhP-QiUvaEe3jQnDogpjqFqFpXn6mxl-lelMlHOwPhP_QgU0aCe4jKnCoepfqCqApQnymsl8lclMlHOxPkQDQjUrZ2ezjKm1oSpUp1pwo9nnmll3lalMlHOzPmQEQmUfZheliwmbn0o2pYpWoinUmalxlYlLlHO1PqQJQrUGZGeAinlrnDoEojognvmwmDlllTlKlHO4PuQMQrTOYBdDhxkSlqmonHnFmgl8lllWlNlJlHO5PvQLQoRyWlbighiHjZkVkzk5k9lAlDlFlGlHlHO4PsQIQjR0WRa-eSfigqhah3i3jokLkkk1lAlFlHO1PnQCQeRzWWaQb0dEeCesgNhriwjlkOkqk7lElHOzPiP8QXRlV6YlZ_bTcVdMfTg9iOjPkBkjk4lDlHOxPfP3QSRHVjXmZIaUbdcje1gkh9jDj5kek2lDlHOwPcP1QORXVLXTYwZ8bDcRergah2i-j1kck1lDlHOwPcP0QNRKVGXPYdZ3a8cMesgZhyi8jzkbk0lDlH',
		g: 'kdighJghgVghhJifkdnSk-jqjCi4jDjqk9nTopmWlDkdkSkdlDmWoppSm_ltlGk8lGltm_pSpenLl4lRlHlRl4nLpepSm_ltlGk8lGltm_pSopmWlDkdkSkdlDmWopnSk9jpjCi4jCjpk9nSkdifhJgggVgghJifkd',
	},
	low: {
		r: 'fZf1f7f-f_f4fne9dvcSahYdWFTeQkNfKPG3DVAAfogFgLgOgPgIf3fNd-cgaoYnWNTcQiNfKFGvDYAAgRg0g7g-hAg6gqgPe-dfboZeW-ULROOAKiHHDdAAh3iMiQiRiOiEhxhWgKeeccaEXcUoRXOCKoG_DXAAjfj6j_kAj9jtjdjCifhRe_caZmWRSqPMLcHhDrAAlKlul0l2lylfk6kTjri5iBfZb-YdUZQfMeIYEBAAl8mmmsmtmmmPlmkqjhikhYgGeKZ-VpRiNNIxESAAlJltlzlzlklHkVjYiJhBfweXc7Z_V2R2NVJAEWAAjdj6j-j9jtjMihhhgIfCd5ckbMZfVkRbNJIwETAAh3iNiQiNh5hagtfreYdVcSbDZvYXVCRHNPI5EeAAgRg3g9g_g3gef3e8dwcdbhaWZGXzVIRWNUI-EhAAfogIgOgPgEfpfGeQdBbxa5ZwYiXRVCRSNTJGEnAAfaf4f-f_f0fbewdxckbbakZhYVXIVFRZNdJKEqAAfogIgNgPgEfqe9d9cpbbalZkYaXQVbRsNrJVExAAgRg3g9g_gzgWfkefdFbua7Z5YxXjWASMOCJmE1AAh2iMiPiLhzhJgMe3dRcCbNaPZJX-WiSkOQJrE6AAjcj4j8j4jbiphkgKeYcqb1a2ZwYkXUTROpJ4E8AAlEloltlslDkHi3hSfZdIcHbGZ_YwXhTvO5J9E9AAlzmcmhmgl0kyjfh3f7drb6a5ZpYXXBT3O3J3E5AAlBlllqlqlBj-iwhMfQdIbBaAYwXaWDTdOcJhExAAjaj2j6j1jRifhVf1eBb_Z3Y3XpWUU-S0N7JLEiAAh1iLiOiFhog7f5ehc4a6Y1X1WrVYUHSRNeI2EXAAgQg2g9g9gsgJfUeJcrawYnXXWNU5TmSCNXIvEVAAfogHgNgOf-fcekdVbuZ6XyWxVpUYTJRqNFIkENAAfaf4f-f-ftfIePc-bZZiXeWhVaUMS-RfM-IfELAA',
		z: 'LoMQMlM8NhPUQ2TBWLZJcDe1hfj_mXomqqsmuawGLnMPMlM6NlPmRHTPWVZRcUe9hnkMmiosq1stuawGLkMMMiM5NtQMRuTMWTZMcIe6hlkHmbopqwsnuawGL0MfM1NQQRSgT7VLXpaedQf7iaksnBpFrAs2uiwGLtMbM0NOQYUwWYX5ZFa2dmgKihk7nMpIrCs3ugwGLlMWMyNNQlVDZOb4dfezfthjjrlnnppdrMs2uhwGLiMVMzNYRrV8aMeHhjjak4lzmanno9qRrstJunwGLlMbM7ORTYYLc8gzkknEozp8qcqjq9rmsjtmu0wGLtMhNBOsU3aVesjLnsqQr5tBtitZtCtGtguMvEwGL0MnNIQkXHcThIl3qVs6uavdv5vtu6ueucuvvSwGLkMUMzNmT2aUf9lYqWuTv9xKxvxrwtv0vYvUvkwGLnMXM3OyVocAhEmRrwv7xiywzVzQySxCwRv6v3wGLoMYM2OmVvcEiXoVtnxdzF0N0y0vzwyOxMwiwMwGLnMXM1NuVWcSizo6uzzA0m1r2P2O1TzgyKxMwiwGLkMUMyNmU7cRjQpsv10l2F3N3x3v2805zPx7w4wGL0MmNGQdYEfUl6siyx2n4B485b5W4j2R0UypxQwGLtMiNBPBW0eNlQr6ym385e6h7D7E6b371hzbxmwGLmMcM9NoVZc8kOrPx74j6t758g8m8D5j2t0Kx7wGLjMbM-NqUUb0i-p-ww3M7S8n9c9q9M7B3v0xyNwGLmMeNANnUOcNjDp_wx2z7r9D99-Q948A4a1KyawGLtMjNEOkV5cljzquxR3H7-9X-R-k-P8o411bygwGL0MoNKQqXheBksrXxg3T8K9l-c-w-c9E5H1lyjwGLkMVM1ORUtbxiYpAvP1l7F9X-b-3-n9f5e1yypwGLnMYM3OXVfcWjWqMw42o779l-j-7-q9i5h10ypwGLoMYM2OCV4dPkNrDxb3O8Q9t-n-7-q9g5h1zypwG',
		g: 'xg5Y8n9m929n8n5Yxi6z9j9L8985899L9j6y6X5I4W4F4A4F4W5I6Y3a1N0Izuzozu0I1N3a0cyCwywPwGwPwyyC0cxqvQt_tbtRtat_vRxpujsGq0qPqEqPq1sHuiqyoRm9mXmMmXm9oTqyl_jXh-hWhLhWh_jYl_',
	},
	thumb: {
		r: 'fQf0f7f-f9fvfafCeYdncIY7WTTkQnNlKXHDDnAAfggEgLgOgMf9fofKend0cXZPWiTrQuNoKbHGDpAAgRg1g7g9g7gogXf7fUegdPaBXNUPRMOBKuHRDuAAhkiGiMiOiKhvhUg4gQfceYbEYDVARwOZK-HeD0AAjSjyj4j5jyjPifiBhZgrfzc2ZkWNSwPPLfHyEAAAlHlklolplhkwjriuiJhWgbfUblXyT9QHMNIOEMAAmAmbmfmemOlQj7ichsgwfqeicOYFUYQgMmIiEXAAlHlllolnlRkZjIhrgifleedOb5YnUuQsMnIeEUAAjTj0j5j4jhiuhmgOfEeIdBbyagYMUaQgMiIZEVAAhkiIiNiNh5hSgXfEdvc3byalZVXZT4QKMQITEKAAgRg2g8g9gtgGfLeAcpb0awZlYWWoTQPpL6ICEDAAfggGgMgOf_fbeldhcIbTaUZKX9WVS9PbLyH-EBAAfPf2f8f-fwfMeXdPb5bFaEY9XwWLS6PbLyICEGAAfggGgMgOgAfbekddcDbPaPZIX8WVTBPgL3IBEHAAgRg2g8g9gvgJfNeCcnbvauZmYZWsTVPvMBIIEJAAhkiHiMiNh5hMgLe7dUcfbeaVZGXVTxQEMPIREOAAjSj0j4j4jeiohbgCeNdYcXbNZ-YCUZQhMkIfETAAlHlllolnlJkHishIfGePdOcIa8YwU9Q7M4ItEXAAl_mbmemcl8kyjQhifcehdjcdbSZFVPRJNCIzEbAAlHlllolnlJkIiuhJfKeQdQcJa8YyU-Q8M5ItEYAAjSj0j4j4jeiohbgFeTdbcZbPZ_YDUaQhMlIgETAAhkiHiNiNh4hRgVfCdeckbjaaZJXZTzQFMQISEOAAgSg3g9g-gtgGfLeBckbuatZlYYWqTTPtMAIHEJAAfggGgMgOf_fbendicIbTaSZLX-WYTDPiL4IBEHAAfQf2f9f-fwfMeXdQb5bFaEY-XwWLS6PbLyICEGAA',
		z: 'OwPcP0QNRNVGXOYdZ3a7cMesgZhyi7jzkbk0lDlHOwPcP1QORVVRXVY0Z9bDcSergah2i-j1kck1lDlHOxPfP4QTRsVmXaY6aQbZcdeygih8jCj4kdk2lDlHOzPiP8QVRgWBYoaCbTcVdKfTg9iOjQkBkjk4lDlHO1PnQBQbRxWPaPbwdAd7eogKhlitjkkNkqk7lElHO4PrQHQiRgWOa7eQfdglhXhziyjikIkjk1lAlFlHO5PvQMQqSRXKcMguiUjlkdk2k6k9lAlDlFlGlHlHO4PuQMQsTSX-c9hgkQlommnHnFmgl-lmlWlNlJlHO1PrQJQrUPZKeCimlhm-n_oiohnxmzmFlmlTlKlHOzPnQGQnUqZMd6ipmRnuoypXpXoknXmblxlYlLlHOxPkQCQjUwZ6e0jIm5oRpTp0pwo_npmml4lblMlHOwPiQAQiU8Z7eui7m6oZpdqBqBpSn1mtl8ldlMlHOwPhP-QiUvaEe3jQnDogpjqFqFpXn6mxl-lelMlHOwPhP_QfUxZ-e2jJnGoipkqGqGpXn5myl_lelNlHOxPkQCQiUhZperjDnBokplqIqIpWn6myl_lelNlHOzPnQFQnUpZweujFnToqpqqLqKpYn6mzmAlflNlHO1PrQLQtUiZletjGnlo4p0qRqMpXn9m1mClglNlHO4PvQPQwUGZOeci-ntpDp9qYqUpYn_m3mElhlNlHO5PyQRQ0T6ZFeVjHn0pNqDqdqUpZoBm5mFlhlNlHO4PwQPQzUKZKeXi7nmpBp8qYqUpZn_m3mElhlNlHO1PsQLQuUoZlesi9nYo0pyqRqMpXn9m1mClglNlHOzPnQHQoUyZVeEiwm8okpnqKqKpZn7m0mAlflNlHOxPkQCQjUuZ2eyjHnHolpmqIqIpVn5myl_lelNlHOwPiQAQhU8Z9eoi3m6odphqFqGpZn6myl_lelNlHOwPhP_QgU2aDe3jMnDogpjqFqFpXn6mxl-lelMlH',
		g: 'nVqZqAplpeplqAqZnVqZo4n0nUnLnUn0o4qZqAn0mmmCl4mCmmn0qAplnUmClclRlcmCnUplpenLl4lRlHlRl4nLpepSm_ltlGk8lGltm_pSopmWlDkdkSkdlDmWopnSk9jpjCi4jCjpk9nSkdifhJgggVgghJifkd',
	},
	wide: {
		r: 'fQf0f7f-f9fvffe6eTdncIY7WTToQlNgKXHDDnAAfigGgNgQgOf_fqfOetd4cXZOWjTrQvNuKbHGDpAAgag9hDhGhDgygdf_fbepdEZ2XJUMRJOCKrHPDuAAh8ieikimihiMh1hWguf9eUa_YFVCR2OjLFHhD2AAkRkxk2k3kskTj7jdiziAgPcxZpWZS-PbLuICEHAAnioBoFoEnznOm1mWlpkxjJfVb5YSUjQtMsIqEYAAr4sUsWsUr3q_qYp5pNoTm9jBe5auWeSNN-JXExAAwrxAxAw6v_uptfs7sQrdqknZikdjY-UXPcKSFUAAzFzWzUzFyJwuu9uItUshrjqUlqgVa8VyQXLEFqAAyaysyryTxbwMuvtqs3r8q0prmSg4bmWOQpLSFxAAxBxUxTw-wKu_tpsgrsqupxoWlognbZWEQwLNFtAAwAwUwUwBvSuOtBrpq-qFo4njlYgSbNWDQwLNFtAAvqv9v9vqu8uAsvrgqppxolnSk4gJbEV-QqLMFtAAwAwUwUwDvWuRtCrsq2p_o1nflHgQbOWCQuLSFuAAxBxTxTw_wNvCtpsLrYqepRoDlygtbkWUQ6LVFxAAybysyryNxQv7uQsjrwq4pzogmDhGb3WfRALbFuAAzGzXzUy2xqwEuHsCrKqXpOn7mDg6bpWTQ2LWFsAAwqxBw_wqvmuDsGp9pNoMm7lfjlfbaZVRQHK3FdAAr5sWsXsPreqTo3nKlsktjciBgTc4YSTpO7KEFEAAnioCoFoAngmplcj-imhmgce7deavWjSRN6JZEuAAkRkzk3k0kZjpiihNf6e-d4cpbIY6VERINFI2EdAAh9igilikiPhngvfceGdIcEa3ZmXnT_QRMdIdERAAgag_hFhFg3gTfdeXc8cDbCZ4YqW9TaP3MIIPEJAAfigIgOgPgDfgeqdlcNbWaUZMYBWWTAPjL4IFEFAAfQf2f9f-fwfMeZdSb6bDaBY-XtWLS6PdLvIEEGAA',
		z: 'OwPcP0QNRNVGW0YwaAa6cMesgZhwi8j0kbk0lDlHOwPcP1QORYVOXTYrZxa8cPeqgYh1i9jzkbk1lDlHOxPfP4QRRoVeXeY4aAbDcXevgbh4i_j1kck1lDlHO0PjP8QWSFV_X5ZRaabVcme6gmh-jEj4kek2lDlHO3PoQCQcTLW1YjZva2bxdAfLgziIjLj9khk3lDlHO7PxQMQnT1YBZjatbzcrdpfqhLiajXkFklk5lElHPBP8QaQ3UfZNbgcjdieXfAgjh6i8jvkUksk8lFlHPIQIQnRPWGbOezf9g3hhh3ifjRj5kVkpk4lBlGlHPLQPQwSdXQcfhojckklOlnlrlflWlPlMlJlIlHlHPKQPQzUSZfenjKlym-n0oUoUnqmymKltlalPlJlHPIQMQvVQa1gLkhnUohpXpxpro7ntmwmElmlUlKlHPHQKQuVpbVggkmoEpFp7qaqUpnoLnEmRlulXlLlHPGQJQsV5btgckzn8pTqGqlqbpsoTnKmVlwlXlLlHPHQKQtVXa9gWkmn_pTqHqlqcpuoTnLmVlwlYlLlHPIQNQwVFanf_kjoHpWqLqoqjpzoXnOmYlylZlLlHPKQPQyVAaUfikcoUpgqRqrqhpzodnVmdl2lblMlHPLQQQyTxZJejjuoKpdqJqoqlqDoonemkl6ldlMlHPIQMQvStXwdJignLocpiqPqdqDo0nmmpl9lelNlHPBQAQiRpWycEg4lLoDpIp9qRqDo5nomql9lelNlHO7P2QXRsWQbMgGkbnco0psqNqDpDntmrl9lelNlHO3PtQMRhWKbNgFkVnYoupnqHqCpJnvmsl9lelMlHO0PoQGRNVqaee-jlnGorpoqHqEpOnymtl9lelMlHOxPkQCQjU1Zveiiym1obpfqEqGpYn3mwl-lelMlHOwPiQAQfUpZteli3m2obpgqEqFpXn4mwl-lelMlHOwPhP_QgU5aDepjFnAoipmqEqEpXn6myl9lelMlH',
		g: 'p1pmphpfpepfphpmp1n6ngnSnMnLnMnSngn6m6mYmEl7l4l7mEmXm6mfl4lhlVlRlVlhl4mfmZlwlYlLlHlLlYlwmZmNlllMlAk8k_lMllmNljk7kjkWkSkWkjk7lkkKjhjIi7i3i7jIjikLhqhAgngZgVgZgnhBhr',
	},
};

const LAYERS = ['base', 'nav', 'mouse', 'media', 'sym', 'num'];
export const deck = { keys: [], tops: [], layer: 0, since: 0, until: 0, set() {}, cam: null };
const narrow = matchMedia('(max-width:540px)'); // one half above the other on phones, side by side elsewhere
export const bootBoard = () => {
	slot('board', 18.4, g => {
		let stack = null;
		const halves = {},
			plates = [],
			BASE = 0.12;
		const P = 90,
			CX = 355,
			CY = 300; // the drawing is 1488 wide, 90 px to a key
		const outline = [
			[22, 43],
			[208, 43],
			[218, 26],
			[303, 26],
			[308, 19],
			[388, 19],
			[396, 33],
			[476, 33],
			[485, 47],
			[572, 47],
			[579, 71],
			[689, 71],
			[689, 430],
			[599, 584],
			[330, 523],
			[313, 428],
			[22, 428],
		];
		/* a white printed case, as on his desk: 19 mm to a unit, 20 mm tall, a sunk plate, clear switches with red stems */
		const TALL = 1.05,
			white = new THREE.Color(0xf1f0ee);
		const inset = (pts, d) => {
			const n = pts.length;
			let a = 0;
			pts.forEach(([x, y], i) => {
				const [p, q] = pts[(i + 1) % n];
				a += x * q - p * y;
			});
			const s = Math.sign(a) * d;
			return pts.map((_, i) => {
				const e = k => {
						const [x, y] = pts[(i + k + n) % n],
							[p, q] = pts[(i + k + 1 + n) % n],
							l = Math.hypot(p - x, q - y),
							nx = (-(q - y) / l) * s,
							ny = ((p - x) / l) * s;
						return [x + nx, y + ny, p - x, q - y];
					},
					[x1, y1, dx1, dy1] = e(-1),
					[x2, y2, dx2, dy2] = e(0),
					D = dx1 * dy2 - dy1 * dx2;
				if (Math.abs(D) < 1e-3) return [x2, y2];
				const t = ((x2 - x1) * dy2 - (y2 - y1) * dx2) / D;
				return [x1 + dx1 * t, y1 + dy1 * t];
			});
		};
		const caseMat = new THREE.MeshStandardMaterial({ color: white, roughness: 0.78, metalness: 0, envMapIntensity: 0.32 });
		paint(() => {
			const day = document.documentElement.dataset.mode === 'light';
			caseMat.color.set(day ? 0xc9ccd2 : white);
		});
		caseMat.onBeforeCompile = s => {
			// the layers a 3D printer leaves on a wall
			s.vertexShader = s.vertexShader
				.replace('#include <common>', '#include <common>\nvarying vec3 vP;varying float vUp;')
				.replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;vUp=abs(normal.y);');
			s.fragmentShader = s.fragmentShader
				.replace('#include <common>', '#include <common>\nvarying vec3 vP;varying float vUp;')
				.replace(
					'#include <color_fragment>',
					'#include <color_fragment>\nfloat ln=vP.y*17.,fw=fwidth(ln);diffuseColor.rgb*=1.-(1.-smoothstep(.0,.42,abs(fract(ln)-.5)))*.13*(1.-smoothstep(.25,.7,fw))*(1.-smoothstep(.3,.8,vUp));',
				);
		};
		const plateMat = new THREE.MeshStandardMaterial({ roughness: 0.92, metalness: 0, envMapIntensity: 0.3 }),
			grooveMat = new THREE.MeshBasicMaterial({ color: 0x5c5b63 });
		const brush = (() => {
			const c = document.createElement('canvas');
			c.width = c.height = 256;
			const x = c.getContext('2d');
			if (x.createConicGradient) {
				const g2 = x.createConicGradient(0.6, 128, 128);
				[
					[0, 0.95],
					[0.1, 0.5],
					[0.22, 1],
					[0.36, 0.55],
					[0.5, 0.95],
					[0.6, 0.5],
					[0.72, 1],
					[0.86, 0.55],
					[1, 0.95],
				].forEach(([p, v]) => g2.addColorStop(p, `rgb(${(v * 250) | 0},${(v * 249) | 0},${(v * 246) | 0})`));
				x.fillStyle = g2;
			} else x.fillStyle = '#d8d8d6';
			x.fillRect(0, 0, 256, 256);
			x.globalAlpha = 0.12;
			for (let r = 6; r < 128; r += 3) {
				x.strokeStyle = r % 2 ? '#000' : '#fff';
				x.beginPath();
				x.arc(128, 128, r, 0, 7);
				x.stroke();
			}
			x.globalAlpha = 1;
			x.fillStyle = '#3a3a3e';
			x.fillRect(125, 6, 6, 34);
			const t = new THREE.CanvasTexture(c);
			t.colorSpace = THREE.SRGBColorSpace;
			t.anisotropy = 8;
			return t;
		})();
		const knobMat = [
				new THREE.MeshStandardMaterial({ color: 0xe2e2e4, metalness: 0.28, roughness: 0.38, envMapIntensity: 0.9 }),
				new THREE.MeshStandardMaterial({ map: brush, metalness: 0.25, roughness: 0.5, envMapIntensity: 0.4 }),
				new THREE.MeshBasicMaterial({ color: 0x222226 }),
			],
			black = new THREE.MeshStandardMaterial({ color: 0x1d1e22, roughness: 0.6, metalness: 0.1, envMapIntensity: 0.5 });

		/* the real keycaps: KLP Lamé, their profile measured every few degrees from the published models */
		const U = 19.05,
			SIT = 4.8,
			un = (s, lo, hi) => {
				const n = c => (c > 96 ? c - 71 : c > 64 ? c - 65 : c === 45 ? 62 : c === 95 ? 63 : c + 4),
					o = [];
				for (let i = 0; i < s.length; i += 2) o.push(lo + (((n(s.charCodeAt(i)) << 6) | n(s.charCodeAt(i + 1))) / 4095) * (hi - lo));
				return o;
			};
		const lame = (id, back) => {
			const NA = 25,
				NR = 20,
				N = 48,
				d = LAME[id],
				R = un(d.r, 0, 18),
				H = un(d.z, -1, 9),
				P = [],
				I = [],
				f = back ? -1 : 1;
			const at = (i, k) => {
				const h = i < NA ? i : N - i,
					a = -Math.PI / 2 + (Math.PI * h) / (NA - 1),
					s = i < NA ? 1 : -1,
					q = h * NR + k;
				return [R[q], H[q], Math.cos(a) * s, -Math.sin(a)];
			};
			const ring = fn => {
				for (let i = 0; i < N; i++) {
					const [x, y, z] = fn(i);
					P.push((x * f) / U, (y - SIT) / U, (z * f) / U);
				}
			};
			ring(() => [0, 2.2, 0]);
			ring(i => {
				const [q, , a, b] = at(i, 0);
				return [(q - 1.9) * a, 1.9, (q - 1.9) * b];
			});
			ring(i => {
				const [q, h, a, b] = at(i, 0);
				return [(q - 0.85) * a, h - 1.05, (q - 0.85) * b];
			});
			ring(i => {
				const [q, h, a, b] = at(i, 0);
				return [(q - 0.3) * a, h - 0.85, (q - 0.3) * b];
			});
			for (let k = 0; k < NR; k++)
				ring(i => {
					const [q, h, a, b] = at(i, k);
					return [q * a, h, q * b];
				});
			for (let k = 0; k < NR + 3; k++)
				for (let i = 0; i < N; i++) {
					const a = k * N + i,
						b = k * N + ((i + 1) % N),
						e = a + N,
						g2 = b + N;
					if (k) I.push(a, b, e);
					if (k < NR + 2) I.push(b, g2, e);
				}
			const G = new THREE.BufferGeometry();
			G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
			G.setIndex(I);
			G.computeVertexNormals();
			{
				const n = G.attributes.normal;
				let ny = 0,
					nx = 0,
					nz = 0;
				const o = (NR + 3) * N,
					q = (NR + 2) * N;
				for (let i = 0; i < N; i++) {
					nx += n.getX(q + i);
					ny += n.getY(q + i);
					nz += n.getZ(q + i);
				}
				const l = Math.hypot(nx, ny, nz);
				for (let i = 0; i < N; i++) n.setXYZ(o + i, nx / l, ny / l, nz / l);
				if (ny < 0) throw new Error('cap inside out');
			}
			return G;
		};
		/* the legend lies on the hollow of its key */
		const face = (id, back, turn) => {
			const G = new THREE.PlaneGeometry(12.6 / U, 12.6 / U, 8, 8);
			G.rotateX(-Math.PI / 2);
			const p = G.attributes.position,
				h = un(LAME[id].g, -1, 9);
			for (let i = 0; i < 81; i++)
				p.setY(i, (h[back ? 80 - i : turn ? (turn > 0 ? (8 - (i % 9)) * 9 + ((i / 9) | 0) : (i % 9) * 9 + 8 - ((i / 9) | 0)) : i] - SIT) / U + 0.007);
			return G;
		};
		/* the tilting kit: every row leans towards the finger that comes for it. [height, lean, light, keycap, turned round] */
		const ROW = [
				[1.32, 0.26, 0x1fff8f, 'tall'],
				[1.08, 0.2, 0x12ccff, 'flat'],
				[0.93, 0.02, 0x2f78ff, 'sad'],
				[1.0, -0.03, 0x7a45ff, 'low', 1],
				[1.04, 0.04, 0x9a3dff, 'thumb'],
			],
			CAPS = ROW.map(r => [lame(r[3], r[4]), face(r[3], r[4])]),
			WIDE = lame('wide');
		const LED = ROW.map(r => new THREE.Color(r[2]));
		const capMat = led => {
			const m = new THREE.MeshPhysicalMaterial({ roughness: 0.62, envMapIntensity: 0.36, sheen: 0.25, sheenRoughness: 0.6 });
			m.userData.led = { value: led };
			m.onBeforeCompile = s => {
				s.uniforms.uLed = m.userData.led;
				s.vertexShader = s.vertexShader
					.replace('#include <common>', '#include <common>\nvarying float vY;')
					.replace('#include <begin_vertex>', '#include <begin_vertex>\nvY=position.y;');
				s.fragmentShader = s.fragmentShader
					.replace('#include <common>', '#include <common>\nvarying float vY;uniform vec3 uLed;')
					.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=uLed*smoothstep(-.05,-.25,vY)*1.;');
			};
			m.customProgramCacheKey = () => 'lame';
			return m;
		};
		const box = (w, h, d, y) => {
				const G = new THREE.BoxGeometry(w, h, d);
				G.translate(0, y, 0);
				return G;
			},
			taper = (a, b, h, y) => {
				const G = new THREE.CylinderGeometry(a * Math.SQRT1_2, b * Math.SQRT1_2, h, 4, 1).rotateY(Math.PI / 4).toNonIndexed();
				G.computeVertexNormals();
				G.translate(0, y, 0);
				return G;
			};
		const clear = new THREE.MeshPhysicalMaterial({
			color: 0xffffff,
			transparent: true,
			opacity: 0.36,
			roughness: 0.12,
			clearcoat: 1,
			envMapIntensity: 0.9,
			depthWrite: false,
		});
		const PARTS = {
			foot: [box(0.76, 0.13, 0.76, 0.065), clear],
			dome: [taper(0.52, 0.74, 0.3, 0.28), clear],
			red: [box(0.34, 0.3, 0.34, 0.33), new THREE.MeshStandardMaterial({ color: 0xc4122b, roughness: 0.45, envMapIntensity: 0.3 })],
			post: [
				new THREE.CylinderGeometry(0.15, 0.165, 1, 20).translate(0, 0.5, 0),
				new THREE.MeshStandardMaterial({ color: 0xf4f2f0, roughness: 0.6, envMapIntensity: 0.3 }),
			],
			led: [box(0.2, 0.05, 0.12, 0.1).translate(0, 0, 0.27), new THREE.MeshBasicMaterial({ toneMapped: false })],
		};
		const M4 = new THREE.Matrix4(),
			Q4 = new THREE.Quaternion(),
			UP = new THREE.Vector3(0, 1, 0),
			P4 = new THREE.Vector3(),
			S4 = new THREE.Vector3();
		const rowOf = (r, c) => {
			const q = r % 5;
			return c === (r < 5 ? 6 : 0) && q < 3 ? 2 : q;
		};
		/* light and contact shadow under the keys, painted once */
		const floor = (side, only) => {
			const k = 1.5,
				c = document.createElement('canvas');
			c.width = 720 * k;
			c.height = 620 * k;
			const x = c.getContext('2d');
			x.scale(k, k);
			x.fillStyle = only ? '#000' : '#dfdedd';
			x.fillRect(0, 0, 720, 620);
			for (const pass of only ? [1] : [0, 1])
				for (const [r, col, x0, y, , , knob] of MAP) {
					if (r < 5 !== side > 0) continue;
					const X = side > 0 ? x0 : 1488 - x0;
					if (knob) {
						if (!pass) {
							const g2 = x.createRadialGradient(X, y, 8, X, y + 6, 62);
							g2.addColorStop(0, 'rgba(20,18,30,.55)');
							g2.addColorStop(1, 'rgba(20,18,30,0)');
							x.fillStyle = g2;
							x.fillRect(X - 70, y - 70, 140, 140);
						}
						continue;
					}
					const L = LED[rowOf(r, col)],
						rgb = [L.r, L.g, L.b].map(v => Math.round(255 * v ** (1 / 2.2))).join(','),
						g2 = pass ? x.createRadialGradient(X, y + 16, 2, X, y + 12, 66) : x.createRadialGradient(X, y, 12, X, y, 62);
					if (pass) {
						g2.addColorStop(0, `rgba(${rgb},.95)`);
						g2.addColorStop(0.35, `rgba(${rgb},.5)`);
						g2.addColorStop(1, `rgba(${rgb},0)`);
					} else {
						g2.addColorStop(0, 'rgba(30,26,48,.5)');
						g2.addColorStop(1, 'rgba(30,26,48,0)');
					}
					x.fillStyle = g2;
					x.fillRect(X - 74, y - 74, 148, 148);
				}
			const t = new THREE.CanvasTexture(c);
			t.colorSpace = THREE.SRGBColorSpace;
			t.anisotropy = 8;
			return t;
		};
		const shade = (() => {
			const c = document.createElement('canvas');
			c.width = 450;
			c.height = 400;
			const x = c.getContext('2d');
			x.shadowColor = '#000';
			x.shadowBlur = 34;
			x.shadowOffsetX = 2000;
			x.beginPath();
			outline.forEach(([a, b], i) => x[i ? 'lineTo' : 'moveTo'](45 + a / 2 - 2000, 45 + b / 2));
			x.closePath();
			x.fill();
			return new THREE.CanvasTexture(c);
		})();
		const shadeMat = new THREE.MeshBasicMaterial({ map: shade, transparent: true, depthWrite: false, color: 0x000000 });

		const tex = new Map();
		const legend = s => {
			if (tex.has(s)) return tex.get(s);
			const [a, b] = s.split('|'),
				c = document.createElement('canvas');
			c.width = c.height = 128;
			const x = c.getContext('2d');
			x.fillStyle = '#fff';
			x.textAlign = 'center';
			x.textBaseline = 'middle';
			x.font = `700 ${a.length > 4 ? 32 : a.length > 2 ? 40 : a.length > 1 ? 46 : 70}px "JetBrains Mono",monospace`;
			if (/^[fj]\|/.test(s)) x.font = '700 54px "JetBrains Mono",monospace';
			x.fillText(a, 64, b ? (/^[fj]\|/.test(s) ? 33 : 48) : 67);
			if (b) {
				x.globalAlpha = b.length > 1 ? 0.78 : 1;
				x.font = `600 ${b.length > 4 ? 25 : b.length > 1 ? 28 : 46}px "JetBrains Mono",monospace`;
				x.fillText(b, 64, 102);
			}
			const t = new THREE.CanvasTexture(c);
			t.anisotropy = 8;
			tex.set(s, t);
			return t;
		};

		/* tones: 0 plain, 1 active, 2 the home row under h j k l, 3 not on this layer */
		const HJKL = k => k.r === 7 && k.c > 0 && k.c < 5,
			HOME = k => (k.r === 2 && k.c > 0 && k.c < 5) || (k.r === 7 && k.c > 1 && k.c < 6),
			THUMB = k => k.r === 4 || k.r === 9;
		const toneOf = (k, l) => {
			if (!l) return HJKL(k) ? 2 : HOME(k) || THUMB(k) ? 1 : 0;
			if (k.hold === l) return 2;
			const v = k.map[l];
			if (!v) return 3;
			if (/^(gui|alt|ctrl|shift)$/.test(v)) return 0;
			return (l < 4 ? HJKL(k) : k.r === 2 && k.c > 0 && k.c < 6) ? 2 : 1;
		};

		const BUMP = new THREE.SphereGeometry(0.024, 10, 8);
		/* stem and post travel with the key */
		const travel = k => {
			const y = k.k.position.y - k.hop;
			if (Math.abs(y - k.y9) < 0.0008) return;
			k.y9 = y;
			const d = y - k.h;
			Q4.setFromAxisAngle(UP, k.ry);
			k.inst.red.setMatrixAt(k.ix, M4.compose(P4.set(k.hx, BASE + d, k.hz), Q4, S4.set(1, 1, 1)));
			k.inst.post.setMatrixAt(k.ix, M4.compose(P4.set(k.hx, BASE + 0.46 + d, k.hz), Q4, S4.set(1, Math.max(0.05, k.h - 0.2 - BASE - 0.46), 1)));
			k.inst.red.instanceMatrix.needsUpdate = k.inst.post.instanceMatrix.needsUpdate = true;
		};
		for (const side of [1, -1]) {
			const half = new THREE.Group(),
				mx = x => (side * (x - CX)) / P,
				Z = y => (y - CY) / P;
			halves[side] = half;
			g.add(half);
			const flat = d =>
				loop(
					THREE.Shape,
					inset(outline, d).map(([x, y]) => [mx(x), -Z(y)]),
				);
			const body = new THREE.ExtrudeGeometry(flat(3), {
				depth: TALL - 0.14,
				bevelEnabled: true,
				bevelSize: 0.07,
				bevelThickness: 0.07,
				bevelSegments: 4,
			});
			body.rotateX(-Math.PI / 2);
			body.translate(0, 0.1 - TALL + 0.07, 0);
			const groove = new THREE.ShapeGeometry(flat(12));
			groove.rotateX(-Math.PI / 2);
			groove.translate(0, 0.103, 0);
			const plate = new THREE.ExtrudeGeometry(flat(17), { depth: 0.04, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 });
			plate.rotateX(-Math.PI / 2);
			plate.translate(0, 0.08, 0);
			{
				const p = plate.attributes.position,
					u = plate.attributes.uv;
				for (let i = 0; i < p.count; i++) u.setXY(i, (side * p.getX(i) * P + CX) / 720, 1 - (p.getZ(i) * P + CY) / 620);
			}
			const pm = plateMat.clone();
			pm.map = floor(side);
			pm.emissive = new THREE.Color(0xffffff);
			pm.emissiveMap = floor(side, true);
			plates.push(pm);
			const sh = new THREE.Mesh(new THREE.PlaneGeometry(900 / P, 800 / P), shadeMat);
			sh.rotation.x = -Math.PI / 2;
			sh.scale.x = side;
			sh.position.set(mx(360), 0.1 - TALL - 0.02, Z(310) + 0.22);
			sh.renderOrder = -1;
			half.add(sh, new THREE.Mesh(body, caseMat), new THREE.Mesh(groove, grooveMat), new THREE.Mesh(plate, pm));
			const mine = MAP.filter(m => m[0] < 5 === side > 0 && !m[6]).length,
				inst = {};
			let ix = 0;
			for (const n in PARTS) {
				inst[n] = new THREE.InstancedMesh(PARTS[n][0], PARTS[n][1], mine);
				inst[n].frustumCulled = false;
				half.add(inst[n]);
			}
			inst.foot.renderOrder = 1;
			inst.dome.renderOrder = 2;
			for (const [r, c, x0, y, a, tall, knob, map] of MAP) {
				if (r < 5 !== side > 0) continue;
				const x = side > 0 ? x0 : 1488 - x0;
				if (knob) {
					const k = new THREE.Group();
					k.position.set(mx(x - 2), 0.68, Z(y + 2));
					const base = new THREE.Mesh(box(0.72, 0.06, 0.72, 0), black),
						neck = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.3, 24), black);
					base.position.set(mx(x - 2), 0.15, Z(y + 2));
					neck.position.set(mx(x - 2), 0.27, Z(y + 2));
					k.add(new THREE.Mesh(new THREE.CylinderGeometry(0.385, 0.395, 0.62, 64), knobMat));
					const lip = new THREE.Mesh(new THREE.TorusGeometry(0.378, 0.014, 8, 64), knobMat[0]);
					lip.rotation.x = Math.PI / 2;
					lip.position.y = 0.31;
					k.add(lip);
					half.add(k, base, neck);
					deck['knob' + side] = k;
					continue;
				}
				const R = rowOf(r, c),
					[h, lean] = ROW[R],
					fg = tall > 1.2 ? face('wide', 0, side) : CAPS[R][1],
					cg = tall > 1.2 ? WIDE : CAPS[R][0],
					k = new THREE.Group(),
					tip = new THREE.Group(),
					ry = (-(side > 0 ? a : -a) * side * Math.PI) / 180,
					wide = tall > 1.2;
				k.position.set(mx(x), h, Z(y));
				k.rotation.y = ry;
				k.add(tip);
				tip.rotation.x = lean;
				const mat = capMat(LED[R]),
					m = new THREE.Mesh(cg, mat);
				if (wide) m.rotation.y = (side * -Math.PI) / 2;
				const lm = new THREE.MeshBasicMaterial({
						transparent: true,
						depthWrite: false,
						toneMapped: false,
						polygonOffset: true,
						polygonOffsetFactor: -1,
					}),
					l = new THREE.Mesh(fg, lm);
				tip.add(m, l);
				half.add(k);
				if ((r === 2 && c === 4) || (r === 7 && c === 2))
					for (const q of [-0.064, 0, 0.064]) {
						const d = new THREE.Mesh(BUMP, mat);
						d.position.set(q, 0.004, 0);
						tip.add(d);
					}
				const e = {
					r,
					c,
					map,
					k,
					tip,
					mat,
					lm,
					l,
					R,
					h,
					lean,
					ry,
					ix,
					inst,
					y9: 9,
					v: 0,
					flip: 1,
					wait: 0,
					shown: 0,
					tone: 0,
					seat: 0,
					hold: THUMB({ r }) && map[0].includes('|') ? LAYERS.indexOf(map[0].split('|')[1]) : 0,
					half,
					hx: mx(x),
					hz: Z(y),
				};
				Q4.setFromAxisAngle(UP, ry);
				for (const n of ['foot', 'dome', 'led']) {
					inst[n].setMatrixAt(ix, M4.compose(P4.set(e.hx, BASE, e.hz), Q4, S4.set(1, 1, 1)));
				}
				{
					const L = LED[R];
					inst.led.setColorAt(ix, new THREE.Color().copy(L).multiplyScalar(2.4));
					const tc = new THREE.Color(1, 1, 1).lerp(L, 0.92);
					inst.foot.setColorAt(ix, tc);
					inst.dome.setColorAt(ix, tc);
				}
				ix++;
				m.userData.key = e;
				deck.keys.push(e);
				deck.tops.push(m);
			}
		}
		const dress = (k, l) => {
			k.shown = l;
			const v = l ? k.map[l] || k.map[0] : k.map[0];
			k.tone = toneOf(k, l);
			k.l.visible = !!v;
			if (v) {
				k.lm.map = legend(l && k.hold === l ? k.map[0].split('|')[0] + '|hold' : !l && HJKL(k) ? k.map[0].split('|')[0] + '|' + '←↓↑→'[k.c - 1] : v);
				k.lm.needsUpdate = true;
			}
		};
		const goalC = new THREE.Color(),
			GREY = new THREE.Color(0x8d8d96),
			INK = new THREE.Color(0x17181c);
		const tint = (k, f) => {
			goalC.copy(white);
			if (k.tone === 1) goalC.lerp(LED[k.R], 0.3);
			else if (k.tone === 2) goalC.lerp(LED[k.R], 0.8);
			else if (k.tone === 3) goalC.lerp(GREY, 0.55);
			k.mat.color.lerp(goalC, f);
			k.lm.color.copy(INK);
			k.lm.opacity += ((k.tone === 3 ? 0.3 : 0.92) - k.lm.opacity) * f;
			k.mat.emissive.copy(LED[k.R]);
		};
		paint(() => {
			const day = css('--bg').r > 0.5;
			shadeMat.opacity = day ? 0.3 : 0.6;
			plates.forEach(p => {
				p.emissiveIntensity = day ? 0.4 : 1.15;
				p.color.setScalar(day ? 1 : 0.62);
			});
		});
		for (const k of deck.keys) {
			dress(k, 0);
			tint(k, 1);
		}

		/* a layer change runs out from the thumb that holds it */
		deck.set = (l, user) => {
			if (user) deck.until = state.now + 9;
			if (l === deck.layer) return;
			const from = deck.keys.find(k => k.hold === (l || deck.layer));
			deck.layer = l;
			deck.since = state.now;
			step = 0;
			next = state.now + 1.1;
			for (const k of deck.keys) {
				const same = (!k.map[l] && !k.map[k.shown] && l && k.shown) || (k.map[k.shown] === k.map[l] && toneOf(k, l) === k.tone);
				if (same) {
					k.shown = l;
					continue;
				}
				k.to = l;
				k.flip = 0;
				k.wait =
					Math.hypot(k.half.position.x + k.hx - from.half.position.x - from.hx, k.half.position.z + k.hz - from.half.position.z - from.hz) * 0.05;
				if (calm.matches) {
					dress(k, l);
					k.flip = 1;
					k.seat = k.tone === 3 ? -0.1 : 0;
					tint(k, 1);
				}
			}
			dispatchEvent(new CustomEvent('layer', { detail: l }));
			if (calm.matches) late.draw();
		};

		/* what it plays on each layer when nobody is typing */
		const PLAY = [
			['h', 'j', 'k', 'l', 'j', 'j', 'k', 'l'],
			['←', '↓', '↑', '→', '↓', '↓', '↑', '→'],
			['←', '↓', '↑', '→', 'left'],
			['vol-', 'vol+', 'vol+', 'next', 'play'],
			['{', '(', ')', '}', '$', '&'],
			['4', '2', '7', '0', '='],
		];
		let step = 0,
			next = 2;
		/* no Bluetooth: a USB-C cable joins the halves, with a magnetic tip on each inner side */
		const tipMat = new THREE.MeshStandardMaterial({ color: 0x3d3145, metalness: 0.6, roughness: 0.42, envMapIntensity: 0.7 }),
			silver = new THREE.MeshStandardMaterial({ color: 0xd2d2d6, metalness: 0.9, roughness: 0.25, envMapIntensity: 0.8 }),
			rubber = new THREE.MeshStandardMaterial({ color: 0x2a2b31, roughness: 0.5, envMapIntensity: 0.7 });
		const ends = {};
		let cord = null;
		for (const side of [1, -1]) {
			const e = new THREE.Group(),
				add = (g2, m, z) => {
					const q = new THREE.Mesh(g2, m);
					q.position.z = z;
					e.add(q);
				};
			add(new RoundedBoxGeometry(0.4, 0.5, 0.98, 4, 0.09), tipMat, 0);
			add(new RoundedBoxGeometry(0.41, 0.51, 0.04, 2, 0.02), silver, -0.49);
			add(new RoundedBoxGeometry(0.41, 0.51, 0.04, 2, 0.02), silver, 0.49);
			add(new RoundedBoxGeometry(0.38, 0.46, 0.66, 4, 0.1), rubber, -0.86);
			add(new THREE.CylinderGeometry(0.085, 0.12, 0.26, 20).rotateX(Math.PI / 2), rubber, -1.3);
			const lamp = new THREE.Mesh(new THREE.CircleGeometry(0.035, 16), new THREE.MeshBasicMaterial({ color: 0xe8f1ff, toneMapped: false }));
			lamp.rotation.x = -Math.PI / 2;
			lamp.position.set(0, 0.253, 0.34);
			e.add(lamp);
			halves[side].add(e);
			ends[side] = e;
		}
		const wire = () => {
			const A = [],
				B = [],
				pt = (side, x, y, z) => new THREE.Vector3(x, y, z).applyMatrix4(ends[side].matrix).applyMatrix4(halves[side].matrix);
			for (const s of [1, -1]) {
				const e = ends[s];
				e.position.set(s * (3.71 + 0.2), -0.42, stack ? s * 0.1 - 0.3 : -0.1);
				e.rotation.y = stack && s > 0 ? Math.PI : 0;
				e.updateMatrix();
				halves[s].updateMatrix();
			}
			for (const z of [-1.3, -1.7]) {
				A.push(pt(1, 0, 0, z));
				B.unshift(pt(-1, 0, 0, z));
			}
			const mid = stack
				? [
						[4.25, -0.72, -0.5],
						[3.6, -0.86, 0.75],
						[1.2, -0.9, 1.5],
						[-2.2, -0.9, 1.45],
						[-4.05, -0.8, 1.0],
					]
				: [
						[-1.0, -0.62, -2.75],
						[-0.42, -0.82, -3.5],
						[0.38, -0.86, -3.62],
						[0.98, -0.66, -2.9],
					];
			const G = new THREE.TubeGeometry(
				new THREE.CatmullRomCurve3([...A, ...mid.map(p => new THREE.Vector3(...p)), ...B], false, 'centripetal'),
				96,
				0.075,
				12,
			);
			if (cord) {
				cord.geometry.dispose();
				cord.geometry = G;
			} else {
				cord = new THREE.Mesh(G, rubber);
				g.add(cord);
			}
		};
		const place = () => {
			stack = narrow.matches;
			slots.board.width = stack ? 9.7 : 18.9;
			for (const side of [1, -1]) {
				const h = halves[side];
				if (stack) {
					h.position.set(side * -0.1 - 0.1, 0, side * -3.55);
					h.rotation.set(0, side * -0.05, 0);
				} else {
					h.position.set(side * -4.78, 0, 0);
					h.rotation.set(0, side * -0.13, side * -0.07);
				}
			}
			wire();
		};
		deck.place = place;
		/* where a key is on the screen: the mascot stands on it */
		const v3 = new THREE.Vector3(),
			px = (k, x, y, z) => {
				v3.set(x, y, z).applyMatrix4(k.tip.matrixWorld).project(cam);
				return [((v3.x + 1) / 2) * innerWidth, ((1 - v3.y) / 2) * innerHeight];
			};
		window.KEYBOARD = {
			ready: () => slots.board.outer.visible && !slots.board.wait,
			layer: () => deck.layer,
			hold: () => deck.keys.find(k => k.hold && k.hold === deck.layer),
			key: n => deck.keys.find(k => k.map[0].split('|')[0] === n),
			hit: k => {
				k.v = 1.3;
				state.lastKey = state.now;
			},
			at: k => {
				const [x, y] = px(k, 0, 0.02, 0.1),
					[a] = px(k, -0.45, 0, 0),
					[b] = px(k, 0.45, 0, 0);
				return { x, y, w: b - a };
			},
			turn: 0,
			own: 0,
			next: () => {
				if (deck.layer) return;
				KEYBOARD.turn = (KEYBOARD.turn % 5) + 1;
				deck.set(KEYBOARD.turn);
				KEYBOARD.own = KEYBOARD.turn;
			},
			back: () => {
				if (deck.layer && deck.layer === KEYBOARD.own) deck.set(0);
				KEYBOARD.own = 0;
			},
			busy: 0,
		};
		return (t, dt, m) => {
			g.rotation.set((stack ? 1 : 0.86) + m.y * 0.08, m.x * 0.16, 0);
			g.position.y = (stack ? 0.1 : 0.2) + Math.sin(t * 0.8) * 0.06;
			if (!calm.matches && t - state.lastKey > 3) {
				if (!(KEYBOARD.busy && !deck.layer) && t > next && step < PLAY[deck.layer].length) {
					hit(PLAY[deck.layer][step++], true);
					next = t + 0.3 + Math.random() * 0.14;
				}
				if (!(KEYBOARD.busy && !deck.layer) && step >= PLAY[deck.layer].length && t > next + 0.9 && t > deck.until)
					deck.set((deck.layer + 1) % LAYERS.length);
			}
			const f = 1 - Math.pow(0.0008, dt);
			for (const k of deck.keys) {
				if (k.flip < 1) {
					if (k.wait > 0) k.wait -= dt;
					else {
						const was = k.flip;
						k.flip = Math.min(1, k.flip + dt * 2.5);
						if (was < 0.5 && k.flip >= 0.5) {
							dress(k, k.to);
						}
					}
				}
				const e = k.flip < 0.5 ? 2 * k.flip * k.flip : 1 - (-2 * k.flip + 2) ** 2 / 2;
				k.tip.rotation.x = k.lean + e * Math.PI * 2;
				tint(k, f);
				k.v *= Math.pow(0.004, dt);
				const held = deck.layer && k.hold === deck.layer ? 1 : 0;
				k.seat += ((k.tone === 3 ? -0.1 : 0) - held * 0.15 - k.seat) * f;
				k.hop = Math.sin(Math.PI * e) * 0.75;
				k.k.position.y = k.h + k.seat - Math.min(k.v, 1) * 0.16 + k.hop;
				travel(k);
				k.mat.emissiveIntensity = Math.max(k.v * 0.8, held * 0.45, k.tone === 2 ? 0.12 : 0);
			}
			const spin = Math.min(1, ...[1]) * dt * 0.4;
			deck.knob1.rotation.y += spin;
			deck['knob-1'].rotation.y -= spin;
		};
	});
	deck.place();
	narrow.addEventListener('change', () => {
		deck.place();
		if (calm.matches) late.draw();
	});
};

const names = {
	' ': 'space',
	escape: 'esc',
	control: 'ctrl',
	meta: 'gui',
	backspace: 'bksp',
	delete: 'del',
	arrowleft: '←',
	arrowdown: '↓',
	arrowup: '↑',
	arrowright: '→',
	pagedown: 'pgdn',
	pageup: 'pgup',
};
function hit(k, exact) {
	const n = names[k] || k,
		at = l => deck.keys.filter(e => (e.map[l] || '').split('|')[0] === n);
	let on = at(deck.layer);
	if (!on.length && !exact) on = at(0);
	if (deck.layer === 2 && exact && /[←↓↑→]/.test(n)) on = on.filter(e => e.r === 7);
	on.forEach(e => {
		e.v = 1.3;
	});
}
addEventListener('keydown', e => {
	state.lastKey = state.now;
	hit(e.key.toLowerCase());
	deck.layer || dispatchEvent(new CustomEvent('kbkey', { detail: names[e.key.toLowerCase()] || e.key.toLowerCase() }));
	if (calm.matches) late.draw();
});
document.getElementById('layers').onclick = e => {
	const b = e.target.closest('button');
	if (b) deck.set(+b.dataset.l, true);
};
addEventListener('set-layer', e => deck.set(e.detail, true));
