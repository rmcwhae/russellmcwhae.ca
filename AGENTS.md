# Agent notes

## Checks

Changes should pass ESLint (`pnpm lint`) and TypeScript (`pnpm exec tsc --noEmit`).

## Typography

Visible copy uses curly quotes and apostrophes. That includes page text, Markdown prose, captions, alt text, button labels, and similar strings readers see.

- Apostrophes and elisions: `’` (U+2019), including contractions (`Don’t`) and clipped words (`’em`)
- Quoted phrases: `“` and `”` (U+201C and U+201D)

Straight `'` and `"` stay in code, markup, URLs, and fenced or commented commands.

## Markdown

Journal posts and `+page.md` routes are compiled by mdsvex 1.x, which reads its own Markdown flavour (PFM), not CommonMark. The differences that matter most:

- `_text_` is emphasis and `*text*` is strong. `**text**` nests strong inside strong.
- Emphasis inside a word needs a `|` on the side touching letters: `rather _pun_|gent`.
- End a line with `\` for a line break; trailing spaces do nothing.
- Bare URLs aren’t linked; write `<https://example.com>`.
- `{` starts a Svelte expression; write `\{` for a literal brace. `![` starts an image, so escape a `!` before a footnote: `slice\![^1]`.
- Code fences render exactly as written, with no escape processing.

Prettier formats these files with `@mdsvex/prettier-plugin` (see `.prettierrc`).
