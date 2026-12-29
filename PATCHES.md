# Upstream patch register

Core-file changes are recorded here for upstream merges. Theme and tooling work
should remain isolated from upstream-owned implementation files.

| File                        | Reason                                                                                              | Change                                          |
| --------------------------- | --------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `pages/dantawow-preview.js` | Preview the design without a working Notion API; development-only route, returns 404 in production. | Isolated Dantawow preview entry point.          |
| `middleware.ts`             | Keep previously shared category URLs working after Notion category names change.                    | 301 redirects for the four old category routes. |
| `lib/db/SiteDataApi.js`     | Keep missing or undefined Notion data from breaking page rendering.                                 | Merge defaults safely; failed Notion fetches return empty collections instead of a synthetic post with an invalid numeric ID. |
| `pages/category/[category]/index.js` | Render category routes safely when Notion categories or posts are unavailable.             | Supply empty category and post collections to the category page. |
