# Tape Player download page

Route: `/products/tape-player`. Linked from a tile on `/services` and from the first card on the
products overview (`TapePlayerSection`, exported from `page.tsx`). Still `noindex, nofollow`, and
absent from the nav, `app/sitemap.ts` and `llms.txt`.

| File | What it holds |
|---|---|
| `page.tsx` | Hero with the download, four feature cards, then Tape Player FX with its own download. |
| `config.ts` | The installer paths. |
| `content.ts` | The order of the feature cards. |

Shared with the Photos Relinker page: `../DownloadButtons.tsx` (one button per platform that has
a build), `../DownloadLink.tsx` (the link, counted as `download_click` with `product` and
`platform` in Vercel Web Analytics), `../downloadPage.module.css`.

The copy is in `messages/{en,de}.ts` under `Products.tapePlayer`, taken from the app's README
and, for Tape Player FX, from your own line plus what its screenshots show. The images are the
ones Digital Experiences uses, from `public/img/digital-experiences/`.

## Before the link goes out

- **Add the installers** to `public/download/`: `TapePlayer.dmg` and `TapePlayerFX.dmg`. Until
  they are there, both buttons lead to a 404. Other names or formats: change `config.ts`.
- **Notarise.** The app's README says the vendored MediaRemote adapter still carries an ad-hoc
  signature, which fails notarisation; un-notarised, Gatekeeper blocks the download on open.
- **Tape Player FX** — its source wasn't reachable from here, so its format (standalone, AU,
  VST3) and minimum macOS are unconfirmed and the page states neither.

## Windows

Not offered. Tape Player reads the now-playing state through macOS's MediaRemote and measures
the audio with a Core Audio process tap; a Windows build needs those parts rewritten (the
Windows equivalents would be the system media transport controls and WASAPI loopback). When a
build exists, a `windows` entry in `config.ts` is all the page needs.
