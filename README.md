# Tiara Imperio visitor system

Screens for the guard post, visitors, short-stay guests and the management office.

- Visitors (QR poster): `/`
- Guard post: `/#guard`
- Office: `/#office`

The pages here hold no visitor data, PIN or password. Records are in the office's Google Sheet, reached through the Apps Script web app set in `config.js`. `gas/` is the Apps Script source (paste into the Sheet's script editor, run `setup`, deploy as a web app).

When you change a page, raise the number in `<meta name="ver">` in `index.html` so open devices update themselves.
