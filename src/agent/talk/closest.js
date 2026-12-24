import { norm } from '../knowledge/projects.js';
import { L } from '../language/language.js';
import { vary } from '../memory.js';
import { CH, CHIT } from '../phrases/small-talk.js';
import { state } from '../state.js';

/* how sure is "sure enough": 3 beats a rule, 2 beats the search, 1 only beats having nothing to say */
const SAID =
		/^(?:joking|pleasure|later|leaving|youtoo|sentme|browsing|nottech|gotit|looksgood|patience|phones|oldtimes|tellrest|notsecret|metoo|maybe|traitor|pets|dogaww|badday|goodday|outthere|dontcare|compliment-he|jealous|test|family|fight|mistake|nohave|praisebot|askfriend|worthtry|worksmuch)$/,
	NEG = / (?:no|not|never|nunca|dont|doesnt|isnt|cant|nada|neither|tampoco|sin) /;
export const CHPLAN = id => {
	const t = CHIT.find(x => x.i === id);
	state.sofaTurn++;
	state.sofaWho = t.w;
	state.sofaAt = state.sofaTurn;
	state.sofaLast = 'ch-' + t.i;
	return {
		k: 'ch-' + t.i,
		keep: 1,
		topic: undefined,
		src: 'none',
		tell: vary('ch' + t.i, ...t.E.map((x, i) => L(x, t.S[i]))),
		next: () =>
			(t.n.length
				? t.n
				: t.w === 'bot'
					? ['do a flip||haz una voltereta', 'who is he?||¿quién es?']
					: ['who is he?||¿quién es?', 'surprise me||sorpréndeme']
			).map(x => L(...x.split('||'))),
	};
};
export const CHITS = (c, text) => {
	if (
		!state.V ||
		/\d/.test(text) ||
		c.named.some(d => !/^(?:about|luna|david)$/.test(d.id)) ||
		(c.tech.length && !/(?:movil|phone|mobile|tablet)/i.test(norm(text)))
	)
		return null;
	const n = text.trim().split(/\s+/).length;
	if (n > 13) return null;
	const z = CH.score(text);
	if (!z.c) return null;
	const t = CHIT[z.c.i],
		s = z.c.s,
		P = x =>
			' ' +
			norm(x)
				.replace(/n't\b/g, ' not')
				.replace(/[’']/g, '')
				.replace(/[^a-z0-9ñ ]/g, ' ')
				.replace(/ +/g, ' ')
				.trim() +
			' ',
		q = P(text),
		ex = P(z.c.t);
	if (s < 0.9 && z.c.sp != null && !!z.c.sp !== !!state.es) return null;
	if (n === 1 && s < 0.9 && ex.trim().split(' ').length > 1 && !/\?/.test(text)) return null;
	if (s < 0.9) {
		if (NEG.test(q) !== NEG.test(ex)) return null;
		if (/\?/.test(text) && SAID.test(t.i) && s < 0.85) return null;
		const Y = / (?:you|your|youre|tu|te|ti|contigo|eres|tienes) /,
			H = / (?:he|him|his|hes|david|le|el) /,
			Sh = / (?:she|her|shes|luna|perra|dog|ella) /;
		if (
			(Y.test(q) && !Y.test(ex) && (H.test(ex) || Sh.test(ex))) ||
			(H.test(q) && !H.test(ex) && (Y.test(ex) || Sh.test(ex))) ||
			(Sh.test(q) && !Sh.test(ex) && (Y.test(ex) || H.test(ex)))
		)
			return null;
	}
	if (t.i === 'language' && !/ (?:you|your|hablas|te|contigo|hablarte|entiendes|puedes) /.test(q)) return null;
	const lv = s >= 0.85 && s > z.k ? 3 : s >= 0.62 && s > z.k + 0.05 ? 2 : s >= 0.5 && s > z.k && s > z.d.s + 0.04 ? 1 : 0;
	if (!lv) return null;
	return { lv, s, plan: () => CHPLAN(t.i) };
};
