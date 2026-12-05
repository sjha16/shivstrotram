# शिव स्तोत्रम् · Shiv Stotram

A simple, mobile-friendly website for reading Shiva stotras in Sanskrit (Devanagari).

**Live site:** https://sjha16.github.io/shivstrotram/

## Stotras included

| Stotra | Direct link |
|---|---|
| श्री रुद्राष्टकम् (Rudrashtakam) | [#rudrashtaksham](https://sjha16.github.io/shivstrotram/#rudrashtaksham) |
| शिव ताण्डव स्तोत्रम् (Shiv Tandav Stotram) | [#tandavstotram](https://sjha16.github.io/shivstrotram/#tandavstotram) |
| लिङ्गाष्टकम् (Lingashtakam) | [#lingashtakam](https://sjha16.github.io/shivstrotram/#lingashtakam) |
| द्वादश ज्योतिर्लिंग स्तोत्रम् (Dwadash Jyotirlinga Stotram) | [#jyotirlingaStotram](https://sjha16.github.io/shivstrotram/#jyotirlingaStotram) |
| शिव पंचाक्षर स्तोत्र (Shiv Panchakshar Stotra) | [#shivPanchaksharaStotram](https://sjha16.github.io/shivstrotram/#shivPanchaksharaStotram) |
| शिवरक्षास्तोत्रम् (Shiva Raksha Stotram) | [#shivaRaksha](https://sjha16.github.io/shivstrotram/#shivaRaksha) |
| श्रीशिवमानसपूजा (Shiva Manas Puja) | [#shivamanaspooja](https://sjha16.github.io/shivstrotram/#shivamanaspooja) |

## Features

- Shareable link for every stotra (the URL updates when you pick one)
- Read in **Devanagari**, **Devanagari + IAST** (romanised line under each verse), **IAST** only, or **easy English letters** (e.g. *namaameeshameeshaana*). Your choice is remembered
- Adjustable text size (A− / A+), remembered between visits
- Light and dark mode (follows your device setting, or toggle it)
- Print-friendly: printing shows only the stotra text
- Clear Devanagari rendering with the Noto Serif Devanagari font
- Night-sky background with Shiva and a slowly revolving Earth (the animation stops if your device is set to reduce motion)

## Running locally

No build step. Open `index.html` in a browser, or serve the folder:

```sh
python -m http.server 8000
```

then visit http://localhost:8000.

## Project files

- `index.html`: page structure and all stotra texts
- `styles.css`: styles, including the dark-mode and print styles
- `script.js`: stotra selection, URL links, text size, theme and script switching
- `translit.js`: Devanagari to IAST / easy-roman converter (no dependencies)
- `shiva.jpeg` / `shiva.webp`: header image (the WebP is a smaller copy served to modern browsers)
- `earth.webp`: Earth map for the background, from NASA's *Blue Marble* (public domain, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Land_ocean_ice_2048.jpg))

## Corrections

If you spot an error in any of the texts, please [open an issue](https://github.com/sjha16/shivstrotram/issues) with the verse and its correct reading.
