# Local Photos Input

Place original photographs and optional sidecar metadata JSON files in this folder on your local machine.

- Originals and metadata files here are ignored by Git and never published directly.
- Run `npm run photos` inside `website/` to generate EXIF-stripped responsive WebP derivatives into `website/public/photos/` and update `website/src/data/photos.json`.
