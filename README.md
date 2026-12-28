# Family Ready

Four-language, browser-only family emergency Q&A planner. Korean, Chinese, Japanese and English. Six guided steps, water/meal gap calculation, immediate-hazard guidance, contact card, local saving, print/PDF, JSON download, curated searchable Q&A and offline shell.

No AI API or live alerts. Answers stay on the device. This tool is not a safety, nutrition or medical certification. Default numbers are examples. Official instructions take priority. Source links are displayed in the site. Review date: 2026-12-28.

## Local use

Run `python -m http.server 8788` in this directory. Open http://localhost:8788. Service worker caching requires localhost or HTTPS. First open online, then check offline. External reference pages require a network.

## GitHub Pages

Deploy the root directory using `.github/workflows/pages.yml`. Family answers and downloaded plans are never committed automatically.
