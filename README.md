# Tactility Web Installer

This is the website front-end to for flashing ESP32 devices with [Tactility](https://github.com/TactilityProject/Tactility).

# Development

Before you can build the project, make sure you:
- Installed NodeJS
- Run `npm install`

Continuous building with local web server:

```bash
npm run start -- --port 3000
```

Building static files into `dist/`:

```bash
npm run build
```

# Versions

The installer offers the release channels of Tactility (see ADR 0023 in the Tactility repository):

| Version | CDN folder | |
|---|---|---|
| Stable | `firmware/stable/` | The default when the device has no Beta build |
| Beta | `firmware/beta/` | The default |
| Develop | `firmware/snapshot/` | Only after enabling the small "Show Develop builds" switch below the install button |

Beta is the default until 0.8.0 is released on Stable: change `DEFAULT_ORDER` in [src/main.js](src/main.js) then. A Stable build that is older than 28 days gets a warning that recommends Beta.

Develop reads the `snapshot` folder, because it only has the builds of `main` while devices with older firmware move to the new channels: the `develop` folder also gets the snapshots of pull requests then. Change `CDN_FOLDERS` in [src/main.js](src/main.js) to `develop` when Tactility stops publishing `main` to the `snapshot` folder.

# Hiding devices

To keep devices off the website, add their identifiers to [src/hidden-devices.json](src/hidden-devices.json):

```json
["lilygo-tdeck", "m5stack-cores3"]
```

Hidden devices don't show up for any version, and links like `#lilygo-tdeck` won't select them.

# Translations

The installer is available in English, German, Spanish, French, Japanese, Korean, Polish, Portuguese, Simplified Chinese and Traditional Chinese. All texts are in [src/i18n.js](src/i18n.js), the language names and page metadata in [src/languages.json](src/languages.json).

The language menu shows the languages in the order of `languages.json`: first the languages written in Latin script, sorted alphabetically by their own name (Deutsch, English, Español, …), then the others, sorted by country code (`CN` 简体中文, `JP` 日本語, `KR` 한국어, `TW` 繁體中文). Keep this order when adding a language.

tactilityproject.org has no French, Korean, Polish or Portuguese pages yet, so those languages link to its English pages (`"website": false` in `languages.json`).

English is at the root, the other languages have their own path, e.g. `https://install.tactilityproject.org/de/#lilygo-tdeck`. The language is picked in this order:
1. The path, e.g. `/de/`. The root is English only when nothing below asks for another language.
2. The `lang` query parameter, e.g. `https://install.tactilityproject.org/?lang=de#lilygo-tdeck`. The translated pages of tactilityproject.org link with it.
3. The language picked in the language menu (remembered in the browser).
4. The browser's preferred languages. Chinese for Taiwan, Hong Kong and Macau (`zh-TW`, `zh-HK`, `zh-MO`) and `zh-Hant` get Traditional Chinese (`/zh-tw/`), other Chinese gets Simplified Chinese (`/zh/`).
5. English.

The address then changes to the path of that language, e.g. `/?lang=de` becomes `/de/`.

Device warnings and notes come from the firmware index on the CDN and are not translated.

# Deployment

Pushing to `main` builds the site and deploys it to GitHub Pages with the
[Deploy workflow](.github/workflows/deploy.yml).

# License

[GNU General Public License Version 3](LICENSE.md)
