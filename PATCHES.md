# Upstream patch register

Core-file changes are recorded here for upstream merges. Theme and tooling work
should remain isolated from upstream-owned implementation files.

| File                        | Reason                                                                                              | Change                                          |
| --------------------------- | --------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `pages/dantawow-preview.js` | Preview the design without a working Notion API; development-only route, returns 404 in production. | Isolated Dantawow preview entry point.          |
| `middleware.ts`             | Keep previously shared category URLs working after Notion category names change.                    | 301 redirects for the four old category routes. |
| `lib/db/SiteDataApi.js`     | Preserve successful Notion data behavior while keeping failed fetches render-safe.                   | Restore production handling for successful and cached data; retain empty-collection fallback for failed fetches. |
| `pages/category/[category]/index.js` | Render category routes safely when Notion categories or posts are unavailable.             | Supply empty category and post collections to the category page. |
