# Releasing pgn-viewer-for-lichess to WordPress.org

Manual release process (status: rules agreed 2026-12-05, first manual release pending).
Goal: agree on the rules first, run a release by hand, automate later.

## Background

- WordPress.org hosts every plugin in a **Subversion** repository:
  `https://plugins.svn.wordpress.org/pgn-viewer-for-lichess/`
- Git (GitHub) stays the source of truth for development. SVN is only the *distribution* channel.
- The SVN repository has this layout:

  | Path        | Content                                                                 |
  |-------------|-------------------------------------------------------------------------|
  | `trunk/`    | Current development/release state of the plugin (only the files users get) |
  | `tags/X.Y.Z/` | Immutable copy of `trunk/` for each release                           |
  | `assets/`   | Directory-listing images only: icon, banner, screenshots (**not** shipped in the plugin zip) |
  | `branches/` | Unused for us                                                           |

- What users download is decided by `Stable tag:` in `trunk/readme.txt`. It points to a folder in `tags/`.
  If `Stable tag` is `trunk` or missing, WordPress.org serves trunk (discouraged).
- Pushing to SVN triggers the zip build; the plugin page/readme refreshes within minutes to ~1 hour (caches).

## Local layout (after folder move)

```
~/dev/WP-plugins/git/pgn-viewer-for-lichess   # git working copy (this repo)
~/dev/WP-plugins/svn/                          # currently EMPTY -> svn checkout goes here
```

One-time setup:

```sh
cd ~/dev/WP-plugins/svn
svn checkout https://plugins.svn.wordpress.org/pgn-viewer-for-lichess pgn-viewer-for-lichess
```

Credentials: WordPress.org username (`mliebelt`) + **SVN password**. Since 2024 this is a separate
password generated at https://profiles.wordpress.org/me/profile/edit/group/3/?screen=svn-password
(not the login password). Do not commit it; let `svn` cache it or use a keyring.

## What goes into SVN, what does not

Current `npm run release` (`scripts/create-release.js`) zips exactly the runtime files, which is the
right set for `trunk/`:

- `pgn-viewer-for-lichess.php`
- `readme.txt`
- `css/` (all files)
- `js/` (all files; `js/index.js` is the built block editor script, see below)

Not shipped to `trunk/`: `node_modules/`, `src/`, `build/`, `scripts/`, `package*.json`, `.wp-env.json`,
`README.md`, `docs/`, `*.zip`, `.git*`.
(Note: `build/index.asset.php` is currently *not* referenced by the PHP, which loads `js/index.js`
directly, so skipping `build/` is consistent. Worth re-checking that the editor script's dependency
list is handled in PHP.)

Go to SVN `assets/` (not trunk): `icon-128x128.png` and `screenshot-1..5.png` from git `assets/`.
Missing today and optional: `icon-256x256.png`, `banner-772x250.png`, `banner-1544x500.png`.
Screenshot captions come from the `== Screenshots ==` section of readme.txt (check numbering matches).

## Release checklist

Replace `X.Y.Z` with the new version.

### 1. Prepare in git

1. Working tree clean on `main`, everything for the release merged.
2. Update the bundled library if wanted: `npm update @lichess-org/pgn-viewer`, then rebuild.
3. Build: `npm run build` (runs `wp-scripts build`, moves `index.js` to `js/`, bundles the viewer JS
   via esbuild, regenerates the scoped `css/lichess-pgn-viewer.css`).
4. Bump the version in **all** places (must be identical, verify with `npm run check-version -- X.Y.Z`):
   - `pgn-viewer-for-lichess.php`: header `Version:`
   - `pgn-viewer-for-lichess.php`: `define('LPGNV_VERSION', ...)`
   - `readme.txt`: `Stable tag:`
   - `package.json` (and `package-lock.json` via `npm version X.Y.Z --no-git-tag-version`)
5. `readme.txt`:
   - Add a changelog entry under `== Changelog ==`. Existing entries are written `= 1.1.2` without the
     closing `=`; the correct format is `= 1.1.2 =`. Fix when touching it.
   - Update `Tested up to:` to the latest WordPress version you actually tested (currently 7.0).
   - Optionally add `== Upgrade Notice ==` for important releases.
   - Consider adding `Requires PHP:` (`.wp-env.json` tests with PHP 7.4) and `Requires at least:`
     (currently 4.6, but the block editor needs 5.x; verify).
6. Plugin header: WordPress.org's checker recommends `Plugin URI`, `Requires at least`, `Requires PHP`,
   `Text Domain` (= plugin slug). Not strictly required; decide as a rule (see open questions).
7. Test locally: `npm start` (wp-env on http://localhost:8898), check shortcode, block editor,
   `showcontrols=false`, themes; look at `wp-content/debug.log` (WP_DEBUG is on).
8. Optional: run the official **Plugin Check** plugin (https://wordpress.org/plugins/plugin-check/)
   against the build. The review team uses it.
9. Create the zip: `npm run release` -> `pgn-viewer-for-lichess.zip`. Unzip into a scratch dir and
   inspect the contents (also useful as the source for the trunk copy).
10. Commit (`Prepare release X.Y.Z`), tag `vX.Y.Z` in git, push commits and tag.
    Optionally create a GitHub release with the zip attached.

### 2. Update SVN trunk

Use the unzipped release zip as source so SVN contains exactly the shipped files.

```sh
cd ~/dev/WP-plugins/svn/pgn-viewer-for-lichess
svn update

# sync trunk with the release content (removes files that no longer exist)
rsync -av --delete --exclude='.svn' \
  /path/to/unzipped/pgn-viewer-for-lichess/ trunk/

# register new / removed files
svn status | grep '^?' | awk '{print $2}' | xargs -r svn add
svn status | grep '^!' | awk '{print $2}' | xargs -r svn rm

svn status        # review!  only intended files
svn diff trunk/readme.txt trunk/pgn-viewer-for-lichess.php | less
```

Do **not** commit yet if `Stable tag` should stay on the old version until the tag exists
(order below makes this safe: tag first or in the same commit is fine, as long as the tag folder exists
when the trunk readme is read).

### 3. Create the tag

Copy trunk server-side (cheap, keeps history):

```sh
svn cp trunk tags/X.Y.Z
svn status
svn ci -m "Release X.Y.Z" 
```

(Committing trunk changes and the tag in one `svn ci` is fine and is what most plugins do.)
Tags are meant to be immutable. If a release is broken, publish `X.Y.Z+1` rather than editing the tag.

### 4. Update assets (only when they changed)

```sh
cp ~/dev/WP-plugins/git/pgn-viewer-for-lichess/assets/* assets/
svn add --force assets
svn ci -m "Update assets"
```

Mind the file names: lowercase, exact pattern, PNG/JPG. `svn propset svn:mime-type image/png assets/*.png`
is recommended if images do not render.

### 5. Verify

- `https://wordpress.org/plugins/pgn-viewer-for-lichess/` shows new version, changelog, "Tested up to"
  (allow some minutes up to an hour for caches).
- Download the zip from the plugin page, install on a clean site (or wp-env), smoke-test.
- Check the "Advanced" tab / `https://plugins.svn.wordpress.org/pgn-viewer-for-lichess/tags/` for the tag.
- Check the plugin's support forum / email for review team feedback.

### 6. After the release

- Bump nothing in git; next dev cycle starts from the released version.
- Close the related GitHub issues, mention the version.

## Agreed rules (2026-12-05)

1. **Version consistency**: `npm run check-version` (`scripts/check-version.js [X.Y.Z]`) compares
   package.json, package-lock.json, plugin header, `LPGNV_VERSION`, `Stable tag` and the newest changelog
   entry, plus `Requires at least` / `Requires PHP` between header and readme and the `= X.Y.Z =` heading
   format. It runs automatically as the first step of `npm run release`. Run it with the new version
   as argument right after bumping.
2. **Tag naming**: git `vX.Y.Z`, SVN `X.Y.Z`.
3. **Trunk source**: the unzipped release zip (`npm run release`), synced with rsync. The file list stays
   in `scripts/create-release.js`.
4. **Header/readme completeness**: header now has `Requires at least`, `Requires PHP`, `Text Domain`;
   readme has `Requires PHP`; `Donate link` removed (the field is optional). Plugin URI and
   Upgrade Notice: not used for now.
5. **`Tested up to`**: set to the WordPress version actually used for testing (now 7.1; 7.3-alpha is only trunk, not a release). Verify with
   `npx wp-env run cli wp core version` before release. WordPress.org expects a released version there.
6. **Assets**: keep as is (icon-128 and 5 screenshots, no banners / 256 icon).
7. **`*.zip`** is only for quick testing on another WP instance; stays out of git (already in .gitignore).
8. **SVN commit messages**: `Release X.Y.Z`, `Update assets`.

## Later: automation ideas

- `npm run release` additionally: verify versions are consistent, build, zip, and stage the files into
  the SVN `trunk/` (rsync) + print the `svn` commands, leaving the final `svn ci` manual.
- GitHub Action on tag push using `10up/action-wordpress-plugin-deploy` (needs `SVN_USERNAME` and
  `SVN_PASSWORD` secrets, `.distignore`, `ASSETS_DIR=assets`), and optionally
  `10up/action-wordpress-plugin-asset-update` for assets/readme-only changes.
  With that action the assets must move out of the zip set, which they already are.
