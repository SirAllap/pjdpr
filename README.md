# serallap.com

The portfolio of David Pallarés Robaina, full-stack software engineer in Seville.

**Live:** https://serallap.com

![The first screen: David Pallarés next to his DPR logo made of particles](./public/share.jpg)

## What is in it

- **A page you can read in a minute**, in English and Spanish, light and dark, made for the phone first.
- **An agent with no language model.** It answers in both languages, shows people round the page one stop at a time, compares projects and checks a pasted job offer against the CV. It is a knowledge base, a search index and rules, and it runs in the browser: nothing you type is sent anywhere.
- **3D with three.js**: the logo as tens of thousands of particles, 2026 as a ring with one block per day, and the real 56-key split keyboard with its layers.
- **Live project covers.** Every frame of a cover is a function of time, so it can stop anywhere and pick up again.
- **A CV** in two versions, for dark and light, with real text inside.

## How it is built

Plain HTML, CSS and JavaScript modules, bundled by Vite. No framework.

| Where        | What                                                                                                                                                   |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `index.html` | All the text of the page, and what search engines and link previews read                                                                               |
| `src/styles` | One file per part of the page, imported in cascade order                                                                                               |
| `src/page`   | Covers, theme, languages, CV, menu                                                                                                                     |
| `src/mascot` | The cursor that follows the reader                                                                                                                     |
| `src/scene`  | The 3D: one canvas, one module per object                                                                                                              |
| `src/agent`  | The agent: `knowledge` (what it knows), `language` (reading what people type), `plans` and `talk` (deciding), `play` (games), `pane` (the chat itself) |
| `src/i18n`   | The Spanish text                                                                                                                                       |
| `public`     | Images, videos, the CV, icons and the service worker                                                                                                   |

It loads in three steps, so the text never waits: the page first, the 3D next, and the agent when someone reaches for it or the page goes quiet. Each step is a separate file, and they meet through a few named objects on `window`, listed in `eslint.config.js`.

## Working on it

Needs Node 22 or later.

```bash
npm install
npm run dev      # local server
npm run lint     # eslint
npm run build    # production build, in dist/
npm run preview  # serve that build
```

Cloudflare Pages builds every push to `main` with `npm run build` and serves `dist`.

## Credits

- Keycaps: [KLP Lamé](https://github.com/braindefender/KLP-Lame-Keycaps) by braindefender, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), redrawn from the original models.
- Word vectors: a small table derived from [GloVe](https://nlp.stanford.edu/projects/glove/), public domain (PDDL).
- Fonts: [Rubik](https://github.com/googlefonts/rubik), [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono), [Inter](https://github.com/rsms/inter) and [Archivo](https://github.com/Omnibus-Type/Archivo), SIL Open Font License.
- [three.js](https://threejs.org/), MIT.

## License

MIT, see [LICENSE](./LICENSE).
