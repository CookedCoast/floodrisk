# Changelog

What changed, and what it means for people using or running Flood Risk & Tax Base.

## 2026-12-28: Build permissions, security headers and CSV export

| Change | What users may notice | What it means for staff |
| --- | --- | --- |
| The job that builds flood elevation tiles can no longer write to the repository. A second job commits only the tiles and the town list | Nothing | Tiles are saved in one commit at the end, not after each town. If a run crashes, less may be saved; run it again. The tiles stay on the run's page for 3 days |
| The two outside packages that job uses are locked to exact versions, and all GitHub Actions are pinned | Nothing | Updating them is now a deliberate edit |
| Leaflet 1.9.4 (the map library) is served from this site, not a public CDN | Nothing: same version | Update the files in `vendor/leaflet/` for future releases |
| The page runs only its own scripts | Nothing | Adding an outside script needs its site added in `_headers` |
| Only secogct.gov sites can show the app in a frame | Embedded elsewhere, it goes blank. Links still work | Add allowed sites to `frame-ancestors` in `_headers` |
| Browsers always use the secure address (HTTPS) for a year after a visit | Nothing | Cloudflare manages the certificate |
| Camera, microphone and location are blocked | Nothing: the app doesn't use them | A feature that needs one must change `_headers` |
| CSV cells that start like a formula (`=`, `+`, `-`, `@`) get a leading `'`. Numbers and a lone `-` are left alone | Rarely, a `'` before a value in an exported file | None |

Pull requests now get a working preview site (`previews` in `wrangler.jsonc`).

**To undo:** revert the merge on GitHub.
