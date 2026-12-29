# Dantawow image pipeline

The script makes two WebP versions of every image in a selected folder and
uploads them to the `dantawow-images` R2 bucket:

- `albums/`: longest edge up to 2000 px
- `articles/`: longest edge up to 1200 px
- Both use WebP quality 80, stay below 600 KiB, and have metadata stripped
  (including GPS coordinates).

## Configure credentials locally

Set these variables in your local shell or an untracked `.env.local` file. Do
not add credentials to source files or use a `NEXT_PUBLIC_` prefix:

```text
R2_ACCOUNT_ID=
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_BUCKET_NAME=dantawow-images
R2_PUBLIC_BASE_URL=https://img.dantawow.com
```

## Process photos

Run a dry check first; this encodes the files but does not upload or update the
gallery:

```sh
yarn images:dantawow "/path/to/selected-photos" --dry-run
```

Upload after reviewing the output:

```sh
yarn images:dantawow "/path/to/selected-photos"
```

The script prints article Markdown links and adds uploaded album images to
`themes/dantawow/gallery.json`, which the home page reads. Captions and alt text
for the five sample photos are in `themes/dantawow/photo-copy.json`; other
uploads get a neutral caption instead of exposing their filename.

The script processes every supported image in the selected folder, including
nested folders. Use a photos-only folder: the current test folder also contains
hand-drawn room references and should not be uploaded as a photo collection.

## Upload the seasonal house illustrations

Pass the landscape artwork first and the portrait artwork second. The script
compresses and uploads them as one seasonal pair; it does not add them to
`gallery.json`:

```sh
yarn images:dantawow:hero "/path/to/house-landscape.webp" "/path/to/house-portrait.webp" --dry-run
yarn images:dantawow:hero "/path/to/house-landscape.webp" "/path/to/house-portrait.webp"
```

Each upload uses the same 2000 px longest-edge, quality-80 WebP and 600 KiB
limit. The printed `NEXT_PUBLIC_DANTAWOW_HERO_IMAGE_DESKTOP` and
`NEXT_PUBLIC_DANTAWOW_HERO_IMAGE_MOBILE` URLs and their aspect-ratio values go
in `.env.local` (or the deployment environment). The theme keeps each full
image visible with `object-fit: contain`; the preview reads the real ratios
from both source files. The mobile breakpoint selects the portrait artwork;
`themes/dantawow/house-hotspots.json` keeps independent desktop and mobile
hotspot and window-glass coordinates for seasonal adjustments. The image URLs
are public; R2 credentials remain server-side and are only used by the local
uploader.

## Preview without Notion access

For a local preview using the five `B000*.JPG` sample photos and the
`蛋挞窝小屋 v4.webp` landscape artwork, start the dev server with the folder
configured:

```sh
NEXT_PUBLIC_THEME=dantawow \
DANTAWOW_PREVIEW_PHOTO_DIR="/path/to/selected-photos" \
yarn dev
```

To preview a differently named seasonal illustration, also set
`DANTAWOW_PREVIEW_HERO_DESKTOP_IMAGE="/path/to/landscape-image"` and
`DANTAWOW_PREVIEW_HERO_MOBILE_IMAGE="/path/to/portrait-image"`.
Then open `http://localhost:3000/dantawow-preview`. This route is available only
in development and is not served in production.
