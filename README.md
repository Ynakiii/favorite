# My Favorite Girl ♡

WILLUBEMINE is a mobile-first, interactive relationship proposal. It opens with a ribbon-wrapped gift and a mystery collectible, then follows a Philippines–Japan postcard, a scrapbook, and a handwritten letter before asking the final question. Either answer leads to its own ending. The recipient can download a PNG keepsake, choose whether to share her answer, or replay the story.

The site uses React, TypeScript, Vite, Tailwind CSS, Motion, Lucide, and Canvas Confetti. Fonts, images, and illustrations are served locally. No backend or external service is required.

## Run locally

Use Node.js 22.12 or newer. The deployment workflow uses Node.js 24.

```sh
npm install
npm run dev
```

Open [the development site](http://127.0.0.1:5173/WILLUBEMINE/). It is available on your machine for development.

```sh
npm run lint
npm run typecheck
npm run build
npm run preview
```

The build puts the static site in `dist/`. Open [the production preview](http://127.0.0.1:4173/WILLUBEMINE/) to verify the built site before publishing.

## Personalize the gift

| Location | What it controls |
| --- | --- |
| `src/config/personalization.ts` | Copy, captions, image paths and framing, music, cards, time zones, share messages, and theme colors |
| `src/components/` | Chapters, illustrations, controls, and reusable cards |
| `src/index.css` | Mobile and desktop layouts and CSS animation |
| `public/assets/images/` | Web-ready copies of the three photographs and the collectible image |
| `public/assets/audio/` | Optional local soundtrack |
| `.github/workflows/deploy.yml` | GitHub Pages build and deployment |

To replace a photograph, export it as WebP and replace the matching file in `public/assets/images/`. If you change the filename or extension, update the configured path. Update the image’s alt text and `position` value in the same file and check that faces are visible in the scrapbook, proposal, and keepsake. The root `images/` and `audio/` directories preserve the source files locally.

Edit the letter, proposal, and response messages in `personalization.ts`. If you rename the experience, also update the initial browser title and page description in `index.html`.

### Music

When present, `public/assets/audio/favorite-girl.mp3` is detected when Vite starts or builds. The local copy was converted from the supplied AAC. It begins only after a play request or gift-opening tap. Play, pause, mute, and volume settings are available through the record player. Without a file, the site displays its music fallback and makes no audio request.

The MP3 in `public/assets/audio/` is included in the GitHub Pages build. To change the soundtrack, replace it with a copy you are authorized to publish and update the title, artist, or default volume in `personalization.ts`. Set `music.source` to `null` for silent playback. Restart Vite and rebuild after adding or removing the audio file.

## Publish on GitHub Pages

1. Create a GitHub repository named `WILLUBEMINE`. Commit the project and lockfile on `main`, then push to your repository.
2. In the repository, open **Settings → Pages**. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Open **Actions → Deploy WILLUBEMINE → Run workflow** if the first push happened before Pages was enabled. Later pushes to `main` deploy automatically.
4. Open the URL shown on the deployment run. For a project repository it is `https://YOUR-GITHUB-USERNAME.github.io/WILLUBEMINE/`.

GitHub Actions reads the current repository name when setting the Pages path. Run the workflow again after renaming the repository, then use the URL shown on the deployment run. Local development defaults to `/WILLUBEMINE/`. For a root-level site or custom domain, set `base` in `vite.config.ts` to `/`. [Vite’s GitHub Pages deployment guide](https://vite.dev/guide/static-deploy#github-pages)

## Privacy

Anyone with the GitHub Pages URL can open the site and its deployed photos. The `noindex, nofollow` metadata asks search crawlers to skip the site. It provides no access protection. The site has no analytics or tracking, and an answer stays in the current browser session unless the recipient chooses a share destination or sends the copied text herself.

## Troubleshooting

- **Blank site or missing images** — Open the full URL shown in the latest Pages deployment. If the repository was renamed, rerun the workflow to build with the new path.
- **Music is unavailable** — Confirm that the configured file is present and playable, restart the server or rebuild, then tap play.
- **Share opens a copy field** — The browser could not offer a share sheet or write to the clipboard. The text in the field can be selected and copied manually.
- **Deployment fails** — Check the workflow log for the failing step and confirm that Pages is configured to use GitHub Actions.
