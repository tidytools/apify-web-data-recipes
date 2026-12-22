# TikTok Creative Center Top Ads Scraper - No Login

Export public TikTok Creative Center Top Ads by region and industry. Creative URLs, likes and industry. Empty or blocked searches are free.

- Apify Store: [https://apify.com/tidytools/tiktok-creative-top-ads](https://apify.com/tidytools/tiktok-creative-top-ads)
- Actor ID: `tidytools/tiktok-creative-top-ads` (`0gORHtfIamSJpD6tm`)
- MCP (AI agents): `https://mcp.apify.com/?tools=tidytools/tiktok-creative-top-ads`

## Use case

Export public Top Ads from TikTok Creative Center by query region, industry, period and sort order. The Actor reads the signed-out public page through WARP, captures the page's own Top Ads list response, and never logs in, solves a CAPTCHA, uses a paid proxy, requests ad details or stores creative files.

## Price (pay per event, Apify Free plan)

| Event | Price per 1,000 |
|---|---|
| Ad row | $0.50 |

Paid plans get the same or lower prices. See the Store page for what is and is not charged.

## Minimal input

This is the Actor's prefilled example input. All other fields have defaults; the full list is on the Store page (Input tab).

```json
{
  "regions": [
    "US"
  ],
  "industries": [
    "14"
  ],
  "period": "30",
  "sortBy": [
    "for_you"
  ],
  "maxAds": 100
}
```

## Sample output

See the output examples on the [Store page](https://apify.com/tidytools/tiktok-creative-top-ads).

## Run it

Set your Apify API token first (Apify Console > Settings > API & Integrations):

```bash
export APIFY_TOKEN=your_token      # PowerShell: $env:APIFY_TOKEN="your_token"
```

| Language | File | Command |
|---|---|---|
| Python | [`python/run.py`](python/run.py) | `pip install apify-client && python python/run.py` |
| JavaScript (Node.js 18+) | [`js/run.mjs`](js/run.mjs) | `npm install apify-client && node js/run.mjs` |
| curl | [`curl.sh`](curl.sh) | `sh curl.sh` |

Python and JavaScript save all rows to `results.json`. The curl recipe uses `run-sync-get-dataset-items`, which waits up to 300 seconds; use the Python or JavaScript client for longer runs.
Every recipe sets a cost cap (`maxTotalChargeUsd`, $1.00): the run stops charging at that amount. Change it for bigger inputs.
