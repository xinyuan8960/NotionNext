# Upstream patch register

Core-file changes are recorded here for upstream merges. Theme and tooling work
should remain isolated from upstream-owned implementation files.

| File                        | Reason                                                                                              | Change                                          |
| --------------------------- | --------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `pages/dantawow-preview.js` | Preview the design without a working Notion API; development-only route, returns 404 in production. | Isolated Dantawow preview entry point.          |
| `middleware.ts`             | Keep previously shared category URLs working after Notion category names change.                    | 301 redirects for three renamed categories. `学习分享` stays a live category (technical posts) and must not be redirected. |
| `lib/db/SiteDataApi.js`     | Preserve successful Notion data behavior while keeping failed fetches render-safe.                   | Restore production handling for successful and cached data; retain empty-collection fallback for failed fetches. |
| `pages/category/[category]/index.js` | Render category routes safely when Notion categories or posts are unavailable.             | Supply empty category and post collections to the category page. |
| `pages/api/dantawow-preview-hero.js` | Serve local house artwork to the development preview; returns 404 outside development.       | Isolated DantaWow preview image endpoint. |
| `package.json`, `yarn.lock` | Run the local image pipeline and upload its output to R2.                                            | Add `images:dantawow` and `images:dantawow:hero` scripts, `@aws-sdk/client-s3`, and `@next/env`. |
| `.env.example`              | Document DantaWow theme and local R2 upload variables.                                              | Commented examples only; no values. |
| `docs/developer/README.md`, `docs/developer/index.md` | Make the DantaWow data map and runbook discoverable.                                 | Two links each. |
| `next.config.js`, `themes/theme.js`, `pages/_app.js`, `jest.config.js` | Theme chunks were not loaded when hydration started, so every page hit React #418/#423 and was rebuilt in the browser; the first renders after a cold start also returned empty HTML, which ISR cached. | Bundle the build-time default theme statically through the `@default-theme` alias; apply `?theme=` only after hydration (`useHydrated`); extract `getLayoutComponent` from `useLayoutByTheme`. Other themes still load dynamically. `jest.config.js` only maps the same alias for tests. |
| `pages/index.js` | Let the DantaWow photo wall be edited in Notion; page data can only be read while the home page is generated. | When the theme is `dantawow` and Notion Config has `DANTAWOW_GALLERY`, fetch that page and pass `galleryPhotos`; otherwise the theme falls back to `gallery.json`. Parsing lives in `themes/dantawow/galleryData.js`. |
