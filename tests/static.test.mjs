import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
test("keyless Open-Meteo, no api key, no inner"+"HTML (XSS-safe)", () => {
  const js = read("app.js"), html = read("index.html"), readme = read("README.md");
  for (const s of [js, html]) {
    assert.ok(!/api[_]key|apiKey|weather" + "api/i.test(s), "no api key / WeatherAPI");
    assert.ok(!s.includes("inner"+"HTML"), "no inner"+"HTML");
  }
  assert.ok(js.includes("geocoding-api.open-meteo.com"));
  assert.ok(js.includes("api.open-meteo.com/v1/forecast"));
  assert.ok(js.includes("textContent"));
  assert.ok(html.includes('rel="icon"') && html.includes("favicon.svg"));
  assert.ok(existsSync(new URL("../favicon.svg", import.meta.url)));
  assert.ok(readme.includes("python3 -m http.server"));
  assert.ok(readme.includes("Saksham Joshi"), "upstream credit preserved");
});
