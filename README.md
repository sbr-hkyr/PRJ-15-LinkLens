# PRJ-15 | LinkLens

**[Open the live URL checker](https://sbr-hkyr.github.io/PRJ-15-LinkLens/)**

Inspect a practice URL for HTTP, IP addresses, known shorteners and potential bank or government lookalikes. All checks run in your browser. The checker does not visit submitted links. A clean result cannot prove safety.

## Try it

Choose **Bank typo** to see a spelling warning. Choose **HTTP + IP**, change the scheme to HTTPS and check again. Only the IP warning remains.
For offline use, download and open [LinkLens.html](LinkLens.html).

![Two independent warnings in the checker](case7.png)

## Build in VS Code

1. Open this repository folder in VS Code with Node.js and Google Chrome installed.
2. Run `npm.cmd ci` on Windows or `npm ci` on macOS and Linux in the integrated terminal.
3. Press **Ctrl+Shift+B** or run `npm.cmd run build` on Windows (`npm run build` elsewhere).
4. Open `docs/index.html` after the checks pass.

The build runs 24 offline URL cases and mobile interface checks, refreshes the screenshots and [test results](evidence.json), then copies the tested HTML into the GitHub Pages folder. Use `npm test` to run just the checks.

## Limits

The name list and one-edit comparisons can miss imitations and flag unrelated words. The checker cannot inspect a destination page, verify ownership or follow redirects. Use dummy addresses only.

CCS2263 individual project. OpenAI Codex assisted with design, implementation, testing and documentation.

## Typography

The interface uses Swiss Knife when installed and an embedded [Inter](https://rsms.me/inter/) variable font otherwise. The Latin font is bundled from Fontsource under the SIL Open Font License 1.1, included in the HTML. No font requests leave the browser.
