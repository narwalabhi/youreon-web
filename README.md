# You're On! website
A small static site: no server, no database, and it never talks to the game's backend.

- `/j/<code>`: what a challenge link shows when the app does not open by itself.
- `/.well-known/assetlinks.json`: lets Android open those links in the app. The fingerprint is the upload key's and is public. **Before the launch, add the one from Play Console (Test and release > App integrity > App signing).**
- `apk-link.txt` holds the link of the Download button. Without it there is no button.
- `site/` is the source; `build.mjs` copies it to `dist/`. Put it online with `../web.sh deploy`.
