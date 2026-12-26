# Photos Relinker download page

Route: `/products/photos-relinker`. Linked from the second card on the products overview
(`PhotosRelinkerSection`, exported from `page.tsx`; text only until `screenshot` is set in
`config.ts`) and nowhere else. Still `noindex, nofollow`, and absent from the nav,
`app/sitemap.ts` and `llms.txt`.

Short on purpose: what goes wrong, what the app does about it, the download, and the three steps.

| File | What it holds |
|---|---|
| `page.tsx` | Hero with the download, then the steps. |
| `config.ts` | The installer path, and the screenshot slot. |
| `content.ts` | The order of the steps. |

Shared with the Tape Player page: `../DownloadButtons.tsx`, `../DownloadLink.tsx` (counted as
`download_click` with `product` and `platform` in Vercel Web Analytics), `../downloadPage.module.css`.

The copy is in `messages/{en,de}.ts` under `Products.photosRelinker`, from your description and
the app's README (macOS 14, from its `Package.swift`).

## Before the link goes out

- **Add the installer** to `public/download/PhotosRelinker.dmg` — `scripts/make-app.sh` in the
  app's repo builds the `.app`. Until it is there, the button leads to a 404.
- **Sign and notarise.** `make-app.sh` signs ad hoc, which Gatekeeper blocks on a downloaded app.
- **A screenshot**, if you want one: put it in `public/img/photos-relinker/` and set
  `screenshot` in `config.ts`. It then sits beside the steps; without one, the steps take the
  full width, so nothing is left empty.

## Windows

Not offered, and not portable: the app repairs Photos libraries, which only exist on macOS.

## The email-gated download

Earlier the plan was a download link sent by email. This page follows SpeedSwitch instead — a
direct download — as asked. Nothing of the email flow was built.
