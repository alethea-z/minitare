# MiniTaRe Verification

## What works now
- Page loads from local HTTP server
- Two input fields are present
- Four operation buttons are present
- Arithmetic logic is implemented in `app.js`
- Validation exists for empty / invalid input
- Division by zero is handled gracefully

## Local checks
- `node test.mjs` → passes
- `curl -I http://127.0.0.1:8000/index.html` → returns 200 OK

## Browser review status
- passed using Obscura via CDP on the local `file://` page

## Browser review evidence
- `add` on 6 and 7 -> `13`
- `div` on 8 and 2 -> `4`
- `div` on 8 and 0 -> `Division durch 0 ist nicht erlaubt.`
- invalid input -> `Bitte beide Felder ausfüllen.`
