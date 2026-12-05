# Brand and assets

The brand decides who speaks: a neutral story speaks for its content, a story in the own company's brand speaks for the team, a story in a client's brand speaks for the client - and needs their permission.

## Which brand

| Story                                         | Brand                                                                          | Repository                     |
| --------------------------------------------- | ------------------------------------------------------------------------------ | ------------------------------ |
| Public material, a talk, a community training | Neutral - the starter's tokens and Inter, or own colours                       | Public, Pages allowed          |
| Point of view or bid page for a client        | The own company's brand; the client's name and logo only with their permission | Private, no Pages              |
| A story the client publishes or reuses        | The client's brand, with their assets and their sign-off                       | Private, the client's channels |
| Internal enablement                           | The own company's brand                                                        | Private or internal            |

## Where assets come from

- **The user's local repositories first.** Other story, demo or prototype repositories of the same company or client often hold the logo as SVG, the typeface files and design tokens - search them before searching the web.
- **The brand's media centre or press kit** for logos and photos, with their usage terms.
- **The brand's design system** for colours and type scales, when it is public.
- Never a drawing of a logo or a typeface lookalike: until the original arrives, the starter's neutral mark and Inter stay.

## Rights

Settle in the brief, record in the README:

- **Logos.** The own company's logo under its brand guidelines; a client's or a reference customer's logo only with their permission, typically within the bid.
- **Typefaces.** Corporate typefaces are licensed: web use and embedding in a file you send may need their own licence. Commit font files only after the user says yes; fall back to Inter or the system font.
- **Photos.** Stock photos under a licence that covers the use; press photos are usually editorial only. Name the copyright holder.
- **Quotes.** A person's quote needs their consent and the context it was given in.

## Applying a brand

1. `src/brand/brand.ts` - name, header context, home page texts, footer.
2. `src/brand/theme.css` - surfaces (`--ink-*`), the three accents of the gradient, signals, text and line colours, the glows as r, g, b, radius and font. The kit uses only these variables.
3. `src/brand/Logo.tsx` - the official logo as inline SVG, or as an image through `asset()`. Check it on the dark header and on white paper.
4. The font - a fontsource package or `@font-face` with the files in `src/brand/fonts/`; imported fonts are embedded in the export.
5. `public/icon.svg` - the favicon.

## The print theme

The PDF is printed on white. The `@media print` block at the end of `theme.css` darkens the accents and sets text to ink. After a rebrand:

- Check every accent on white - light brand colours (yellow, mint, sky blue) need a darker print variant to stay readable.
- Filled chips and active buttons keep white text in print - check the contrast.
- Run `story-check.mjs print` and look at the image before sending the PDF anywhere.

## A light theme on screen

The starter is dark on screen. For a light brand, invert the surfaces and text tokens in `theme.css`, lower the glows, and check the hero, the cards and the calculator - the gradient text and the network canvas read differently on white. Keep the print theme as it is.
