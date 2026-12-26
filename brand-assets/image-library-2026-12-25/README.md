# Spark901 image library — 2026-12-25

Site and marketing illustrations for Spark901, generated 2026-12-25 from prompts 1–22 in the
prompt list. This folder is a full copy of the Google Drive library (Spark901 Shared Drive →
`50_Marketing/Image-Library_2026-12-25`), kept in git as a second backup. The site itself only
serves the files in `apps/web/public/images/`; nothing here is deployed.

## Folders

| Folder | Holds |
|---|---|
| `01_raw-originals/` | The untouched Gemini downloads, 25 files, named `NN_<name>__raw.jpeg`. |
| `02_web-optimized/` | `.webp`, `.avif` and `.jpg` at the target size, plus smaller copies with a width suffix such as `-800`. |
| `03_png/` | Lossless PNG at the target size. |
| `04_brand-kit/social/` | Social covers, email headers and the OG share card (the share card uses the real logo). |
| `04_brand-kit/spots-transparent/` | Step spot illustrations with a transparent background. |
| `04_brand-kit/backgrounds/` | Slide backgrounds. |

Everything in `04_brand-kit/` is a crop of approved art from this library, not new artwork.

## Naming

- `NN_` is the prompt number (01–22). A letter marks extra images from one prompt (`13a`–`13c`, `17b`).
- `<name>` matches the site file `public/images/<name>.webp`.

## Other files

- `manifest.csv` — every output file with its prompt number, source download, pixel size and bytes.
- `pipeline.mjs` — the script that produced folders 02–04 from the raw downloads.
