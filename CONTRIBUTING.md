# Contributing

Issues and pull requests are welcome. For a rendering bug, include the browser, userscript manager and version, plus a small mapping and the card names needed to reproduce it.

## Development

The userscript is a single JavaScript file and runs directly in the browser. To add or edit a built-in example, save its mapping as `packs/codenames-<slug>.json` and run `node scripts/build-presets.mjs` from the repository root. This updates the embedded examples and writes their matching TXT files alongside the mappings. Give each card a unique uppercase name of up to 36 characters. Keep existing names and legacy IDs attached to the same artwork so saved word lists stay playable.

GitHub Actions runs these checks on pushes and pull requests.

```sh
node --check codenames-pictures.user.js
node scripts/build-presets.mjs --check
```

To test a change in the browser, open a room and try both the preset and an imported mapping. Reimport a mapping with a changed URL for an existing card name and confirm the card updates.

## Releases

Push a version tag such as `1.2.3` or `v1.2.3` on the commit to release. The release workflow checks the presets, replaces the source script’s `0.0.0` placeholder with the tag’s numeric version, checks the resulting JavaScript and publishes `codenames-pictures.user.js` as a GitHub Release asset. Rerunning the workflow for the same tag replaces that asset.
