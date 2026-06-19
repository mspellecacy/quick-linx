# Quick Linx

A tiny Chrome extension that opens a [Linear](https://linear.app) issue straight
from the address bar.

Type the keyword `lx`, a space, then an issue ID — and you land on the issue.

```
lx SHIP-234   →   https://linear.app/MyOrg/issue/SHIP-234
```

Loose input is normalized, so all of these resolve to `SHIP-234`:

```
lx SHIP-234
lx ship-234
lx ship 234
lx ship234
```

## Why

Linear issue URLs are completely predictable — `https://linear.app/<org>/issue/<ID>`.
If you spend the day hopping between specific issues, this skips the search box and
the clicking. Set your org once; from then on the address bar is the fastest path
to any issue.

## Install (load unpacked)

1. Download or clone this repository.
2. Open `chrome://extensions` in Chrome.
3. Turn on **Developer mode** (top-right toggle).
4. Click **Load unpacked** and select the project folder.

> Works in any Chromium-based browser (Chrome, Edge, Brave, Arc). It is not on the
> Chrome Web Store — load it unpacked.

## Set your organization

The org defaults to the placeholder `MyOrg`, so set yours first:

- Right-click the extension icon → **Options**, _or_
- `chrome://extensions` → Quick Linx → **Details** → **Extension options**

Enter your org **slug** — the part after `linear.app/` in your issue URLs
(`https://linear.app/<slug>/issue/...`). It's saved with `chrome.storage.sync`,
so it follows your Chrome profile across devices.

## Usage

1. Focus the address bar (`Ctrl+L` / `Cmd+L`).
2. Type `lx` then a **space**. The bar switches into Quick Linx mode.
3. Type the issue ID (e.g. `SHIP-234`) and press **Enter**.

- **Enter** — open in the current tab
- **Alt+Enter** — open in a new tab

If the text doesn't look like an issue ID, it falls back to your org's Linear home.

## Change the keyword

The `lx` keyword is set in [`manifest.json`](manifest.json) under `omnibox.keyword`.
Change it to whatever you like (e.g. `linear`), then reload the extension from
`chrome://extensions`.

## How it works

It uses the Chrome [omnibox](https://developer.chrome.com/docs/extensions/reference/api/omnibox)
API. After you type the keyword and a space, the extension receives your input,
normalizes it into a canonical Linear issue ID, and navigates to
`https://linear.app/<org>/issue/<ID>`. There is no content script and no page
access — it only reacts to what you type in the address bar.

## Privacy

Quick Linx stores exactly one value — your org slug — via `chrome.storage.sync`.
It makes no network requests of its own, collects nothing, and contains no
analytics or tracking. The only permission it requests is `storage`.

## Project structure

| File            | Purpose                                              |
| --------------- | ---------------------------------------------------- |
| `manifest.json` | Extension manifest (MV3); defines the omnibox keyword |
| `background.js` | Service worker — parses input and opens the issue URL |
| `options.html`  | Options page UI                                       |
| `options.js`    | Loads/saves the org slug to `chrome.storage.sync`     |
| `icons/`        | Toolbar icons (source SVG + rendered PNGs)            |

## License

[MIT](LICENSE) © Michael Spellecacy
