# 🌦️ Folk-Weather (CBTCIP)

City weather + 3-day forecast in the browser, powered by the **keyless**
[Open-Meteo](https://open-meteo.com/) geocoding and forecast APIs.
No API key, no config file, no backend.

## Run locally

Serve the folder over HTTP (do not open it as a local file — browsers block
the API/module behaviour this app relies on from `file://` pages):

```bash
git clone https://github.com/sumitgole011/CBTCIP.git
cd CBTCIP
python3 -m http.server 8000
# open http://localhost:8000
```

Any static host works too, e.g. GitHub Pages (Settings → Pages → deploy from
branch `main`, folder `/ (root)`), then visit
`https://sumitgole011.github.io/CBTCIP/`.

## How it works

1. `geocoding-api.open-meteo.com/v1/search` resolves the city name to coordinates.
2. `api.open-meteo.com/v1/forecast` returns current conditions + 3 daily rows.
3. All user/remote strings are rendered via `textContent`/`createElement`
   (no HTML-string injection), so a city name or API field cannot inject markup (XSS-safe).

## Tests

```bash
node --test tests/*.test.mjs
```

Static checks: no API-key references, no HTML-string injection, favicon present and
linked, Open-Meteo endpoints used, HTTP run instructions present.

## Credits & license note

- Original project: **Folk-Weather by Saksham Joshi**
  ([github.com/saksham-joshi](https://github.com/saksham-joshi)), previously
  vendored here as a nested `Folk-Weather-main/Folk-Weather-main/` copy under
  GPL-3.0. Credit is preserved here and in the page footer.
- This repository now contains a clean-room, dependency-free rewrite
  (own HTML/CSS/JS, Open-Meteo instead of WeatherAPI) maintained by
  **Sumit Gole** ([@sumitgole011](https://github.com/sumitgole011)).
- Weather data © Open-Meteo contributors.
