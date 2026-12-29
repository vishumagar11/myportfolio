# Vishal Magar — Engineering Portfolio

A static React and Vite portfolio. All professional content lives in `src/data/portfolioData.js`.

## Open without installing anything

Double-click `preview.html` to view the standalone static preview in Chrome. Opening `index.html` directly also redirects to this preview. After editing portfolio data or CSS, regenerate it with `node scripts/generate-preview.mjs` if Node.js is available. Use the Vite development server for the full React version.

## Run locally

Install Node.js 20.19+ or 22.12+, then run

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. For a production preview, run

```sh
npm run build
npm run preview
```

The production output is in `dist/`.

## Deploy

For Vercel, import the repository, select the Vite preset, set the build command to `npm run build` and the output directory to `dist`.

For Netlify, import the repository with build command `npm run build` and publish directory `dist`. Both hosts can deploy the static site without additional services.

## Update content

Edit `src/data/portfolioData.js` to update experience, skills, contact details and metrics. Add the verified GitHub and LinkedIn profile URLs to `github` and `linkedin`. Review repository READMEs before adding featured projects to `projects` using the following shape

```js
{ name: 'Repository name', description: 'Verified description', stack: ['Verified technology'], repository: 'https://github.com/…', demo: '' }
```

Leave `demo` empty when there is no live demo. Profile links and project cards appear automatically when populated. The resume button opens the supplied Google Drive link. Confirm its sharing permissions before publishing.
