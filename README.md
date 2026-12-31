# Forever Us · Easter & Calvin

An interactive New Year 2027 letter in English and Kiswahili. The site features a moonlit introduction, a photo gallery, a 3D envelope, three promises and a personalized reply card.

## Vercel

[Import this repository into Vercel](https://vercel.com/new/import?s=https%3A%2F%2Fgithub.com%2Fkelvinmagalaba%2FMy-love-Ester) or select it in your Vercel dashboard. Use the repository root, the Vite preset and the main branch. The deployment settings are in `vercel.json`. No environment variables or database are needed.

## Development

Use Node 22.12 or later. Run `npm ci` and `npm run dev`. Run `npm run build` to create the production site in `dist` and `npm run preview` to test it. To create a portable HTML file, run `node offline.mjs` after building.

## Personalization

- Edit the greeting, navigation and finale in `src/main.jsx`.
- Edit the bilingual letter and promises in `src/Letter.jsx` and `src/Promises.jsx`.
- The photos, music and illustrations live in `public`. The gallery, photo captions and music control are in `src/Elements.jsx`.
- Replies stay in the browser until reload or exit. Cards render on the device. WhatsApp opens only when the visitor chooses to share.

The photos and dedication are publicly accessible. Please respect the couple’s privacy and do not reuse their personal images.
