"use strict";
// Keyless weather via Open-Meteo. All remote/user strings are rendered with
// textContent / createElement only (never HTML-string injection), so they cannot inject markup.
const CODES = {0:"Clear sky",1:"Mainly clear",2:"Partly cloudy",3:"Overcast",45:"Fog",48:"Rime fog",
51:"Light drizzle",53:"Drizzle",55:"Dense drizzle",61:"Light rain",63:"Rain",65:"Heavy rain",
71:"Light snow",73:"Snow",75:"Heavy snow",80:"Rain showers",81:"Rain showers",82:"Violent rain showers",
95:"Thunderstorm",96:"Thunderstorm with hail",99:"Thunderstorm with hail"};
const describe = (code) => CODES[code] || `Weather code ${code}`;
function el(tag, text) { const n = document.createElement(tag); if (text != null) n.textContent = String(text); return n; }
function row(label, value) { const tr = el("tr"); tr.append(el("th", label), el("td", value)); return tr; }

async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json();
}
async function search(city) {
  const geo = await fetchJson("https://geocoding-api.open-meteo.com/v1/search?count=1&language=en&format=json&name=" + encodeURIComponent(city));
  const place = geo.results && geo.results[0];
  if (!place) throw new Error("City not found. Check the spelling and try again.");
  const params = new URLSearchParams({
    latitude: place.latitude, longitude: place.longitude, timezone: "auto", forecast_days: "3",
    current: "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset",
  });
  const wx = await fetchJson("https://api.open-meteo.com/v1/forecast?" + params.toString());
  return { place, wx };
}
function render(place, wx) {
  const out = document.querySelector("#result");
  out.replaceChildren();
  const card = el("div"); card.className = "card";
  const where = [place.name, place.admin1, place.country].filter(Boolean).join(", ");
  card.append(el("h2", where));
  const table = el("table");
  const c = wx.current || {};
  table.append(
    row("Condition", describe(c.weather_code)),
    row("Temperature", `${c.temperature_2m} °C (feels like ${c.apparent_temperature} °C)`),
    row("Humidity", `${c.relative_humidity_2m} %`),
    row("Wind", `${c.wind_speed_10m} km/h`),
    row("Latitude / Longitude", `${place.latitude}, ${place.longitude}`),
    row("Local time", c.time || ""),
  );
  card.append(table);
  const d = wx.daily || {};
  (d.time || []).forEach((date, i) => {
    const day = el("div"); day.className = "card";
    day.append(el("h3", date));
    const t = el("table");
    t.append(
      row("Condition", describe(d.weather_code[i])),
      row("High / Low", `${d.temperature_2m_max[i]} °C / ${d.temperature_2m_min[i]} °C`),
      row("Sunrise", d.sunrise[i]), row("Sunset", d.sunset[i]),
    );
    day.append(t); card.append(day);
  });
  out.append(card);
}
document.querySelector("#search-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const city = document.querySelector("#city").value.trim();
  const status = document.querySelector("#status");
  if (!city) return;
  status.textContent = "Loading…";
  try {
    const { place, wx } = await search(city);
    render(place, wx);
    status.textContent = "";
  } catch (err) {
    document.querySelector("#result").replaceChildren();
    status.textContent = err.message || "Could not fetch weather right now.";
  }
});
if (typeof module !== "undefined") module.exports = { describe };
